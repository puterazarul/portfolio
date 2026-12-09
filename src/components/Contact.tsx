import React from 'react';
import '../assets/styles/Contact.scss';
import Button from '@mui/material/Button';
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { profile } from '../data/profile';

// The template's form only worked after connecting an email service (EmailJS).
// Until then it silently did nothing, so this version uses direct links instead.
function Contact() {
  return (
    <div id="contact">
      <div className="items-container">
        <div className="contact_wrapper">
          <h1>Contact Me</h1>
          <p>Interested in my work or have an opportunity in mind? Get in touch.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
            {profile.email && (
              <Button variant="contained" startIcon={<EmailIcon />} href={`mailto:${profile.email}`}>
                Email me
              </Button>
            )}
            {profile.github && (
              <Button variant="outlined" startIcon={<GitHubIcon />} href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </Button>
            )}
            {profile.linkedin && (
              <Button variant="outlined" startIcon={<LinkedInIcon />} href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
