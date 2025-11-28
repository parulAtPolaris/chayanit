import Link from 'next/link';
import { FaFacebook, FaInstagram, FaYoutube, FaTwitter, FaEnvelope, FaPhone } from 'react-icons/fa';

export default function Footer() {
  const socialLinks = [
    { icon: FaFacebook, href: 'https://www.facebook.com/chayanit_band', label: 'Facebook' },
    { icon: FaInstagram, href: 'https://www.instagram.com/chayanit_band', label: 'Instagram' },
    { icon: FaYoutube, href: 'https://www.youtube.com/@Chayanit_Band', label: 'YouTube' },
    { icon: FaTwitter, href: 'https://twitter.com/chayanit_band', label: 'Twitter' },
  ];

  return (
    <footer className="bg-orange-50 border-t border-orange-200">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold text-primary-600 mb-4">CHAYANIT</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              A powerful ensemble of neurodivergent musicians from Delhi NCR, championing inclusion and authentic representation through music.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-primary-600 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-700 hover:text-primary-600 transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/band" className="text-gray-700 hover:text-primary-600 transition-colors text-sm">
                  Band Members
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-gray-700 hover:text-primary-600 transition-colors text-sm">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="text-gray-700 hover:text-primary-600 transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-xl font-bold text-primary-600 mb-4">Connect With Us</h3>
            <div className="space-y-3 mb-4">
              <a href="mailto:contact@chayanit.com" className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors text-sm">
                <FaEnvelope />
                <span>contact@chayanit.com</span>
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors text-sm">
                <FaPhone />
                <span>+91 98765 43210</span>
              </a>
            </div>
            <div className="flex items-center gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-gray-600 hover:text-primary-600 transition-colors"
                >
                  <Icon size={24} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-orange-200 mt-8 pt-8 text-center">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} CHAYANIT. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

