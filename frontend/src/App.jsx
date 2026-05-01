import React from 'react'
import { LanguageProvider } from './contexts/LanguageContext'
import Layout from './components/layout/Layout'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Services from './components/sections/Services'
import Projects from './components/sections/Projects'
import Team from './components/sections/Team'
import Contact from './components/sections/Contact'
import CustomCursor from './components/ui/CustomCursor'
import WhatsAppButton from './components/ui/WhatsAppButton'

function App() {
    return (
        <LanguageProvider>
            <CustomCursor />
            <Layout>
                <Hero />
                <About />
                <Services />
                <Projects />
                <Team />
                <Contact />
            </Layout>
            <WhatsAppButton />
        </LanguageProvider>
    )
}

export default App