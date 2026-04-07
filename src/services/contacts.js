import { ContactCollection } from '../db/models/contact.js';

export const getAllContacts = async (
  userId,
  parsedPage,
  parsedPerPage,
  sortBy,
  sortOrder,
  type,
  isFavourite,
) => {
  const filter = { userId };
  if (type) {
    filter.contactType = type;
  }
  if (isFavourite !== undefined) {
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

export const getContactById = (contactId, userId) => {
  return ContactCollection.findOne({ _id: contactId, userId });
};

export const createContact = (payload) => {
  return ContactCollection.create(payload);
};

export const patchContact = (contactId, userId, payload) => {
  return ContactCollection.findOneAndUpdate({ _id: contactId, userId }, payload, { new: true });
};

export const deleteContact = (contactId, userId) => {
  return ContactCollection.findOneAndDelete({ _id: contactId, userId });
};
