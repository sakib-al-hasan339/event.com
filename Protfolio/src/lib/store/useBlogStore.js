import { create } from 'zustand'
import { featchBlogs,getEventById,postEvent } from '../axiosApi'   
let useBlogStore = create((set) => ({
  blogs: [],
  loading: true,
    error: null,
  allBlogs: async ()=>{
    try {
        set({loading:true,error:null})
        let data = await featchBlogs()
        set({blogs:data})
        set({loading:false})
    } catch (error) {
        console.log(error);
        
    }
  },
  event : [],
  getEventDetails: async (id) => {
    try {
      set({ loading: true, error: null });
      let data = await getEventById(id);
      set({ event: data, loading: false });
    } catch (error) {
      set({ error: "Failed to fetch event details", loading: false });
    }
  },  

  // createEvent : async (eventData) => {
  //   try {
  //     set({ loading: true, error: null });
  //     let res = await postEvent(eventData);
    
  //     console.log(res);
      
  //     set({ loading: false , blogs : res.data.data});
  //     return res.data
  //   } catch (error) {
  //     console.log(error);
  //   }

  // }
createEvent: async (eventData) => {
  try {
    set({ loading: true, error: null });
    const res = await postEvent(eventData); // FormData পাঠানো
    set((state) => ({ blogs: [...state.blogs, res.data], loading: false }));
    return res.data;
  } catch (error) {
    console.error("Error posting event:", error);
    set({ loading: false, error: error.message });
    throw error;
  }
}






}));

export default useBlogStore;