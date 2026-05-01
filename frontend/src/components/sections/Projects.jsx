import React, { useEffect, useRef } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { getTranslation } from '../../data/translations'
import { projectsData } from '../../data/projectsData'

const Projects = () => {
    const { lang } = useLanguage()
    const projectRefs = useRef([])

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) entry.target.classList.add('in')
                })
            },
            { threshold: 0.08 }
        )
        projectRefs.current.forEach(ref => {
            if (ref) observer.observe(ref)
        })
        return () => observer.disconnect()
    }, [])

    return (
        <section id="projects">
            <div className="s-tag">{getTranslation('projectsTag', lang)}</div>
            <h2 className="sh" dangerouslySetInnerHTML={{ __html: getTranslation('projectsTitle', lang) }}></h2>
            <p className="s-sub">{getTranslation('projectsSub', lang)}</p>

            <div className="proj-grid">
                {projectsData.map((project, index) => (
                    <div
                        key={index}
                        className={`proj rv ${index === 1 ? 'd1' : index === 2 ? 'd2' : ''}`}
                        ref={el => projectRefs.current[index] = el}
                    >
                        <div className="proj-img" style={{ background: `linear-gradient(135deg, ${project.bg} 0%, ${project.bg} 100%)` }}>
                            <img className="proj-cover" src={project.img} alt={project.name} />
                            <span className="proj-num">0{index + 1}</span>
                            <div className="proj-overlay">
                                <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                                    <div className="proj-overlay-btn">{getTranslation('viewProject', lang) || 'Vezi proiectul'}</div>
                                </a>
                            </div>
                        </div>
                        <div className="proj-body">
                            <div className="proj-cat">{typeof project.cat === 'object' ? project.cat[lang] : project.cat}</div>
                            <h3>{project.name}</h3>
                            <p>{typeof project.desc === 'object' ? project.desc[lang] : project.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Projects