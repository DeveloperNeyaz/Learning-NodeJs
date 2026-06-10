import path from "path";
import ApiStudent from "../models/ApiStudent.Model.js";
import fs from "fs";

//Function

//Get A All Student
export const getStudent = async (req, res) => {
  try {
    const list = await ApiStudent.find();
    res.json(list);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

//Get a single student
export const getSingleStudent = async (req, res) => {
  try {
    const getSinglStu = await ApiStudent.findById(req.params.id);
    if (!getSinglStu) {
      return res.status(404).json({
        message: "Student Not Found",
      });
    }
    res.json(getSinglStu);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//Add New Student
export const addStudent = async (req, res) => {
  try {
    const data = { ...req.body, profilePic: req.file.filename };
    const addNewStudent = await ApiStudent.create(data);
    res.status(201).json(addNewStudent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

//Update a student
export const updateStudent = async (req, res) => {
  try {
    const existingStudent = await ApiStudent.findById(req.params.id);
    if (!existingStudent) {
      if (req.file.filename) {
        const FilePath = path.join("./uploads", req.file.filename);
        fs.unlink(FilePath, (err) => {
          if (err) console.log("Failed tp Delete image :", err);
        });
      }
      return res.status(404).json({ message: "Student Not Found" });
    }
    if (req.file) {
      if (existingStudent.profilePic) {
        const oldImagePath = path.join("./uploads", existingStudent.profilePic);
        fs.unlink(oldImagePath, (err) => {
          if (err) console.log("Failed to delete Old image :", err);
        });
      }

      req.body.profilePic = req.file.filename;
    }

    const update = await ApiStudent.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!update) {
      return res.status(404).json({
        message: "Student Not Found",
      });
    }
    res.json(update);
  } catch (err) {
    res.status().json({ message: err.message });
  }
};

//Delete Student
export const deleteStudent = async (req, res) => {
  try {
    const delet = await ApiStudent.findByIdAndDelete(req.params.id);
    if (!delet) {
      return res.status(404).json({
        message: "Student Not Found",
      });
    }

    if (delet.profilePic) {
      const filePath = path.join("./uploads", delet.profilePic);
      fs.unlink(filePath, (err) => {
        if (err) console.log("Failed to delete", err);
      });
    }

    res.json({ message: "Student Deleted" });
  } catch (err) {
    res.status().json({ message: err.message });
  }
};
