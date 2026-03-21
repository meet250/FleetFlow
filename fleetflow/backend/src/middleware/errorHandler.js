// export function errorHandler(err, req, res, next) {
//   // console.error(err);

//   // res.status(err.status || 500).json({
//   //   message: err.message || 'Internal Server Error'
//   // });

//   console.error({
//     message: err.message,
//     stack: err.stack
//   });

//   res.status(err.status || 500).json({
//     success: false,
//     message: err.message || 'Internal Server Error'
//   });
// }
export function errorHandler(err, req, res, next) {
  console.error({
    message: err.message,
    stack: err.stack
  });

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
}