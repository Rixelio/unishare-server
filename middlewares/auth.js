import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const token = req?.cookies?.token;

  if (!token) {
    return res.status(401).send({ message: 'unauthorized' });
  }
  jwt.verify(token, process.env.TOKEN_SECRET, (err, decoded) => {
    // if err
    if (err) {
      return res.status(401).send({ message: 'unauthorized' })
    }
    // if token is valid
    req.user = decoded
    next()
  })
}