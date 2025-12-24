import User from '../../../Schema/userModel';
import jwt from 'jsonwebtoken';
import { NextResponse } from "next/server";
import connectDataBase from "../../../lib/connectionDB";

export async function POST (req){
    await connectDataBase();
    const data = await req.json();
  const { email, password } = data;

  if (!email) return NextResponse.json({ message: "Email is required" },{ status: 400 });
  if (!password) return NextResponse.json({ message: "Password is required" },{ status: 400 });

  try {
    const userInfo = await User.findOne({ email });

    if (!userInfo) {
      return NextResponse.json({ message: "User not found" },{ status: 400 });
    }

    if (userInfo.password !== password) {
      return NextResponse.json({ message: "Invalid password" },{ status: 400 });
    }

    // ✅ Generate token with consistent key
    const token = jwt.sign(
      { id: userInfo._id, isAdmin: userInfo.isAdmin, email: userInfo.email },
      process.env.JWT_KEY,
     { expiresIn: '1d' }
    );

    return NextResponse.json({
      error: false,
      message: "Login successful",
      token,
    },{ status: 200 });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Internal Server Error" },{ status: 500 });
  }
};