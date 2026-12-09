import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGraduationCap, faCertificate } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss';
import { education, certifications } from '../data/profile';
import type { TimelineEntry } from '../data/profile';

function renderEducationEntries(entries: TimelineEntry[]) {
  return entries.map((entry, index) => (
    <VerticalTimelineElement
      key={`education-${index}`}
      className="vertical-timeline-element--work"
      date={entry.date}
      iconStyle={{ background: '#5000ca', color: '#ffffff' }}
      icon={<FontAwesomeIcon icon={faGraduationCap} />}
    >
      <h3 className="vertical-timeline-element-title">{entry.title}</h3>
      <h4 className="vertical-timeline-element-subtitle">{entry.subtitle}</h4>
      {entry.description && <p>{entry.description}</p>}
    </VerticalTimelineElement>
  ));
}

function Timeline() {
  // Hidden until you add entries in src/data/profile.ts
  if (education.length === 0 && certifications.length === 0) return null;

  return (
    <div id="history">
      <div className="items-container">
        {education.length > 0 && (
          <>
            <h1>Education</h1>
            <VerticalTimeline>
              {renderEducationEntries(education)}
            </VerticalTimeline>
          </>
        )}

        {certifications.length > 0 && (
          <div className="cert-section">
            <h1>Certifications</h1>
            <div className="cert-grid">
              {certifications.map((cert, index) => (
                <div key={`certification-${index}`} className="cert-card">
                  <div className="cert-icon">
                    <FontAwesomeIcon icon={faCertificate} />
                  </div>
                  <div className="cert-info">
                    <span className="cert-date">{cert.date}</span>
                    <h3>{cert.title}</h3>
                    <p>{cert.subtitle}</p>
                    {cert.description && <p className="cert-desc">{cert.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Timeline;
