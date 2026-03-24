import { ContactCollection } from '../db/models/contact.js';

export const getAllContacts = () => {
  return ContactCollection.find();
};

export const getContactById = (contactId) => {
  return ContactCollection.findById(contactId);
};

export const createContact = (payload) => {
  return ContactCollection.create(payload);
};

export const patchContact = (contactId, payload) => {
  return ContactCollection.findByIdAndUpdate(contactId, payload, { new: true });
};

export const deleteContact = (contactId) => {
  return ContactCollection.findByIdAndDelete(contactId);
};

