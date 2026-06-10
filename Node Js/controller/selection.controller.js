import Selection from "../models/selection.model.js"
import mongoose from "mongoose"
//Function

export const homePage = (req,res) => {
    res.render("selection/selection-home-page");
}

export const Submit = async (req,res) => {
    await Selection.create(req.body);
    res.redirect("/selc-lis");
}

export const SelecList = async(req,res) => {
    const list1 = await Selection.find();
    res.render("selection/selection-list", {listt : list1});
}

export const changeDetails = async(req,res) => {
    const change = await Selection.findById(req.params.id);
    res.render("selection/selection-edit", {change1 : change});
}

export const updateDetails = async(req,res) => {
    await Selection.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/selc-lis"); 
}

export const deleteProfile = async(req,res) => {
    await Selection.findByIdAndDelete(req.params.id);
    res.redirect("/selc-lis")
}