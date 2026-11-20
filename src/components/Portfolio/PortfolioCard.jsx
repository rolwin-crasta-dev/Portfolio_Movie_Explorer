// components/Portfolio/PortfolioCard.jsx

import { useState } from "react";
import ProfileImage from "./ProfileImage";
import SkillBadges from "./SkillBadges";

const profileImages = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80"
];

export default function PortfolioCard() {
  const [theme, setTheme] = useState("light");
  const [imageIndex, setImageIndex] = useState(0);
  const [likes, setLikes] = useState(0);

  const skillsList = ["React.js", "JavaScript", "HTML5 & CSS3", "Git", "Node.js"];

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const cyclePhoto = () => {
    setImageIndex((prev) => (prev + 1) % profileImages.length);
  };

  const showAlert = () => {
    alert("Hello! Thanks for visiting my portfolio card.");
  };

  return (
    <div className={`portfolio-card ${theme}-theme`}>
      <div className="card-header-actions">
        <button className="btn-toggle" onClick={toggleTheme}>
          Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </div>

      <ProfileImage
        currentImage={profileImages[imageIndex]}
        onCyclePhoto={cyclePhoto}
      />

      <div className="profile-info">
        <h2 className="profile-name">Alex Johnson</h2>
        <p className="profile-title">Full Stack Developer</p>
        <p className="profile-bio">
          Passionate about building scalable web applications, clean user interfaces, and interactive user experiences.
        </p>
      </div>

      <SkillBadges skills={skillsList} />

      <div className="card-actions">
        <button className="btn-like" onClick={() => setLikes(likes + 1)}>
          ❤️ Likes: {likes}
        </button>
        <button className="btn-alert" onClick={showAlert}>
          Say Hello 👋
        </button>
      </div>
    </div>
  );
}