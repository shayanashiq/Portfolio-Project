'use client'
import React, { useState } from 'react';
import Image from 'next/image';
import MyPic from "@/public/MyPic.jpeg";

const PROJECTS = [
  {
    id: 1,
    title: "SafeTag Tracking",
    cost: "$1000-$2500",
    duration: "6+ months",
    type: "image",
    content: MyPic,
  },
  {
    id: 2,
    title: "Live Dashboard",
    cost: "$3000-$5000",
    duration: "4 months",
    type: "video",
    content: "/videos/MyVideo.mp4", 
    thumbnail: "/images/MyPic.jpg",
  },
  // Add more projects here...
];

export default function FullWidthProjectCard() {
  const [activeProject, setActiveProject] = useState(PROJECTS[0]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen rounded-2xl bg-gray-50 p-4">
      
      {/* Main Card - Fixed Size */}
      <div className="w-full max-w-4xl bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden h-[450px] relative">
        
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-rose-400" />

        {/* Media Container */}
        <div className="relative w-full h-full p-6 flex items-center justify-center">
          <div className="relative w-full h-full transition-all duration-500">
            
            {/* --- ABSOLUTE OVERLAYS START --- */}
            
            {/* Top Right: Project Cost */}
            <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-white/20">
              <p className="text-[10px] uppercase font-bold text-gray-400 leading-none">Cost</p>
              <p className="text-gray-900 font-extrabold text-lg">{activeProject.cost}</p>
            </div>

            {/* Top Left: Duration */}
            <div className="absolute top-4 left-4 z-10 bg-black/30 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
              <p className="text-[10px] uppercase font-bold text-pink-200 leading-none">Duration</p>
              <p className="text-white font-bold">{activeProject.duration}</p>
            </div>

            {/* Bottom Left: Project Title */}
            <div className="absolute bottom-4 left-4 z-10">
              <h2 className="text-white font-black text-3xl drop-shadow-md">{activeProject.title}</h2>
            </div>

            {/* --- ABSOLUTE OVERLAYS END --- */}

            {activeProject.type === "video" ? (
              <video 
                key={activeProject.content} 
                autoPlay loop muted playsInline
                className="w-full h-full rounded-2xl shadow-2xl object-cover"
              >
                <source src={activeProject.content} type="video/mp4" />
              </video>
            ) : (
              <div className="relative w-full h-full">
                <Image 
                  src={activeProject.content} 
                  alt={activeProject.title}
                  fill 
                  className="rounded-2xl shadow-2xl object-cover" 
                  priority
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Thumbnail Queue - Matches Card Width */}
      <div className="w-full max-w-4xl mt-6">
        <div className="flex overflow-x-auto gap-4 pb-4 snap-x scrollbar-hide">
          {PROJECTS.map((project) => (
            <button
              key={project.id}
              onClick={() => setActiveProject(project)}
              className={`flex-shrink-0 w-32 h-20 rounded-xl overflow-hidden border-4 transition-all snap-start ${
                activeProject.id === project.id 
                ? 'border-pink-500 scale-105 shadow-md' 
                : 'border-transparent opacity-50 hover:opacity-100'
              }`}
            >
              <div className="relative w-full h-full bg-gray-900">
                {project.type === 'video' ? (
                  <div className="flex items-center justify-center h-full text-white text-[10px] font-bold">VIDEO</div>
                ) : (
                  <Image src={project.content} fill className="object-cover" alt="thumb" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}