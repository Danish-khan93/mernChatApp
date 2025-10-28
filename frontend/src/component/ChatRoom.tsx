import { Box } from "@mui/material";
import CustomText from "./CustomText";
import ChatTopBar from "./ChatTopBar";
import ChatInput from "./ChatInput";
import { useEffect } from "react";
import { socket } from "../socket";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../feature/store";
import { getItemFromLocal } from "../utilies/localstorageFunction";
import type { Chat } from "../feature/slices/chatSlice";
// import { chatStore } from "../feature/slices/chatSlice";
const ChatRoom = () => {
  const dispatch = useDispatch<AppDispatch>();
  // active user datails
  const userDetail = getItemFromLocal("user");
  const activeUser = useSelector((state: RootState) => {
    return state?.contactList?.selectedContact;
  });

  // old chat from db and redux
  const chat = useSelector((state: RootState) => {
    return state?.chat?.singleConversation?.chat;
  });
  // console.log(chat?.findOldChat);

  useEffect(() => {
    socket.on("receive_message", (data) => {
      console.log(data, "receive_message");
    });
  }, [dispatch]);
  return (
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {activeUser && <ChatTopBar user={activeUser} />}
      <Box
        sx={{
          flex: 1,
          overflowY: "auto", // enables scroll
          px: 2,
          py: 1,
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        <>
          {chat && chat?.length > 0 ? (
            <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {chat?.map((value: Chat, index: number) => {
                return (
                  <Box
                    key={index}
                    sx={{
                      alignSelf:
                        value?.sender === userDetail?._id
                          ? "flex-start"
                          : "flex-end",

                      width: "20%",
                      backgroundColor: "#e3f9bfff",
                      padding: "10px 5px",
                      borderRadius: "10px",
                    }}
                  >
                    <CustomText variant="body1">{value?.text}</CustomText>
                    <CustomText variant="body1">
                      {value?.createdTime}
                    </CustomText>
                  </Box>
                );
              })}
            </Box>
          ) : (
            <Box
              sx={{
                flex: 1,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "text.secondary",
              }}
            >
              <CustomText variant="h5">Let’s start the chat</CustomText>
            </Box>
          )}
        </>
      </Box>
      <ChatInput />
    </Box>
  );
};

export default ChatRoom;
