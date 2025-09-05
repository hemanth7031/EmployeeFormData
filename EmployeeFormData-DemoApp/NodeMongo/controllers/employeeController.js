const Employee = require("../models/Employee");

const createEmployee = async (req, res) => {
  try {
    const { name, email, phone, city,place } = req.body;
    const employee = new Employee({
      name,
      email,
      phone,
      city,
      place
    });
    await employee.save();
    res.status(201).json(employee);
  } catch (error) {
    console.error("there is an error", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getEmployee = async (req, res) => {
  try {
    const employee = await Employee.find();
    res.status(200).json(employee);
  } catch (error) {
    console.error("there is an error", error);
    res.status(500).json({ message: "Server error" });
  }
};

const singleEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not Found" });
    }
    res.status(200).json(employee);
  } catch (error) {
    console.error("there is an error", error);
    res.status(500).json({ message: "Server error" });
  }
};

const updateEmployee = async (req, res) => {
  try {
    const { name, phone, email, city,place } = req.body;
    const myEmployee = await Employee.findByIdAndUpdate(req.params.id, {
      name,
      phone,
      email,
      city,
      place,
    });

    if (!myEmployee) {
      res.status(404).json({ message: "Employee not Found" });
    }
    res.status(200).json(myEmployee);
  } catch (error) {
    console.error("there is an error", error);
    res.status(500).json({ message: "Server error" });
  }
};

const deleteEmployee = async (req, res) => {
  try {
    const deleteEmployee = await Employee.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (error) {
    console.error("there is an error", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createEmployee,
  getEmployee,
  singleEmployee,
  updateEmployee,
  deleteEmployee,
};
