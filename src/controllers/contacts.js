import { getAllContacts, getContactById } from '../services/contacts.js';
import createHttpError from 'http-errors';
import { createContact } from '../services/contacts.js';
import { patchContact } from '../services/contacts.js';
import { deleteContact } from '../services/contacts.js';
import { saveFileToCloudinary } from '../utils/saveFileToCloudinary.js';

export const getContactsController = async (req, res) => {
  const { page = 1, perPage = 10, sortBy, sortOrder = 'asc', type, isFavourite } = req.query;
  const userId = req.user._id;

  const parsedPage = Number(page);
  const parsedPerPage = Number(perPage);
  const contacts = await getAllContacts(
    userId,
    parsedPage,
    parsedPerPage,
    sortBy,
    sortOrder,
    type,
    isFavourite,
  );

  res.status(200).json({
    status: 200,
    message: 'Successfully found contacts!',
    data: contacts,
  });
};

export const getContactByIdController = async (req, res) => {
  const { contactId } = req.params;
  const userId = req.user._id;
  const contact = await getContactById(contactId, userId);

  if (!contact) {
    throw createHttpError(404, `Contact not found`);
  }
  res.status(200).json({
    status: 200,
    message: `Successfully found contact with id ${contactId}!`,
    data: contact,
  });
};
export const createContactController = async (req, res) => {
  const userId = req.user._id;
  const payload = { ...req.body, userId };
  if (req.file) {
    const photo = await saveFileToCloudinary(req.file);
    payload.photo = photo;
  }

  const contact = await createContact(payload);

  res.status(201).json({
    status: 201,
    message: 'Successfully created a contact!',
    data: contact,
  });
};

export const patchContactController = async (req, res) => {
  const { contactId } = req.params;
  const userId = req.user._id;
  const payload = { ...req.body, userId };

  if (req.file) {
    const photo = await saveFileToCloudinary(req.file);
    payload.photo = photo;
  }

  const contact = await patchContact(contactId, userId, payload);

  if (!contact) {
    throw createHttpError(404, `Contact not found`);
  }
  res.status(200).json({
    status: 200,
    message: `Successfully patched a contact!`,
    data: contact,
  });
};

export const deleteContactController = async (req, res) => {
  const { contactId } = req.params;
  const userId = req.user._id;
  const contact = await deleteContact(contactId, userId);

  if (!contact) {
    throw createHttpError(404, `Contact not found`);
  }
  res.status(200).json({
    status: 200,
    message: `Successfully patched a contact!`,
    data: contact,
  });
};
