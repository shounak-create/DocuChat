import jwt from "jsonwebtoken";
import crypto from "crypto";

export const generateAccessToken = (userId) => {
  return jwt.sign(
    { sub: userId },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: "15m" }
  );
};

export const generateRefreshToken = (userId) => {
  return jwt.sign(
    { sub: userId },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );
};

export const hashToken = (token) => {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
};

export const compareTokenHash = (token, storedHash) => {
  const tokenHash = hashToken(token);

  const tokenBuffer = Buffer.from(tokenHash, "hex");
  const storedBuffer = Buffer.from(storedHash, "hex");

  return (
    tokenBuffer.length === storedBuffer.length &&
    crypto.timingSafeEqual(tokenBuffer, storedBuffer)
  );
};