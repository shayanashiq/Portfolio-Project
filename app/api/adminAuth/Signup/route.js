import User from '../../../Schema/userModel';
import jwt from 'jsonwebtoken';
import { NextResponse } from "next/server";
import connectDataBase from "../../../lib/connectionDB";

export async function POST(req) {
    const data = await req.json();
    console.log(data);
    await connectDataBase();
  const { name, email, password, isAdmin } = data;
  console.log(name, email, password, isAdmin);
  
  if (!name || !email || !password) { // isAdmin can be optional
    return  NextResponse.json({ error: true, message: "All fields are required" },{ status: 400 });
  }

  try {
    // Add await here
    const isUser = await User.findOne({ email });
    if (isUser) {
      return NextResponse.json({
        error: true,
        message: "User already exists"
      },{status:400});
    }

    const user = new User({
      name,
      email,
      password, 
      isAdmin: isAdmin || false 
    });

    await user.save();
    
    const token = jwt.sign({user}, process.env.JWT_KEY,{
      expiresIn:"1d"
    });

    // Generate JWT token

    return NextResponse.json({
      error: false,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        token
      },
      message: "User created successfully"
    },
    {
      status: 200
    }
    );

  } catch (error) {
    console.error("Create Account Error:", error);
    return NextResponse.json({
      error: true,
      message: "Internal Server Error",
    },{ status: 500 });
  }
}


