import authAxios from "./authAxios";


let getUser = async () => {
  try {
    let response = await authAxios.get("/getUser",{ withCredentials: true });
    return response;
  } catch (error) {
    console.error("Error fetching user:", error);
    throw error;
  }
};  

export { getUser }; 