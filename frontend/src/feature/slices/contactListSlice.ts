import { createSlice } from "@reduxjs/toolkit";
import { addConatctInList, contactListAction } from "../actions/contactList";
import { toast } from "react-toastify";

interface IUser {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  isActive: boolean;
}

interface IContactListState {
  owner: IUser | null;
  contactList: IUser[];
  loading: boolean;
  selectedContact: IUser | null;
  error: string | null;
}

const initialValues: IContactListState = {
  owner: null,
  contactList: [],
  selectedContact: null,
  loading: false,
  error: null,
};

const contactSlice = createSlice({
  name: "contactList",
  initialState: initialValues,
  reducers: {
    showSelectedContact: (state, action) => {
      // console.log(action?.payload, "contactSliceAction");
      const findActiveUser = state?.contactList?.find((value) => {
        return value?._id === action?.payload;
      });
      state.selectedContact = findActiveUser ?? null;
    },
    showActive: (state, action) => {
      console.log(action?.payload);

      const { _id, isActive } = action.payload;
      const userIndex = state.contactList.findIndex((u) => u._id === _id);
      console.log(userIndex);

      if (userIndex !== -1) {
        state.contactList[userIndex].isActive = isActive;
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(contactListAction.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(contactListAction.fulfilled, (state, action) => {
      // console.log(action);
      state.loading = false;
      state.owner = action?.payload?.user;
      state.contactList = action?.payload?.contactList;
    });
    builder.addCase(contactListAction.rejected, (state) => {
      state.error = null;
    });
    //  adding contact
    builder.addCase(addConatctInList.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(addConatctInList.fulfilled, (state, { payload }) => {
      state.loading = false;
      // console.log(payload, "payloadpayloadpayload");

      if (!payload) {
        toast.error("This user is already in your contact");
      } else {
        const findUserInList = state.contactList.find((value) => {
          return value?._id === payload?._id;
        });
        if (!findUserInList) {
          state.contactList.push(payload);
        }
      }
    });
    builder.addCase(addConatctInList.rejected, (state) => {
      state.error = null;
    });
  },
});

export default contactSlice.reducer;
export const { showSelectedContact, showActive } = contactSlice.actions;
