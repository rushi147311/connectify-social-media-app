import axios from "axios";

export const registerUser = async (userData) => {
  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/register",
      userData
    );

    return response;
  } catch (error) {
    console.log("Axios Error:", error);
    throw error;
  }
};

export const loginUser = async (userData) => {
  return axios.post(
    "http://localhost:5000/api/auth/login",
    userData
  );
};
export const followUser = (userId, currentUserId) => {
  return API.put(`/follow/${userId}`, {
    userId: currentUserId,
  });
};