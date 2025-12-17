import React from 'react';

const Progress = () => {
  return (
    <section
      id="progress"
      className="py-24 pb-16 flex items-center justify-center px-6 bg-slate-400"
    >
      <div className="max-w-3xl text-center space-y-6">

        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-semibold text-white">
          My Journey & Progress
        </h2>

        {/* Intro Paragraph */}
        <p className="text-lg text-white">
          With a Bachelor’s degree in Computer Science and over a decade of experience in UI development, I have honed my skills across multiple platforms. Currently, I specialize in designing interfaces with Chakra UI, crafting seamless user experiences.
        </p>

        <p className="text-gray-200">
          My journey spans from learning foundational programming to mastering modern UI frameworks, delivering intuitive, responsive, and engaging designs for clients and projects worldwide.
        </p>

        {/* Progress Indicators */}
        <div className="mt-10 space-y-6">

          {/* Education */}
          <div>
            <h3 className="font-bold text-xl text-white">Education</h3>
            <p className="text-gray-200">BSc Computer Science</p>
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden mt-2">
              <div className="h-full w-full bg-blue-500 rounded-full" />
            </div>
            <p className="mt-1 text-sm text-gray-300">Degree in Computer Science</p>
          </div>

          {/* Experience */}
          <div>
            <h3 className="font-bold text-xl text-white">Experience</h3>
            <p className="text-gray-200">Fully experienced UI Developer with 10+ years of work across multiple platforms</p>
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden mt-2">
              <div className="h-full w-5/6 bg-green-500 rounded-full" />
            </div>
            <p className="mt-1 text-sm text-gray-300">Experience accumulated over many platforms</p>
          </div>

          {/* Current Focus */}
          <div>
            <h3 className="font-bold text-xl text-white">Current Focus</h3>
            <p className="text-gray-200">Specializing in building robust, scalable, and visually appealing UI with Chakra UI</p>
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden mt-2">
              <div className="h-full w-2/3 bg-yellow-500 rounded-full" />
            </div>
            <p className="mt-1 text-sm text-gray-300">Ongoing professional growth</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Progress;
