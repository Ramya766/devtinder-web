import axios from "axios";
import { BASE_URL } from "../utils/constant";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../utils/feedSlice";

const UserCard = ({ user, showActions = true }) => {
  const { _id, firstName, lastName, photoUrl, age, gender, about } = user;
  const dispatch = useDispatch();

  const handleSendRequest = async (status, userId) => {
    try {
      await axios.post(
        BASE_URL + "/request/send/" + status + "/" + userId,
        {},
        { withCredentials: true }
      );
      dispatch(removeUserFromFeed(userId));
    } catch (err) {
      console.log(err);
    }
  };

  const fullName = [firstName, lastName].filter(Boolean).join(" ") || "Developer";

  return (
    <div className="card w-full max-w-sm bg-base-200 border border-base-300 shadow-xl overflow-hidden">
      <figure className="h-56 sm:h-64 w-full bg-base-300 overflow-hidden">
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={fullName}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-base-content/30">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="w-16 h-16"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
              />
            </svg>
          </div>
        )}
      </figure>

      <div className="card-body p-5 gap-3">
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight leading-snug">
            {fullName}
          </h2>
          {(age || gender) && (
            <div className="flex flex-wrap items-center gap-2 text-sm text-base-content/70">
              {age && <span>{age} yrs</span>}
              {age && gender && <span className="text-base-content/30">•</span>}
              {gender && <span className="capitalize">{gender}</span>}
            </div>
          )}
        </div>

        <p className="text-sm text-base-content/80 leading-relaxed line-clamp-3 min-h-[2.5rem]">
          {about || "No bio added yet."}
        </p>

        {showActions && (
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              className="btn btn-outline border-base-content/20 text-base-content/75 hover:bg-base-300 hover:border-base-content/40 hover:text-base-content"
              onClick={() => handleSendRequest("ignored", _id)}
            >
              Ignore
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => handleSendRequest("intrested", _id)}
            >
              Interested
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserCard;
