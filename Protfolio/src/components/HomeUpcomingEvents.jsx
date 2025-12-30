import React from 'react'
const events = [
  { id: 1, name: "Music Concert", date: "2025-12-30", location: "Dhaka",image : 'https://i.ibb.co.com/3532w6PN/song.jpg' },
  { id: 2, name: "Tech Meetup", date: "2026-01-05", location: "Chittagong" ,image : 'https://i.ibb.co.com/xSXg972F/business-executives-using-laptop.jpg' },
  { id: 3, name: "Art Exhibition", date: "2026-01-12", location: "Khulna",image : 'https://i.ibb.co.com/BHRLvf2z/male-artist-showing-his-painting-female-client-interested-buying-some-artwork-from-exihibiton-art-ga.jpg'  },
];

function HomeUpcomingEvents() {
  return (
    <div>
        <section className="p-10 bg-gradient-to-br from-white to-gray-50 rounded-2xl container mx-auto mb-14.5">
           <h3 className="text-3xl font-extrabold text-gray-800 text-center pb-9">
            Upcoming Events
            <span
                className="
                block mx-auto mt-4
                h-1 w-24
                rounded-full
                bg-gradient-to-r from-blue-500 to-indigo-500
                "
            ></span>
            </h3>


            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
            <div
                key={event.id}
                className="
                group bg-white rounded-2xl
                overflow-hidden
                border border-gray-100
                shadow-md
                hover:shadow-2xl
                transition-all duration-300
                hover:-translate-y-1
                "
            >
                {/* Image */}
                <div className="relative h-71 w-full overflow-hidden">
                <img
                    src={event.image}   // event.image দিতে হবে
                    alt={event.name}
                    className="
                    h-full w-full object-cover
                    transition-transform duration-500
                    group-hover:scale-110
                    "
                />

                {/* Date badge */}
                <span className="
                    absolute top-4 right-4
                    bg-white/90 backdrop-blur
                    text-sm font-semibold
                    px-3 py-1 rounded-full
                    shadow
                ">
                    {event.date}
                </span>
                </div>

                {/* Content */}
                <div className="p-6">
                <h4 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition">
                    {event.name}
                </h4>

                <p className="text-gray-500 text-sm mb-4">
                    📍 {event.location}
                </p>

                <button
                    className="
                    w-full py-2 rounded-xl
                    bg-gradient-to-r from-blue-600 to-indigo-600
                    text-white font-semibold
                    transition-all duration-300
                    hover:opacity-90
                    hover:shadow-lg
                    "
                >
                    View Details
                </button>
                </div>
            </div>
            ))}
        </div>
</section>


    </div>
  )
}

export default HomeUpcomingEvents