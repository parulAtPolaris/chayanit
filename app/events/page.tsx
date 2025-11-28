import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaCheckCircle } from 'react-icons/fa';

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  venue: string;
  location: string;
  description?: string;
  isUpcoming: boolean;
}

// Events data
const allEvents: Event[] = [
  {
    id: 1,
    title: 'Sammohan 2025',
    date: 'September 27, 2025',
    time: '3:00 PM',
    venue: 'Different Art Centre',
    location: 'Thiruvananthapuram, Kerala',
    description: 'National-level showcase for People with Disabilities. Join us for an inspiring performance!',
    isUpcoming: true,
  },
  {
    id: 2,
    title: 'International Purple Fest',
    date: 'October 2025',
    time: 'TBA',
    venue: 'Goa',
    location: 'Goa, India',
    description: 'CHAYANIT will be performing at the International Purple Fest in Goa. Details coming soon!',
    isUpcoming: true,
  },
  {
    id: 3,
    title: 'Delhi NCR Concert',
    date: 'October 2025',
    time: 'TBA',
    venue: 'TBA',
    location: 'Delhi NCR, India',
    description: 'A special concert in our home city. More details to be announced soon.',
    isUpcoming: true,
  },
  {
    id: 4,
    title: 'Varunika Naval Auditorium Performance',
    date: 'May 2025',
    time: '7:00 PM',
    venue: 'Varunika Naval Auditorium',
    location: 'New Delhi, India',
    description: 'Performance in partnership with the Indian Navy. A memorable evening of music and celebration.',
    isUpcoming: false,
  },
  {
    id: 5,
    title: 'Stein Auditorium Concert',
    date: 'May 2025',
    time: '7:30 PM',
    venue: 'Stein Auditorium, India Habitat Centre',
    location: 'New Delhi, India',
    description: 'A prestigious performance at one of Delhi&apos;s most renowned cultural venues.',
    isUpcoming: false,
  },
  {
    id: 6,
    title: 'Travancore Palace Performance',
    date: 'May 2025',
    time: '8:00 PM',
    venue: 'Travancore Palace',
    location: 'New Delhi, India',
    description: 'One of our early performances at this historic venue in the heart of Delhi.',
    isUpcoming: false,
  },
];

export default function EventsPage() {
  const upcomingEvents = allEvents.filter(event => event.isUpcoming);
  const pastEvents = allEvents.filter(event => !event.isUpcoming);

  return (
    <div className="min-h-screen py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 text-primary-600">Events</h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Join us for our upcoming performances or relive memories from past shows.
          </p>
        </div>

        {/* Upcoming Events */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-primary-600 flex items-center gap-3">
            <FaCalendarAlt />
            Upcoming Events
          </h2>
          {upcomingEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded-lg overflow-hidden border border-primary-500/50 hover:border-primary-500 transition-all hover:shadow-lg shadow-md"
                >
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="bg-primary-500 text-white text-xs font-semibold px-2 py-1 rounded">
                        UPCOMING
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{event.title}</h3>
                    {event.description && (
                      <p className="text-gray-700 mb-4">{event.description}</p>
                    )}
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-gray-700">
                        <FaCalendarAlt className="text-primary-500" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-700">
                        <FaClock className="text-primary-500" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-700">
                        <FaMapMarkerAlt className="text-primary-500" />
                        <div>
                          <div className="font-medium">{event.venue}</div>
                          <div className="text-sm text-gray-600">{event.location}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-orange-50 rounded-lg border border-orange-200">
              <p className="text-gray-600 text-lg">No upcoming events scheduled. Check back soon!</p>
            </div>
          )}
        </section>

        {/* Past Events */}
        <section>
          <h2 className="text-3xl font-bold mb-8 text-gray-700 flex items-center gap-3">
            <FaCheckCircle />
            Past Events
          </h2>
          {pastEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastEvents.map((event) => (
                <div
                  key={event.id}
                  className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 hover:border-gray-300 transition-all"
                >
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="bg-gray-400 text-white text-xs font-semibold px-2 py-1 rounded">
                        PAST EVENT
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">{event.title}</h3>
                    {event.description && (
                      <p className="text-gray-600 mb-4">{event.description}</p>
                    )}
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-gray-600">
                        <FaCalendarAlt className="text-gray-400" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <FaClock className="text-gray-400" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <FaMapMarkerAlt className="text-gray-400" />
                        <div>
                          <div className="font-medium">{event.venue}</div>
                          <div className="text-sm text-gray-500">{event.location}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-orange-50 rounded-lg border border-orange-200">
              <p className="text-gray-600 text-lg">No past events to display.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

