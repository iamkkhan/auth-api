const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    res.status(400);
    const message = result.error.issues.map((issue) => issue.message).join(", ");
    throw new Error(message);
  }

  req.body = result.data;
  next();
};

module.exports = validate;
