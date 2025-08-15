import React, { useContext } from 'react';
import { LanguageContext } from '../Contexts/LanguageContext';

const LanguageSelector = () => {
  const languages = [
    { value: 'en', label: 'English' }, // Changed label for clarity
    { value: 'hin', label: 'Hindi' }    // Changed label for clarity
  ];

  const { language, changeLanguage } = useContext(LanguageContext);

  return (
    // Flex container to align the label and dropdown
    <div className="flex items-center gap-4">
      {/* Styled label */}
      <label htmlFor="languages" className="text-lg font-medium text-gray-700">
        Select Language:
      </label>
      {/* Styled select dropdown */}
      <select 
        id="languages" 
        value={language} 
        onChange={changeLanguage}
        className="px-4 py-2 text-gray-900 bg-gray-50 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
      >
        {languages.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default LanguageSelector;