import PhotoCarousel from '@/components/PhotoCarousel';
import VideoSection from '@/components/VideoSection';
import Testimonials from '@/components/Testimonials';
import EventsSection from '@/components/EventsSection';
import ContactForm from '@/components/ContactForm';
import DonationSection from '@/components/DonationSection';

// Band images for carousel
const carouselImages = [
  {
    src: '/images/band1.jpg',
    alt: 'CHAYANIT - The Chosen Ones Band Members',
  },
  {
    src: '/images/band2.jpg',
    alt: 'CHAYANIT Live Performance on Stage',
  },
  {
    src: '/images/band3.jpg',
    alt: 'CHAYANIT Performing at Stein Auditorium',
  },
];

const videos = {
  mainVideo: {
    id: 'Omyit_M8A5A',
    title: 'CHAYANIT Performance',
    thumbnail: '',
  },
  sideVideos: [
    {
      id: 'Nhs_fObvcY8',
      title: 'CHAYANIT Live',
      thumbnail: '',
    },
    {
      id: 'ycMWt-LEKlI',
      title: 'CHAYANIT Concert',
      thumbnail: '',
    },
    {
      id: 'OYE0aRxDHGw',
      title: 'CHAYANIT Performance',
      thumbnail: '',
    },
  ],
};

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Music Enthusiast',
    comment: 'CHAYANIT has an incredible energy on stage. Their music speaks to the soul and creates an unforgettable experience. Truly inspiring!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Rahul Mehta',
    role: 'Concert Attendee',
    comment: 'I&apos;ve been following this band since their launch. Every performance is unique and powerful. These are truly talented musicians!',
    rating: 5,
  },
  {
    id: 3,
    name: 'Ananya Patel',
    role: 'Music Critic',
    comment: 'Their ability to convey emotions through music is remarkable. CHAYANIT is definitely going places and breaking barriers.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Arjun Singh',
    role: 'Fan',
    comment: 'Best live performance I&apos;ve ever attended. The connection they have with the audience is magical. More power to CHAYANIT!',
    rating: 5,
  },
];

const upcomingEvents = [
  {
    id: 1,
    title: 'Sammohan 2025',
    date: 'September 27, 2025',
    time: '3:00 PM',
    venue: 'Different Art Centre',
    location: 'Thiruvananthapuram, Kerala',
    isUpcoming: true,
  },
  {
    id: 2,
    title: 'International Purple Fest',
    date: 'October 2025',
    time: 'TBA',
    venue: 'Goa',
    location: 'Goa, India',
    isUpcoming: true,
  },
  {
    id: 3,
    title: 'Delhi NCR Concert',
    date: 'October 2025',
    time: 'TBA',
    venue: 'TBA',
    location: 'Delhi NCR, India',
    isUpcoming: true,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Carousel */}
      <PhotoCarousel images={carouselImages} />

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-primary-600">About CHAYANIT</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              CHAYANIT is a powerful ensemble of neurodivergent musicians based in Delhi NCR, where exceptional talent meets authentic expression. 
              Founded by drummer Chayan Taneja and pianist Devanga Bidrum Kalita, our band brings together musicians who share both remarkable 
              musical abilities and lived experiences with autism, ADHD, and specific learning differences.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Launched in May 2025 under the Hyundai India Art for Hope initiative, CHAYANIT has graced prestigious venues including 
              Travancore Palace, Stein Auditorium at India Habitat Centre, and Varunika Naval Auditorium, performing in partnership with 
              the Indian Navy and Sankalp School. Our diverse repertoire spans Western classical, rock, and Bollywood, delivered with 
              genuine warmth, technical skill, and heartfelt sincerity.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We don&apos;t seek sympathy—we champion real inclusion, authentic representation, and systems that uplift. Our music is more 
              than performance; it&apos;s purpose-driven expression that challenges perceptions, celebrates neurodiversity, and proves that 
              talent knows no boundaries.
            </p>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <VideoSection mainVideo={videos.mainVideo} sideVideos={videos.sideVideos} />

      {/* Testimonials */}
      <Testimonials testimonials={testimonials} />

      {/* Events Section */}
      <EventsSection upcomingEvents={upcomingEvents} />

      {/* Donation Section */}
      <DonationSection />

      {/* Contact Form */}
      <ContactForm />
    </div>
  );
}

