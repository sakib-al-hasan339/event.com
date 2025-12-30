
import { useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { getUser } from "../getUser";
import { loginUser, logoutUser } from "../login";
import authAxios from "../authAxios";
export let AuthProvider = ({children})=>{
    // let [token, setToken] = useState(null);
    let [isAuthenticated, setIsAuthenticated] = useState(null);
    let [loading,setLoading] = useState(true)
    // let fetchUser = async ()=>{
    //     try {
    //        let res = await getUser()
    //        console.log(res);
           
    //        setToken(res.data.user)
    //     } catch (error) {
    //        setToken(null)

    //         console.log(error.message);
            
    //     }
    // }

    useEffect(()=>{
        let isMounted = true
        let checkAuth  = async()=>{
            try {
                await authAxios.get('/getUser');
                if(isMounted) setIsAuthenticated(true)
            } catch {
                if(isMounted) setIsAuthenticated(false)
                
            }finally{
                if(isMounted) setLoading(false)

            }
        }

        checkAuth()

        return ()=>{
            isMounted = false
        }

    },[])

    let login = async({email,password})=>{
        await authAxios.post('/login',{email,password})
        setIsAuthenticated(true);
    }

    let logout = async()=>{
        await authAxios.post('/logout')
        setIsAuthenticated(false);
    }

    let value = {
        isAuthenticated,
         login,
         logout,
         loading,
        };
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}           





