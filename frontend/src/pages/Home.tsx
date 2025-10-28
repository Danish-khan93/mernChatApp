import { Grid } from "@mui/material";
import ChatRoom from "../component/ChatRoom";
import ChatSideBar from "../component/ChatSideBar";
import { useEffect } from "react";
import { socket } from "../socket";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../feature/store";
import { showActive } from "../feature/slices/contactListSlice";
// import { contactListAction } from "../feature/actions/contactList";

const Home = () => {
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    socket.on("connect", () => {
      console.log("user connect frontend", socket?.id);
    });

    // socket listen the emit event to user isactive or not

    socket.on("userActive_now", (activeData) => {
      console.log(activeData, "activeData");
      dispatch(showActive(activeData));
    });
  }, []);

  return (
    <Grid
      container
      sx={{
        height: "100vh",
      }}
    >
      <Grid
        size={{ md: 3 }}
        sx={{
          boxShadow: 1,
          // height: "100%",
        }}
      >
        <ChatSideBar />
      </Grid>
      <Grid size={{ md: 9 }}>
        <ChatRoom />
      </Grid>
    </Grid>
  );
};

export default Home;
