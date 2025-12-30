import React, { useEffect, useState } from 'react'
import useBlogStore from '../lib/store/useBlogStore'
import { Link } from 'react-router-dom'
function EventListingsPage() {
    let {allBlogs,blogs,loading} = useBlogStore()
    useEffect(()=>{
        allBlogs()
    },[allBlogs])

    console.log(blogs);
    


  return (
    <div className='min-h-screen container mx-auto mt-7'>
        {loading ? <p>Loading...</p> : 
        
        
            <>
<h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-10">
  Our Events
</h1>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                {blogs?.map((data)=>{
                return(
                   <div 
                        key={data._id} 
                        className="bg-white/90 p-6 rounded-3xl shadow-md hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 transition duration-500 border border-transparent hover:border-blue-200"
                        >
                        <h2 className="text-2xl font-bold mb-3 text-blue-800">{data?.name}</h2>
                        <p className="text-gray-700 mb-1">
                            <span className="font-semibold">Location:</span> {data?.location}
                        </p>
                        <p className="text-gray-700 mb-1">
                            <span className="font-semibold">Date:</span> {new Date(data?.date).toLocaleDateString()}
                        </p>
                        <p className="text-gray-800 mb-4">
                            <span className="font-semibold">Description:</span> {data?.description}
                        </p>
                        <Link to={`/eventsDetailse/${data._id}`} className="w-full p-5 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition font-semibold">
                            View Details
                        </Link>
                        
                    </div>

                )
            })}
            </div>
            </>
        
        
        }
    </div>
  )
}

export default EventListingsPage