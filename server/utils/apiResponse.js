export const apiResponse = (res, statusCode, data = {}, message, success) => {
  res.status(statusCode).json({
    success: success,
    message: message,
    data: data,
  });
};
