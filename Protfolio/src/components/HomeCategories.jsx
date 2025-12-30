import React from 'react'

function HomeCategories() {
const categories = ["Music", "Sports", "Tech", "Art", "Food", "Networking"];

  return (
    <div>
        <section className="bg-gradient-to-br from-gray-50 to-gray-100 p-10 rounded-2xl">
  <h3 className="text-3xl font-extrabold mb-8 text-gray-800">
    Browse by Category
  </h3>

  <div className="flex flex-wrap gap-5">
    {categories.map((cat, index) => (
      <span
        key={index}
        className="
          group relative px-6 py-2
          rounded-full
          bg-white
          text-gray-700
          font-medium
          shadow-md
          cursor-pointer
          transition-all duration-300
          hover:-translate-y-1
          hover:shadow-xl 
          border border-blue-700
        " 
      >
        {/* Gradient hover effect */}
        <span className="
          absolute inset-0 rounded-full
          bg-gradient-to-r from-blue-500 to-indigo-500
          opacity-0 group-hover:opacity-100
          transition-opacity duration-300
        "></span>

        {/* Text */}
        <span className="relative z-10 group-hover:text-white">
          {cat}
        </span>
      </span>
    ))}
  </div>
</section>

    </div>
  )
}

export default HomeCategories