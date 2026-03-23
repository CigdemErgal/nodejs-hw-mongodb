import express from 'express';
import cors from 'cors';
import pinoHttp from 'pino-http';

import contactsRouter from './routes/contacts.js';
import { env } from './utils/env.js';

const PORT = Number(env('PORT', '3000'));

export const setupServer = () => {
  const app = express();

  app.use(express.json());
  app.use(cors());
  app.use(
    pinoHttp({
      transport: {
        target: 'pino-pretty',
      },
    }),
  );

  app.get('/', (_req, res) => {
    res.json({
      message: 'Server is alive',
    });
  });

  app.use('/contacts', contactsRouter);

  app.use((_, res) => {
    res.status(404).json({
      message: 'Not found',
    });
  });

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};
