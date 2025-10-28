import { Message } from "../models/message.model.js";
import { User } from "../models/user.model.js";
import {
  userActiveShow,
  userInactiveShow,
} from "../services/chat/showUserActive.service.js";

export default function chatSocket(io) {
  io.on("connection", (socket) => {
    console.log("✅ User connected:", socket.id);

    // -------------------------------------------
    // 🔹 Mark user as active
    // -------------------------------------------
    socket.on("connectUser_active", async (data) => {
      await userActiveShow(data, socket, io);
    });

    // -------------------------------------------
    // 🔹 Mark user inactive manually (logout)
    // -------------------------------------------
    socket.on("user_inActive", async (data) => {
      await userInactiveShow(data, io);
    });

    // -------------------------------------------
    // 🔹 Join personal room
    // -------------------------------------------
    socket.on("join_room", (userId) => {
      socket.join(userId);
      console.log(`👥 User ${userId} joined their room`);
    });

    // -------------------------------------------
    // 🔹 Send & receive message
    // -------------------------------------------
    socket.on("send_message", async (data) => {
      const { senderId, receiverId, conversationId, text } = data;
      console.log("💬 Message:", {
        senderId,
        receiverId,
        conversationId,
        text,
      });

      try {
        // Save to DB
        await Message.create({
          conversationId,
          sender: senderId,
          text,
        });

        // Emit to conversation room (both sender & receiver if joined)
        io.to(conversationId).emit("receive_message", {
          conversationId,
          receiverId:receiverId,
          sender: senderId,
          text,
        });
      } catch (error) {
        console.error("Error saving message:", error);
      }
    });

    // -------------------------------------------
    // 🔹 Handle sms sending
    // -------------------------------------------


    
    // -------------------------------------------
    // 🔹 Handle sms sending
    // -------------------------------------------
    // -------------------------------------------
    // 🔹 Handle auto-disconnect
    // -------------------------------------------
    socket.on("disconnect", async () => {
      console.log("⚪ User disconnected:", socket.id);

      // Mark user inactive if connected before
      if (socket.userId) {
        try {
          const user = await User.findByIdAndUpdate(
            socket.userId,
            { isActive: false },
            { new: true }
          ).select("firstName lastName _id isActive");

          io.emit("userActive_now", user);
          console.log("🔴 User disconnected and set inactive:", user);
        } catch (error) {
          console.error("Error setting user inactive on disconnect:", error);
        }
      }
    });
  });
}
