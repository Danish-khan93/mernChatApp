import { Box } from "@mui/material";
import CustomText from "./CustomText";
import { useEffect, type FC } from "react";
import { socket } from "../socket";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../feature/store";
import { conversation } from "../feature/actions/chatAction";
import { showSelectedContact } from "../feature/slices/contactListSlice";
import { getItemFromLocal } from "../utilies/localstorageFunction";
type data = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  isActive: boolean;
};

type Props = { data: data };

const UserCard: FC<Props> = ({ data }) => {
  // console.log(data);
  const userDetail = getItemFromLocal("user");
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    socket.emit("connectUser_active", userDetail);
  }, []);

  return (
    <Box
      onClick={async () => {
        console.log("hello chat", data);
        const dataChat = { receiverId: data._id };
        dispatch(conversation(dataChat));
        dispatch(showSelectedContact(data?._id));

        socket.emit("join", data._id);
      }}
      component={"button"}
      sx={{
        border: "none",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        width: "100%",
        // margin: "10px",
        padding: "10px",
        borderRadius: "12px",
        backgroundColor: "#fff",
        "&:hover": {
          backgroundColor: "#e8e8e8ff",
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
        }}
      >
        <Box
          sx={{
            borderRadius: "50%",
            border: "1px solid black",
            width: "50px",
            height: "50px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          Img
        </Box>
        <Box
          sx={{
            position: "absolute",
            right: "0px",
            bottom: "0px",
            width: "15px",
            height: "15px",
            borderRadius: "50%",
            backgroundColor: data?.isActive ? "#b7f259ff" : "#7a7a7aff",
          }}
        ></Box>
      </Box>
      <Box
        sx={{
          width: "80%",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
          >
            <CustomText variant="body1">{data?.firstName}</CustomText>
            <CustomText variant="body1">last sms</CustomText>
          </Box>
          <Box>
            <CustomText variant="body1">time</CustomText>
          </Box>
        </Box>
        <Box></Box>
      </Box>
    </Box>
  );
};

export default UserCard;
