const express = require("express");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const {
  getEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
  getDepartments
} = require("../controllers/employeeController");

const router = express.Router();


router.use(protect, adminOnly);
router.get("/get/departments", getDepartments);
router.get("/get", getEmployees);
router.post("/add", addEmployee);
router.put("/update/:id", updateEmployee);
router.delete("/delete/:id", deleteEmployee);

module.exports = router;
