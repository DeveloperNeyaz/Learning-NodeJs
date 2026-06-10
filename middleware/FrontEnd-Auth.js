import session from "express-session";

export const isLogin = (req, res, next) => {
  if (req.session.FronEndSession) {
    next();
  } else {
    res.redirect("/login-page");
  }
};
