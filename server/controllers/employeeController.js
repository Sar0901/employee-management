const User = require("../models/employeeModel");


const ALLOWED_DEPARTMENTS = ["dept1", "dept2", "dept3"];

const getDepartments = async (req,res) =>{
    res.json(ALLOWED_DEPARTMENTS)
}

const getEmployees = async (req, res) => {
const employees = await User.find();
res.json(employees);
};



const addEmployee = async (req, res) => {
const { name, email, mobile, department } = req.body;


if (!ALLOWED_DEPARTMENTS.includes(department)) {
return res.status(400).json({ message: "Invalid department" });
}
const employee = await User.create({
name,
email,
mobile,
department,
role: "employee"
});


res.status(201).json(employee);
};


const updateEmployee = async (req, res) => {
const { department } = req.body;


if (department && !ALLOWED_DEPARTMENTS.includes(department)) {
return res.status(400).json({ message: "Invalid department" });
}


const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
res.json(updated);
};


const deleteEmployee = async (req, res) => {
await User.findByIdAndDelete(req.params.id);
res.json({ message: "Employee removed" });
};

module.exports = {getEmployees,addEmployee,deleteEmployee,updateEmployee,getDepartments}