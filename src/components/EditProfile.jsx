import { useState } from "react";
import UserCard from "./UserCard.jsx";
import axios from "axios";
import { BASE_URL } from "../utils/constant.js";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const EditProfile = ({ user }) => {
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl);
  const [age, setAge] = useState(user.age || "");
  const [gender, setGender] = useState(user.gender || "");
  const [about, setAbout] = useState(user.about || "");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const dispatch = useDispatch();
  const [showToast, setShowToast] = useState(false);

  const saveProfile = async () => {
    //Clear Errors
    setError("");
    setIsSaving(true);
    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        {
          firstName,
          lastName,
          photoUrl,
          age,
          gender,
          about,
        },
        { withCredentials: true }
      );
      dispatch(addUser(res?.data?.data));
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 3000);
    } catch (err) {
      console.log(err);
      setError(err.response?.data || err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const errorMessage =
    typeof error === "string"
      ? error
      : error?.message || "Failed to update profile";

  return (
    <>
      <div className="max-w-5xl mx-auto w-full px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Edit Profile
          </h1>
          <p className="text-sm text-base-content/70 mt-1">
            Update your developer details and preview your card in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 card bg-base-200 border border-base-300 shadow-xl">
            <div className="card-body p-6 sm:p-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <fieldset className="fieldset p-0">
                  <legend className="fieldset-legend text-xs font-medium text-base-content/80">
                    First Name
                  </legend>
                  <input
                    type="text"
                    value={firstName}
                    className="input w-full"
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </fieldset>

                <fieldset className="fieldset p-0">
                  <legend className="fieldset-legend text-xs font-medium text-base-content/80">
                    Last Name
                  </legend>
                  <input
                    type="text"
                    value={lastName}
                    className="input w-full"
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </fieldset>
              </div>

              <fieldset className="fieldset p-0">
                <legend className="fieldset-legend text-xs font-medium text-base-content/80">
                  Photo URL
                </legend>
                <input
                  type="text"
                  value={photoUrl}
                  placeholder="https://..."
                  className="input w-full"
                  onChange={(e) => setPhotoUrl(e.target.value)}
                />
              </fieldset>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <fieldset className="fieldset p-0">
                  <legend className="fieldset-legend text-xs font-medium text-base-content/80">
                    Age
                  </legend>
                  <input
                    type="text"
                    value={age}
                    placeholder="25"
                    className="input w-full"
                    onChange={(e) => setAge(e.target.value)}
                  />
                </fieldset>

                <fieldset className="fieldset p-0">
                  <legend className="fieldset-legend text-xs font-medium text-base-content/80">
                    Gender
                  </legend>
                  <select
                    value={gender}
                    className="select w-full"
                    onChange={(e) => setGender(e.target.value)}
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </fieldset>
              </div>

              <fieldset className="fieldset p-0">
                <legend className="fieldset-legend text-xs font-medium text-base-content/80">
                  About
                </legend>
                <textarea
                  rows={3}
                  value={about}
                  placeholder="Tell other developers about your stack and what you're building..."
                  className="textarea w-full resize-y"
                  onChange={(e) => setAbout(e.target.value)}
                />
              </fieldset>

              {error && (
                <div role="alert" className="alert alert-error text-sm py-2.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 shrink-0 stroke-current"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>{errorMessage}</span>
                </div>
              )}

              {showToast && (
                <div role="status" className="alert alert-success text-sm py-2.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 shrink-0 stroke-current"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>Profile saved successfully.</span>
                </div>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  disabled={isSaving}
                  className="btn btn-primary w-full sm:w-auto min-w-36"
                  onClick={saveProfile}
                >
                  {isSaving && (
                    <span className="loading loading-spinner loading-sm" />
                  )}
                  {isSaving ? "Saving..." : "Save Profile"}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center gap-3 lg:sticky lg:top-24">
            <span className="text-xs font-mono uppercase tracking-wider text-base-content/50">
              Live Card Preview
            </span>
            <UserCard
              user={{ firstName, lastName, photoUrl, age, gender, about }}
              showActions={false}
            />
          </div>
        </div>
      </div>

      {showToast && (
        <div className="toast toast-top toast-center z-50">
          <div className="alert alert-success shadow-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 shrink-0 stroke-current"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>Profile saved successfully.</span>
          </div>
        </div>
      )}
    </>
  );
};
export default EditProfile;
