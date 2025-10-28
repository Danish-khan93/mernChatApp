import { User } from "../../models/user.model.js";

export const userActiveShow = async (data, socket, io) => {
  try {
    const activeUser = await User.findByIdAndUpdate(
      data?._id,
      { isActive: true },
      { new: true }
    ).select("firstName lastName _id isActive");

    console.log("🟢 User is now active:", activeUser);

    // Store userId on socket for later use
    socket.userId = activeUser._id;

    // Notify all clients that this user is active
    io.emit("userActive_now", activeUser);
  } catch (error) {
    console.error("Error marking user active:", error);
  }
};

// user in active
export const userInactiveShow = async (data, io) => {
  try {
    console.log(data, "🔴 user_inActive");

    const inActiveUser = await User.findByIdAndUpdate(
      data?._id,
      { isActive: false },
      { new: true }
    ).select("firstName lastName _id isActive");

    console.log("🔴 User is now inactive:", inActiveUser);

    // Broadcast to others that user went offline
    io.emit("userActive_now", inActiveUser);
  } catch (error) {
    console.error("Error marking user inactive:", error);
  }
};
