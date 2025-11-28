import Image from 'next/image';
import { FaGuitar, FaDrum, FaMicrophone, FaMusic } from 'react-icons/fa';

interface BandMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  image: string;
  instrument: string;
}

// Band member information
const bandMembers: BandMember[] = [
  {
    id: 1,
    name: 'Chayan Taneja',
    role: 'Founder & Drummer',
    bio: 'Chayan&apos;s musical journey began at age four with toy drums, sparking a passion that led to formal training at 10. Just five months into learning, he had his first solo performance in 2013. A Grade 6 drummer from Trinity College London, Chayan is also skilled in cajon, djembe, and tabla. A graphic designer on the autism spectrum, he dreams of performing alongside his idols Arijit Singh and Shreya Ghoshal. His vision: &quot;People should know we are special but not less.&quot;',
    image: '/images/Chayan%20Taneja.jpg',
    instrument: 'Drums',
  },
  {
    id: 2,
    name: 'Devanga Bidrum Kalita',
    role: 'Co-Founder & Pianist',
    bio: 'From Dibrugarh, Assam, Devanga discovered piano in class II after watching a friend play. When no piano teacher was available in his city, he and his mother made monthly trips to Guwahati for lessons. This dedication led him to AR Rahman&apos;s KM Music Conservatory in Chennai and later to Middlesex University in the UK, where he earned his bachelor&apos;s degree in music. An Associated Board of the Royal Schools of Music Grade 8 certified pianist, Devanga brings classical excellence to CHAYANIT.',
    image: '/images/Devanga%20Bidrum%20Kalita.jpg',
    instrument: 'Piano, Keyboard',
  },
  {
    id: 3,
    name: 'Kevin Aryan Mitchell',
    role: 'Guitarist',
    bio: 'At 19, Kevin fell in love with the guitar as a teenager, inspired by watching his father play. He taught himself to play &apos;Country Roads&apos; at just 14, showcasing his natural talent and determination. On the autistic spectrum, Kevin draws inspiration from German artists and brings his self-taught expertise and passion to CHAYANIT&apos;s sound.',
    image: '/images/Kevin%20Aryan%20Mitchell.jpg',
    instrument: 'Guitar',
  },
  {
    id: 4,
    name: 'Eshaan Pratap Singh',
    role: 'Vocalist',
    bio: 'Eshaan discovered his passion for singing during the lockdown, practicing with his mother. What started as a pastime became his calling. On the autistic spectrum, Eshaan&apos;s powerful vocals are the emotional heart of CHAYANIT. His dream: &quot;I want to inspire those who are stopped from doing things because they are disabled.&quot;',
    image: '/images/Eshaan.jpg',
    instrument: 'Vocals',
  },
  {
    id: 5,
    name: 'Shreyam Shreevardhan',
    role: 'Vocalist',
    bio: 'Shreyam&apos;s musical roots run deep—he was listening to legends like Mohammed Rafi, Kishore Kumar, and Hemant Kumar from the age of three. Living with ADHD and a learning disability, Shreyam brings his lifelong love for classic Indian music to CHAYANIT, adding rich vocal textures to the ensemble.',
    image: '/images/Shreyam.jpg',
    instrument: 'Vocals',
  },
];

const getInstrumentIcon = (instrument: string) => {
  if (instrument.toLowerCase().includes('guitar')) return FaGuitar;
  if (instrument.toLowerCase().includes('drum')) return FaDrum;
  if (instrument.toLowerCase().includes('vocal')) return FaMicrophone;
  return FaMusic;
};

