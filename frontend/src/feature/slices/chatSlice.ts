import { createSlice } from "@reduxjs/toolkit";
import { conversation } from "../actions/chatAction";
import { socket } from "../../socket";

export type Chat = {
  conversationId: string;
  sender: string;
  text: string;
  createdTime?: string;
  createdDate?: string;
  createdAt?: Date;
};

type SINGLECONVERSATION = {
  conversationId: string;
  participants: string[];
  chat: Partial<Chat>[];
};

type INITIALSTATE = {
  loading: boolean;
  conversations: string[];
  singleConversation: SINGLECONVERSATION | any;
  selectedUser: string;
  error: null | string;
};

const initialValues: INITIALSTATE = {
  loading: false,
  conversations: [],
  singleConversation: {},
  selectedUser: "",
  error: null,
};

const chatSlice = createSlice({
  initialState: initialValues,
  name: "chatSlice",
  extraReducers: (builder) => {
    builder.addCase(conversation.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(conversation.fulfilled, (state, { payload }) => {
      state.loading = false;
      const updateDate = payload?.data?.chat.map((value: Chat) => {
        console.log(value);
        const date = new Date(value?.createdAt ?? Date.now());
        console.log(date);
        const createdTime = date.toLocaleString("en-US", {
          hour: "numeric",
          minute: "numeric",
          hour12: true,
        });

        const createdDate = `${date.getDay()}`;
        return { ...value, createdTime, createdDate };
      });
      console.log(updateDate);

      state.singleConversation = {
        conversationId: payload?.data?._id,
        participants: payload?.data?.participants,
        chat: updateDate,
      };
      // console.log(payload, "payload");

      //  conversation id save in array form so we find indiviual id easily

      const find = state?.conversations.find((value) => {
        return value === payload?.data?._id;
      });
      // console.log(payload, find, "payload");
      // join room
      socket.emit("join_room", payload?.data?._id);
      if (!find) {
        state.conversations = [...state?.conversations, payload?.data?._id];
      }
    });
    builder.addCase(conversation.rejected, (state) => {
      state.error = "error";
    });
  },
  reducers: {
    chatStore: (state, { payload }) => {
      const chatDate = {
        ...payload,
        createdAt: payload?.createdAt
          ? new Date(payload.createdAt).toISOString()
          : null, // ✅ Make it a serializable string
        createdTime: new Date(payload?.createdAt).toLocaleString("en-US", {
          hour: "numeric",
          minute: "numeric",
          hour12: true,
        }),
      };

      state?.singleConversation?.chat?.push(chatDate);
    },
  },
});

export default chatSlice.reducer;
export const { chatStore } = chatSlice.actions;
