import { ContactCollection } from '../db/models/contact.js';

export const getAllContacts = async (
  parsedPage,
  parsedPerPage,
  sortBy,
  sortOrder,
  type,
  isFavourite,
) => {
 
  const filter = {};
  if (type) {
    filter.contactType = type;
  }
  if (isFavourite) {
    filter.isFavourite = isFavourite === 'true';
  }
  
  const totalItems = await ContactCollection.countDocuments(filter);
  const totalPages = Math.ceil(totalItems / parsedPerPage);
  const hasPreviousPage = parsedPage > 1;
  const hasNextPage = parsedPage < totalPages;
  const sortValue = sortOrder === 'desc' ? -1 : 1;

  const query = ContactCollection.find(filter);

  if (sortBy) {
    query.sort({ [sortBy]: sortValue });
  }

  const contacts = await query.skip((parsedPage - 1) * parsedPerPage).limit(parsedPerPage);
  return {
    data: contacts,
    page: parsedPage,
    perPage: parsedPerPage,
    totalItems,
    totalPages,
    hasPreviousPage,
    hasNextPage,
  };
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
