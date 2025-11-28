import Link from 'next/link';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  venue: string;
  location: string;
  image?: string;
  isUpcoming: boolean;
}

interface EventsSectionProps {
  upcomingEvents: Event[];
}

export default function EventsSection({ upcomingEvents }: EventsSectionProps) {
  return (
    <section className="py-16 bg-orange-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl font-bold text-primary-600">Upcoming Events</h2>
          <Link
            href="/events"
            className="text-primary-600 hover:text-primary-700 transition-colors flex items-center gap-2 font-medium"
          >
            View All Events
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        {upcomingEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.slice(0, 3).map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-lg overflow-hidden border border-orange-200 hover:border-primary-500 transition-all hover:shadow-lg shadow-md"
              >
                {event.image && (
                  <div className="relative w-full h-48 bg-gray-200">
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{event.title}</h3>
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
                      <span>{event.venue}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">{event.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No upcoming events scheduled. Check back soon!</p>
          </div>
        )}
      </div>
    </section>
  );
}

