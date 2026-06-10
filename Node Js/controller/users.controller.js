import User from "../models/user.model.js"

//Function

export const homePage = (req,res) => {
    res.render('user/user-home-page');
}

export const submitForm = async(req,res) => {
    await User.create(req.body);
    res.redirect("user-list");
}

export const userList = async(req,res) => {
    const users = await User.find();
    res.render("user/user-list-page",{userList : users});
}

export const userEdit = async(req,res) => {
    const edit = await User.findById(req.params.id);
    res.render("user/user-edit-page", {edit1 : edit});
}

export const userUpdate = async(req,res) => {
    const update = await User.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/user-list");
}

export const userDelete = async(req,res) => {
    await User.findByIdAndDelete(req.params.id);
    res.redirect("/user-list")
}

