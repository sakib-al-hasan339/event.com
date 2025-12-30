// HomePage.jsx
import React from "react";
import HomeCategories from "../components/HomeCategories";
import HomeUpcomingEvents from "../components/HomeUpcomingEvents";



const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col">

      {/* Banner */}
      <section className="shadow-md bg-gradient-to-r from-blue-700 via-purple-700 to-indigo-700 p-10 text-center container mx-auto mt-10  text-white rounded-2xl mb-[50px]">
        <h2 className="text-4xl font-bold mb-2">Discover Local Events Near You!</h2>
        <p className="text-lg text-gray-100">Find, save, and join amazing events in your city.</p>
        <button className="mt-7 px-8 py-3 bg-white text-blue-700 font-semibold rounded-full shadow-lg hover:bg-gray-100 transition cursor-pointer">
          Explore Events
        </button>
      </section>

      {/* Upcoming Events */}
        <HomeUpcomingEvents/>
      {/* Categories */}
      <HomeCategories/>

    </div>
  );
};

export default HomePage;
