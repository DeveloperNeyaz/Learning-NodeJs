import Contact from "../models/contacts.model.js";
import mongoose from "mongoose";

//Function

export const homePage = async (req, res) => {
  try {
    const { page = 1, limit = 2 } = req.query;

    const option = {
      page: parseInt(page),
      limit: parseInt(limit),
    };

    const result = await Contact.paginate({}, option);
    // res.send(result);
    //abc: contac

    res.render("home", {
      totalDocs: result.totalDocs,
      limit: result.limit,
      totalPages: result.totalPages,
      Currentpage: result.page,
      counter: result.counter,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.NextPage,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      abc: result.docs,
    });
  } catch (error) {
    return res.render("partials/500", { message: error });
  }
};

//Error Handling
export const showContact = async (req, res) => {
  const parmId = mongoose.Types.ObjectId.isValid(req.params.id);

  if (!parmId) {
    res.render("partials/404", { message: "Invalid Id" });
  }

  try {
    const showCon = await Contact.findById(req.params.id);

    if (!showCon) {
      return res.render("partials/404", { message: "Contact Not Found" });
    }
    res.render("show-contact", { show: showCon });
  } catch (error) {
    return res.render("partials/500", { message: error });
  }
};

export const addContactPage = (req, res) => {
  res.render("add-contact");
};

export const addContact = async (req, res) => {
  try {
    await Contact.create(req.body);
    res.redirect("home");
  } catch (error) {
    res.render("partials/404", { message: "Invalid Id" });
  }
};

export const updateContactPage = async (req, res) => {
  const parmId = mongoose.Types.ObjectId.isValid(req.params.id);

  if (!parmId) {
    return res.render("partials/404", { message: "Invalid Id" });
  }

  try {
    const updatePage = await Contact.findById(req.params.id);

    if (!updatePage) {
      return res.render("partials/404", { message: "Contact Not Found" });
    }

    return res.render("update-page", { updateCon: updatePage });
  } catch (error) {
    return res.render("partials/500", { message: error.message });
  }
};

export const updateContact = async (req, res) => {
  const parmId = mongoose.Types.ObjectId.isValid(req.params.id);

  if (!parmId) {
    return res.render("partials/404", { message: "Invalid Id" });
  }

  try {
    const update = await Contact.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!update) {
      return res.render("partials/404", { message: "Contact Not Found" });
    }

    return res.redirect("/home");
  } catch (error) {
    return res.render("partials/500", { message: error.message });
  }
};

export const deleteContact = async (req, res) => {
  const parmId = mongoose.Types.ObjectId.isValid(req.params.id);

  if (!parmId) {
    res.render("partials/404", { message: "Invalid Id" });
  }

  try {
    const delete1 = await Contact.findByIdAndDelete(req.params.id);
    if (!delete1) {
      return res.render("partials/404", { message: "Contact Not Found" });
      res.redirect("/home");
    }
  } catch (error) {
    return res.render("partials/500", { message: error.message });
  }
};
