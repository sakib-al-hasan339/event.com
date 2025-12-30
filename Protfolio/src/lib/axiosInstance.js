import axios from "axios";

let axiosInstance = axios.create({
  baseURL: "http://localhost:8010/api/event/",
  withCredentials: true, 
});

// প্রতিটি request এ token attach হবে
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`; // ঠিক আছে
    }
    return config;
  },
  (error) => Promise.reject(error)
);


export default axiosInstance;