import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/posts",
});

export const createPost = (formData) => {
  return API.post("/create", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const getPosts = () => {
  return API.get("/");
};
export const getUserPosts = (userId) => {
  return API.get(`/user/${userId}`);
};
export const likePost = (postId) => {
  return API.patch(`/like/${postId}`);
};