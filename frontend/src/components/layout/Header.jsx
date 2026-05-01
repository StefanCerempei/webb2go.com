import React, { useState, useEffect } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { getTranslation } from '../../data/translations'

const Header = () => {
    const { lang, changeLanguage } = useLanguage()
    const [mobileNavOpen, setMobileNavOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 60)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        document.body.classList.toggle('nav-open', mobileNavOpen)
    }, [mobileNavOpen])

    const toggleNav = () => setMobileNavOpen(!mobileNavOpen)
    const closeNav = () => setMobileNavOpen(false)

    const scrollToSection = (id) => {
        const element = document.getElementById(id)
        if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        closeNav()
    }

    const navItems = [
        { id: 'about', label: 'navAbout' },
        { id: 'services', label: 'navServices' },
        { id: 'projects', label: 'navProjects' },
        { id: 'team', label: 'navTeam' },
        { id: 'contact', label: 'navContact' }
    ]

    return (
        <>
            <header id="hd" className={isScrolled ? 'solid' : ''}>
                <a href="#" className="logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
                    <div className="logo-mark">
                        <svg viewBox="0 0 16 16" fill="none">
                            <path d="M2 8l4 4 8-8" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    webb<em>2go</em>
                </a>

                <nav className="nav-center">
                    {navItems.map(item => (
                        <a key={item.id} href={`#${item.id}`} onClick={(e) => { e.preventDefault(); scrollToSection(item.id) }}>
                            {getTranslation(item.label, lang)}
                        </a>
                    ))}
                </nav>

                <div className="nav-right">
                    <div className="social-row">
                        <a className="soc" href="https://instagram.com/webb2go" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="2" y="2" width="20" height="20" rx="5" />
                                <circle cx="12" cy="12" r="4" />
                                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                            </svg>
                        </a>
                        <a className="soc" href="https://facebook.com/webb2go" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                            </svg>
                        </a>
                    </div>
                    <div className="lang-pill">
                        <button className={`lb ${lang === 'ro' ? 'on' : ''}`} onClick={() => changeLanguage('ro')}>RO</button>
                        <button className={`lb ${lang === 'en' ? 'on' : ''}`} onClick={() => changeLanguage('en')}>EN</button>
                    </div>
                    <a href="#contact" className="cta-btn" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>
                        {getTranslation('ctaBtn', lang)}
                    </a>

                    <button className={`hamburger ${mobileNavOpen ? 'open' : ''}`} onClick={toggleNav} aria-label="Toggle menu" aria-expanded={mobileNavOpen}>
                        <span className="hb-bar"></span>
                        <span className="hb-bar"></span>
                        <span className="hb-bar"></span>
                    </button>
                </div>
            </header>

            <nav className={`mobile-nav ${mobileNavOpen ? 'open' : ''}`} aria-hidden={!mobileNavOpen}>
                <div className="mn-inner">
                    <div className="mn-links">
                        {navItems.map((item, index) => (
                            <a key={item.id} href={`#${item.id}`} className="mn-link" onClick={(e) => { e.preventDefault(); scrollToSection(item.id) }}>
                <span style={{ display: 'flex', alignItems: 'baseline', gap: '14px' }}>
                  <span className="mn-link-num">0{index + 1}</span>
                  <span>{getTranslation(item.label, lang)}</span>
                </span>
                                <span className="mn-link-arrow">→</span>
                            </a>
                        ))}
                    </div>
                    <div className="mn-foot">
                        <a href="#contact" className="mn-cta" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>
                            → {getTranslation('ctaBtn', lang)}
                        </a>
                        <div className="mn-lang">
                            <button className={`lb ${lang === 'ro' ? 'on' : ''}`} onClick={() => changeLanguage('ro')}>RO</button>
                            <button className={`lb ${lang === 'en' ? 'on' : ''}`} onClick={() => changeLanguage('en')}>EN</button>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Header