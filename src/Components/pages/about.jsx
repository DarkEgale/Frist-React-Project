
import "../css/about.css";
import { useScrollAnimation } from "../hooks/scrollAnimation";
function About() {
  useScrollAnimation('about','.about_image','active_about')

  return (
    <section id="about">
      <div className="about_image">
        <img src="images/about_image.jpg" alt="hero" />
      </div>
      <div className="about_text">
        <h1>MD SHIMUL HOSSEN</h1><br />
        <h2>FRONT END DEVELOPER</h2><br /><br />
        <p>I am a passionate Frontend Developer with hands-on experience in building responsive and interactive web applications. I specialize in React, HTML5, CSS, SCSS, and JavaScript, and I focus on creating clean, user-friendly, and efficient web interfaces. With a keen eye for detail and a drive for continuous learning, I strive to deliver projects that not only function flawlessly but also provide an engaging user experience.</p>
        <button
          onClick={() => {
            const skillSection = document.getElementById("skill");
            if (skillSection) {
              const yOffset = -80; // 80px আগেই থামবে
              const y =
                skillSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
              window.scrollTo({ top: y, behavior: "smooth" });
            }
          }}
        >
          Show Skill
        </button>


      </div>
    </section>

  );
}

export default About;
