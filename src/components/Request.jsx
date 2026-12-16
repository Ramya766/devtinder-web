import axios from "axios";
import { BASE_URL } from "../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { addRequests, removeRequest } from "../utils/requestSlice";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const Requests = () => {
  const requests = useSelector((store) => store.requests);
  const dispatch = useDispatch();

  const reviewRequest = async (status, _id) => {
    try {
      await axios.post(
        BASE_URL + "/request/review/" + status + "/" + _id,
        {},
        { withCredentials: true }
      );
      dispatch(removeRequest(_id));
    } catch (err) {
      console.log(err);
    }
  };

  const fetchRequests = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/request/received", {
        withCredentials: true,
      });

      dispatch(addRequests(res.data.data));
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  if (!requests) return null;

  if (requests.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="text-center max-w-sm w-full space-y-4 bg-base-200 border border-base-300 rounded-2xl p-8 shadow-lg">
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
                d="M2.25 13.5h3.86a2.25 2.25 0 0 1 2.012 1.244l.256.512a2.25 2.25 0 0 0 2.013 1.244h3.218a2.25 2.25 0 0 0 2.013-1.244l.256-.512a2.25 2.25 0 0 1 2.013-1.244h3.859m-19.5.338V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 0 0-2.15-1.588H6.911a2.25 2.25 0 0 0-2.15 1.588L2.35 13.177a2.25 2.25 0 0 0-.1.661Z"
              />
            </svg>
          </div>
          <div className="space-y-1.5">
            <h1 className="text-lg font-semibold">No pending requests</h1>
            <p className="text-sm text-base-content/70">
              You&apos;re all caught up. Explore the feed to connect with more developers.
            </p>
          </div>
          <Link to="/" className="btn btn-primary btn-sm sm:btn-md">
            Go to Feed
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto w-full px-4 py-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Connection Requests
          </h1>
          <p className="text-sm text-base-content/70 mt-1">
            Developers interested in connecting with you.
          </p>
        </div>
        <span className="badge badge-primary badge-outline font-mono">
          {requests.length}
        </span>
      </div>

      <div className="space-y-4">
        {requests.map((request) => {
          const { _id, firstName, lastName, photoUrl, age, gender, about } =
            request.fromUserId;

          return (
            <div
              key={request._id || _id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-base-200 border border-base-300 shadow-sm"
            >
              <div className="flex items-start sm:items-center gap-4 min-w-0">
                <img
                  alt={`${firstName} ${lastName}`}
                  className="w-16 h-16 rounded-full object-cover shrink-0 ring-1 ring-base-300"
                  src={photoUrl}
                />
                <div className="min-w-0 space-y-1">
                  <h2 className="font-semibold text-lg leading-snug truncate">
                    {firstName + " " + lastName}
                  </h2>
                  {(age || gender) && (
                    <p className="text-xs text-base-content/65 capitalize">
                      {[age ? `${age} yrs` : null, gender]
                        .filter(Boolean)
                        .join(" • ")}
                    </p>
                  )}
                  {about && (
                    <p className="text-sm text-base-content/80 line-clamp-2">
                      {about}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  className="btn btn-outline btn-sm flex-1 sm:flex-none border-base-content/20 text-base-content/75 hover:bg-base-300 hover:border-base-content/40 hover:text-base-content"
                  onClick={() => reviewRequest("rejected", request._id)}
                >
                  Reject
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm flex-1 sm:flex-none"
                  onClick={() => reviewRequest("accepted", request._id)}
                >
                  Accept
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Requests;
