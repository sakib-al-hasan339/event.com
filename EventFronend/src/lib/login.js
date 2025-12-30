
import authAxios from "./authAxios";


let loginUser = async (credentials) => {
  try {
    let response = await authAxios.post("/login", credentials,{ withCredentials: true });
    return response;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};  

let logoutUser = async () => {
  try {
    let response = await authAxios.post("/logout", {}, { withCredentials: true });
    return response;
  } catch (error) {
    console.error("Error logging out:", error);
    throw error;
  }
};

export { loginUser,logoutUser } ;
