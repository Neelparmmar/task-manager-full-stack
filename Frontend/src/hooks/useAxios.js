import axios from "axios";

const useAxios = (baseURL = "http://localhost:3000/api") => {
  const token = localStorage.getItem("token");

  const axiosInstance = axios.create({
    baseURL,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  return axiosInstance;
};

export default useAxios;
