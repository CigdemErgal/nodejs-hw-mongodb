import { ContactCollection } from '../db/models/contact.js';

export const getAllContacts = () => {
  return ContactCollection.find();
};

export const getContactById = (contactId) => {
  return ContactCollection.findById(contactId);
};
