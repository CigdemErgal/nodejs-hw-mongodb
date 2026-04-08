import { Router } from 'express';

import { getContactByIdController, getContactsController } from '../controllers/contacts.js';
import { ctrlWrapper } from '../utils/ctrlWrapper.js';
import { createContactController } from '../controllers/contacts.js';
import { patchContactController } from '../controllers/contacts.js';
import { deleteContactController } from '../controllers/contacts.js';
import { isValidId } from '../middlewares/isValidId.js';
import { validateBody } from '../middlewares/validateBody.js';
import { updateContactSchema } from '../validation/contact.js';
import { createContactSchema } from '../validation/contact.js';
import { authenticate } from '../middlewares/authenticate.js';
import { upload } from '../middlewares/upload.js';
const router = Router();
router.get('/', authenticate, ctrlWrapper(getContactsController));
router.get('/:contactId', authenticate, isValidId, ctrlWrapper(getContactByIdController));
router.post(
  '/',
  authenticate,
  upload.single('photo'),
  validateBody(createContactSchema),
  ctrlWrapper(createContactController),
);
router.patch(
  '/:contactId',
  authenticate,
  isValidId,
  upload.single('photo'),
  validateBody(updateContactSchema),
  ctrlWrapper(patchContactController),
);
router.delete('/:contactId', authenticate, isValidId, ctrlWrapper(deleteContactController));
export default router;
