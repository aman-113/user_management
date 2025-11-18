import axios from "axios";


// json placeholder api 
const API_URL = "https://jsonplaceholder.typicode.com/users";


// Api forFetch aal user 
export const fetchUsers = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (error) {
    throw new Error("Failed to fetch users");
  }
};

// Api for fetch user by id 
export const fetchUser = async (id) => {
  try {
    const res = await axios.get(`${API_URL}/${id}`);
    return res.data;
  } catch (error) {
    throw new Error("Failed to fetch user details");
  }
};

// api for create new user 
export const createUser = async (data) => {
  try {
    const res = await axios.post(API_URL, data);
    return res.data;
  } catch (error) {
    throw new Error("User creation failed");
  }
};

//api for update user by id 
export const updateUser = async (id, data) => {
  try {
    const res = await axios.put(`${API_URL}/${id}`, data);
    return res.data;
  } catch (error) {
    throw new Error("Update failed");
  }
};

// api for delete user by id 
export const deleteUser = async (id) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    return true;
  } catch (error) {
    throw new Error("Delete failed");
  }
};
