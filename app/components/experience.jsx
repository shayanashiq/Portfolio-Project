import React from "react";

const experiences = [
  {
    title: "UI Designer Intern",
    organization: "HMF",
    period: "Jun 2023 - Aug 2023",
    story: "Collaborated with most senior design leads to develop high-fidelity mobile interfaces. Contributed to design strategy, refined user flows, and implemented micro-interactions that enhanced engagement and usability across multiple platforms."
  },
  {
    title: "Freelance UI Designer",
    organization: "Self-initiated projects",
    period: "Sep 2023 - Present",
    story: "Led end-to-end design projects for diverse clients, delivering responsive web and dashboard interfaces. Focused on creating scalable design systems, optimizing accessibility, and crafting compelling visual narratives that align with business goals."
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-10 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-6 text-center">Experience</h2>
        <div className="space-y-8">
          {experiences.map((item, index) => (
            <div key={index} className="flex items-start">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-4"></div>
              <div>
                <h3 className="font-bold text-lg">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.organization} • {item.period}</p>
                <p className="mt-1 text-gray-700">{item.story}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
