'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FaFacebook, FaInstagram, FaYoutube, FaTwitter, FaBars, FaTimes } from 'react-icons/fa';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const socialLinks = [
    { icon: FaFacebook, href: 'https://www.facebook.com/chayanit_band', label: 'Facebook' },
    { icon: FaInstagram, href: 'https://www.instagram.com/chayanit_band', label: 'Instagram' },
    { icon: FaYoutube, href: 'https://www.youtube.com/@Chayanit_Band', label: 'YouTube' },
    { icon: FaTwitter, href: 'https://twitter.com/chayanit_band', label: 'Twitter' },
  ];

  return (
    <header className="bg-white/95 backdrop-blur-sm sticky top-0 z-50 border-b border-orange-200 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-primary-600 hover:text-primary-700 transition-colors">
            CHAYANIT
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
              Home
            </Link>
            <Link href="/band" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
              Band
            </Link>
            <Link href="/events" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
              Events
            </Link>
            <Link href="/#contact" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
              Contact
            </Link>
            <Link href="/#donate" className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg transition-colors font-semibold shadow-md">
              Support Us
            </Link>
          </nav>

          {/* Social Links - Desktop */}
          <div className="hidden md:flex items-center gap-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-gray-600 hover:text-primary-600 transition-colors"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 hover:text-primary-600 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-orange-200">
            <nav className="flex flex-col gap-4 mt-4">
              <Link href="/" className="text-gray-700 hover:text-primary-600 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
              <Link href="/band" className="text-gray-700 hover:text-primary-600 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
                Band
              </Link>
              <Link href="/events" className="text-gray-700 hover:text-primary-600 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
                Events
              </Link>
              <Link href="/#contact" className="text-gray-700 hover:text-primary-600 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
                Contact
              </Link>
              <Link href="/#donate" className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg transition-colors text-center font-semibold shadow-md" onClick={() => setIsMenuOpen(false)}>
                Support Us
              </Link>
            </nav>
            <div className="flex items-center gap-4 mt-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-gray-600 hover:text-primary-600 transition-colors"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

