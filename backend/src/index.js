import express, { urlencoded } from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/user.routes.js";
import cors from "cors";
import { dbConnect } from "./db.js";
import protectedRoutes from "./routes/protected.routes.js";
import { Server } from "socket.io";
import http from "http";
import chatSocket from "./socket/socketEvent.js";
import chatRoutes from "./routes/chat.routes.js";
dbConnect();
dotenv.config();
const app = express();
const server = http.createServer(app);

// chatSocket(io);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use((req, res, next) => {
  res.set(
    "Cache-Control",
    "no-store, no-cache, must-revalidate, proxy-revalidate"
  );
  res.set("Pragma", "no-cache");
  res.set("Expires", "0");
  next();
});

app.use("/api", protectedRoutes);
app.use("/api", userRoutes);
app.use("/api", chatRoutes);

const io = new Server(
  server,

  {
    cors: {
      origin: ["http://localhost:5173"], // your frontend URL
      methods: ["GET", "POST"],
      credentials: true,
    },
  }
);
chatSocket(io);
server.listen(process?.env?.PORT, () => {
  console.log(`This app is running in port ${process?.env?.PORT} || 3000`);
});
