import React, { createContext, useState, useContext } from 'react'

const LanguageContext = createContext()

export const useLanguage = () => {
    const context = useContext(LanguageContext)
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider')
    }
    return context
}

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState('ro')

    const changeLanguage = (newLang) => {
        setLang(newLang)
        document.documentElement.lang = newLang
    }

    return (
        <LanguageContext.Provider value={{ lang, changeLanguage }}>
            {children}
        </LanguageContext.Provider>
    )
}