import React, { useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { getTranslation } from '../../data/translations'

const Contact = () => {
    const { lang } = useLanguage()
    const [formStatus, setFormStatus] = useState(null)

    const handleSubmit = (e) => {
        e.preventDefault()
        setFormStatus('sending')
        setTimeout(() => {
            setFormStatus('sent')
            setTimeout(() => setFormStatus(null), 4000)
        }, 1000)
    }

    return (
        <section id="contact">
            <div className="s-tag">{getTranslation('contactTag', lang)}</div>
            <h2 className="sh" dangerouslySetInnerHTML={{ __html: getTranslation('contactTitle', lang) }}></h2>
            <p className="s-sub">{getTranslation('contactSub', lang)}</p>

            <div className="contact-wrap">
                <div className="cinfo rv">
                    <h3>{getTranslation('contactInfoTitle', lang)}</h3>
                    <p>{getTranslation('contactInfoDesc', lang)}</p>
                    <a href="https://wa.me/40700000000?text=Buna ziua! Sunt interesat de serviciile webb2go." className="cm-card" target="_blank" rel="noopener noreferrer">
                        <div className="cm-ico g">💬</div>
                        <div><strong>WhatsApp</strong><span>{getTranslation('whatsappDesc', lang)}</span></div>
                    </a>
                    <a href="mailto:hello@webb2go.com" className="cm-card">
                        <div className="cm-ico e">✉️</div>
                        <div><strong>hello@webb2go.com</strong><span>{getTranslation('emailDesc', lang)}</span></div>
                    </a>
                    <a href="#" className="cm-card">
                        <div className="cm-ico l">📍</div>
                        <div><strong>Timișoara, România</strong><span>{getTranslation('locationDesc', lang)}</span></div>
                    </a>
                </div>

                <form className="cform rv d1" onSubmit={handleSubmit}>
                    <div className="cf-row">
                        <div className="fg">
                            <label>{getTranslation('formName', lang)}</label>
                            <input type="text" placeholder={lang === 'ro' ? 'Ion Ionescu' : 'John Doe'} required />
                        </div>
                        <div className="fg">
                            <label>Email</label>
                            <input type="email" placeholder="ion@companie.ro" required />
                        </div>
                    </div>
                    <div className="fg">
                        <label>{getTranslation('formService', lang)}</label>
                        <select>
                            <option>{getTranslation('servicePresentation', lang) || 'Website de prezentare'}</option>
                            <option>{getTranslation('serviceShop', lang) || 'Online Shop'}</option>
                            <option>{getTranslation('serviceLanding', lang) || 'Landing Page'}</option>
                            <option>{getTranslation('serviceBlog', lang) || 'Blog Online'}</option>
                            <option>{getTranslation('serviceMenu', lang) || 'Meniu Restaurant'}</option>
                            <option>{getTranslation('serviceAudit', lang) || 'Audit Website'}</option>
                            <option>{getTranslation('serviceOther', lang) || 'Altceva'}</option>
                        </select>
                    </div>
                    <div className="fg">
                        <label>{getTranslation('formMessage', lang)}</label>
                        <textarea placeholder={lang === 'ro' ? 'Spune-ne despre proiectul tău...' : 'Tell us about your project...'} required></textarea>
                    </div>
                    <button type="submit" className="submit" disabled={formStatus === 'sending'}>
                        {formStatus === 'sending' ? (lang === 'ro' ? '✈️ Se trimite...' : '✈️ Sending...') :
                            formStatus === 'sent' ? (lang === 'ro' ? '✓ Mesaj trimis! Revenim în 24h.' : '✓ Message sent! We\'ll reply in 24h.') :
                                getTranslation('formSubmit', lang)}
                    </button>
                </form>
            </div>
        </section>
    )
}

export default Contact