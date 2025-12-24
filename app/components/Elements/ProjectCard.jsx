'use client'
import React, { useState } from 'react';
import Image from 'next/image';
import MyPic from "@/public/MyPic.jpeg";
import MainImage from '@/public/MainheroImage.png'

const PROJECTS = [
  {
    id: 1,
    title: "SafeTag Tracking",
    date: "October 2023",
    description: "SafeTag is a GPS tracking platform where users can purchase multiple tracking devices and monitor them in real-time.",
    tags: ["Ecommerce", "+13"],
    cost: "$1000-$2500",
    duration: "6+ months",
    image: MyPic,
  },
  {
    id: 2,
    title: "Real Estate Portal",
    date: "Jan 2024",
    description: "A comprehensive rental platform featuring high-end property listings and integrated booking systems.",
    tags: ["Real Estate", "Booking"],
    cost: "$3000-$5000",
    duration: "4 months",
    image: MainImage
  },
];

export default function ProjectCard() {
  const [activeProject, setActiveProject] = useState(PROJECTS[0]);

  return (
    <div className="max-w-5xl mx-auto p-6 rounded-2xl bg-gray-50 min-h-screen">

      {/* Main Feature Card */}
      <div className="bg-white rounded-3xl mt-10 border border-gray-200 shadow-sm overflow-hidden flex flex-col md:flex-row transition-all duration-300">
        
        {/* Left Section: FIXED HEIGHT CONTAINER */}
        {/* 'h-[400px]' ensures the background box never moves */}
        <div className="md:w-1/2 h-[400px] p-12 bg-gradient-to-br from-pink-500 to-rose-400 relative flex items-center justify-center">
          
          {/* Inner Image Wrapper: FIXED SIZE */}
          <div className="relative w-full h-full">
            <Image 
              src={activeProject.image} 
              alt={activeProject.title}
              fill 
              // 'object-contain' ensures the image stays small and fits inside without stretching
              className="rounded-xl shadow-2xl object-contain" 
              priority
            />
          </div>
          
          <div className="absolute bottom-6 right-6 bg-black/40 text-white px-3 py-1 rounded-lg flex items-center gap-2 backdrop-blur-sm">
             <span className="text-xs">📸 5</span>
          </div>
        </div>

        {/* Right Section: FIXED HEIGHT TO MATCH LEFT */}
        <div className="md:w-1/2 h-[400px] p-8 flex flex-col justify-center">
          <p className="text-gray-500 font-sm">From: {activeProject.date}</p>
          <h2 className="text-2xl font-bold mt-1 text-gray-900">{activeProject.title}</h2>
          <p className="text-gray-600 mt-3 text-sm leading-relaxed line-clamp-3">
            {activeProject.description}
          </p>

          <div className="flex gap-2 mt-4">
            {activeProject.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-gray-600">
                {tag}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-8 mt-8 pt-6 border-t border-gray-200">
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wider">Project cost</p>
              <p className=" font-bold text-gray-900">{activeProject.cost}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wider">Project duration</p>
              <p className="  text-gray-900 flex items-center justify-center">{activeProject.duration}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex flex-wrap gap-4 mt-8">
        {PROJECTS.map((project) => (
          <button
            key={project.id}
            onClick={() => setActiveProject(project)}
            className={`w-28 h-20 rounded-xl overflow-hidden border-2 transition-all duration-200 relative ${
              activeProject.id === project.id ? 'border-pink-500 ring-2 ring-pink-200' : 'border-transparent hover:border-gray-300'
            }`}
          >
            <Image 
              src={project.image} 
              fill
              className="object-cover" 
              alt="Thumbnail" 
            />
          </button>
        ))}
      </div>
    </div>
  );
}