import { readFile } from 'node:fs/promises';
import mongoose from 'mongoose';

import { initMongoConnection } from '../db/initMongoConnection.js';
import { ContactCollection } from '../db/models/contact.js';

const seedContacts = async () => {
  await initMongoConnection();

  const contactsFile = await readFile(new URL('../db/data/contacts.json', import.meta.url), 'utf-8');
  const contacts = JSON.parse(contactsFile);

  await ContactCollection.deleteMany();
  await ContactCollection.insertMany(contacts);

  console.log(`Successfully seeded ${contacts.length} contacts.`);
};

seedContacts()
  .catch((error) => {
    console.error('Failed to seed contacts:', error);
    process.exit(1);
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
