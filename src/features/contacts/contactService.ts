
import * as Contacts from 'expo-contacts/legacy';

export interface ContactInfo {
  id: string;
  name: string;
  phoneNumber: string;
}

// 1. Request contact permission
export const requestContactPermission = async (): Promise<boolean> => {
  try {
    const { status } = await Contacts.requestPermissionsAsync();

    return status === 'granted';
  } catch (error) {
    console.error('Contact permission error:', error);
    return false;
  }
};

// 2. Search contact by name
export const searchContact = async (
  searchName: string
): Promise<ContactInfo[]> => {
  try {
    const hasPermission = await requestContactPermission();

    if (!hasPermission) {
      throw new Error('Contact permission not granted.');
    }

    const { data } = await Contacts.getContactsAsync({
      fields: [
        Contacts.Fields.Name,
        Contacts.Fields.PhoneNumbers,
      ],
    });

    const searchQuery = searchName.toLowerCase().trim();

    const matchedContacts: ContactInfo[] = [];

    data.forEach((contact) => {
      const phoneNumber = contact.phoneNumbers?.find(
        phone => phone.number
      )?.number;

      if (
        contact.name?.toLowerCase().includes(searchQuery) &&
        phoneNumber
      ) {
        matchedContacts.push({
          id: contact.id,
          name: contact.name,
          phoneNumber,
        });
      }
    });

    return matchedContacts;

  } catch (error) {
    console.error('Contact search error:', error);
    throw error;
  }
};
