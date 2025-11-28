'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Video {
  id: string;
  title: string;
  thumbnail: string;
}

interface VideoSectionProps {
  mainVideo: Video;
  sideVideos: Video[];
}

export default function VideoSection({ mainVideo, sideVideos }: VideoSectionProps) {
  const [selectedVideo, setSelectedVideo] = useState(mainVideo);

  const getYouTubeEmbedUrl = (videoId: string) => {
    return `https://www.youtube.com/embed/${videoId}`;
  };

  const getYouTubeThumbnail = (videoId: string) => {
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  };

  return (
    <section className="py-16 bg-orange-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-primary-600">Our Videos</h2>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Video */}
          <div className="lg:col-span-3">
            <div className="relative w-full aspect-video bg-gray-200 rounded-lg overflow-hidden shadow-lg">
              <iframe
                src={getYouTubeEmbedUrl(selectedVideo.id)}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
            <h3 className="text-xl font-semibold mt-4 text-gray-800">{selectedVideo.title}</h3>
          </div>

          {/* Side Videos */}
          <div className="lg:col-span-1 space-y-4">
            {sideVideos.map((video) => (
              <button
                key={video.id}
                onClick={() => setSelectedVideo(video)}
                className={`w-full relative aspect-video rounded-lg overflow-hidden transition-all shadow-md ${
                  selectedVideo.id === video.id
                    ? 'ring-2 ring-primary-500 scale-105'
                    : 'hover:opacity-90'
                }`}
              >
                <Image
                  src={getYouTubeThumbnail(video.id)}
                  alt={video.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-black/30 hover:bg-black/20 transition-colors flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center shadow-lg">
                    <svg
                      className="w-6 h-6 text-white ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent">
                  <p className="text-xs text-white line-clamp-2 font-medium">{video.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

