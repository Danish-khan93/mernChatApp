import { Box } from "@mui/material";
import UserSearchComponent from "./UserSearchComponent";
import CustomButton from "./CustomButton";
import {
  getItemFromLocal,
  removeItemsFromLocal,
} from "../utilies/localstorageFunction";
import { useNavigate } from "react-router-dom";
import UserList from "./UserList";
import { socket } from "../socket";
const ChatSideBar = () => {
  const userDetail = getItemFromLocal("user");
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        padding: "10px",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <UserSearchComponent />
      <Box
        sx={{
          height: "100%",
          marginY:"10px",
          width: "100%",
          overflowY: "auto",
        }}
      >
        <UserList />
      </Box>

      <Box>
        <CustomButton
          type={"button"}
          handleClick={() => {
            socket.emit("user_inActive", userDetail);
            removeItemsFromLocal();
            navigate("/");
          }}
        >
          Log Out
        </CustomButton>
      </Box>
    </Box>
  );
};

export default ChatSideBar;
