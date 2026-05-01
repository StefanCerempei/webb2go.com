import React, { useEffect, useRef } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { getTranslation } from '../../data/translations'
import { servicesData } from '../../data/servicesData'

const Services = () => {
    const { lang } = useLanguage()
    const serviceRefs = useRef([])

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) entry.target.classList.add('in')
                })
            },
            { threshold: 0.08 }
        )
        serviceRefs.current.forEach(ref => {
            if (ref) observer.observe(ref)
        })
        return () => observer.disconnect()
    }, [])

    return (
        <section id="services">
            <div className="s-tag">{getTranslation('servicesTag', lang)}</div>
            <h2 className="sh" dangerouslySetInnerHTML={{ __html: getTranslation('servicesTitle', lang) }}></h2>
            <p className="s-sub">{getTranslation('servicesSub', lang)}</p>

            <div className="srv-grid">
                {servicesData.map((service, index) => (
                    <div
                        key={index}
                        className={`srv rv ${index === 1 ? 'd1' : index === 2 ? 'd2' : ''}`}
                        ref={el => serviceRefs.current[index] = el}
                    >
                        <div className="srv-ico">{service.icon}</div>
                        <h3>{service.name[lang]}</h3>
                        <p>{service.desc[lang]}</p>
                        <span className="srv-price">↗ {service.price[lang]}</span>
                        <div className="srv-arrow">→</div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Services