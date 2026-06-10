import rateLimit from "express-rate-limit";

export const Limitter = rateLimit({
  windowMs: 1000 * 60,
  max: 5,
  message: "To many request from this IP, Please try again later",
});
