
import { Typewriter } from 'react-simple-typewriter';
import '../css/home.css';

function Home() {

  return (
    <section id="home">
      <div className="hero_text">
        <h1>MD SHIMUL HOSSEN </h1>
        <span style={{ color: "aqua" }} className='span-1'>
          <Typewriter
            words={["", "Front-End Developer"]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={50}
            delaySpeed={1000}
          />
        </span><br /><br /><br />
        <span className='span-2'>
          I specialize in creating modern, responsive, and user-friendly . <br />
          My goal is to turn ideas into visually appealing and functional designs.
        </span>
      </div>
      <div className="hero_image">
        <img src="images/hero_image.png" alt="hero"/>
      </div>
    </section>
  );
}

export default Home;
