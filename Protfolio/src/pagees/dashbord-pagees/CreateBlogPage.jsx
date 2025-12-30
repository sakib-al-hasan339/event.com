import React from 'react'
import { useForm } from "react-hook-form"
import  useBlogStore from '../../lib/store/useBlogStore'
function CreateBlogPage() {


  let { createEvent } =useBlogStore()

    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

    // const onSubmit = async (data) => {
      
      
    //    let fromData = new FormData()
    //   fromData.append('data',JSON.stringify(data))
    //  let res = await createEvent(fromData)
    //  console.log(res);
     
    // }

const onSubmit = async (data) => {
  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("location", data.location);
  formData.append("description", data.description);

  // Debug
  for (let [key, value] of formData.entries()) {
    console.log(key, value);
  }

  try {
    const res = await createEvent(formData);
    console.log("Event created:", res);
  } catch (err) {
    console.error(err);
  }
};


    
   
  return (
    <div >
          <div className="p-6 ">
      {/* Page Title */}
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        Create Event
      </h2>

      {/* Form Card */}
      <div className="bg-white rounded-xl shadow p-6 container mx-auto">
        <form onSubmit={handleSubmit(onSubmit)}  className="space-y-5">
          
          {/* Blog Name */}
          <div>
            <label className="block text-sm font-semibold mb-1 text-gray-700">
              Event Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter blog name"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" {...register("name")}
              required
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-semibold mb-1 text-gray-700">
              Location
            </label>
            <input
              type="text"
              name="location"
              placeholder="Enter location"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" {...register("location")}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold mb-1 text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              rows="5"
              placeholder="Write blog description..."
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none" {...register("description")}
            ></textarea>
          </div>
          {/* <div>

            <input
              type="file"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" {...register("img")}
            />
          </div> */}
          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              type="submit"
              className="bg-blue-600 cursor-pointer text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Publish Event
            </button>

            <button
              type="reset"
              
              className="border px-6 py-2 rounded-lg font-semibold text-gray-600 hover:bg-gray-100 transition"
            >
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  )
}

export default CreateBlogPage