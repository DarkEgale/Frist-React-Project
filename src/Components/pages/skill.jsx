import { useEffect } from "react";
import "../css/skill.css";
import { useScrollAnimation } from "../hooks/scrollAnimation";

export default function SkillSection() {
  useScrollAnimation('skill', '.html, .css, .react, .python', 'active');

  return (
    <div className="skill_section" id="skill">
      <h1 className="hedding_text">My Skill</h1>
      <div className="language">HTML<div className="html"></div></div>
      <div className="language">CSS<div className="css"></div></div>
      <div className="language">React<div className="react"></div></div>
      <div className="language">Python<div className="python"></div></div>
    </div>
  );
}
