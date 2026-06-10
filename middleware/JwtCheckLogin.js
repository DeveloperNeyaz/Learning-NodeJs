import cookieParser from "cookie-parser";

export const checkLogin = (req, res, nex) => {
  if (req.cookie.token) {
    next();
  } else {
    res.json(token);
  }
};
