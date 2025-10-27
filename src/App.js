import './App.css';
import Navbar from './Components/pages/navbar';
import Home from './Components/pages/home';
import './Components/css/navbar.css';
import About from './Components/pages/about';
import SkillSection from './Components/pages/skill';
import Project from './Components/pages/project'
import Contact from './Components/pages/contact';

function App() {
  return (
    <div className="App">
      <Navbar/>
      <Home/>
      <About/>
      <SkillSection/>
      <Project/>
      <Contact/>
    </div>
  );
}

export default App;