export default function BandPage() {
  return (
    <div className="min-h-screen py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 text-primary-600">Meet The Band</h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Get to know the extraordinary musicians who make up CHAYANIT. Each member brings their unique talents, 
            lived experiences, and authentic passion to create music that transcends boundaries and celebrates neurodiversity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {bandMembers.map((member) => {
            const IconComponent = getInstrumentIcon(member.instrument);
            return (
              <div
                key={member.id}
                className="bg-white rounded-lg overflow-hidden border border-orange-200 hover:border-primary-500 transition-all hover:shadow-lg shadow-md"
              >
                <div className="relative w-full h-80 bg-gray-100">
                  {member.image && member.image.startsWith('/') ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  ) : null}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white/90 px-4 py-2 rounded-lg backdrop-blur-sm flex items-center gap-2 text-primary-600 shadow-md">
                      <IconComponent size={24} />
                      <span className="text-sm font-medium">{member.instrument}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-primary-600 mb-4 font-medium">{member.role}</p>
                  <p className="text-gray-700 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16">
          <div className="max-w-4xl mx-auto">
            {/* Our Story Section */}
            <div className="bg-orange-50 rounded-lg p-8 border border-orange-200 mb-8 shadow-md">
              <h2 className="text-3xl font-bold mb-6 text-primary-600 text-center">Our Story</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                CHAYANIT-The Chosen Ones was born from a serendipitous meeting in Delhi NCR. When drummer Chayan Taneja, 
                a graphic designer on the autism spectrum, and his mother Archana Taneja were seeking to start a neurodivergent 
                music band, they found their perfect match in pianist Devanga Bidrum Kalita. Together, they launched the band 
                in May 2025 with the support of the Hyundai India Art for Hope Grant 2025.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                What started as a dream in Delhi NCR has grown into a powerful movement. CHAYANIT has performed across Delhi 
                and is now venturing beyond the capital, with performances including Sammohan 2025 in Thiruvananthapuram and 
                the upcoming International Purple Fest in Goa. From Travancore Palace to Stein Auditorium at India Habitat Centre 
                and Varunika Naval Auditorium, we&apos;ve graced some of India&apos;s most prestigious stages.
              </p>
            </div>

            {/* The Journey Section */}
            <div className="bg-white rounded-lg p-8 border border-orange-200 mb-8 shadow-md">
              <h2 className="text-3xl font-bold mb-6 text-primary-600 text-center">The Journey</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Growing up with neurodivergence hasn&apos;t been easy for these musicians. Each member has faced unique challenges 
                that required creative solutions and unwavering support. Chayan, for instance, used to get tired within 30 seconds 
                of playing drums, saying his hands were aching. Through patience and innovation—using timers and marking drums 
                for easier notation—he now plays for two hours at a stretch.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Devanga&apos;s journey from Dibrugarh to Chennai to the UK required monthly trips to Guwahati for piano lessons 
                when no teacher was available in his hometown. When traditional teaching methods didn&apos;t work, his music teacher 
                would teach his father, who would then explain everything to Devanga—a testament to the power of adaptive learning.
              </p>
              <p className="text-gray-700 leading-relaxed">
                These stories aren&apos;t about limitations—they&apos;re about determination, innovation, and the belief that every 
                child has skills waiting to be discovered. As Archana says, &quot;We are focused on abilities rather than disabilities. 
                Your child speaks; you just need to listen.&quot;
              </p>
            </div>

            {/* Behind the Scenes Section */}
            <div className="bg-orange-50 rounded-lg p-8 border border-orange-200 mb-8 shadow-md">
              <h2 className="text-3xl font-bold mb-6 text-primary-600 text-center">Behind the Scenes</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                CHAYANIT is supported by an incredible team. Archana Taneja, Chayan&apos;s mother, left her career as a fashion 
                stylist to coordinate the band full-time. Sandeep Paul, Chayan&apos;s childhood teacher and mentor, continues to 
                guide the ensemble with his philosophy: &quot;I do not see it as a difficult job. I need to create masters in their fields. 
                That&apos;s it.&quot;
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                The band benefits from the dedication of all parents working tirelessly behind the scenes. From logistics and planning 
                to coordination, every detail is carefully managed. But as Archana notes, &quot;The happiness I see on our children&apos;s 
                faces is our motivation.&quot;
              </p>
              <p className="text-gray-700 leading-relaxed">
                This band is a dream come true, but it comes with its share of challenges. Yet, the joy and pride in seeing these 
                musicians shine on stage makes every obstacle worth overcoming.
              </p>
            </div>

            {/* Looking Forward Section */}
            <div className="bg-white rounded-lg p-8 border border-orange-200 shadow-md">
              <h2 className="text-3xl font-bold mb-6 text-primary-600 text-center">Looking Forward</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                CHAYANIT is not just performing—we&apos;re creating. The band is working on an original song, expanding their repertoire 
                beyond covers to express their unique voice. With concerts scheduled in October, including the International Purple 
                Fest in Goa, CHAYANIT continues to break barriers and reach new audiences.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Chayan dreams of carving a space for himself as a musician, making his mother and mentor proud. Eshaan wants to 
                inspire those who are stopped from doing things because they are disabled. Together, they share a vision: to prove 
                that being special doesn&apos;t mean being less.
              </p>
              <p className="text-primary-600 leading-relaxed text-center text-lg font-semibold">
                &quot;We are special but not less. We are CHAYANIT-The Chosen Ones.&quot;
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

