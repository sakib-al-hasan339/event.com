// import { helperFunction } from '../lib/helper/helper'
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../lib/store/useAuthStore';
export let privetRoute = ()=>{
    // let token = helperFunction()
    
    let { isAuthenticated,loading } = useAuthStore()
    console.log('check authticated ' + isAuthenticated);
    if(loading){
        <p>Loading...</p>
    }
   
    return isAuthenticated ? <Outlet/> : <Navigate to="/login" replace />
    
}


