import session from "express-session";

export const checkLogin = (req, res, next) => {
  if (req.session.userSe) {
    next();
  } else {
    res.redirect("/login-page");
  }
};
