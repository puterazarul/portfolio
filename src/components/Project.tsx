import React, { useState } from "react";
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Collapse from '@mui/material/Collapse';
import { projects } from '../data/projects';
import '../assets/styles/Project.scss';

function Project() {
    const [openSlug, setOpenSlug] = useState<string | null>(null);

    return (
    <div className="projects-container" id="projects">
        <h1>Projects</h1>

        <div className="projects-grid">
            {projects.map((p) => {
                const hasCaseStudy = Boolean(p.problem || p.solution || p.outcome);
                const isOpen = openSlug === p.slug;
                const link = p.liveUrl || p.githubUrl;

                return (
                <div className="project" key={p.slug}>
                    {p.image && (
                        <img
                            src={p.image}
                            alt={p.title}
                            className="zoom"
                            style={{
                                width: '100%',
                                aspectRatio: '16 / 9',
                                objectFit: 'cover',
                                borderRadius: 8,
                                display: 'block',
                            }}
                        />
                    )}

                    {link ? (
                        <a href={link} target="_blank" rel="noreferrer"><h2>{p.title}</h2></a>
                    ) : (
                        <h2>{p.title}</h2>
                    )}

                    <p style={{ opacity: 0.8, margin: '0 0 8px' }}>{p.type} · {p.status}</p>
                    <p>{p.summary}</p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '8px 0' }}>
                        {p.techStack.map((t) => (
                            <Chip key={t} size="small" label={t} variant="outlined" />
                        ))}
                    </div>

                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        {p.githubUrl && (
                            <Button size="small" href={p.githubUrl} target="_blank" rel="noreferrer">GitHub</Button>
                        )}
                        {p.liveUrl && (
                            <Button size="small" href={p.liveUrl} target="_blank" rel="noreferrer">Live demo</Button>
                        )}
                        {hasCaseStudy && (
                            <Button
                                size="small"
                                aria-expanded={isOpen}
                                onClick={() => setOpenSlug(isOpen ? null : p.slug)}
                            >
                                {isOpen ? 'Hide case study' : 'Case study'}
                            </Button>
                        )}
                    </div>

                    {hasCaseStudy && (
                        <Collapse in={isOpen} unmountOnExit>
                            <div style={{ marginTop: 12 }}>
                                {p.problem && (<><h3>Problem</h3><p>{p.problem}</p></>)}
                                {p.solution && (<><h3>Solution</h3><p>{p.solution}</p></>)}
                                {p.outcome && (<><h3>Outcome</h3><p>{p.outcome}</p></>)}
                            </div>
                        </Collapse>
                    )}
                </div>
                );
            })}
        </div>
    </div>
    );
}

export default Project;