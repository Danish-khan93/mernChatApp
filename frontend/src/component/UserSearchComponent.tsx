import { Box, IconButton, Paper, TextField } from "@mui/material";
import { useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import { getData } from "../utilies/axiosFunction";
import CustomText from "./CustomText";
import CustomButton from "./CustomButton";
import { useDispatch } from "react-redux";
import { addConatctInList } from "../feature/actions/contactList";
import type{ AppDispatch } from "../feature/store";
const UserSearchComponent = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [searchValue, setSearchValue] = useState<string>("");
  const [cardShow, setCardShow] = useState<boolean>(false);
  const [resData, setResData] = useState<any>([]);

  const handleSearch = async () => {
    try {
      const response = await getData(`search?value=${searchValue}`);
      console.log(response?.data?.data);
      setResData(response?.data?.data);
      setCardShow(true);
    } catch (error) {
      console.log(error);
    }
  };

  // handle add contact in add

  const handleAddContact = async (value: any) => {
    try {
      const data = { userId: value?.id };
      // const response = await postData(`addcontact`, data);
      dispatch(addConatctInList(data));
      // console.log(response);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Box
      sx={{
        margin: "10px 15px",
      }}
    >
      <TextField
        value={searchValue}
        onChange={(e) => {
          const value = e.target.value;
          setSearchValue(value);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
        size="small"
        slotProps={{
          input: {
            endAdornment: (
              <>
                <IconButton
                  onClick={() => {
                    console.log(searchValue);
                  }}
                >
                  <SearchIcon />
                </IconButton>
              </>
            ),
          },
        }}
        sx={{
          width: "100%",
        }}
      />
      <Paper
        sx={{
          display: cardShow ? "block" : "none",
          width: "100%",
          height: "auto",
          padding: "10px",
        }}
      >
        {resData && resData?.length > 0 ? (
          resData?.map((value: any, index: number) => {
            return (
              <Box
                key={index}
                sx={{
                  padding: "10px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderRadius: "12px",
                  "&:hover": {
                    backgroundColor: "#e8e8e8ff",
                  },
                }}
              >
                {/* <CustomText variant="h5">{"danish"}</CustomText> */}
                <CustomText variant="h5">{value?.firstName}</CustomText>
                <CustomButton
                  handleClick={() => {
                    handleAddContact(value);
                    console.log("here we call add contact api ");
                    setSearchValue("");
                    setCardShow(false);
                  }}
                  type="button"
                >
                  Add
                </CustomButton>
              </Box>
            );
          })
        ) : (
          <Box>
            <CustomText variant="h5">
              No such person is available in this app
            </CustomText>
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default UserSearchComponent;
