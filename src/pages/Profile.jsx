import { useEffect, useState } from "react";
import axios from "axios";
import { getUserPosts } from "../services/postServices";
import { followUser } from "../services/userServices"; // ✅ FIXED IMPORT
import { useParams } from "react-router-dom";

function Profile() {
  const { id } = useParams();
  const userData = JSON.parse(localStorage.getItem("user"));
  const [user, setUser] = useState(null);
  const [fullName, setFullName] = useState("");
  const [bio, setBio] = useState("");
  const [image, setImage] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const [isFollowing, setIsFollowing] = useState(false);

  // 🔥 Fetch user
  const fetchUser = async () => {
    try {
     const res = await axios.get(
    `http://localhost:5000/api/users/${id}`
    );

      setUser(res.data);
      setFullName(res.data.fullName);
      setBio(res.data.bio || "");

      // ✅ SAFE CHECK
      setIsFollowing(
        res.data.followers?.includes(userData.id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  // 🔥 Fetch posts
  const fetchUserPosts = async () => {
    try {
      const res = await getUserPosts(id);
      setUserPosts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // 🔥 FOLLOW FUNCTION (OUTSIDE)
  const handleFollow = async () => {
    try {
      const res = await followUser(user._id, userData.id);

      alert(res.data.message);

      fetchUser();
    } catch (error) {
      console.log(error);
    }
  };

  // 🔥 UPDATE PROFILE
  const handleUpdate = async () => {
    try {
      let profilePic = user.profilePic;

      if (image) {
        const formData = new FormData();

        formData.append("file", image);
        formData.append("upload_preset", "connectify");

        const res = await axios.post(
          "https://api.cloudinary.com/v1_1/dvaqsuefm/image/upload",
          formData
        );

        profilePic = res.data.secure_url;
      }

      const response = await axios.put(
        `http://localhost:5000/api/users/update/${user._id}`,
        {
          fullName,
          bio,
          profilePic,
        }
      );

      alert(response.data.message);

      fetchUser();
      setImage(null);

    } catch (error) {
      console.log(error);
      alert("Update failed");
    }
  };

  useEffect(() => {
    fetchUser();
    fetchUserPosts();
  }, []);

  if (!user) return <p className="text-white">Loading...</p>;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex justify-center items-center">

      <div className="bg-slate-900 p-8 rounded-3xl w-[400px] text-center">

        {/* Hidden File Input */}
        <input
          type="file"
          accept="image/*"
          id="profileImageInput"
          style={{ display: "none" }}
          onChange={(e) => setImage(e.target.files[0])}
        />

        {/* Clickable Image */}
        <div
          className="w-28 h-28 mx-auto rounded-full bg-purple-500 overflow-hidden mb-4 cursor-pointer hover:opacity-80"
          onClick={() =>
            document.getElementById("profileImageInput").click()
          }
        >
          {image ? (
            <img
              src={URL.createObjectURL(image)}
              alt="preview"
              className="w-full h-full object-cover"
            />
          ) : user.profilePic ? (
            <img
              src={user.profilePic}
              alt="profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl">
              👤
            </div>
          )}
        </div>

        <h2 className="text-2xl font-bold">
          {user.fullName}
        </h2>

        <p className="text-gray-400 mt-2">
          {user.bio || "No bio yet..."}
        </p>

        {/* Follow Button */}
        {user._id !== userData.id && (
  <button
    onClick={handleFollow}
    className="mt-3 px-5 py-2 rounded-lg bg-purple-600"
  >
    {isFollowing ? "Following" : "Follow"}
  </button>
)}

        {/* Edit */}
        <p className="mt-4 text-gray-400">Edit Profile</p>

        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="w-full p-3 mt-3 rounded-lg bg-slate-800"
        />

        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="w-full p-3 mt-3 rounded-lg bg-slate-800"
        />

        <button
          onClick={handleUpdate}
          className="mt-4 bg-purple-600 px-5 py-2 rounded-lg"
        >
          Update Profile
        </button>

        {/* Stats */}
        <div className="flex justify-around mt-6">
          <div>
            <h3 className="text-xl font-bold">
              {userPosts.length}
            </h3>
            <p className="text-gray-400 text-sm">Posts</p>
          </div>

          <div>
            <h3 className="text-xl font-bold">
              {user.followers?.length || 0}
            </h3>
            <p className="text-gray-400 text-sm">Followers</p>
          </div>

          <div>
            <h3 className="text-xl font-bold">
              {user.following?.length || 0}
            </h3>
            <p className="text-gray-400 text-sm">Following</p>
          </div>
        </div>

        {/* Posts */}
        <div className="mt-8 grid grid-cols-3 gap-3">
          {userPosts.map((post) => (
            <img
              key={post._id}
              src={post.image}
              alt="post"
              className="w-full h-28 object-cover rounded-lg"
            />
          ))}
        </div>

      </div>
    </div>
  );
}

export default Profile;