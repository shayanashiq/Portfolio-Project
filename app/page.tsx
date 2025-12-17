import HeroSection from "./components/hero";
import Contact from "./components/contact";
import Progress from "./components/progress";
import  Experience from "./components/experience";
import Footer from "./components/footer";
export default function Home() {
  return (
    <div className="">
      <HeroSection/>
      <Contact/>
      <Progress/>
      <Experience/>
      <Footer/>
    </div>
  );
}
