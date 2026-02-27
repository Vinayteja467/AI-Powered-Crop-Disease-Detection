import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'english' | 'telugu';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  english: {
    // Dashboard
    'welcome': 'Welcome',
    'dashboard': 'Dashboard',
    'uploadImage': 'Upload Crop Image',
    'scanHistory': 'Scan History',
    'statistics': 'Statistics',
    'totalScans': 'Total Scans',
    'healthyCrops': 'Healthy Crops',
    'diseasedCrops': 'Diseased Crops',
    'selectImage': 'Select Image',
    'selectCropType': 'Select Crop Type',
    'rice': 'Rice',
    'wheat': 'Wheat',
    'cotton': 'Cotton',
    'tomato': 'Tomato',
    'potato': 'Potato',
    'scanImage': 'Scan Image',
    'scanning': 'Scanning...',
    'noScansYet': 'No scans yet',
    'startByUploading': 'Start by uploading your first crop image',
    
    // Results
    'scanResults': 'Scan Results',
    'diseaseName': 'Disease Name',
    'confidence': 'Confidence',
    'severity': 'Severity',
    'recommendedTreatment': 'Recommended Treatment',
    'preventionTips': 'Prevention Tips',
    'healthy': 'Healthy',
    'low': 'Low',
    'medium': 'Medium',
    'high': 'High',
    
    // Profile
    'profile': 'Profile',
    'name': 'Name',
    'phone': 'Phone',
    'language': 'Language',
    'role': 'Role',
    'farmer': 'Farmer',
    'admin': 'Admin',
    'save': 'Save',
    'setupProfile': 'Setup Your Profile',
    'completeProfile': 'Please complete your profile to continue',
    
    // Admin
    'adminPanel': 'Admin Panel',
    'userManagement': 'User Management',
    'diseaseManagement': 'Disease Management',
    'scanAnalytics': 'Scan Analytics',
    'addDisease': 'Add Disease',
    'editDisease': 'Edit Disease',
    'deleteDisease': 'Delete Disease',
    'symptoms': 'Symptoms',
    'pesticide': 'Pesticide',
    'prevention': 'Prevention',
    'cropType': 'Crop Type',
  },
  telugu: {
    // Dashboard
    'welcome': 'స్వాగతం',
    'dashboard': 'డాష్‌బోర్డ్',
    'uploadImage': 'పంట చిత్రం అప్‌లోడ్ చేయండి',
    'scanHistory': 'స్కాన్ చరిత్ర',
    'statistics': 'గణాంకాలు',
    'totalScans': 'మొత్తం స్కాన్‌లు',
    'healthyCrops': 'ఆరోగ్యకరమైన పంటలు',
    'diseasedCrops': 'వ్యాధిగ్రస్త పంటలు',
    'selectImage': 'చిత్రం ఎంచుకోండి',
    'selectCropType': 'పంట రకం ఎంచుకోండి',
    'rice': 'వరి',
    'wheat': 'గోధుమ',
    'cotton': 'పత్తి',
    'tomato': 'టమాటో',
    'potato': 'బంగాళాదుంప',
    'scanImage': 'చిత్రం స్కాన్ చేయండి',
    'scanning': 'స్కాన్ చేస్తోంది...',
    'noScansYet': 'ఇంకా స్కాన్‌లు లేవు',
    'startByUploading': 'మీ మొదటి పంట చిత్రం అప్‌లోడ్ చేయడం ద్వారా ప్రారంభించండి',
    
    // Results
    'scanResults': 'స్కాన్ ఫలితాలు',
    'diseaseName': 'వ్యాధి పేరు',
    'confidence': 'విశ్వాసం',
    'severity': 'తీవ్రత',
    'recommendedTreatment': 'సిఫార్సు చేయబడిన చికిత్స',
    'preventionTips': 'నివారణ చిట్కాలు',
    'healthy': 'ఆరోగ్యకరమైన',
    'low': 'తక్కువ',
    'medium': 'మధ్యమ',
    'high': 'అధిక',
    
    // Profile
    'profile': 'ప్రొఫైల్',
    'name': 'పేరు',
    'phone': 'ఫోన్',
    'language': 'భాష',
    'role': 'పాత్ర',
    'farmer': 'రైతు',
    'admin': 'నిర్వాహకుడు',
    'save': 'సేవ్ చేయండి',
    'setupProfile': 'మీ ప్రొఫైల్ సెటప్ చేయండి',
    'completeProfile': 'కొనసాగించడానికి దయచేసి మీ ప్రొఫైల్ పూర్తి చేయండి',
    
    // Admin
    'adminPanel': 'నిర్వాహక ప్యానెల్',
    'userManagement': 'వినియోగదారు నిర్వహణ',
    'diseaseManagement': 'వ్యాధి నిర్వహణ',
    'scanAnalytics': 'స్కాన్ విశ్లేషణలు',
    'addDisease': 'వ్యాధిని జోడించండి',
    'editDisease': 'వ్యాధిని సవరించండి',
    'deleteDisease': 'వ్యాధిని తొలగించండి',
    'symptoms': 'లక్షణాలు',
    'pesticide': 'పురుగుమందు',
    'prevention': 'నివారణ',
    'cropType': 'పంట రకం',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('english');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['english']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
