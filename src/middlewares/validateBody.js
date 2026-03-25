import createHttpError from 'http-errors';

//validatebody export edip schema fonksiyonunu kullanıcam.middleware döndürecek.
//schema parametre olarak geliyor hata varsa 400 dönüyor yoksa next ile devam.
//async gerekmiyor cunku await yok.

export const validateBody = (schema) => (req, _res, next) => {
  const { error } = schema.validate(req.body);
  
  if (error) {
    return next(createHttpError(400, error.message));
  }
  next();
};
