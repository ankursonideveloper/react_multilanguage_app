import React from 'react';
import { LanguageContext } from '../Contexts/LanguageContext';
import LanguageSelector from './LanguageSelector';

const Homepage = () => {
  const content = {
    'en': 'Welcome to the website',
    'hin': 'वेबसाइट पर आपका स्वागत है'
  };
  const [language, setLanguage] = React.useState('en');

  const changeLanguage = (event) => {
    setLanguage(event.target.value);
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
      {/* Card container with padding, shadow, and rounded corners */}
      <div className="flex flex-col items-center p-8 bg-white rounded-lg shadow-xl gap-6">
        <LanguageSelector />
        {/* Styled text for the welcome message */}
        <p className="text-3xl font-bold text-gray-800">
          {content[language]}
        </p>
      </div>
    </LanguageContext.Provider>
  );
}

export default Homepage;