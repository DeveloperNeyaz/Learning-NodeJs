import session from "express-session";
//
export const checkLogin = (req, res, next) => {
  if (req.session.userSession) {
    next();
  } else {
    res.redirect("/login-page");
  }
};
