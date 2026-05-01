import React, { useEffect, useRef } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { getTranslation } from '../../data/translations'
import { teamData } from '../../data/teamData'

const Team = () => {
    const { lang } = useLanguage()
    const teamRefs = useRef([])

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) entry.target.classList.add('in')
                })
            },
            { threshold: 0.08 }
        )
        teamRefs.current.forEach(ref => {
            if (ref) observer.observe(ref)
        })
        return () => observer.disconnect()
    }, [])

    return (
        <section id="team">
            <div className="s-tag">{getTranslation('teamTag', lang)}</div>
            <h2 className="sh" dangerouslySetInnerHTML={{ __html: getTranslation('teamTitle', lang) }}></h2>
            <p className="s-sub">{getTranslation('teamSub', lang)}</p>

            <div className="team-grid">
                {teamData.map((member, index) => (
                    <div
                        key={index}
                        className={`tm rv ${index === 1 ? 'd1' : index === 2 ? 'd2' : ''}`}
                        ref={el => teamRefs.current[index] = el}
                    >
                        <div className="tm-av">
                            <img src={member.img} alt={member.name} />
                        </div>
                        <h3>{member.name}</h3>
                        <div className="tm-role">{member.role[lang]}</div>
                        <p className="tm-bio">{member.bio[lang]}</p>
                        <div className="tm-links">
                            {member.linkedin && (
                                <a href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z" />
                                        <rect x="2" y="9" width="4" height="12" />
                                        <circle cx="4" cy="4" r="2" />
                                    </svg>
                                </a>
                            )}
                            {member.github && (
                                <a href={member.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0112 6.8c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10.01 10.01 0 0022 12c0-5.52-4.48-10-10-10z" />
                                    </svg>
                                </a>
                            )}
                            {member.instagram && (
                                <a href={member.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="2" y="2" width="20" height="20" rx="5" />
                                        <circle cx="12" cy="12" r="4" />
                                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                                    </svg>
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Team