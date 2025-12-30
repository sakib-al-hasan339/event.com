import { useContext } from "react";
import { AuthContext } from "../lib/context/AuthContext";
export  let useAuthContext = ()=>{
   let context = useContext(AuthContext);
   if(context === undefined){
    throw new Error("useAuthContext must be used within AuthProvider");
   }
   return context;  
}
