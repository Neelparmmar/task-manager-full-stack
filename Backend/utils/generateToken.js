import jwt from "jsonwebtoken";

const generateToken = (tokenId) => {
  return jwt.sign({ id: tokenId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

export default generateToken;
