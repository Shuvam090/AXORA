import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Language {
  code: string;
  name: string;
  flag: string;
}

export const languages: Language[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'or', name: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', flag: '🇮🇳' },
  { code: 'ur', name: 'اردو', flag: '🇮🇳' },
];

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<string, Record<string, string>> = {
  en: {
    'ai_support': 'AI Support',
    'progress_insights': 'Progress & Insights', 
    'professional_support': 'Professional Support',
    'resources': 'Resources',
    'community': 'Community',
    'mental_health_support': 'Mental Health Support Platform',
    'select_language': 'Select your preferred language',
    'app_displayed_in_chosen': 'The entire app will be displayed in the chosen language',
    'available_doctors': 'Available Doctors & Counsellors',
    'find_right_professional': 'Find the right mental health professional for your needs',
    'languages_spoken': 'Languages Spoken',
    'years_experience': 'years experience',
    'book_appointment': 'Book Appointment',
    'rating': 'Rating'
  },
  hi: {
    'ai_support': 'AI सहायता',
    'progress_insights': 'प्रगति और अंतर्दृष्टि',
    'professional_support': 'व्यावसायिक सहायता', 
    'resources': 'संसाधन',
    'community': 'समुदाय',
    'mental_health_support': 'मानसिक स्वास्थ्य सहायता मंच',
    'select_language': 'अपनी पसंदीदा भाषा चुनें',
    'app_displayed_in_chosen': 'पूरा ऐप चुनी गई भाषा में प्रदर्शित होगा',
    'available_doctors': 'उपलब्ध डॉक्टर और सलाहकार',
    'find_right_professional': 'अपनी आवश्यकताओं के लिए सही मानसिक स्वास्थ्य पेशेवर खोजें',
    'languages_spoken': 'बोली जाने वाली भाषाएं',
    'years_experience': 'वर्षों का अनुभव',
    'book_appointment': 'अपॉइंटमेंट बुक करें',
    'rating': 'रेटिंग'
  },
  or: {
    'ai_support': 'AI ସହାୟତା',
    'progress_insights': 'ପ୍ରଗତି ଓ ଅନ୍ତର୍ଦୃଷ୍ଟି',
    'professional_support': 'ବୃତ୍ତିଗତ ସହାୟତା',
    'resources': 'ସମ୍ବଳ',
    'community': 'ସମ୍ପ୍ରଦାୟ',
    'mental_health_support': 'ମାନସିକ ସ୍ୱାସ୍ଥ୍ୟ ସହାୟତା ପ୍ଲାଟଫର୍ମ',
    'select_language': 'ଆପଣଙ୍କର ପସନ୍ଦର ଭାଷା ବାଛନ୍ତୁ',
    'app_displayed_in_chosen': 'ସମଗ୍ର ଆପ୍ ବଛିତ ଭାଷାରେ ପ୍ରଦର୍ଶିତ ହେବ',
    'available_doctors': 'ଉପଲବ୍ଧ ଡାକ୍ତର ଓ ପରାମର୍ଶଦାତା',
    'find_right_professional': 'ଆପଣଙ୍କ ଆବଶ୍ୟକତା ପାଇଁ ସଠିକ ମାନସିକ ସ୍ୱାସ୍ଥ୍ୟ ବିଶେଷଜ୍ଞ ଖୋଜନ୍ତୁ',
    'languages_spoken': 'କଥିତ ଭାଷାସମୂହ',
    'years_experience': 'ବର୍ଷର ଅଭିଜ୍ଞତା',
    'book_appointment': 'ଆପଏଣ୍ଟମେଣ୍ଟ ବୁକ୍ କରନ୍ତୁ',
    'rating': 'ମୂଲ୍ୟାଙ୍କନ'
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(languages[0]);

  const setLanguage = (language: Language) => {
    setCurrentLanguage(language);
  };

  const t = (key: string): string => {
    return translations[currentLanguage.code]?.[key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}