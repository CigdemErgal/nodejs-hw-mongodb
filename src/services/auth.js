//register service fonksiyonu yazacağım.email kontrol,409,şifreyi bcrypt ile hashle,user olustur,passwordsuz user döndur.
//login body scheması oluştur

import createHttpError from 'http-errors';
import bcrypt from 'bcrypt';
import { UserCollection } from '../db/models/user.js';
import { randomBytes } from 'crypto';
import { SessionCollection } from '../db/models/session.js';

export const registerUser = async (payload) => {
  const user = await UserCollection.findOne({ email: payload.email });
  if (user) throw createHttpError(409, 'Email in use');
  const hashedPassword = await bcrypt.hash(payload.password, 10);
  const newUser = await UserCollection.create({ ...payload, password: hashedPassword });
  const userObject = newUser.toObject();
  delete userObject.password;
  return userObject;
};

const FIFTEEN_MINUTES = 15 * 60 * 1000;
const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;
const createToken = () => randomBytes(30).toString('base64url');

export const loginUser = async (payload) => {
  const user = await UserCollection.findOne({ email: payload.email });
  if (!user) {
    throw createHttpError(401, 'Email or password is wrong');
  }

  const isPasswordValid = await bcrypt.compare(payload.password, user.password);
  if (!isPasswordValid) {
    throw createHttpError(401, 'Email or password is wrong');
  }

  await SessionCollection.deleteMany({ userId: user._id });
  const newSession = await SessionCollection.create({
    userId: user._id,
    accessToken: createToken(),
    refreshToken: createToken(),
    accessTokenValidUntil: new Date(Date.now() + FIFTEEN_MINUTES),
    refreshTokenValidUntil: new Date(Date.now() + THIRTY_DAYS),
  });
  return newSession;
};

export const refreshUserSession = async ({ sessionId, refreshToken }) => {
  if (!refreshToken || !sessionId) {
    throw createHttpError(401, 'Refresh token is missing');
  }
  const session = await SessionCollection.findOne({ _id: sessionId, refreshToken });
  if (!session) {
    throw createHttpError(401, 'Invalid refresh token');
  }
  if (session.refreshTokenValidUntil < new Date()) {
    throw createHttpError(401, 'Refresh token has expired');
  }
  await SessionCollection.deleteOne({ _id: session._id });

  const newSession = await SessionCollection.create({
    userId: session.userId,
    accessToken: createToken(),
    refreshToken: createToken(),
    accessTokenValidUntil: new Date(Date.now() + FIFTEEN_MINUTES),
    refreshTokenValidUntil: new Date(Date.now() + THIRTY_DAYS),
  });

  return newSession;
};

export const logoutUser = async ({ sessionId, refreshToken }) => {
  if (!refreshToken || !sessionId) {
    return;
  }
  const session = await SessionCollection.findOne({ _id: sessionId, refreshToken });
  if (!session) {
    return;
  }
  await SessionCollection.deleteOne({ _id: session._id });
};
