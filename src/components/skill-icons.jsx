import cssImg from "../assets/css.svg";
import gitIm from "../assets/git.svg";
import htmlImg from "../assets/html .svg";
import JavascriptImg from "../assets/javascript.svg";
import wordpress from "../assets/wordpress.svg";
import reactImg from "../assets/react.svg";

const Iconsdata = [
  {
    Name: "JAVASCRIPT",
    img: JavascriptImg,
    delay: 100,
  },
  {
    Name: "HTML",
    img: htmlImg,
    delay: 200,
  },
  {
    Name: "CSS",
    img: cssImg,
    delay: 300,
  },
  {
    Name: "REACT",
    img: reactImg,
    delay: 400,
  },
  {
    Name: "GIT HUB",
    img: gitIm,
    delay: 500,
  },
  {
    Name: "WORDPRESS",
    img: wordpress,
    delay: 600,
  },
];
export function SkillIcons() {
  return (
    <section className="skill-section">
      <div id="skill-section" className="skills-grid">
        {Iconsdata.map((data, index) => (
          <div
            data-aos="zoom-in"
            data-aos-delay={data.delay}
            className="skill-card"
            key={index}
          >
            <img src={data.img} alt={data.Name} className="skill-icon" />
            <p>{data.Name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
