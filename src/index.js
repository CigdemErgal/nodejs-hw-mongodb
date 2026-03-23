import { initMongoConnection } from './db/initMongoConnection.js';
import { setupServer } from './server.js';

const bootstrap = async () => {
  await initMongoConnection();
  setupServer();
};

bootstrap().catch((error) => {
  console.error('Failed to start application:', error);
  process.exit(1);
});
