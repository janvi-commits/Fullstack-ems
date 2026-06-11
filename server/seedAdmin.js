import dotenv from "dotenv";
import bcrypt from "bcrypt";
import User from "./models/User.js";
import connectDB from "./config/db.js";

dotenv.config();

const seedAdmin = async () => {
  await connectDB();

  const adminExists = await User.findOne({
    email: process.env.ADMIN_EMAIL,
  });

  if (adminExists) {
    console.log("Admin already exists");
    process.exit();
  }

  const hashedPassword = await bcrypt.hash(
    process.env.ADMIN_PASSWORD,
    10
  );

  await User.create({
    name: "Admin",
    email: process.env.ADMIN_EMAIL,
    password: hashedPassword,
    role: "ADMIN",
  });

  console.log("Admin created");
  process.exit();
};

seedAdmin();