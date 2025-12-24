import React from 'react'
import ProjectCard from './Elements/ProjectCard';
import VideoCard from './Elements/videoCards';

export default function Projects() {
  return (
    <div className='mb-10 '>
        <div className='md:w-[1200px] md:mx-auto md:px-5 '>
            <h1 className='flex items-center justify-center text-5xl font-bold pb-10'>My Projects</h1>
            <div>
                <div className='md:grid md:grid-cols-2 gap-2  '>
                    {/** Images rows */}
                    <div className='rounded-2xl '>
                   <ProjectCard/>
                    </div>
                    {/** Info area */}
                    <div>
                        <VideoCard/>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}
