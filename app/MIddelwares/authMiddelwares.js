import jwt from "jsonwebtoken";

export  function authenticateToken(request) {
  const authHeader = request.headers.get("authorization");

  if (!authHeader) return null;

  const token = authHeader.split(" ")[1];
  if (!token) return null;

  try {
    return jwt.verify(token, process.env.JWT_KEY);
  } catch {
    return null;
  }
}



// import { verify } from 'jsonwebtoken';
// import User from '../Schema/userModel';
// import { NextResponse } from "next/server";


// export default function authenticateToken  (req, res, next)  {
//   const authHeader = req.headers.authorization;

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return NextResponse.json({
//       error: true,
//       message: "Access denied. No token provided.",
//     },{ status: 401});
//   }

//   const token = authHeader.split(" ")[1];

//   verify(token, process.env.JWT_KEY, (err, user) => {
//     if (err) {
//       return NextResponse.json({
//         error: true,
//         message: "Invalid or expired token",
//       },{ status: 403});
//     }

//     req.user = user; // ✅ user = { id, isAdmin, email }
//     next();
//   });
// };

// export  function requireAdmin  (req, res, next)  {
//   if (!req.user.isAdmin) {
//     return NextResponse.json({
//       error: true,
//       message: "Access denied. Admin privileges required.",
//     },{ status: 403});
//   }
//   next();
// };
// // ✅ Allow only admin or the same user
// export  function  allowSelfOrAdmin(req, res, next){
//   const loggedInUser = req.user; // Extracted from token
//   console.log(loggedInUser);
//   const { userId } = req.params; // From route params

//   if (!loggedInUser || !userId ) {
//     return NextResponse.json({
//       error: true,
//       message: "Unauthorized",
//     },{ status: 401});
//   }

//   // ✅ Allow if admin
//   // if (loggedInUser.isAdmin) {
//   //   return next();
//   // }

//   // ✅ Allow if user is deleting/updating own account
//   if (loggedInUser.id === userId || req.user.isAdmin) {
//     return next();
//   }

//   return NextResponse.json({
//     error: true,
//     message: "You are not allowed to perform this action",
//   },{ status: 403});
// };




// // const jwt = require('jsonwebtoken');
// // const User = require('../models/user'); // Adjust path to your User model

// // // Main authentication middleware



// // const authenticateToken = async (req, res, next) => {
// //   try {
// //     const authHeader = req.headers["authorization"] || req.headers["Authorization"];
// //     if (!authHeader || !authHeader.startsWith("Bearer ")) {
// //       return res.status(401).json({
// //         error: true,
// //         message: "Access denied. No token provided.",
// //       });
// //     }

// //     const token = authHeader.split(" ")[1];
// //     const decoded = jwt.verify(token, process.env.JWT_KEY); // ✅ same secret key

// //     req.user = decoded; // ✅ { id, isAdmin, email }
// //     next();
// //   } catch (error) {
// //     console.error("Auth middleware error:", error.message);

// //     if (error.name === "TokenExpiredError") {
// //       return res.status(401).json({ error: true, message: "Token expired. Please login again." });
// //     }

// //     if (error.name === "JsonWebTokenError") {
// //       return res.status(401).json({ error: true, message: "Invalid token." });
// //     }

// //     return res.status(500).json({ error: true, message: "Authentication failed." });
// //   }
// // };

// // // ✅ This middleware ensures only admins can proceed
// // const requireAdmin = (req, res, next) => {
// //   const user = req.user;

// //   console.log("Decoded user from token:", user);

// //   if (!user || !user.isAdmin) {
// //     return res.status(403).json({
// //       error: true,
// //       message: "Access denied. Admin privileges required.",
// //     });
// //   }

// //   next();
// // };

// // // Optional: Optional auth (doesn't block if no token, but adds user if token exists)
// // const optionalAuth = async (req, res, next) => {
// //   try {
// //     const authHeader = req.headers['authorization'] || req.headers['Authorization'];
    
// //     if (authHeader && authHeader.startsWith('Bearer ')) {
// //       const token = authHeader.split(' ')[1];
// //       const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
// //       const user = await User.findById(decoded.userId || decoded.id);
      
// //       if (user) {
// //         req.user = {
// //           id: user._id,
// //           userId: user._id,
// //           email: user.email,
// //           name: user.name,
// //           isAdmin: user.isAdmin
// //         };
// //       }
// //     }
// //     next();
// //   } catch (error) {
// //     // Continue without authentication if token is invalid
// //     next();
// //   }
// // };

// // module.exports = {
// //   authenticateToken,
// //   requireAdmin,
// //   optionalAuth
// // };