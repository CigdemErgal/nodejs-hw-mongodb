//register service fonksiyonu yazacağım.email kontrol,409,şifreyi bcrypt ile hashle,user olustur,passwordsuz user döndur.
//login body scheması oluştur

import createHttpError from 'http-errors';
import bcrypt from 'bcrypt';
import { UserCollection } from '../db/models/user.js';
import { randomBytes } from 'crypto';
import { SessionCollection } from '../db/models/session.js';
import jwt from 'jsonwebtoken';
import { env } from '../utils/env.js';
import { sendMail } from '../utils/sendMail.js';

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

export const sendResetEmail = async ({ email }) => {
  const user = await UserCollection.findOne({ email });
  if (!user) {
    throw createHttpError(404, 'User not found!');
  }

  const resetToken = jwt.sign({ email: user.email }, env('JWT_SECRET'), {
    expiresIn: '5m',
  });
  const resetLink = `${env('APP_DOMAIN')}/reset-password?token=${resetToken}`;
  try {
    await sendMail({
      to: user.email,
      subject: 'Reset your password',
      html: `<a href="${resetLink}">Reset password</a>`,
    });
  } catch {
    throw createHttpError(500, 'Failed to send the email, please try again later.');
  }
};

export const resetPassword = async ({ token, password }) => {
  let payload;
  try {
    payload = jwt.verify(token, env('JWT_SECRET'));
  } catch {
    throw createHttpError(401, 'Token is expired or invalid.');
  }
  const user = await UserCollection.findOne({ email: payload.email });
  if (!user) {
    throw createHttpError(404, 'User not found!');
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  await UserCollection.findOneAndUpdate({ _id: user._id }, { password: hashedPassword });

  await SessionCollection.deleteMany({ userId: user._id });
};
