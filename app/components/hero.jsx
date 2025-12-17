import { Mail } from "lucide-react";
import heroimage from "@/public/MainheroImage.png";
import Image from "next/image";
import CartoonImg from "@/public/SmallCardIMG.png";
import HeroBg from "@/public/Hero-bg.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-[75vh] sm:min-h-[80vh] overflow-hidden bg-slate-100 pt-8 md:pt-12 lg:pt-16">
      {/* Hero Background - Full Screen */}
      <div className="absolute inset-0 z-0 opacity-25 md:opacity-30">
        <Image
          src={HeroBg}
          alt="Background decoration"
          fill
          className="object-cover scale-110 md:scale-105"
          priority
          sizes="100vw"
          quality={90}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 h-full">
        <div className="grid lg:grid-cols-3 gap-3 md:gap-4 lg:gap-6 items-center min-h-[calc(75vh-2rem)] sm:min-h-[calc(80vh-3rem)] py-2 md:py-4">
          
          {/* Left Content - INCREASED TEXT SIZE */}
          <div className="space-y-4 md:space-y-6 lg:space-y-8 animate-fade-up lg:pt-2">
            <div className="space-y-3 md:space-y-4 mt-10 md:mt-0">
              {/* Hey There, I'm HMF - BIGGER */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif italic leading-tight">
                Hey There,
                <br />
                <span className="not-italic font-bold text-gray-900 block mt-2 md:mt-4">
                  I'm HMF
                </span>
              </h1>
              
              {/* Email - BIGGER */}
              <a 
                href="mailto:kashifmuhammadhamza@gmail.com" 
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors text-lg  group"
              >
                <Mail className="group-hover:scale-110 transition-transform" />
                kashifmuhammadhamza@gmail.com 
              </a>
            </div>

            {/* 10 Years Experience - BIGGER */}
            <div className="flex items-baseline gap-3 md:gap-4 lg:gap-6 mt-4 md:mt-6">
              <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif font-bold text-amber-600">
                10
              </span>
              <div className="text-sm sm:text-base md:text-lg lg:text-xl uppercase tracking-wider text-gray-600">
                <div className="font-semibold">Years</div>
                <div className="font-bold">Experience</div>
              </div>
            </div>
          </div>

          {/* Center - VERY LARGE Profile Image */}
          <div className="relative flex justify-center items-end h-full animate-fade-up min-h-[250px] sm:min-h-[350px] md:min-h-[450px] lg:min-h-[550px] xl:min-h-[650px]"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="relative w-full h-full max-w-[450px] sm:max-w-[550px] md:max-w-[650px] lg:max-w-[750px] xl:max-w-[850px] 2xl:max-w-[950px]">
              {/* EXTRA LARGE Profile Image Container */}
              <div className="absolute bottom-0 z-20 flex items-end justify-center w-full h-full">
                <div className="relative w-full h-[100%] sm:h-[110%] md:h-[120%]">
                  <Image
                    src={heroimage}
                    alt="Profile Picture"
                    fill
                    className="object-contain object-bottom drop-shadow-2xl mt-5"
                    priority
                    sizes="(max-width: 640px) 90vw, (max-width: 768px) 85vw, (max-width: 1024px) 80vw, 75vw"
                    quality={95}
                    style={{ 
                      transform: 'scale(1.2)',
                      transformOrigin: 'bottom center'
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Compact */}
          <div className="space-y-3 md:space-y-4 lg:text-right animate-fade-up lg:pt-2" 
            style={{ animationDelay: "0.4s" }}
          >
            <p className="hidden md:block md:w-[260px] text-xs sm:text-sm md:text-base lg:text-lg text-gray-600 max-w-xs sm:max-w-sm md:max-w-md lg:ml-auto leading-relaxed">
              I design beautifully simple things, and I love what I do.
            </p>

            {/* Smaller Certification Card */}
            <div className="w-full md:w-[200px] group inline-block p-2 sm:p-3 md:p-4 lg:p-5 border border-gray-300 rounded-lg md:rounded-xl bg-white/80 backdrop-blur-sm shadow-md lg:shadow-lg">
              <div className="group-hover:scale-110  transition-transform duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto mb-1 sm:mb-2 md:mb-3 flex items-center justify-center">
                <Image
                  src={CartoonImg}
                  alt="Certification Badge"
                  width={64}
                  height={64}
                  className="object-contain w-full h-full "
                />
              </div>
              <div className="text-center space-y-1">
                <div className="font-bold text-xs uppercase text-gray-800">
                  Certified
                </div>
                <div className="font-extrabold text-sm md:text-base uppercase text-blue-700">
                  Professional
                </div>
                <div className="font-extrabold text-sm md:text-base uppercase text-blue-700">
                  UI/UX Designer
                </div>
              </div>
              </div>
            </div>

            {/* Minimal Scroll Indicator */}
            <div className="flex lg:justify-end justify-center mt-1 md:mt-2">
              <div className="inline-flex flex-col items-center gap-1 text-red-400 text-xs ">
                <span className="animate-bounce text-sm">↓</span>
                <span className="text-xs opacity-75">Scroll</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-8 sm:h-10 md:h-12 bg-gradient-to-t from-slate-100 to-transparent pointer-events-none z-5"></div>
    </section>
  );
};

export default HeroSection;