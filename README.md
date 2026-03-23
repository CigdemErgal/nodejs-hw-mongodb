# nodejs-hw-mongodb

Contacts API built with Node.js, Express, and MongoDB.

## Features

- `GET /contacts` returns all contacts
- `GET /contacts/:contactId` returns a single contact by id
- MongoDB connection with Mongoose
- Seed script for importing `contacts.json`

## Tech Stack

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- ESLint
- Prettier

## Project Structure

```text
src/
  controllers/
  db/
    data/
    models/
  routes/
  scripts/
  services/
  utils/
```

## Environment Variables

Create a `.env` file in the project root.

Example:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
```

You can use [`.env.example`](/.env.example) as a template.

## Installation

```bash
npm install
```

## Available Scripts

```bash
npm run dev
```

Starts the server with nodemon.

```bash
npm run start
```

Starts the server with Node.js.

```bash
npm run lint
```

Runs ESLint.

```bash
npm run seed
```

Seeds the database with contacts from `src/db/data/contacts.json`.

## API Endpoints

### `GET /contacts`

Response:

```json
{
  "status": 200,
  "message": "Successfully found contacts!",
  "data": []
}
```

### `GET /contacts/:contactId`

Response:

```json
{
  "status": 200,
  "message": "Successfully found contact with id {contactId}!",
  "data": {}
}
```

If the contact is not found:

```json
{
  "message": "Contact not found"
}
```

## Local Run Checklist

1. Add your MongoDB Atlas connection string to `.env`
2. Run `npm install`
3. Run `npm run seed`
4. Run `npm run dev`
5. Open `http://localhost:3000/contacts`

## Homework Links

- GitHub repository: `https://github.com/CigdemErgal/nodejs-hw-mongodb/tree/hw2-mongodb`
- Render deployment: `https://nodejs-hw-mongodb-xrpo.onrender.com/`

## Notes

- The learning notes for this project are in [`lerningmode.md`](./lerningmode.md)
- Do not commit real secrets from `.env`
