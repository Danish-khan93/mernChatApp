import { Box, IconButton } from "@mui/material";
import CustomText from "./CustomText";
import SearchIcon from "@mui/icons-material/Search";
import MenuIcon from "@mui/icons-material/Menu";
import type { FC } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../feature/store";

type Props = {
  user: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  } | null;
};

const ChatTopBar: FC<Props> = ({ user }) => {
  const contactList = useSelector((state: RootState) => {
    return state?.contactList?.contactList || [];
  });
  // console.log(contactList);

  return (
    <Box
      sx={{
        width: "100%",
        padding: "15px",
        boxShadow: "1",
        backgroundColor: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <Box
          sx={{
            borderRadius: "50%",
            backgroundColor: "#ffeaeaff",
            border: "1px solid black",
            width: "50px",
            height: "50px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <CustomText variant="h5">
            {user?.firstName &&
              user?.lastName &&
              `${user?.firstName[0]} ${user?.lastName[0]}`.toUpperCase()}
          </CustomText>
        </Box>
        <Box>
          <CustomText variant="h5">
            {user
              ? user?.firstName
              : contactList?.length === 0
              ? null
              : contactList[0].firstName}
          </CustomText>
        </Box>
      </Box>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Box>
          <IconButton>
            <SearchIcon />
          </IconButton>
        </Box>
        <Box>
          <IconButton>
            <MenuIcon />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
};

export default ChatTopBar;
