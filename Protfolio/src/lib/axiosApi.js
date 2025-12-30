import axiosInstance from "./axiosInstance";

let featchBlogs = async () => {
  try {
    let response = await axiosInstance.get("/");
    return response.data.events;
  } catch (error) {
    console.error("Error fetching blogs:", error);
    throw error;
  }
};


let getEventById = async (id) => {
  try {
    let response = await axiosInstance.get(`/${id}`);
    return response.data.event;
  } catch (error) {
    console.error("Error fetching event by ID:", error);
    throw error;
  }
};  

let postEvent = async (eventData) => {
  try {
    let response = await axiosInstance.post("/", eventData);
    return response
  } catch (error) {
    console.error("Error posting event:", error);
    throw error;
  }
};

export { featchBlogs,getEventById ,postEvent };



