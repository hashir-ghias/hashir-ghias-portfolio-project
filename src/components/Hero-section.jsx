import { ReactTyped } from "react-typed";

export function Herosection() {
  return (
    <div id="home" className="hero-section">
      <video
        className="hero-video"
        autoPlay
        loop
        muted
        playsInline
        src="/compress-hero-video.mp4"
      ></video>
      <div  className="content">
        <p>
          Hello, I'm <span className="heilight">Hashir Ghias.</span>
          <br />I am a <ReactTyped
          className="heilight"
          strings={[
            "Frontend Developer",
            "React Enthusiast",
            "Creative Web Designer",
             "Frontend Developer"
          ]} 
          typeSpeed={60}
          backSpeed={30}
          
          />

        </p>
        <a href="#project-section" className="hero-button">View my Work</a>
      </div>
    </div>
  );
}