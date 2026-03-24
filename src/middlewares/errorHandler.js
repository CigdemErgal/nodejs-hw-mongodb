// İlgili durum kodları ile HTTP hatalarını işlemek için HttpError sınıfını içe aktarıyoruz
//hatayi responsea cevireceğiz:

export const errorHandler = (err, req, res, _next) => {
  res.status(err.status || 500).json({
    status: err.status || 500,
    message: err.message || 'Something went wrong',
    data: err.message,
  });
};
