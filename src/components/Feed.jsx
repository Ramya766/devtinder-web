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
      dispatch(addFeed(res.data.data));
    } catch (err) {
      console.log(err);
    }
  };
  //as sooon as the page loads i call the getfeed

  useEffect(() => {
    getFeed();
  }, []);

  if (!feed) return null;

  if (feed.length <= 0)
    return (
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="text-center max-w-sm space-y-3 bg-base-200 border border-base-300 rounded-2xl p-8 shadow-lg">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/15 text-primary mx-auto">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z"
              />
            </svg>
          </div>
          <h1 className="text-lg font-semibold">No more developers in feed</h1>
          <p className="text-sm text-base-content/70">
            You&apos;ve caught up with everyone nearby. Check back later for new profiles.
          </p>
        </div>
      </div>
    );

  return (
    feed && (
      <div className="flex-1 flex items-center justify-center px-4 py-4 sm:py-6">
        <UserCard user={feed[0]} />
      </div>
    )
  );
};

export default Feed;
