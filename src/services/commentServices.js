import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/comments",
});

export const createComment = (commentData) => {
  return API.post("/create", commentData);
};

export const getComments = (postId) => {
  return API.get(`/${postId}`);
};

export const deleteComment = (commentId) => {
  return API.delete(`/${commentId}`);
};