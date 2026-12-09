import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import '../assets/styles/Main.scss';
import { profile } from '../data/profile';

// Shown if public/avatar.jpg is missing: a plain circle with the initials.
const fallbackAvatar =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><rect width='300' height='300' fill='#5000ca'/><text x='50%' y='54%' font-family='sans-serif' font-size='110' fill='white' text-anchor='middle' dominant-baseline='middle'>PZ</text></svg>"
  );

function Main() {

  const socialLinks = (
    <>
      {profile.github && (
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon/></a>
      )}
      {profile.linkedin && (
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon/></a>
      )}
    </>
  );

  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          <img
            src={profile.avatar}
            alt={`Portrait of ${profile.name}`}
            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallbackAvatar; }}
          />
        </div>
        <div className="content">
          <div className="social_icons">
            {socialLinks}
          </div>
          <h1>{profile.name}</h1>
          <p>{profile.headline}</p>

          <div className="mobile_social_icons">
            {socialLinks}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
