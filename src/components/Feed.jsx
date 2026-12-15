import React from "react";
import { useEffect } from "react";
import UserCard from "./UserCard.jsx";
import axios from "axios";
import { BASE_URL } from "../utils/constant.js";
import { addFeed } from "../utils/feedSlice.js";
import { useDispatch, useSelector } from "react-redux";

const Feed = () => {
  const feed = useSelector((store) => store.feed); //to get the feed rom store or subscribe to the store
  const dispatch = useDispatch();

  const getFeed = async () => {
    if (feed) return;
    try {
      const res = await axios.get(BASE_URL + "/feed", {
        withCredentials: true,
      });
      dispatch(addFeed( res.data.data));
    } catch (err) {
      console.log(err);
    }
  };
  //as sooon as the page loads i call the getfeed

  useEffect(() => {
    getFeed();
  }, []);

  return (
    feed && (
      <div className="flex justify-center items-center my-10">
        <UserCard user={feed[0]} />
      </div>
    )
  );
};

export default Feed;
