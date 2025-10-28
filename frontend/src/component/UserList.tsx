import { Box } from "@mui/material";
import UserCard from "./UserCard";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { contactListAction } from "../feature/actions/contactList";
import type { AppDispatch, RootState } from "../feature/store";
const UserList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const contactList = useSelector((state: RootState) => {
    return state?.contactList;
  });
  // console.log(contactList);
  let flage = false;
  useEffect(() => {
    if (!flage) {
      flage = true;
      dispatch(contactListAction());
    }
  }, []);

  return (
    <Box
      sx={{
        width: "100%",
        padding: "10px 20px",
      }}
    >
      {contactList &&
        contactList?.contactList?.map(
          (value: {
            _id: string;
            firstName: string;
            lastName: string;
            email: string;
            isActive: boolean;
          }) => {
            return <UserCard key={value?._id} data={value} />;
          }
        )}
    </Box>
  );
};

export default UserList;
