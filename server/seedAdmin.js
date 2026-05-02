
const User = require('../server/models/userModel'); 
const bcrypt = require('bcryptjs');

const createDefaultAdmin = async () => {
  try {
    const adminEmail = "admin123@gmail.com";
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash("Admin@007", 10);
      const admin = new User({
        name: "Admin",
        email: adminEmail,
        password: hashedPassword,
        role: "admin", 
      });
      await admin.save();
      console.log("Default admin created");
    } else {
      console.log("Admin already exists");
    }
  } catch (err) {
    console.error("Error creating default admin:", err);
  }
};

module.exports = createDefaultAdmin;
