// import jwt from "jsonwebtoken";
// import dotenv from "dotenv";
// dotenv.config();
// export const varifyToken = (req, res, next) => {
//   const authHeader = req.headers["authorization"];
//   const token = authHeader.split(" ")[1];

//   if (!token) {
//     res.status(401).json({ message: "the user in unauthorized" });
//   }
//   const decode = jwt.verify(token, process.env.JWT_SECRET);
//   console.log(decode);

//   // const decoded = token;
//   req.user = token;

//   next();
// };

//old code

// new
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Authorization token missing" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded; // attach decoded payload { id, email, ... }
// console.log("user is pass from this ");

    next();
  } catch (err) {
    console.error("JWT Error:", err.message);
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};
