import cricket11 from "../models/cricket.model.js";

//Function

export const cricHome = (req, res) => {
  res.render("cricket/cricket-home");
};

export const cricSubmit = async (req, res) => {
  try {
    await cricket11.create(req.body);
    res.redirect("/cric-list");
  } catch (error) {
    console.error(error);
  }
};

export const cricList = async (req, res) => {
  const cric = await cricket11.find();
  res.render("cricket/cricket-list", { cricList: cric });
};

export const cricEdit = async (req, res) => {
  const eddit = await cricket11.findById(req.params.id);
  res.render("cricket/cricket-edit", { eddit1: eddit });
};

export const cricUpdate = async (req, res) => {
  const update1 = await cricket11.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/cric-list");
};

export const cricDelete = async (req, res) => {
  await cricket11.findByIdAndDelete(req.params.id);
  res.redirect("/cric-list");
};
