import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div>
      <Navbar />

      <h1>Profile</h1>

      <p>Email: {user?.email}</p>
    </div>
  );
};

export default Profile;