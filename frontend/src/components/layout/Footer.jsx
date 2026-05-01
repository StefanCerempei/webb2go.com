import React from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { getTranslation } from '../../data/translations'

const Footer = () => {
    const { lang } = useLanguage()

    const scrollToSection = (id) => {
        const element = document.getElementById(id)
        if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    const serviceItems = [
        { label: 'Website Prezentare', id: 'services' },
        { label: 'Online Shop', id: 'services' },
        { label: 'Landing Page', id: 'services' },
        { label: 'Blog Online', id: 'services' },
        { label: 'Meniu Restaurant', id: 'services' },
        { label: 'Audit Website', id: 'services' }
    ]

    const companyItems = [
        { label: 'Despre noi', id: 'about' },
        { label: 'Portofoliu', id: 'projects' },
        { label: 'Echipă', id: 'team' },
        { label: 'Contact', id: 'contact' }
    ]

    return (
        <footer>
            <div className="ft-top">
                <div className="ft-brand">
                    <a href="#" className="logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
                        <div className="logo-mark">
                            <svg viewBox="0 0 16 16" fill="none">
                                <path d="M2 8l4 4 8-8" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        webb<em>2go</em>
                    </a>
                    <p>{getTranslation('footerDesc', lang) || 'Creăm prezențe digitale care impresionează, convertesc și cresc afacerea ta.'}</p>
                    <div className="ft-soc">
                        <a href="https://instagram.com/webb2go" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="2" y="2" width="20" height="20" rx="5" />
                                <circle cx="12" cy="12" r="4" />
                                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                            </svg>
                        </a>
                        <a href="https://facebook.com/webb2go" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                            </svg>
                        </a>
                    </div>
                </div>

                <div className="ft-col">
                    <h4>{getTranslation('footerServices', lang) || 'Servicii'}</h4>
                    <ul>
                        {serviceItems.map((item, idx) => (
                            <li key={idx}>
                                <a href={`#${item.id}`} onClick={(e) => { e.preventDefault(); scrollToSection(item.id) }}>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="ft-col">
                    <h4>{getTranslation('footerCompany', lang) || 'Companie'}</h4>
                    <ul>
                        {companyItems.map((item, idx) => (
                            <li key={idx}>
                                <a href={`#${item.id}`} onClick={(e) => { e.preventDefault(); scrollToSection(item.id) }}>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="ft-col">
                    <h4>{getTranslation('footerContact', lang) || 'Contact'}</h4>
                    <ul>
                        <li><a href="mailto:hello@webb2go.com">hello@webb2go.com</a></li>
                        <li><a href="https://wa.me/40700000000">WhatsApp</a></li>
                        <li><a href="#">Timișoara, RO</a></li>
                        <li><a href="https://webb2go.com">webb2go.com</a></li>
                    </ul>
                </div>
            </div>

            <div className="ft-bot">
                <span>© {new Date().getFullYear()} <a href="#">webb2go</a>. {getTranslation('footerRights', lang)}</span>
                <div className="ft-badge">
                    <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--lime)', display: 'inline-block', animation: 'blink 2s infinite' }}></span>
                    <span>{getTranslation('footerBadge', lang)}</span>
                </div>
            </div>
        </footer>
    )
}

export default Footer