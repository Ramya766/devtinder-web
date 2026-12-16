import { useSelector } from 'react-redux'
import EditProfile from './EditProfile.jsx'

const Profile = () => {
  const user = useSelector((store)=> store.user);
  return (
    user && (
      <div className="flex-1 flex flex-col">
        <EditProfile user={user} />
      </div>
    )
  );
}

export default Profile