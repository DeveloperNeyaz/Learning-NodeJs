import Interview from "../models/interview.model.js"

// Function

export const interHomePage = (req,res) => {
    res.render("interview/interview-home-page");
}

export const formSubmit = async(req,res) => {
    await Interview.create(req.body);
    res.redirect("/List");
}

export const InterList = async(req,res) => {
    const list = await Interview.find();
    res.render("interview/interview-list", {list1 : list});
}

export const InterEdit = async(req,res) => {
    const edit = await Interview.findById(req.params.id);
    res.render("interview/interview-edit", {ediiit : edit});
}

export const InterUpdate = async(req,res) => {
   await Interview.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/List");
}

export const InterDelete = async(req,res) => {
    await Interview.findByIdAndDelete(req.params.id);
    res.redirect("/List");
}