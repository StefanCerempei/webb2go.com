import React from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { getTranslation } from '../../data/translations'

const Hero = () => {
    const { lang } = useLanguage()

    const scrollToSection = (id) => {
        const element = document.getElementById(id)
        if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    return (
        <section id="hero">
            <div className="hero-orb orb1"></div>
            <div className="hero-orb orb2"></div>
            <div className="hero-grid-bg"></div>
            <div className="hero-inner">
                <div className="hero-eyebrow">
                    <span className="hero-eyebrow-dot"></span>
                    <span>{getTranslation('heroEyebrow', lang)}</span>
                </div>
                <h1 className="display">
                    <span>{getTranslation('heroTitle1', lang)}</span><br />
                    <span className="lime">{getTranslation('heroTitle2', lang)}</span><br />
                    <span className="stroke">{getTranslation('heroTitle3', lang)}</span>
                </h1>
                <p className="hero-desc">{getTranslation('heroDesc', lang)}</p>
                <div className="hero-actions">
                    <a href="#contact" className="btn-lime" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>
                        {getTranslation('heroBtn1', lang)}
                    </a>
                    <a href="#projects" className="btn-ghost" onClick={(e) => { e.preventDefault(); scrollToSection('projects') }}>
                        {getTranslation('heroBtn2', lang)}
                    </a>
                </div>
                <div className="hero-numbers">
                    <div><div className="hn-val">40+</div><div className="hn-lbl">{getTranslation('projectsDelivered', lang)}</div></div>
                    <div><div className="hn-val">98%</div><div className="hn-lbl">{getTranslation('satisfiedClients', lang)}</div></div>
                    <div><div className="hn-val">3+</div><div className="hn-lbl">{getTranslation('yearsExp', lang)}</div></div>
                    <div><div className="hn-val">24h</div><div className="hn-lbl">{getTranslation('responseTime', lang)}</div></div>
                </div>
            </div>
            <div className="hero-scroll">
                <div className="scroll-line"></div>
                <span>SCROLL</span>
            </div>
        </section>
    )
}

export default Hero