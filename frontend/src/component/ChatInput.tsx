import { Box, IconButton, TextField } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { useState } from "react";
import { socket } from "../socket";
import { getItemFromLocal } from "../utilies/localstorageFunction";
import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../feature/store";
import { chatStore } from "../feature/slices/chatSlice";
// type Props = {
//   setMessage: React.Dispatch<React.SetStateAction<string[]>>;
// };
// current date
const ChatInput = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [singalMessage, setSingalMessage] = useState<string>("");

  const userDetails = getItemFromLocal("user");

  // conversation id

  const conversationDetails = useSelector((state: RootState) => {
    // return state?.chat?.conversations?.findConversation;
    return state?.chat?.singleConversation;
  });
  const date = new Date();
  console.log(conversationDetails, "conversationDetails");
  const conversationId =
    conversationDetails && conversationDetails?.conversationId;

  const receiverId = conversationDetails
    ? conversationDetails?.participants?.find((value: string) => {
        return value !== userDetails?._id;
      })
    : "";
  console.log(receiverId, "receverId");

  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        display: "flex",
        padding: "10px",
        boxShadow: "1",
      }}
    >
      <TextField
        size="small"
        fullWidth
        value={singalMessage}
        placeholder="start chat"
        onChange={(e) => {
          const value = e?.target?.value;
          console.log(value);
          setSingalMessage(value);
        }}
      />
      <IconButton
        onClick={() => {
          conversationDetails &&
            socket.emit("send_message", {
              conversationId,
              receiverId: receiverId,
              senderId: userDetails?._id,
              text: singalMessage,
            });

          const chatData = {
            conversationId,
            receiverId: receiverId,
            sender: userDetails?._id,
            text: singalMessage,
            createdAt: date.toISOString(),
          };
          dispatch(chatStore(chatData));
          setSingalMessage("");
        }}
      >
        <SendIcon />
      </IconButton>
    </Box>
  );
};

export default ChatInput;
