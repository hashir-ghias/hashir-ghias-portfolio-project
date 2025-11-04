import billCounter from "../assets/bill-counter.jpg";
import billSplit from "../assets/bill-split.jpg";
import contactlist from "../assets/contactlist.jpg";
import FAQS from "../assets/FAQS.jpg";
import gapCounter from "../assets/gap-counter.jpg";
import pizzamenu from "../assets/pizza-menu.jpg";
import steps from "../assets/steps.jpg";
import tabs from "../assets/tab.jpg";
import travelList from "../assets/travel-list.jpg";

const projectDetails = [
  {
    id: 1,
    Image: pizzamenu,
    heading: "Pizza Menu App",
    description:
      "A pizza app menu built with React components and props.Displays each pizza item dynamically using a data array.Focuses on rendering and component reuse for clean UI.",
    link: "https://menu-app-hashir.netlify.app",
  },
  {
    id: 3,
    Image: billSplit,
    heading: "Eat n Split App",
    description:
      "A bill-splitting app for friends and groups.Lets users add people and calculate who owes how much.Uses React state and conditional UI updates for accuracy.",
    link: "https://eat-n-split-hashir.netlify.app",
  },

  {
    id: 4,
    Image: billCounter,
    heading: "Bill Counter",
    description:
      "Smart bill calculator with built-in tip option.Updates total based on rating or user feedback instantly.Good use of controlled inputs and state management.",
    link: "https://bill-counter-hashir.netlify.app",
  },
  {
    id: 5,
    Image: contactlist,
    heading: "Contact List",
    description:
      "A simple contact manager built with React and map().Users can view, add, and remove contacts dynamically.Demonstrates array rendering and event handling.",
    link: "https://contact-list-hashir.netlify.app",
  },
  {
    id: 6,
    Image: travelList,
    heading: "Travel List",
    description:
      "Tracks packing items for travel plans easily.Users can add, delete, and mark items as packed.Perfect example of CRUD and list management in React.",
    link: "https://travel-list-hashir.netlify.app",
  },
  {
    id: 2,
    Image: tabs,
    heading: "Question Tabs",
    description:
      "An interactive Q&A section using useState.Users can expand or hide answers by clicking each question.Built to practice conditional rendering and state handling.",
    link: "https://use-of-state.netlify.app",
  },
  {
    id: 7,
    Image: steps,
    heading: "Steps ",
    description:
      "Shows a step-by-step instruction interface. Which Uses useState to move between questions smoothly.Highlights conditional rendering and progress logic.",
    link: "https://steps-app-usestate-hashir.netlify.app",
  },
  {
    id: 8,
    Image: gapCounter,
    heading: "Counter",
    description:
      "A counter that increments or decrements by a custom gap.User can select step size for more flexible counting.Demonstrates dynamic state and controlled components.",
    link: "https://date-counter-hashir.netlify.app",
  },
  {
    id: 9,
    Image: FAQS,
    heading: "FAQS",
    description:
      "A clean and responsive FAQ section with toggle animation.Users click a question to reveal or hide its answer.Built to practice reusability and state control in React.",
    link: "https://faqs-hashir.netlify.app",
  },
];

export function MyworkSection() {
  return (
    <>
      <h1 data-aos="fade-up" id="project-section" className="mywork-heading">
        My Work
      </h1>
      <section className="mywork-section">
        <div className="scroll-able">
          {projectDetails.map((data, i) => (
            <Project key={i} data={data} />
          ))}
        </div>
      </section>
    </>
  );
}

function Project({ data }) {
  return (
    <a
      href={data.link}
      target="_blank"
      rel="noopener noreferrer"
      className="card"
    >
      <img
        data-aos="zoom-in"
        src={data.Image}
        alt={data.heading}
        className="image"
      />
      <div className="overlay">
        <h2 className="heading">{data.heading}</h2>
        <p className="description">{data.description}</p>
        <span className="view-button">View</span>
      </div>
    </a>
  );
}
