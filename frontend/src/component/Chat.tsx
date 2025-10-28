import { Box } from "@mui/material";
import CustomText from "./CustomText";

const Chat = () => {
  return (
    <Box
      sx={{
        padding: "10px",
        backgroundColor: "#fff",
        borderRadius: "8px",
      }}
    >
      <CustomText variant="body2">hello</CustomText>
    </Box>
  );
};

export default Chat;
