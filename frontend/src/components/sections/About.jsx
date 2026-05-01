import React, { useEffect, useRef } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { getTranslation } from '../../data/translations'

const About = () => {
    const { lang } = useLanguage()
    const visualRef = useRef(null)
    const textRef = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) entry.target.classList.add('in')
                })
            },
            { threshold: 0.08 }
        )
        if (visualRef.current) observer.observe(visualRef.current)
        if (textRef.current) observer.observe(textRef.current)
        return () => observer.disconnect()
    }, [])

    return (
        <section id="about">
            <div className="s-tag">{getTranslation('aboutTag', lang)}</div>
            <h2 className="sh"><span>{getTranslation('aboutTitle', lang)}</span><em>webb2go</em></h2>
            <p className="s-sub">{getTranslation('aboutSub', lang)}</p>
            <div className="about-wrap">
                <div className="about-visual rv" ref={visualRef}>
                    <div className="about-vis-bg"></div>
                    <div className="terminal">
                        <div className="term-bar">
                            <div className="tb" style={{ background: '#ff5f56' }}></div>
                            <div className="tb" style={{ background: '#ffbd2e' }}></div>
                            <div className="tb" style={{ background: '#27c93f' }}></div>
                            <span style={{ marginLeft: '8px', fontSize: '.7rem', color: 'var(--grey)' }}>webb2go — stack.js</span>
                        </div>
                        <div className="term-line"><span className="prompt">$</span><span className="kw"> const</span> <span style={{ color: '#e2c08d' }}>agency</span> = {'{'}</div>
                        <div className="term-line"><span style={{ color: 'transparent' }}>$</span>&nbsp;&nbsp;<span style={{ color: '#e2c08d' }}>name</span>: <span className="str">'webb2go'</span>,</div>
                        <div className="term-line"><span style={{ color: 'transparent' }}>$</span>&nbsp;&nbsp;<span style={{ color: '#e2c08d' }}>city</span>: <span className="str">'Timișoara'</span>,</div>
                        <div className="term-line"><span style={{ color: 'transparent' }}>$</span>&nbsp;&nbsp;<span style={{ color: '#e2c08d' }}>stack</span>: [<span className="str">'React'</span>, <span className="str">'Next.js'</span>,</div>
                        <div className="term-line"><span style={{ color: 'transparent' }}>$</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="str">'WordPress'</span>, <span className="str">'Shopify'</span>],</div>
                        <div className="term-line"><span style={{ color: 'transparent' }}>$</span>&nbsp;&nbsp;<span style={{ color: '#e2c08d' }}>deliver</span>: <span className="fn">async</span>() =&gt; <span className="str">'🚀 live'</span></div>
                        <div className="term-line"><span style={{ color: 'transparent' }}>$</span>{'};'}</div>
                        <div className="term-line"><span className="prompt">$</span><span className="kw"> agency</span>.<span className="fn">launch</span>()<span className="cursor-blink"></span></div>
                    </div>
                </div>

                <div className="about-text rv d1" ref={textRef}>
                    <h3>{getTranslation('aboutTextTitle', lang)}</h3>
                    <p dangerouslySetInnerHTML={{ __html: getTranslation('aboutTextP1', lang) }}></p>
                    <p>{getTranslation('aboutTextP2', lang)}</p>
                    <div className="stack-grid">
                        <span className="stk">React</span>
                        <span className="stk">Next.js</span>
                        <span className="stk">Node.js</span>
                        <span className="stk">WordPress</span>
                        <span className="stk">Shopify</span>
                        <span className="stk">Figma</span>
                        <span className="stk">SEO</span>
                        <span className="stk">UI/UX</span>
                        <span className="stk">WooCommerce</span>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About