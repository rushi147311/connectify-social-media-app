import { useState, useEffect } from "react";
import {
  createPost,
  getPosts,
  likePost,
} from "../services/postServices";
import {
  createComment,
  getComments,
} from "../services/commentServices";
import { searchUsers } from "../services/userServices";

function Home() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [content, setContent] = useState("");
  const [posts, setPosts] = useState([]);
  const [image, setImage] = useState(null);
  const [comments, setComments] = useState({});
  const [commentText, setCommentText] = useState({});
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);

  // 🔥 FIXED fetchPosts
  const fetchPosts = async () => {
    try {
      const response = await getPosts();

      const filteredPosts = response.data.filter(
        (post) => post.userId !== user.id
      );

      setPosts(filteredPosts);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const handleCreatePost = async () => {
    if (!image) {
      alert("⚠️ Please select an image!");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("userId", user.id);
      formData.append("fullName", user.fullName);
      formData.append("content", content);
      formData.append("image", image);

      const response = await createPost(formData);

      alert(response.data.message);

      setContent("");
      setImage(null);

      fetchPosts();

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to create post");
    }
  };

  const handleLike = async (postId) => {
    try {
      await likePost(postId);
      fetchPosts();
    } catch (error) {
      console.log(error);
    }
  };

  const fetchComments = async (postId) => {
    try {
      const response = await getComments(postId);

      setComments((prev) => ({
        ...prev,
        [postId]: response.data,
      }));

    } catch (error) {
      console.log(error);
    }
  };

  const handleComment = async (postId) => {
    if (!commentText[postId]?.trim()) return;

    try {
      await createComment({
        postId,
        userId: user.id,
        fullName: user.fullName,
        comment: commentText[postId],
      });

      setCommentText((prev) => ({
        ...prev,
        [postId]: "",
      }));

      fetchComments(postId);

    } catch (error) {
      console.log(error);
    }
  };

  // 🔍 SEARCH
  const handleSearch = async (e) => {
    const value = e.target.value;
    setSearch(value);

    if (!value.trim()) {
      setUsers([]);
      return;
    }

    try {
      const res = await searchUsers(value);
      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-8 py-5 border-b border-gray-800">

        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          Connectify
        </h1>

        {/* 🔥 SEARCH + DROPDOWN */}
        <div className="flex items-center gap-4 relative">

          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={handleSearch}
            className="px-4 py-2 rounded-xl bg-slate-800 outline-none"
          />

          {users.length > 0 && (
            <div className="absolute top-12 left-0 bg-slate-800 rounded-xl w-64 p-3 shadow-lg z-50">
              {users.map((u) => (
                <div
                  key={u._id}
                  className="p-2 hover:bg-slate-700 cursor-pointer rounded"
                  onClick={() =>
                    (window.location.href = `/profile/${u._id}`)
                  }
                >
                  {u.fullName}
                </div>
              ))}
            </div>
          )}

          <button className="text-2xl">🔔</button>

          <button
            onClick={() => (window.location.href = "/profile")}
            className="text-2xl"
          >
            👤
          </button>

          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-xl bg-red-500"
          >
            Logout
          </button>

        </div>
      </nav>

      {/* MAIN */}
      <div className="max-w-3xl mx-auto mt-10">

        {/* CREATE POST */}
        <div className="bg-slate-900 rounded-3xl p-6 mb-8">

          <input
            type="text"
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-4 rounded-xl bg-slate-800"
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="mt-4"
          />

          <button
            onClick={handleCreatePost}
            className="mt-4 w-full py-3 bg-purple-600 rounded-xl"
          >
            Create Post 🚀
          </button>

        </div>

        {/* POSTS */}
        {posts.map((post) => (
          <div key={post._id} className="bg-slate-900 p-6 mb-6 rounded-3xl">

            <h3>{post.fullName}</h3>

            <p>{post.content}</p>

            {post.image && (
              <img
                src={post.image}
                alt=""
                className="w-full mt-4 rounded-xl"
              />
            )}

            <button onClick={() => handleLike(post._id)}>
              ❤️ {post.likes}
            </button>

            {/* COMMENTS */}
            <div className="mt-4">

              <input
                value={commentText[post._id] || ""}
                onChange={(e) =>
                  setCommentText((prev) => ({
                    ...prev,
                    [post._id]: e.target.value,
                  }))
                }
                placeholder="Write comment"
              />

              <button onClick={() => handleComment(post._id)}>
                Send
              </button>

              <button onClick={() => fetchComments(post._id)}>
                View Comments
              </button>

              {(comments[post._id] || []).map((c) => (
                <p key={c._id}>{c.comment}</p>
              ))}

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Home;