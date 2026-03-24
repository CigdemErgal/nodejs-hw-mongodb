//http-errors importu ekle
//404 hatası oluşturmak için http-errors paketini kullanacağız
import createHttpError from 'http-errors';

export const notFoundHandler = (req, res, next) => {
  next(createHttpError(404, 'Route not found'));
  return;
};

