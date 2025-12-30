
import { create } from 'zustand';
import authAxios from '../authAxios';
let useAuthStore = create((set) => ({
    token: localStorage.getItem('token') || null,
    isAuthenticated:!!localStorage.getItem('token'),
  loading: false,
  login : async(data)=>{
    set({loading:true});    
    try {
        let res = await authAxios.post('/login',data);
        let { token } = res.data;
        localStorage.setItem('token',token);
        set({
            token,
            loading:false,
            isAuthenticated:true
        });
        return res.data.success; 
    
        
    } catch (error) {
        set({loading:false});
        console.log(error.message);
        throw error;
    }
  },
  logout : async()=>{
    try {
       let res = await authAxios.post('/logout');    
       return res.data.success;
    }finally{
        localStorage.removeItem('token');
        set({
            token:null,
            isAuthenticated:false
        }); 
    }
  }

}));

export { useAuthStore };            