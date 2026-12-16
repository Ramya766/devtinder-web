import { useEffect } from "react";
import { BASE_URL } from "../utils/constant.js";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionSlice.js";
import axios from "axios";
import { Link } from "react-router-dom";

const Connections = () => {
  const connections = useSelector((store) => store.connections);
  const dispatch = useDispatch();

  const fetchConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      dispatch(addConnections(res.data.data));
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  if (!connections) return null;

  if (connections.length === 0) {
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
                d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
              />
            </svg>
          </div>
          <div className="space-y-1.5">
            <h1 className="text-lg font-semibold">No connections yet</h1>
            <p className="text-sm text-base-content/70">
              Start exploring the feed to match and collaborate with other developers.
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
            Connections
          </h1>
          <p className="text-sm text-base-content/70 mt-1">
            Developers you&apos;ve matched with.
          </p>
        </div>
        <span className="badge badge-primary badge-outline font-mono">
          {connections.length}
        </span>
      </div>

      <div className="space-y-4">
        {connections.map((connection) => {
          const { _id, firstName, lastName, photoUrl, age, gender, about } =
            connection;

          return (
            <div
              key={_id}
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
              {/* <Link to={"/chat/" + _id}>
                <button className="btn btn-primary">Chat</button>
              </Link> */}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Connections;
