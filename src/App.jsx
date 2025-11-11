import "./App.css";
import { Link } from "react-router-dom";
import { Herosection } from "./components/Hero-section";
import { Navbar } from "./components/navbar";
import { Aboutsection } from "./components/about-section";
import { SkillIcons } from "./components/skill-icons";
import { MyworkSection } from "./components/my-work-section";
import { ContactForm } from "./components/contact-form";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false  });
  }, []);

  return (
    <>
      <Herosection />
      <Navbar />

      <div className="body-background-video">
        <video
          className="body-video"
          autoPlay
          loop
          muted
          playsInline
          src="/compress-body-video.mp4"
        ></video>
        <Aboutsection />
        <SkillIcons />
      </div>
      <div className="body-background-video">
        <video
          className="body-video"
          autoPlay
          loop
          muted
          playsInline
          src="/compress-body-video.mp4"
        ></video>
        <MyworkSection />
        <ContactForm />


      </div>
    </>
  );
}

export default App;
