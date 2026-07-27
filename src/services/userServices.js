import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/users",
});

export const followUser = (userId, currentUserId) => {
  return API.put(`/follow/${userId}`, {
    userId: currentUserId,
  });
};
export const searchUsers = (key) => {
  return API.get(`/search/${key}`);
};