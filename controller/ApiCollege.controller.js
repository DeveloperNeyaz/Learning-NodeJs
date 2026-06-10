import ApiCollege from "../models/Api-College.model.js";

//Function
export const AddCollege = async (req, res) => {
  try {
    const addCollegeStu = await ApiCollege.create(req.body);
    res.status(201).json(addCollegeStu);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getStudent = async (req, res) => {
  try {
    const getStu = await ApiCollege.find();
    res.json(getStu);
  } catch (err) {
    res.satus(400).json({ message: err.message });
  }
};

export const getSingleStu = async (req, res) => {
  try {
    const getSingle = await ApiCollege.findById(req.params.id);
    if (!getSingle) {
      return res.status(404).json({
        message: "CollegeStu Not Found",
      });
    }
    res.json(getSingle);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateSTu = async (req, res) => {
  const update = await ApiCollege.findByIdAndUpdate(req.params.id, req.body);
  if (!update) {
    return res.status(404).json({ message: err.message });
  }
  res.json(update);
};

export const deleteColle = async (req, res) => {
  const delit = await ApiCollege.findByIdAndDelete(req.params.id);
  if (!delit) {
    return res.status(404).json({
      message: "Student Not Found",
    });
  }
  res.status(200).json({ message: "Student Deleted" });
};
