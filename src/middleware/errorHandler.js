const errorHandler = (err, req, res, next) => {
  console.log(`Error: ${err.message}`);
  res.status(500).send({ message: "Internal Server Error" });
};

module.exports = errorHandler;
