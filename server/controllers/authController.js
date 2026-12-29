import bcrypt from "bcrypt";
import { createUser, findUserByEmail } from "../models/user.model.js";
import { signToken } from "../utils/token.js";

export async function register(req, res) {
  try {
    const { name, email, password } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({ message: "Please enter your name" });
    }
    if (typeof email !== "string" || !email.includes("@")) {
      return res
        .status(400)
        .json({ message: "Please enter a valid email address" });
    }
    if (
      typeof password !== "string" ||
      password.length < 8 ||
      password.length > 72
    ) {
      return res
        .status(400)
        .json({ message: "Password must be 8 to 72 characters" });
    }

    // Clean the email once and use the same value everywhere.
    const cleanEmail = email.trim().toLowerCase();

    const existing = await findUserByEmail(cleanEmail);
    if (existing) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await createUser({
      name: name.trim(),
      email: cleanEmail,
      passwordHash,
    });

    res.status(201).json({ user, token: signToken(user.id) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create user" });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (typeof email !== "string" || typeof password !== "string") {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await findUserByEmail(email.trim().toLowerCase());

    // Same message for "no such email" and "wrong password" on purpose.
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Never send the hash back to the browser.
    const { password_hash, ...safeUser } = user;
    res.json({ user: safeUser, token: signToken(user.id) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to log in" });
  }
}

export const getMe = (req, res) => {
  res.json({ user: req.user });
};