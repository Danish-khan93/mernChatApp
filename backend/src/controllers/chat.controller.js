// contact list for chat side bar

import { ContactList } from "../models/contact.model.js";
import { Conversation } from "../models/conversation.model.js";
import { Message } from "../models/message.model.js";
import { User } from "../models/user.model.js";
import { APIResponse } from "../utilies/apiResponse.js";

export const chatContact = async (req, res) => {
  try {
    // find the user id fisrt from the token
    const decoded = req.user;
    // console.log(decoded);

    // now find conatctList with user id
    const findContactList = await ContactList.findOne({ user: decoded._id })
      .populate("contactList", "firstName lastName email _id isActive")
      .populate("user", "firstName lastName email _id isActive");
    // console.log(findContactList, "findContactList");

    res
      .status(200)
      .json(new APIResponse(200, "User Contact list ", findContactList));
  } catch (error) {
    res.status(500).json({ message: "server Error" });
  }
};

// searchContact api
export const searchContact = async (req, res) => {
  try {
    const { value } = req?.query;
    console.log(value, "value");

    const users = await User.find({
      email: { $regex: value, $options: "i" },
    }).select("firstName lastName email");
    const apiResData = users.map((value) => {
      return {
        firstName: value?.firstName,
        lastName: value?.lastName,
        email: value?.email,
        id: value?._id,
      };
    });
    res.send(new APIResponse(200, "User Find Successfully", apiResData));
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "failed " });
  }
};

// adding contact in user list

export const addUserInContactList = async (req, res) => {
  try {
    const { userId } = req.body;
    const decoded = req.user;

    // find the owner chat contact
    const findContactChatUser = await ContactList.findOne({
      user: decoded?._id,
    });
    const ownerChatList = findContactChatUser.toObject();

    // the user which is want to add in contact list
    const findTheUserIsContactList = ownerChatList?.contactList.find(
      (value) => {
        return value.equals(userId);
      }
    );
    if (findTheUserIsContactList) {
      res
        .status(405)
        .json({ message: "this user is Already added in user list " });
    } else {
      const adding = await ContactList.findByIdAndUpdate(
        ownerChatList?._id,
        { $addToSet: { contactList: userId } },
        { new: true }
      )
        .populate("contactList", "firstName lastName email _id")
        .populate("user", "firstName lastName email _id");
      console.log(findTheUserIsContactList, "adding");
      const newContactToAdd = await User.findOne({
        _id: userId,
      }).select("firstName lastName email _id");

      res
        .status(200)
        .json(
          new APIResponse(
            200,
            "user Added Successfully in list",
            newContactToAdd
          )
        );
    }
  } catch (error) {
    res.status(500).json({ message: "server Error" });
  }
};

// ------ chating ------ //
//old chat

export const getorcreatechat = async (req, res) => {
  try {
    const { id } = req.params;
    const decoded = req.user;
    console.log(decoded, id);
    const senderId = decoded?._id;
    console.log(senderId, id);
    const findConversation = await Conversation.findOne({
      participants: {
        $all: [senderId, id],
      },
    });
    // console.log(findConversation);

    if (!findConversation) {
      const createChatConversation = await Conversation({
        participants: [senderId, id],
      }).save();

      res.status(200).json({ message: "successfull created Conversation " });
    } else {
      const findOldChat = await Message.find({
        conversationId: findConversation._id,
      }).select("sender text createdAt");

      res.status(200).json({
        status: 200,
        data: { ...findConversation.toObject(), chat: findOldChat },
        message: "old chat fetch",
      });
    }

    // res.status(200).json({ message: "successfull" });
  } catch (error) {
    res.status(500).json({ message: "server Error" });
  }
};

// ------ chating ------ //
