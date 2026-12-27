import express, { Request, Response } from "express";
const router = express.Router();
import { randomBytes, scrypt } from "node:crypto";
import { promisify } from "node:util";
import UserModel from "../models/user";

router.get("/getUsers", async (req: Request, res: Response) => {
  try {
    const users = await UserModel.find().select("name mobileNumber dateOfBirth email");
    res.status(200).json(users);
  } catch (error: any) {
    res.status(500).json({ message: "Unable to read profiles" });
  }
});

router.post("/addUser", async (req: Request, res: Response) => {
  try {
    const { name, mobileNumber, dateOfBirth, email, password } = req.body ?? {};
    if (typeof password !== "string" || password.length < 8 ||
        typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.includes("@") ||
        !/^\d{10}$/.test(String(mobileNumber)) ||
        typeof dateOfBirth !== "string" || !(Date.parse(dateOfBirth) < Date.now())) {
      res.status(400).json({ message: "Invalid signup details" });
      return;
    }
    const salt = randomBytes(16).toString("hex");
    const hash = await promisify(scrypt)(password, salt, 64) as Buffer;
    const newUser = new UserModel({
      name: name.trim(), email: email.trim(), mobileNumber, dateOfBirth,
      password: "scrypt:" + salt + ":" + hash.toString("hex"),
    });
    await newUser.save();

    res.status(200).end();
  } catch (error: any) {
    res.status(500).json({ message: "Unable to save profile" });
  }
});

export default router;
