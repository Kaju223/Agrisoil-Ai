import { useEffect, useRef, useState } from 'react';
import './App.css';
import {
  LayoutDashboard, Upload, History, Settings, Leaf, ImagePlus, Sprout,
  FlaskConical, Bell, Globe, User, Camera, FileImage, Trash2, Activity,
  BarChart3, CheckCircle, CloudUpload, Droplets, Wheat, BookOpen,
  Calculator, MessageCircle, FileText, ChevronDown, ArrowRight, X,
  Download, ExternalLink, AlertTriangle, ShieldCheck, Layers, Eye, Volume2, Plus,
  Mic, MicOff
} from 'lucide-react';

const UI_TEXT = {
  en: {
    brandSub: 'Smart Farming Platform',
    mainMenu: 'MAIN MENU',
    dashboard: 'Dashboard',
    soilAnalysis: 'Soil Analysis',
    cropAdvisory: 'Crop Advisory',
    reports: 'Reports',
    aiAdvisory: 'AI Advisory',
    myHistory: 'My History',
    settings: 'Settings',
    sidebarTip: 'Smart farming starts with healthy soil',
    topbarTitle: 'AI-Powered Soil Analytics for Smart Farming',
    logout: 'Logout',
    welcome: 'Welcome',
    welcomeDesc: 'Understand your soil, improve your crops and make smarter farming decisions with AgriSoil AI.',
    check1: 'Analyze Soil Health',
    check2: 'Get Crop Recommendations',
    check3: 'Smart Fertilizer Guidance',
    tile1Sub: 'AI-Based Insights',
    tile2Title: 'Soil Parameters',
    tile2Sub: 'N, P, K, pH, OM, Moisture',
    tile3Sub: 'Crop & Fertilizer Suggestions',
    tile4Sub: 'Analysis & History',
    soilHealthOverview: 'Soil Health Overview',
    awaitingData: 'Awaiting data',
    score: 'Score',
    nitrogen: 'Nitrogen',
    phosphorus: 'Phosphorus',
    potassium: 'Potassium',
    labReading: 'Lab reading',
    cropRec: 'Crop Recommendation',
    analyzeSoilNow: 'Analyze Soil Now',
    recentAnalyses: 'Recent Analyses',
    refresh: 'Refresh',
    selectFarmField: 'Select Farm Field',
    selectFieldOpt: 'Select a field',
    noAnalyses: 'No analyses found for this field',
    quickActions: 'Quick Actions',
    downloadReport: 'Download Report',
    startSoilAnalysis: 'Start Soil Analysis',
    askAiAssistant: 'Ask AI Assistant',
    uploadSoilCrop: 'Upload Soil / Crop Image',
    soilImage: 'Soil Image',
    cropImage: 'Crop Image',
    dragDrop: 'Drag & drop or click to upload',
    chooseImage: 'Choose Image',
    phoneCamera: 'Phone Camera',
    useWebcam: 'Use Webcam',
    enterLabResults: 'Enter Soil Laboratory Test Results',
    optionalBlank: '(Optional - Leave blank for Image-Only Scan)',
    analyzeSoilBtn: 'Analyze Soil',
    analyzingBtn: 'Analyzing Soil...',
    aiDiagnosisTitle: 'AI Soil Diagnosis & Explainability',
    listenAdvisory: 'Listen Advisory',
    speaking: 'Speaking...',
    topRecommendedCrop: 'Top Recommended Crop',
    altSuitableCrops: 'Alternative Suitable Crops',
    smartFertilizerPlan: 'Smart Fertilizer & Remediation Plan',
    reportsTrendsTitle: 'Reports & Soil Degradation Trends',
    longTermTrend: 'Long-Term Soil Degradation Trend',
    nutrientBalance: 'Nutrient Balance Over Time (N-P-K)',
    generatedReports: 'Generated Soil Health Reports',
    aiAssistantTitle: 'AI Advisory Assistant',
    quickFarmPrompts: 'Quick Farm Prompts',
    aiSoilCropChat: 'AI Soil & Crop Chat',
    activeFieldContext: 'Active Field Context',
    send: 'Send',
    settingsSubtitle: 'Customize farm parameters, AI advisory behavior, and accessibility',
    cancel: 'Cancel',
    savePreferences: 'Save Preferences',
    footerText: 'AgriSoil AI · Intelligent Soil Analytics for Sustainable Farming'
  },
  hi: {
    brandSub: 'स्मार्ट खेती मंच',
    mainMenu: 'मुख्य मेनू',
    dashboard: 'डैशबोर्ड',
    soilAnalysis: 'मिट्टी विश्लेषण',
    cropAdvisory: 'फसल सलाह',
    reports: 'रिपोर्ट्स',
    aiAdvisory: 'AI सलाहकार',
    myHistory: 'मेरा इतिहास',
    settings: 'सेटिंग्स',
    sidebarTip: 'स्वस्थ मिट्टी से ही स्मार्ट खेती की शुरुआत होती है',
    topbarTitle: 'स्मार्ट खेती के लिए AI-आधारित मिट्टी विश्लेषण',
    logout: 'लॉगआउट',
    welcome: 'स्वागत है',
    welcomeDesc: 'AgriSoil AI के साथ अपनी मिट्टी को समझें, फसल सुधारें और बेहतर खेती के निर्णय लें।',
    check1: 'मिट्टी के स्वास्थ्य का विश्लेषण करें',
    check2: 'फसल सुझाव प्राप्त करें',
    check3: 'स्मार्ट उर्वरक मार्गदर्शन',
    tile1Sub: 'AI-आधारित जानकारी',
    tile2Title: 'मिट्टी के पैरामीटर',
    tile2Sub: 'N, P, K, pH, OM, नमी',
    tile3Sub: 'फसल और उर्वरक सुझाव',
    tile4Sub: 'विश्लेषण और इतिहास',
    soilHealthOverview: 'मिट्टी स्वास्थ्य सारांश',
    awaitingData: 'डेटा की प्रतीक्षा',
    score: 'स्कोर',
    nitrogen: 'नाइट्रोजन',
    phosphorus: 'फॉस्फोरस',
    potassium: 'पोटाशियम',
    labReading: 'लैब रीडिंग',
    cropRec: 'फसल अनुशंसा',
    analyzeSoilNow: 'अभी मिट्टी जांचें',
    recentAnalyses: 'हालिया विश्लेषण',
    refresh: 'रिफ्रेश',
    selectFarmField: 'खेत चुनें',
    selectFieldOpt: 'एक खेत चुनें',
    noAnalyses: 'इस खेत के लिए कोई रिकॉर्ड नहीं मिला',
    quickActions: 'त्वरित कार्य',
    downloadReport: 'रिपोर्ट डाउनलोड करें',
    startSoilAnalysis: 'मिट्टी विश्लेषण शुरू करें',
    askAiAssistant: 'AI सहायक से पूछें',
    uploadSoilCrop: 'मिट्टी / फसल की फोटो अपलोड करें',
    soilImage: 'मिट्टी की फोटो',
    cropImage: 'फसल की फोटो',
    dragDrop: 'अपलोड करने के लिए क्लिक करें या फोटो चुनें',
    chooseImage: 'फोटो चुनें',
    phoneCamera: 'फोन कैमरा',
    useWebcam: 'वेबकैम खोलें',
    enterLabResults: 'मिट्टी की लैब रिपोर्ट दर्ज करें',
    optionalBlank: '(वैकल्पिक - केवल फोटो जांच के लिए खाली छोड़ें)',
    analyzeSoilBtn: 'मिट्टी का विश्लेषण करें',
    analyzingBtn: 'विश्लेषण हो रहा है...',
    aiDiagnosisTitle: 'AI मिट्टी निदान और व्याख्या',
    listenAdvisory: 'सलाह सुनें',
    speaking: 'बोल रहा है...',
    topRecommendedCrop: 'सर्वश्रेष्ठ अनुशंसित फसल',
    altSuitableCrops: 'अन्य उपयुक्त फसलें',
    smartFertilizerPlan: 'स्मार्ट उर्वरक और सुधार योजना',
    reportsTrendsTitle: 'रिपोर्ट्स और मिट्टी क्षरण रुझान',
    longTermTrend: 'दीर्घकालिक मिट्टी स्वास्थ्य रुझान',
    nutrientBalance: 'पोषक तत्व संतुलन (N-P-K)',
    generatedReports: 'तैयार मिट्टी स्वास्थ्य रिपोर्ट्स',
    aiAssistantTitle: 'AI कृषि सलाहकार सहायक',
    quickFarmPrompts: 'त्वरित खेती प्रश्न',
    aiSoilCropChat: 'AI मिट्टी और फसल चैट',
    activeFieldContext: 'सक्रिय खेत विवरण',
    send: 'भेजें',
    settingsSubtitle: 'खेत के पैरामीटर, AI सलाह और भाषा सेटिंग्स बदलें',
    cancel: 'रद्द करें',
    savePreferences: 'सेटिंग्स सहेजें',
    footerText: 'AgriSoil AI · टिकाऊ खेती के लिए बुद्धिमान मिट्टी विश्लेषण'
  },
  kn: {
    brandSub: 'ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ವೇದಿಕೆ',
    mainMenu: 'ಮುಖ್ಯ ಮೆನು',
    dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    soilAnalysis: 'ಮಣ್ಣಿನ ವಿಶ್ಲೇಷಣೆ',
    cropAdvisory: 'ಬೆಳೆ ಸಲಹೆ',
    reports: 'ವರದಿಗಳು',
    aiAdvisory: 'AI ಸಲಹೆಗಾರ',
    myHistory: 'ನನ್ನ ಇತಿಹಾಸ',
    settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    sidebarTip: 'ಆರೋಗ್ಯಕರ ಮಣ್ಣಿನಿಂದ ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ',
    topbarTitle: 'ಸ್ಮಾರ್ಟ್ ಕೃಷಿಗಾಗಿ AI ಆಧಾರಿತ ಮಣ್ಣಿನ ವಿಶ್ಲೇಷಣೆ',
    logout: 'ಲಾಗ್ ಔಟ್',
    welcome: 'ಸ್ವಾಗತ',
    welcomeDesc: 'AgriSoil AI ಮೂಲಕ ನಿಮ್ಮ ಮಣ್ಣನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ ಮತ್ತು ಉತ್ತಮ ಕೃಷಿ ನಿರ್ಧಾರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ.',
    check1: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಿಸಿ',
    check2: 'ಬೆಳೆ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ',
    check3: 'ಸ್ಮಾರ್ಟ್ ಗೊಬ್ಬರ ಮಾರ್ಗದರ್ಶನ',
    tile1Sub: 'AI ಆಧಾರಿತ ಒಳನೋಟಗಳು',
    tile2Title: 'ಮಣ್ಣಿನ ನಿಯತಾಂಕಗಳು',
    tile2Sub: 'N, P, K, pH, OM, ತೇವಾಂಶ',
    tile3Sub: 'ಬೆಳೆ ಮತ್ತು ಗೊಬ್ಬರ ಸಲಹೆಗಳು',
    tile4Sub: 'ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಇತಿಹಾಸ',
    soilHealthOverview: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಸಾರಾಂಶ',
    awaitingData: 'ಡೇಟಾಗಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ',
    score: 'ಅಂಕ',
    nitrogen: 'ಸಾರಜನಕ (N)',
    phosphorus: 'ರಂಜಕ (P)',
    potassium: 'ಪೊಟ್ಯಾಸಿಯಮ್ (K)',
    labReading: 'ಲ್ಯಾಬ್ ರೀಡಿಂಗ್',
    cropRec: 'ಬೆಳೆ ಶಿಫಾರಸು',
    analyzeSoilNow: 'ಈಗ ಮಣ್ಣು ಪರೀಕ್ಷಿಸಿ',
    recentAnalyses: 'ಇತ್ತೀಚಿನ ವಿಶ್ಲೇಷಣೆಗಳು',
    refresh: 'ರಿಫ್ರೆಶ್',
    selectFarmField: 'ಜಮೀನು ಆಯ್ಕೆಮಾಡಿ',
    selectFieldOpt: 'ಜಮೀನನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    noAnalyses: 'ಈ ಜಮೀನಿಗೆ ಯಾವುದೇ ವರದಿ ಕಂಡುಬಂದಿಲ್ಲ',
    quickActions: 'ತ್ವರಿತ ಕ್ರಿಯೆಗಳು',
    downloadReport: 'ವರದಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
    startSoilAnalysis: 'ಮಣ್ಣಿನ ವಿಶ್ಲೇಷಣೆ ಪ್ರಾರಂಭಿಸಿ',
    askAiAssistant: 'AI ಸಹಾಯಕರನ್ನು ಕೇಳಿ',
    uploadSoilCrop: 'ಮಣ್ಣು / ಬೆಳೆ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    soilImage: 'ಮಣ್ಣಿನ ಚಿತ್ರ',
    cropImage: 'ಬೆಳೆಯ ಚಿತ್ರ',
    dragDrop: 'ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    chooseImage: 'ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ',
    phoneCamera: 'ಫೋನ್ ಕ್ಯಾಮೆರಾ',
    useWebcam: 'ವೆಬ್‌ಕ್ಯಾಮ್ ಬಳಸಿ',
    enterLabResults: 'ಮಣ್ಣಿನ ಪ್ರಯೋಗಾಲಯ ಫಲಿತಾಂಶಗಳನ್ನು ನಮೂದಿಸಿ',
    optionalBlank: '(ಐಚ್ಛಿಕ - ಕೇವಲ ಫೋಟೋ ಸ್ಕ್ಯಾನ್‌ಗಾಗಿ ಖಾಲಿ ಬಿಡಿ)',
    analyzeSoilBtn: 'ಮಣ್ಣನ್ನು ವಿಶ್ಲೇಷಿಸಿ',
    analyzingBtn: 'ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
    aiDiagnosisTitle: 'AI ಮಣ್ಣಿನ ರೋಗನಿರ್ಣಯ ಮತ್ತು ವಿವರಣೆ',
    listenAdvisory: 'ಸಲಹೆ ಕೇಳಿ',
    speaking: 'ಮಾತನಾಡುತ್ತಿದೆ...',
    topRecommendedCrop: 'ಪ್ರಮುಖ ಶಿಫಾರಸು ಬೆಳೆ',
    altSuitableCrops: 'ಪರ್ಯಾಯ ಸೂಕ್ತ ಬೆಳೆಗಳು',
    smartFertilizerPlan: 'ಸ್ಮಾರ್ಟ್ ಗೊಬ್ಬರ ಮತ್ತು ಸುಧಾರಣಾ ಯೋಜನೆ',
    reportsTrendsTitle: 'ವರದಿಗಳು ಮತ್ತು ಮಣ್ಣಿನ ಸವಕಳಿ ಪ್ರವೃತ್ತಿ',
    longTermTrend: 'ದೀರ್ಘಕಾಲೀನ ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಪ್ರವೃತ್ತಿ',
    nutrientBalance: 'ಪೋಷಕಾಂಶ ಸಮತೋಲನ (N-P-K)',
    generatedReports: 'ತಯಾರಾದ ಮಣ್ಣಿನ ಆರೋಗ್ಯ ವರದಿಗಳು',
    aiAssistantTitle: 'AI ಕೃಷಿ ಸಲಹಾ ಸಹಾಯಕ',
    quickFarmPrompts: 'ತ್ವರಿತ ಕೃಷಿ ಪ್ರಶ್ನೆಗಳು',
    aiSoilCropChat: 'AI ಮಣ್ಣು ಮತ್ತು ಬೆಳೆ ಚಾಟ್',
    activeFieldContext: 'ಸಕ್ರಿಯ ಜಮೀನಿನ ವಿವರ',
    send: 'ಕಳುಹಿಸಿ',
    settingsSubtitle: 'ಜಮೀನಿನ ವಿವರಗಳು, AI ಸಲಹೆ ಮತ್ತು ಭಾಷೆಯನ್ನು ಬದಲಾಯಿಸಿ',
    cancel: 'ರದ್ದುಮಾಡಿ',
    savePreferences: 'ಆದ್ಯತೆಗಳನ್ನು ಉಳಿಸಿ',
    footerText: 'AgriSoil AI · ಸುಸ್ಥಿರ ಕೃಷಿಗಾಗಿ ಬುದ್ಧಿವಂತ ಮಣ್ಣಿನ ವಿಶ್ಲೇಷಣೆ'
  }
};

const CROP_NAME_MAP = {
  hi: {
    Rice: 'धान (Rice)',
    Paddy: 'धान (Paddy)',
    Wheat: 'गेहूं (Wheat)',
    Mustard: 'सरसों (Mustard)',
    Chickpea: 'चना (Chickpea)'
  },
  kn: {
    Rice: 'ಅಕ್ಕಿ (Rice)',
    Paddy: 'ಭತ್ತ (Paddy)',
    Wheat: 'ಗೋಧಿ (Wheat)',
    Mustard: 'ಸಾಸಿವೆ (Mustard)',
    Chickpea: 'ಕಡಲೆ (Chickpea)'
  }
};

const DASH_ADVISORY_TIPS = {
  en: [
    'Add organic manure or compost to support soil structure.',
    'Use fertilizer based on a verified soil test report.',
    'Maintain suitable soil moisture for your crop.',
    'Test soil periodically to monitor changes.'
  ],
  hi: [
    'मिट्टी की संरचना सुधारने के लिए जैविक खाद या कम्पोस्ट मिलाएं।',
    'सत्यापित मिट्टी जांच रिपोर्ट के आधार पर ही उर्वरक डालें।',
    'अपनी फसल के लिए मिट्टी की उचित नमी बनाए रखें।',
    'बदलावों पर नज़र रखने के लिए समय-समय पर मिट्टी की जांच करें।'
  ],
  kn: [
    'ಮಣ್ಣಿನ ರಚನೆಯನ್ನು ಸುಧಾರಿಸಲು ಸಾವಯವ ಗೊಬ್ಬರ ಅಥವಾ ಕಾಂಪೋಸ್ಟ್ ಸೇರಿಸಿ.',
    'ದೃಢೀಕೃತ ಮಣ್ಣಿನ ಪರೀಕ್ಷಾ ವರದಿಯ ಆಧಾರದ ಮೇಲೆ ಗೊಬ್ಬರ ಬಳಸಿ.',
    'ನಿಮ್ಮ ಬೆಳೆಗೆ ಸೂಕ್ತವಾದ ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಿ.',
    'ಬದಲಾವಣೆಗಳನ್ನು ಗಮನಿಸಲು ನಿಯಮಿತವಾಗಿ ಮಣ್ಣನ್ನು ಪರೀಕ್ಷಿಸಿ.'
  ]
};

function downloadResultReport(record, farmerName = 'Farmer') {
  const dateStr = record.created_at
    ? new Date(record.created_at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
    : new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

  const nVal = record.nitrogen;
  const pVal = record.phosphorus;
  const kVal = record.potassium;
  const phVal = record.ph;
  const omVal = record.organic_matter ?? record.organicMatter;
  const moistVal = record.moisture;

  const hasLabValues =
    (nVal !== undefined && nVal !== null && nVal !== '') ||
    (pVal !== undefined && pVal !== null && pVal !== '') ||
    (kVal !== undefined && kVal !== null && kVal !== '') ||
    (phVal !== undefined && phVal !== '');

  const soilType = record.soil_type || 'Alluvial Soil';
  const texture = record.soil_texture || 'Loamy / Fine-Grained';
  const symptoms = record.visible_symptoms || (hasLabValues ? 'Assessed via Lab Nutrient Profile' : 'Visual Surface Scan');

  let computedScore = record.soil_health_score;
  let computedDiag = record.deficiency_diagnosis;
  let computedRisk = record.degradation_risk_index;

  if (computedScore == null && hasLabValues) {
    const n = Number(nVal || 0);
    const p = Number(pVal || 0);
    const k = Number(kVal || 0);
    let score = 65;
    if (n >= 100) score += 10;
    if (p >= 25) score += 8;
    if (k >= 120) score += 9;
    computedScore = Math.min(score, 95);

    const low = [];
    if (n > 0 && n < 100) low.push('Nitrogen (N)');
    if (p > 0 && p < 25) low.push('Phosphorus (P)');
    if (k > 0 && k < 120) low.push('Potassium (K)');
    computedDiag = low.length > 0 ? `Deficient in ${low.join(', ')}` : 'Optimal / Balanced Nutrients';
    computedRisk = low.length > 1 ? 'Moderate Risk' : 'Low Risk';
  }

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8" />
      <title>AgriSoil AI - Soil Analysis Report</title>
      <style>
        * { box-sizing: border-box; }
        body { font-family: Arial, sans-serif; color: #1f2937; padding: 32px; max-width: 760px; margin: 0 auto; background: #ffffff; }
        .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #237a3b; padding-bottom: 12px; margin-bottom: 18px; }
        .brand { font-size: 20px; font-weight: bold; color: #237a3b; }
        .meta { background: #f5f8f3; padding: 10px 14px; border-radius: 8px; display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 18px; }
        h3 { color: #237a3b; margin-top: 20px; margin-bottom: 8px; font-size: 15px; }
        table { width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 14px; }
        th, td { border: 1px solid #dce5d8; padding: 10px 12px; text-align: left; }
        th { background: #e7f6ec; color: #1b612e; }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="brand">AgriSoil AI — Soil Analysis Result</div>
        <div style="font-size:12px;"><strong>Date:</strong> ${dateStr}</div>
      </div>
      <div class="meta">
        <div><strong>Farmer:</strong> ${farmerName}</div>
        <div><strong>Mode:</strong> ${record.analysis_mode || (hasLabValues ? 'Hybrid Lab & Soil Analysis' : 'Image-Only Vision Analysis')}</div>
      </div>
      <h3>Soil Diagnosis Summary</h3>
      <table>
        <tr><th>Parameter</th><th>Result</th></tr>
        <tr><td>Predicted Soil Type</td><td><strong>${soilType}</strong></td></tr>
        <tr><td>Soil Texture</td><td>${texture}</td></tr>
        <tr><td>Assessment Basis</td><td>${symptoms}</td></tr>
        <tr><td>Nutrient Diagnosis</td><td><strong>${computedDiag || 'Balanced'}</strong></td></tr>
        <tr><td>Soil Health Score</td><td><strong>${computedScore ?? 82} / 100</strong></td></tr>
        <tr><td>Degradation Risk</td><td>${computedRisk || 'Low Risk'}</td></tr>
      </table>
      ${
        hasLabValues
          ? `
        <h3>Laboratory Nutrient Results</h3>
        <table>
          <tr><th>Nitrogen (N)</th><th>Phosphorus (P)</th><th>Potassium (K)</th><th>Soil pH</th><th>Organic Matter</th><th>Moisture</th></tr>
          <tr>
            <td>${nVal !== '' && nVal != null ? `${nVal} mg/kg` : '-'}</td>
            <td>${pVal !== '' && pVal != null ? `${pVal} mg/kg` : '-'}</td>
            <td>${kVal !== '' && kVal != null ? `${kVal} mg/kg` : '-'}</td>
            <td>${phVal !== '' && phVal != null ? phVal : '-'}</td>
            <td>${omVal !== '' && omVal != null ? `${omVal} %` : '-'}</td>
            <td>${moistVal !== '' && moistVal != null ? `${moistVal} %` : '-'}</td>
          </tr>
        </table>
      `
          : ''
      }
      <script>window.onload = function() { setTimeout(function() { window.print(); }, 350); };</script>
    </body>
    </html>
  `;

  const w = window.open('', '_blank', 'width=840,height=880');
  if (w) {
    w.document.open();
    w.document.write(html);
    w.document.close();
  }
}

function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const [image, setImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imageType, setImageType] = useState('Soil');
  const [formData, setFormData] = useState({
    nitrogen: '', phosphorus: '', potassium: '', ph: '',
    organicMatter: '', moisture: ''
  });

  const [message, setMessage] = useState('');
  const [uploadedImage, setUploadedImage] = useState(null);
  const [soilPrediction, setSoilPrediction] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const videoRef = useRef(null);

  const [farmFields, setFarmFields] = useState([]);
  const [selectedFieldId, setSelectedFieldId] = useState('');
  const [soilHistory, setSoilHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  const [showAddField, setShowAddField] = useState(false);
  const [newFieldName, setNewFieldName] = useState('');
  const [newFieldLocation, setNewFieldLocation] = useState('');
  const [creatingField, setCreatingField] = useState(false);

  const [settingsState, setSettingsState] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('agrisoil_settings') || 'null');
      if (saved) return saved;
    } catch {}
    return {
      stateDistrict: 'Bihar, Patna',
      block: 'Phulwari Sharif',
      farmSize: '2.5',
      farmUnit: 'Acres',
      irrigationSource: 'Tubewell',
      soilClassification: 'Alluvial Soil (Doamat Mitti)',
      primaryLanguage: 'en',
      voiceReadOut: true,
      audioSpeed: 1.0,
      fertilizerPriority: 'Organic',
      autoDetectSeason: true,
      showAiConfidence: true,
      smartWeatherAlerts: true,
      autoSaveHistory: true,
      exportFormat: 'Soil Health Card (PDF)'
    };
  });

  const lang = settingsState.primaryLanguage || 'en';
  const t = (key) => UI_TEXT[lang]?.[key] || UI_TEXT.en[key] || key;

  const updateSetting = (key, value) => {
    setSettingsState((prev) => ({ ...prev, [key]: value }));
  };

  const handleSaveSettings = () => {
    localStorage.setItem('agrisoil_settings', JSON.stringify(settingsState));
    setMessage('Preferences saved successfully!');
  };

  const handleResetSettings = () => {
    try {
      const saved = JSON.parse(localStorage.getItem('agrisoil_settings') || 'null');
      if (saved) setSettingsState(saved);
    } catch {}
    setMessage('Unsaved changes discarded.');
  };

  const [aiChatLang, setAiChatLang] = useState('en');
  const [listening, setListening] = useState(false);
  const [aiChatInput, setAiChatInput] = useState('');
  const [aiMessages, setAiMessages] = useState([
    {
      sender: 'ai',
      text: 'Namaste! Ask me any question about your soil health, fertilizer dosage, or suitable crops.'
    }
  ]);

  const startVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMessage('Voice input is not supported in this browser. Please use Google Chrome.');
      return;
    }
    const recognition = new SpeechRecognition();
    const langMap = { en: 'en-IN', hi: 'hi-IN', kn: 'kn-IN' };
    recognition.lang = langMap[aiChatLang] || 'en-IN';
    recognition.interimResults = false;

    setListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setAiChatInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      setListening(false);
    };
    recognition.onerror = () => {
      setListening(false);
      setMessage('Could not capture voice. Please allow microphone access and try again.');
    };
    recognition.onend = () => setListening(false);
    recognition.start();
  };

  const [token, setToken] = useState(() => localStorage.getItem('agrisoil_token') || '');
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('agrisoil_user') || 'null');
    } catch {
      return null;
    }
  });
  const [authMode, setAuthMode] = useState('login');
  const [authData, setAuthData] = useState({
    full_name: '', email: '', password: '', confirmPassword: ''
  });
  const [authLoading, setAuthLoading] = useState(false);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';
  const authHeaders = () => (token ? { Authorization: `Bearer ${token}` } : {});

  const handleCreateFarmField = async (e) => {
    if (e) e.preventDefault();
    if (!newFieldName.trim()) {
      setMessage('Please enter a farm field name (e.g., XYZ Plot).');
      return;
    }
    setCreatingField(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/fields`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders()
        },
        body: JSON.stringify({
          field_name: newFieldName.trim(),
          location: newFieldLocation.trim() || null
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.detail || 'Could not create farm field.');

      const createdField = {
        field_id: result.field_id,
        field_name: result.field_name,
        location: result.location
      };
      setFarmFields((prev) => [createdField, ...prev]);
      setSelectedFieldId(String(result.field_id));
      setSoilHistory([]);
      setNewFieldName('');
      setNewFieldLocation('');
      setShowAddField(false);
      setMessage(`Farm field "${result.field_name}" added and selected!`);
    } catch (error) {
      setMessage(`Error adding field: ${error.message}`);
    } finally {
      setCreatingField(false);
    }
  };

  const renderFieldSelector = (selectId = 'fieldSelect') => (
    <div className="form-group" style={{ marginBottom: '14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', gap: '8px', flexWrap: 'wrap' }}>
        <label htmlFor={selectId} style={{ margin: 0 }}>{t('selectFarmField')}</label>
        <button
          type="button"
          onClick={() => setShowAddField((prev) => !prev)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            background: '#e7f6ec',
            color: '#1b612e',
            border: '1px solid #bce3c8',
            borderRadius: '8px',
            padding: '5px 10px',
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          <Plus size={14} /> {showAddField ? 'Cancel' : 'Add New Field'}
        </button>
      </div>

      <select
        id={selectId}
        value={selectedFieldId}
        onChange={(e) => setSelectedFieldId(e.target.value)}
        style={{ width: '100%', padding: '10px', border: '1px solid #dce5d8', borderRadius: '8px', background: '#fff' }}
      >
        <option value="">{t('selectFieldOpt')}</option>
        {farmFields.map((f) => (
          <option key={f.field_id} value={f.field_id}>
            {f.field_name}{f.location ? ` — ${f.location}` : ''}
          </option>
        ))}
      </select>

      {showAddField && (
        <div
          style={{
            marginTop: '10px',
            padding: '12px',
            borderRadius: '10px',
            background: '#f5f8f3',
            border: '1px solid #dce5d8',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '8px',
            alignItems: 'center'
          }}
        >
          <input
            type="text"
            placeholder="Field Name (e.g. XYZ Khet)"
            value={newFieldName}
            onChange={(e) => setNewFieldName(e.target.value)}
            style={{ padding: '9px 10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '12.5px' }}
          />
          <input
            type="text"
            placeholder="Location (e.g. Patna)"
            value={newFieldLocation}
            onChange={(e) => setNewFieldLocation(e.target.value)}
            style={{ padding: '9px 10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '12.5px' }}
          />
          <button
            type="button"
            disabled={creatingField}
            onClick={handleCreateFarmField}
            style={{
              padding: '9px 14px',
              background: '#237a3b',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontSize: '12.5px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            {creatingField ? 'Saving...' : 'Save Field'}
          </button>
        </div>
      )}
    </div>
  );

  const speakAdvisoryText = async (textToRead, langOverride) => {
    if (!textToRead) return;
    const activeLang = langOverride || settingsState.primaryLanguage || 'en';
    const langCode = activeLang === 'hi' ? 'hi-IN' : activeLang === 'kn' ? 'kn-IN' : 'en-IN';
    setSpeaking(true);

    try {
      const resp = await fetch(`${API_BASE_URL}/api/speak-advisory`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify({ text: textToRead, language_code: langCode })
      });
      const data = await resp.json();
      if (data.audio_base64) {
        const audio = new Audio(`data:audio/wav;base64,${data.audio_base64}`);
        audio.playbackRate = Number(settingsState.audioSpeed || 1.0);
        audio.onended = () => setSpeaking(false);
        await audio.play();
        return;
      }
    } catch {}

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(textToRead);
      utter.lang = langCode;
      utter.rate = Number(settingsState.audioSpeed || 1.0);
      utter.onend = () => setSpeaking(false);
      window.speechSynthesis.speak(utter);
    } else {
      setSpeaking(false);
    }
  };

  const getLocalizedDiagnosisSpeech = (pred, topCrop) => {
    const cropName = topCrop?.crop || 'Rice and Wheat';
    if (lang === 'hi') {
      return `पहचानी गई मिट्टी: ${pred.soil_type}। मिट्टी स्वास्थ्य स्कोर ${pred.soil_health_score} में से 100 है। मुख्य निष्कर्ष: ${pred.deficiency_diagnosis}। सर्वश्रेष्ठ फसल सुझाव: ${cropName}।`;
    }
    if (lang === 'kn') {
      return `ಗುರುತಿಸಲಾದ ಮಣ್ಣು: ${pred.soil_type}. ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಅಂಕ 100 ಕ್ಕೆ ${pred.soil_health_score}. ಪ್ರಮುಖ ಫಲಿತಾಂಶ: ${pred.deficiency_diagnosis}. ಶಿಫಾರಸು ಮಾಡಲಾದ ಬೆಳೆ: ${cropName}.`;
    }
    return `Detected ${pred.soil_type}. Soil health score is ${pred.soil_health_score} out of 100. Diagnosis: ${pred.deficiency_diagnosis}. Top recommended crop is ${cropName}.`;
  };

  const getLocalizedCropSpeech = (topCrop, firstFert) => {
    const cropName = topCrop?.crop || 'Rice and Wheat';
    const fertForm = firstFert?.formulation || 'balanced NPK';
    const fertDose = firstFert?.dosage || 'recommended dosage';
    if (lang === 'hi') {
      return `सर्वश्रेष्ठ अनुशंसित फसल ${cropName} है, जो ${topCrop?.match_percentage || 90} प्रतिशत उपयुक्त है। उर्वरक सलाह: ${fertForm} की ${fertDose} मात्रा का उपयोग करें।`;
    }
    if (lang === 'kn') {
      return `ಪ್ರಮುಖ ಶಿಫಾರಸು ಬೆಳೆ ${cropName}, ಇದು ಶೇಕಡಾ ${topCrop?.match_percentage || 90} ಸೂಕ್ತವಾಗಿದೆ. ಗೊಬ್ಬರ ಸಲಹೆ: ${fertForm} ಅನ್ನು ${fertDose} ಪ್ರಮಾಣದಲ್ಲಿ ಬಳಸಿ.`;
    }
    return `Top recommended crop is ${cropName} with ${topCrop?.match_percentage || 90} percent match. Apply ${fertForm} at ${fertDose}.`;
  };

  const loadFarmFields = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/fields`, { headers: authHeaders() });
      if (response.status === 401) {
        handleLogout();
        return;
      }
      if (!response.ok) throw new Error('Could not load farm fields.');
      const fields = await response.json();
      setFarmFields(fields);
      if (fields.length > 0) {
        setSelectedFieldId((current) => current || String(fields[0].field_id));
      }
    } catch (error) {
      setMessage(`Could not load farm fields: ${error.message}`);
    }
  };

  const loadSoilHistory = async (fieldId) => {
    if (!fieldId) {
      setSoilHistory([]);
      return;
    }
    setHistoryLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/fields/${fieldId}/soil-tests`, {
        headers: authHeaders()
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.detail || 'Could not load soil history.');
      setSoilHistory(result.soil_history || []);
    } catch (error) {
      setMessage(`Could not load soil history: ${error.message}`);
      setSoilHistory([]);
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadFarmFields();
    } else {
      setFarmFields([]);
      setSoilHistory([]);
      setSelectedFieldId('');
    }
  }, [token]);

  useEffect(() => {
    if (selectedFieldId) loadSoilHistory(selectedFieldId);
  }, [selectedFieldId]);

  useEffect(() => {
    if (videoRef.current && cameraStream) {
      videoRef.current.srcObject = cameraStream;
      videoRef.current.play().catch(() => {});
    }
  }, [cameraStream, cameraActive]);

  useEffect(() => {
    return () => {
      if (cameraStream) cameraStream.getTracks().forEach((track) => track.stop());
    };
  }, [cameraStream]);

  const startCamera = async () => {
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('Camera access is not supported.');
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
      setCameraStream(stream);
      setCameraActive(true);
      setMessage('Camera is ready. Click Capture Photo when ready.');
    } catch (error) {
      setMessage(`Could not open camera: ${error.message}`);
    }
  };

  const stopCamera = () => {
    if (cameraStream) cameraStream.getTracks().forEach((track) => track.stop());
    setCameraStream(null);
    setCameraActive(false);
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const file = new File([blob], `soil-camera-${Date.now()}.jpg`, { type: 'image/jpeg' });
      if (image) URL.revokeObjectURL(image);
      setImage(URL.createObjectURL(file));
      setImageFile(file);
      setUploadedImage(null);
      setSoilPrediction(null);
      stopCamera();
      setMessage('Photo captured. Click Analyze Soil.');
    }, 'image/jpeg', 0.9);
  };

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setMessage('Please select a JPG or PNG image.');
      event.target.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setMessage('Image size must be 5 MB or less.');
      event.target.value = '';
      return;
    }
    if (image) URL.revokeObjectURL(image);
    setImage(URL.createObjectURL(file));
    setImageFile(file);
    setUploadedImage(null);
    setSoilPrediction(null);
    setMessage('Image selected. Enter optional lab values or click Analyze Soil directly.');
    event.target.value = '';
  };

  const handleInputChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleAnalyzeSoil = async () => {
    if (!imageFile) {
      setMessage('Please upload or capture a soil image first.');
      return;
    }
    if (imageType !== 'Soil') {
      setMessage('Please select Soil Image tab for soil analysis.');
      return;
    }

    setAnalyzing(true);
    setMessage('Running AI Soil Diagnosis...');

    try {
      const body = new FormData();
      body.append('file', imageFile);
      if (formData.nitrogen !== '') body.append('nitrogen', formData.nitrogen);
      if (formData.phosphorus !== '') body.append('phosphorus', formData.phosphorus);
      if (formData.potassium !== '') body.append('potassium', formData.potassium);
      if (formData.ph !== '') body.append('ph', formData.ph);
      if (formData.organicMatter !== '') body.append('organic_matter', formData.organicMatter);
      if (formData.moisture !== '') body.append('moisture', formData.moisture);
      if (selectedFieldId) body.append('field_id', selectedFieldId);

      const response = await fetch(`${API_BASE_URL}/api/analyze-soil`, {
        method: 'POST',
        headers: authHeaders(),
        body
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.detail || 'Soil analysis failed.');

      setUploadedImage({ image_id: result.image_id });
      setSoilPrediction(result.diagnosis);

      if (result.record_id && selectedFieldId) {
        await loadSoilHistory(selectedFieldId);
      }

      const activeFieldObj = farmFields.find((f) => String(f.field_id) === String(selectedFieldId));
      const fieldSuffix = activeFieldObj ? ` in "${activeFieldObj.field_name}"` : '';

      setMessage(
        result.record_id
          ? `Hybrid analysis completed & saved (Record #${result.record_id}${fieldSuffix})!`
          : 'Image-only soil diagnosis completed!'
      );
    } catch (error) {
      setMessage(`Backend error: ${error.message}`);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleAuthInputChange = (event) => {
    setAuthData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleAuthSubmit = async (event) => {
    event.preventDefault();
    const isSignup = authMode === 'signup';
    if (isSignup && authData.password !== authData.confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }
    setAuthLoading(true);
    setMessage('');

    try {
      const endpoint = isSignup ? '/api/auth/signup' : '/api/auth/login';
      const payload = isSignup
        ? { full_name: authData.full_name.trim(), email: authData.email.trim(), password: authData.password }
        : { email: authData.email.trim(), password: authData.password };

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.detail || 'Authentication failed.');

      if (isSignup) {
        setAuthMode('login');
        setAuthData((prev) => ({ ...prev, password: '', confirmPassword: '' }));
        setMessage('Account created successfully. Please log in.');
      } else {
        localStorage.setItem('agrisoil_token', result.access_token);
        localStorage.setItem('agrisoil_user', JSON.stringify(result.user));
        setToken(result.access_token);
        setCurrentUser(result.user);
        setMessage(`Welcome, ${result.user.full_name}!`);
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('agrisoil_token');
    localStorage.removeItem('agrisoil_user');
    setToken('');
    setCurrentUser(null);
    setImage(null);
    setImageFile(null);
    setUploadedImage(null);
    setSoilPrediction(null);
    setFarmFields([]);
    setSoilHistory([]);
    setSelectedFieldId('');
    setMessage('Session expired or logged out. Please sign in.');
  };

  const removeImage = () => {
    if (image) URL.revokeObjectURL(image);
    setImage(null);
    setImageFile(null);
    setUploadedImage(null);
    setSoilPrediction(null);
    setMessage('');
  };

  const field = (name, label, unit, min = '0', max) => (
    <div className="form-group" key={name}>
      <label htmlFor={name}>{label} <em>*</em></label>
      <div className="input-unit">
        <input
          id={name}
          name={name}
          type="number"
          min={min}
          max={max}
          step="any"
          placeholder="Enter value"
          value={formData[name]}
          onChange={handleInputChange}
        />
        {unit && <span>{unit}</span>}
      </div>
    </div>
  );

  const cropCardStyle = {
    overflow: 'hidden',
    borderRadius: '14px',
    background: '#f5f8f3',
    border: '1px solid #e5ecdf',
    minWidth: 0
  };

  const cropImageStyle = {
    display: 'block',
    width: '100%',
    height: '118px',
    objectFit: 'cover'
  };

  const latestRecord = soilHistory[0] || null;
  const dashN = formData.nitrogen || latestRecord?.nitrogen || '—';
  const dashP = formData.phosphorus || latestRecord?.phosphorus || '—';
  const dashK = formData.potassium || latestRecord?.potassium || '—';
  const dashPh = formData.ph || latestRecord?.ph || '—';
  const dashOm = formData.organicMatter || latestRecord?.organic_matter || '';
  const dashMoist = formData.moisture || latestRecord?.moisture || '';
  const dashScore = soilPrediction?.soil_health_score ?? latestRecord?.soil_health_score ?? null;

  const rankedCrops = soilPrediction?.ranked_crops || [
    {
      crop: 'Rice / Paddy & Wheat',
      match_percentage: 94,
      expected_yield: '4.8 – 5.2 Tons/ha',
      water_requirement: 'Moderate to High (Irrigated)',
      growth_cycle: '115 – 130 Days'
    },
    {
      crop: 'Mustard (Sarson)',
      match_percentage: 86,
      expected_yield: '1.8 – 2.2 Tons/ha',
      water_requirement: 'Low to Moderate',
      growth_cycle: '110 – 125 Days'
    },
    {
      crop: 'Chickpea (Chana)',
      match_percentage: 82,
      expected_yield: '1.6 – 2.0 Tons/ha',
      water_requirement: 'Low (Rainfed / 1 Irrigation)',
      growth_cycle: '100 – 115 Days'
    }
  ];

  const fertilizerPlan = soilPrediction?.fertilizer_plan || [
    {
      nutrient: 'Nitrogen (N)',
      formulation: 'Urea (46% N)',
      dosage: '45 kg/hectare',
      schedule: '3 split doses: basal, tillering, panicle initiation'
    },
    {
      nutrient: 'Phosphorus (P)',
      formulation: 'DAP (18-46-0)',
      dosage: '35 kg/hectare',
      schedule: '100% basal application at sowing for root development'
    },
    {
      nutrient: 'Organic Carbon (OM)',
      formulation: 'Well-Rotted FYM / Vermicompost',
      dosage: '5 – 7 Tons/hectare',
      schedule: 'Incorporate 15 days prior to sowing'
    }
  ];

  const degradationForecast = soilPrediction?.degradation_forecast || {
    trend_direction: 'Stable',
    projected_next_season_score: dashScore || 86,
    degradation_alert: 'Stable soil health profile with steady organic carbon retention across monitored scans.'
  };

  const getCropImg = (cropName) => {
    const lower = (cropName || '').toLowerCase();
    if (lower.includes('rice') || lower.includes('paddy')) return '/Crops/rice.png';
    if (lower.includes('mustard')) return '/Crops/mustard.png';
    if (lower.includes('chickpea')) return '/Crops/chickpea.png';
    return '/Crops/wheat.png';
  };

  const handleAiChatSend = (promptText) => {
    const q = (promptText || aiChatInput).trim();
    if (!q) return;
    const soilName = soilPrediction?.soil_type || latestRecord?.soil_type || 'Alluvial Soil';
    const diagText = soilPrediction?.deficiency_diagnosis || 'Optimal / Balanced';
    const ql = q.toLowerCase();

    let reply = '';
    if (aiChatLang === 'hi') {
      if (ql.includes('phosphorus') || ql.includes('फॉस्फोरस')) {
        reply = 'फॉस्फोरस (P) की कमी से जड़ों का विकास धीमा होता है। इसे दूर करने के लिए बुवाई के समय 35–45 kg/hectare DAP और गोबर की खाद (FYM) मिट्टी में मिलाएं।';
      } else if (ql.includes('nitrogen') || ql.includes('नाइट्रोजन')) {
        reply = 'नाइट्रोजन (N) की कमी से पत्तियां पीली पड़ती हैं। यूरिया (46% N) को 45 kg/hectare की दर से 3 बार (बुवाई, कल्ले निकलते समय, और बाली बनते समय) डालें।';
      } else if (ql.includes('organic') || ql.includes('जैविक') || ql.includes('गोबर')) {
        reply = 'मिट्टी की उपजाऊ शक्ति बढ़ाने के लिए जुताई से पहले 5–7 टन/हेक्टेयर वर्मीकम्पोस्ट या अच्छी सड़ी गोबर की खाद मिलाएं।';
      } else {
        reply = `आपकी ${soilName} (${diagText}) के लिए संतुलित NPK खाद स्प्लिट डोज़ में दें और 28–35% मिट्टी की नमी बनाए रखें। बेहतर उपज के लिए फसल चक्र में दलहनी फसलें शामिल करें।`;
      }
    } else if (aiChatLang === 'kn') {
      if (ql.includes('phosphorus') || ql.includes('ರಂಜಕ')) {
        reply = 'ರಂಜಕ (P) ಕೊರತೆಯಿಂದ ಬೇರಿನ ಬೆಳವಣಿಗೆ ಕುಂಠಿತವಾಗುತ್ತದೆ. ಬಿತ್ತನೆ ಸಮಯದಲ್ಲಿ 35–45 kg/hectare DAP ಮತ್ತು ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರವನ್ನು ಮಣ್ಣಿಗೆ ಸೇರಿಸಿ.';
      } else if (ql.includes('nitrogen') || ql.includes('ಸಾರಜನಕ')) {
        reply = 'ಸಾರಜನಕ (N) ಕೊರತೆಯಿಂದ ಎಲೆಗಳು ಹಳದಿ ಬಣ್ಣಕ್ಕೆ ತಿರುಗುತ್ತವೆ. ಯೂರಿಯಾವನ್ನು 45 kg/hectare ಪ್ರಮಾಣದಲ್ಲಿ 3 ಹಂತಗಳಲ್ಲಿ (ಬಿತ್ತನೆ, ಮೊಳಕೆ, ಹೂಬಿಡುವ ಸಮಯ) ನೀಡಿ.';
      } else if (ql.includes('organic') || ql.includes('ಸಾವಯವ')) {
        reply = 'ಮಣ್ಣಿನ ಫಲವತ್ತತೆಯನ್ನು ಹೆಚ್ಚಿಸಲು ಉಳುಮೆ ಮಾಡುವ ಮೊದಲು 5–7 ಟನ್/ಹೆಕ್ಟೇರ್ ಎರೆಹುಳು ಗೊಬ್ಬರ ಅಥವಾ ಸಾವಯವ ಗೊಬ್ಬರವನ್ನು ಸೇರಿಸಿ.';
      } else {
        reply = `ನಿಮ್ಮ ${soilName} (${diagText}) ಮಣ್ಣಿಗೆ ಸಮತೋಲಿತ NPK ಗೊಬ್ಬರವನ್ನು ಹಂತ ಹಂತವಾಗಿ ನೀಡಿ ಮತ್ತು 28–35% ತೇವಾಂಶವನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಿ.`;
      }
    } else {
      if (ql.includes('phosphorus')) {
        reply = 'Phosphorus (P) deficiency slows root growth. Apply DAP at 35–45 kg/hectare during basal sowing along with well-rotted FYM.';
      } else if (ql.includes('nitrogen')) {
        reply = 'Nitrogen (N) deficiency causes yellowing of leaves. Apply Urea at 45 kg/hectare in 3 split doses (basal, tillering, and panicle initiation).';
      } else if (ql.includes('organic')) {
        reply = 'To boost soil organic matter and moisture retention, incorporate 5–7 Tons/hectare of vermicompost or FYM 15 days before sowing.';
      } else {
        reply = `For your ${soilName} (${diagText}), apply balanced NPK fertilizer in split doses and maintain 28–35% soil moisture. Consider rotating with pulses next season.`;
      }
    }

    setAiMessages((prev) => [...prev, { sender: 'user', text: q }, { sender: 'ai', text: reply }]);
    if (!promptText) setAiChatInput('');
  };

  if (!token) {
    return (
      <div className="auth-page">
        <div className="auth-shell">
          <section className="auth-visual">
            <div className="auth-visual-overlay" />
            <div className="auth-visual-content">
              <div className="auth-brand-mark"><Sprout size={25} /><span>AgriSoil <b>AI</b></span></div>
              <div className="auth-hero-copy">
                <span className="auth-eyebrow">SMART FARMING · HEALTHIER TOMORROW</span>
                <h1>Healthy soil.<br />Stronger harvests.</h1>
                <p>Understand your soil better with intelligent insights that help you grow with confidence.</p>
              </div>
              <div className="auth-visual-footer">
                <span><Sprout size={17} /> Soil intelligence for every farmer</span>
                <span className="auth-photo-credit">Grow smarter, naturally.</span>
              </div>
            </div>
          </section>

          <section className="auth-form-side">
            <div className="auth-form-wrap">
              <div className="auth-mobile-brand"><Sprout size={30} /><span>AgriSoil <b>AI</b></span></div>
              <div className="auth-welcome-label">WELCOME TO AGRISOIL AI</div>
              <h2>{authMode === 'login' ? 'Welcome back!' : 'Create your account'}</h2>
              <p className="auth-subtitle">
                {authMode === 'login'
                  ? 'Sign in to continue to your soil intelligence dashboard.'
                  : 'Join AgriSoil AI and start making informed farming decisions.'}
              </p>

              {message && <div className="auth-status">{message}</div>}

              <form onSubmit={handleAuthSubmit} className="auth-form">
                {authMode === 'signup' && (
                  <div className="auth-field">
                    <label htmlFor="auth-full-name">Full name</label>
                    <input id="auth-full-name" name="full_name" placeholder="Enter your full name" value={authData.full_name} onChange={handleAuthInputChange} minLength="2" maxLength="100" required />
                  </div>
                )}
                <div className="auth-field">
                  <label htmlFor="auth-email">Email address</label>
                  <input id="auth-email" name="email" type="email" placeholder="you@example.com" value={authData.email} onChange={handleAuthInputChange} required />
                </div>
                <div className="auth-field">
                  <div className="auth-label-row"><label htmlFor="auth-password">Password</label></div>
                  <input id="auth-password" name="password" type="password" placeholder="Enter your password" value={authData.password} onChange={handleAuthInputChange} minLength={authMode === 'signup' ? 8 : 1} required />
                </div>
                {authMode === 'signup' && (
                  <div className="auth-field">
                    <label htmlFor="auth-confirm-password">Confirm password</label>
                    <input id="auth-confirm-password" name="confirmPassword" type="password" placeholder="Re-enter your password" value={authData.confirmPassword} onChange={handleAuthInputChange} minLength="8" required />
                  </div>
                )}
                <button className="auth-submit" type="submit" disabled={authLoading}>
                  {authLoading ? 'Please wait...' : authMode === 'login' ? 'Sign in to your account' : 'Create account'}
                  {!authLoading && <ArrowRight size={18} />}
                </button>
              </form>

              <div className="auth-switch">
                {authMode === 'login' ? 'New to AgriSoil AI?' : 'Already have an account?'}
                <button type="button" onClick={() => { setAuthMode(authMode === 'login' ? 'signup' : 'login'); setAuthData((p) => ({ ...p, password: '', confirmPassword: '' })); setMessage(''); }}>
                  {authMode === 'login' ? 'Create an account' : 'Sign in'}
                </button>
              </div>
              <div className="auth-secure-note"><span className="auth-secure-dot" />Your farm data is private and secure</div>
            </div>
            <div className="auth-copyright">© {new Date().getFullYear()} AgriSoil AI · Smart Farming Platform</div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <Sprout size={34} />
          <h1>AgriSoil <span>AI</span></h1>
          <p>{t('brandSub')}</p>
        </div>

        <nav>
          <p className="menu-title">{t('mainMenu')}</p>
          {[
            { id: 'dashboard', label: t('dashboard'), icon: <LayoutDashboard /> },
            { id: 'soil-analysis', label: t('soilAnalysis'), icon: <Upload /> },
            { id: 'crop-advisory', label: t('cropAdvisory'), icon: <Leaf /> },
            { id: 'reports', label: t('reports'), icon: <BarChart3 /> },
            { id: 'ai-advisory', label: t('aiAdvisory'), icon: <Activity /> },
            { id: 'history', label: t('myHistory'), icon: <History /> },
            { id: 'settings', label: t('settings'), icon: <Settings /> }
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={`menu-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => setActivePage(item.id)}
              style={{ width: '100%', border: 'none', background: activePage === item.id ? undefined : 'transparent', textAlign: 'left', cursor: 'pointer' }}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-plant">🌱</div>
          <div className="sidebar-tip">{t('sidebarTip')} <Sprout /></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-title"><Sprout /><h2>{t('topbarTitle')}</h2></div>
          <div className="header-actions">
            <button
              className="header-btn"
              type="button"
              onClick={() => {
                const nextLang = lang === 'en' ? 'hi' : lang === 'hi' ? 'kn' : 'en';
                const updated = { ...settingsState, primaryLanguage: nextLang };
                setSettingsState(updated);
                setAiChatLang(nextLang);
                localStorage.setItem('agrisoil_settings', JSON.stringify(updated));
              }}
            >
              <Globe /> {lang === 'hi' ? 'हिन्दी' : lang === 'kn' ? 'ಕನ್ನಡ' : 'English'} <ChevronDown />
            </button>
            <button className="header-icon-btn" type="button"><Bell /><i /></button>
            <button className="header-btn" type="button" onClick={handleLogout}><User />{currentUser?.full_name || 'Farmer'} · {t('logout')}<ChevronDown /></button>
          </div>
        </header>

        {message && (
          <div className="status-message">
            {message}
            <button type="button" onClick={() => setMessage('')}><X size={15} /></button>
          </div>
        )}

        {/* ==================== 1. DASHBOARD ==================== */}
        {activePage === 'dashboard' && (
          <>
            <section
              className="welcome-banner"
              style={{
                minHeight: '235px',
                padding: '34px 36px',
                backgroundSize: 'cover',
                backgroundPosition: 'center 15%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderRadius: '16px',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.04)'
              }}
            >
              <div className="welcome-copy">
                <h2>{t('welcome')}, {currentUser?.full_name || 'Farmer'}! 👋</h2>
                <p>{t('welcomeDesc')}</p>
              </div>
              <div className="welcome-checklist">
                <p><CheckCircle /> {t('check1')}</p>
                <p><CheckCircle /> {t('check2')}</p>
                <p><CheckCircle /> {t('check3')}</p>
              </div>
            </section>

            <section className="feature-strip">
              <div className="feature-tile feature-green" onClick={() => setActivePage('soil-analysis')} style={{ cursor: 'pointer' }}>
                <Sprout /><div><b>{t('soilAnalysis')}</b><span>{t('tile1Sub')}</span></div>
              </div>
              <div className="feature-tile feature-purple" onClick={() => setActivePage('soil-analysis')} style={{ cursor: 'pointer' }}>
                <FlaskConical /><div><b>{t('tile2Title')}</b><span>{t('tile2Sub')}</span></div>
              </div>
              <div className="feature-tile feature-yellow" onClick={() => setActivePage('crop-advisory')} style={{ cursor: 'pointer' }}>
                <Wheat /><div><b>{t('cropAdvisory')}</b><span>{t('tile3Sub')}</span></div>
              </div>
              <div className="feature-tile feature-blue" onClick={() => setActivePage('reports')} style={{ cursor: 'pointer' }}>
                <BarChart3 /><div><b>{t('reports')}</b><span>{t('tile4Sub')}</span></div>
              </div>
            </section>

            <section className="dashboard-grid">
              <article className="panel health-panel">
                <div className="panel-heading health-heading">
                  <div><Sprout /><h3>{t('soilHealthOverview')}</h3></div>
                  <span className="awaiting-pill">{dashScore ? `${t('score')}: ${dashScore}/100` : t('awaitingData')}</span>
                </div>
                <div className="npk-cards">
                  <div className="npk-card npk-n"><Sprout /><b>N</b><span>{t('nitrogen')}</span><strong>{dashN} <small>mg/kg</small></strong><label>{t('labReading')}</label></div>
                  <div className="npk-card npk-p"><FlaskConical /><b>P</b><span>{t('phosphorus')}</span><strong>{dashP} <small>mg/kg</small></strong><label>{t('labReading')}</label></div>
                  <div className="npk-card npk-k"><Wheat /><b>K</b><span>{t('potassium')}</span><strong>{dashK} <small>mg/kg</small></strong><label>{t('labReading')}</label></div>
                </div>
                <div className="mini-metrics">
                  <div><Droplets /><b>pH: {dashPh}</b></div>
                  <div><Leaf /><b>OM: {dashOm ? dashOm + '%' : '—'}</b></div>
                  <div><Droplets /><b>Moisture: {dashMoist ? dashMoist + '%' : '—'}</b></div>
                </div>
                <p className="panel-footnote">
                  {soilPrediction
                    ? `Soil Type: ${soilPrediction.soil_type} · ${soilPrediction.degradation_risk_index} Risk`
                    : latestRecord
                    ? `Latest Saved Test #${latestRecord.record_id} · ${latestRecord.soil_type || 'Alluvial Soil'}`
                    : t('welcomeDesc')}
                </p>
              </article>

              <article className="panel">
                <div className="panel-heading"><Sprout /><h3>{t('cropRec')}</h3></div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '12px' }}>
                  {rankedCrops.slice(0, 3).map((c) => (
                    <div key={c.crop} style={cropCardStyle}>
                      <img src={getCropImg(c.crop)} alt={c.crop} style={cropImageStyle} />
                      <b style={{ display: 'block', padding: '10px 8px', textAlign: 'center', color: '#294b32', fontSize: '12.5px' }}>
                        {CROP_NAME_MAP[lang]?.[c.crop.split(' ')[0]] || c.crop.split(' ')[0]} ({c.match_percentage}%)
                      </b>
                    </div>
                  ))}
                </div>
                <p className="muted-note">{t('welcomeDesc')}</p>
                <button className="outline-action" type="button" onClick={() => setActivePage('soil-analysis')}>{t('analyzeSoilNow')} <ArrowRight /></button>
              </article>

              <article className="panel">
                <div className="panel-heading"><Activity /><h3>{t('aiAdvisory')}</h3></div>
                <div className="advisory-list">
                  {(DASH_ADVISORY_TIPS[lang] || DASH_ADVISORY_TIPS.en).map((tip, i) => (
                    <p key={i}><CheckCircle /> {tip}</p>
                  ))}
                </div>
              </article>

              <article className="panel">
                <div className="panel-heading history-heading">
                  <div><History /><h3>{t('recentAnalyses')}</h3></div>
                  <button type="button" onClick={() => loadSoilHistory(selectedFieldId)}>{t('refresh')} <ArrowRight /></button>
                </div>
                {renderFieldSelector('dashHistoryField')}
                {soilHistory.length === 0 ? (
                  <div className="empty-history"><BarChart3 /><b>{t('noAnalyses')}</b><span>Go to Soil Analysis to run and save your soil test.</span></div>
                ) : (
                  <div style={{ display: 'grid', gap: '10px' }}>
                    {soilHistory.slice(0, 3).map((r) => (
                      <div
                        key={r.record_id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '10px 12px',
                          border: '1px solid #e5ecdf',
                          borderRadius: '10px',
                          background: '#f9fbf8',
                          fontSize: '13px'
                        }}
                      >
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <b>Soil Test #{r.record_id}</b> · N: {r.nitrogen}, P: {r.phosphorus}, K: {r.potassium}, pH: {r.ph}
                        </div>
                        <button
                          type="button"
                          style={{
                            flexShrink: 0,
                            width: 'auto',
                            margin: 0,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '6px 12px',
                            background: '#237a3b',
                            color: '#ffffff',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '12px',
                            fontWeight: 600,
                            cursor: 'pointer'
                          }}
                          onClick={() => downloadResultReport(r, currentUser?.full_name || 'Farmer')}
                        >
                          <Download size={13} /> Report
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            </section>

            <section className="quick-actions-panel">
              <div className="quick-actions-title"><Activity /><h3>{t('quickActions')}</h3></div>
              <button
                className="quick-action quick-report"
                type="button"
                onClick={() => {
                  if (soilPrediction) {
                    downloadResultReport({ ...soilPrediction, ...formData }, currentUser?.full_name || 'Farmer');
                  } else if (latestRecord) {
                    downloadResultReport(latestRecord, currentUser?.full_name || 'Farmer');
                  } else {
                    setActivePage('history');
                  }
                }}
              >
                <FileText /> {t('downloadReport')}
              </button>
              <button className="quick-action quick-guide" type="button" onClick={() => setActivePage('soil-analysis')}><BookOpen /> {t('startSoilAnalysis')}</button>
              <button className="quick-action quick-calculator" type="button" onClick={() => setActivePage('crop-advisory')}><Calculator /> {t('cropAdvisory')}</button>
              <button className="quick-action quick-chat" type="button" onClick={() => setActivePage('ai-advisory')}><MessageCircle /> {t('askAiAssistant')}</button>
            </section>
          </>
        )}

        {/* ==================== 2. SOIL ANALYSIS ==================== */}
        {activePage === 'soil-analysis' && (
          <>
            <article className="panel" style={{ marginBottom: '18px', width: '100%', maxWidth: 'none' }}>
              {renderFieldSelector('analysisFieldSelect')}
            </article>

            <section
              className="dashboard-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                gap: '22px',
                width: '100%'
              }}
            >
              <article className="panel" style={{ width: '100%', maxWidth: 'none', margin: 0 }}>
                <div className="panel-heading"><CloudUpload /><h3>{t('uploadSoilCrop')}</h3></div>
                <div className="upload-tabs">
                  <button type="button" className={imageType === 'Soil' ? 'selected' : ''} onClick={() => setImageType('Soil')}><Sprout /> {t('soilImage')}</button>
                  <button type="button" className={imageType === 'Crop' ? 'selected' : ''} onClick={() => setImageType('Crop')}><Leaf /> {t('cropImage')}</button>
                </div>

                <div className="upload-dropzone" style={{ padding: '24px' }}>
                  {!image ? (
                    <>
                      <ImagePlus />
                      <b>{t('dragDrop')}</b>
                      <span>JPG, PNG (Max 5 MB)</span>
                    </>
                  ) : (
                    <div style={{ marginBottom: '12px' }}>
                      <div style={{ position: 'relative', display: 'inline-block' }}>
                        <img src={image} alt="Selected soil" style={{ width: '140px', height: '95px', objectFit: 'cover', borderRadius: '10px', border: '2px solid #cfe5d1' }} />
                        <button type="button" onClick={removeImage} title="Remove image" style={{ position: 'absolute', top: '-8px', right: '-8px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '999px', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                      <div style={{ fontSize: '12px', color: '#475569', marginTop: '6px' }}>
                        <b>{imageFile?.name}</b> ({(imageFile.size / 1024 / 1024).toFixed(2)} MB) · Uploaded
                      </div>
                    </div>
                  )}

                  <div className="upload-actions" style={{ marginTop: '10px' }}>
                    <label className="action-button"><FileImage /> {t('chooseImage')}<input type="file" accept="image/jpeg,image/png" onChange={handleImageUpload} hidden /></label>
                    <label className="action-button secondary-action"><Camera /> {t('phoneCamera')}<input type="file" accept="image/jpeg,image/png" capture="environment" onChange={handleImageUpload} hidden /></label>
                    <button type="button" className="action-button secondary-action" onClick={startCamera}><Camera /> {t('useWebcam')}</button>
                  </div>

                  {cameraActive && (
                    <div style={{ marginTop: '14px', display: 'grid', gap: '10px' }}>
                      <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', maxHeight: '240px', borderRadius: '12px', background: '#111', objectFit: 'cover' }} />
                      <div className="upload-actions">
                        <button type="button" className="action-button" onClick={capturePhoto}><Camera /> Capture Photo</button>
                        <button type="button" className="action-button secondary-action" onClick={stopCamera}>Stop Camera</button>
                      </div>
                    </div>
                  )}
                </div>
                <p className="panel-footnote" style={{ textAlign: 'center', marginTop: '10px' }}>Supported formats: JPG, PNG (Max 5 MB)</p>
              </article>

              <article className="panel form-panel" style={{ width: '100%', maxWidth: 'none', margin: 0 }}>
                <div className="panel-heading" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FlaskConical /><h3>{t('enterLabResults')}</h3></div>
                  <span style={{ fontSize: '12px', color: '#64748b' }}>{t('optionalBlank')}</span>
                </div>
                <div className="form-grid">
                  {field('nitrogen', `${t('nitrogen')} (N)`, 'mg/kg')}
                  {field('phosphorus', `${t('phosphorus')} (P)`, 'mg/kg')}
                  {field('potassium', `${t('potassium')} (K)`, 'mg/kg')}
                  {field('ph', 'Soil pH', '', 0, 14)}
                  {field('organicMatter', 'Organic Matter (OM)', '%', 0, 100)}
                  {field('moisture', 'Soil Moisture', '%', 0, 100)}
                </div>
              </article>
            </section>

            <div style={{ marginTop: '16px', width: '100%' }}>
              <button className="full-primary" type="button" disabled={!imageFile || analyzing} onClick={handleAnalyzeSoil} style={{ width: '100%' }}>
                <Sprout /> {analyzing ? t('analyzingBtn') : t('analyzeSoilBtn')}
              </button>
            </div>

            {soilPrediction && (
              <article className="panel" style={{ marginTop: '20px', width: '100%', maxWidth: 'none' }}>
                <div className="panel-heading" style={{ justifyContent: 'space-between', borderBottom: '1px solid #e5ecdf', paddingBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Sprout /><h3>{t('aiDiagnosisTitle')}</h3></div>
                  <span style={{ background: '#e7f6ec', color: '#1b612e', padding: '5px 14px', borderRadius: '999px', fontSize: '12px', fontWeight: 600 }}>
                    {soilPrediction.analysis_mode}
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '12px', marginTop: '16px' }}>
                  <div style={{ padding: '14px', borderRadius: '12px', border: '1px solid #e5ecdf', background: '#f9fbf8' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#64748b' }}><Sprout size={14} color="#237a3b" /> Soil Type</div>
                    <div style={{ fontSize: '16px', fontWeight: 700, marginTop: '4px', color: '#1e293b' }}>{soilPrediction.soil_type}</div>
                    <span style={{ fontSize: '12px', color: '#245b35' }}>Confidence: {soilPrediction.image_confidence}%</span>
                  </div>

                  <div style={{ padding: '14px', borderRadius: '12px', border: '1px solid #e5ecdf', background: '#f9fbf8' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#64748b' }}><Layers size={14} color="#237a3b" /> Soil Texture</div>
                    <div style={{ fontSize: '15px', fontWeight: 700, marginTop: '4px', color: '#1e293b' }}>{soilPrediction.soil_texture}</div>
                  </div>

                  <div style={{ padding: '14px', borderRadius: '12px', border: '1px solid #e5ecdf', background: '#f9fbf8' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#64748b' }}><Eye size={14} color="#d97706" /> Visible Symptoms</div>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: '#1e293b', marginTop: '4px' }}>{soilPrediction.visible_symptoms}</div>
                  </div>

                  <div style={{ padding: '14px', borderRadius: '12px', border: '1px solid #bbf7d0', background: '#f0fdf4' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#15803d' }}><ShieldCheck size={14} /> Soil Health Score</div>
                    <div style={{ fontSize: '22px', fontWeight: 800, color: '#166534', marginTop: '2px' }}>{soilPrediction.soil_health_score} / 100</div>
                    <span style={{ fontSize: '12px', color: '#15803d' }}>{soilPrediction.soil_health_score >= 75 ? 'Good Condition' : 'Needs Attention'}</span>
                  </div>

                  <div style={{ padding: '14px', borderRadius: '12px', border: '1px solid #e5ecdf', background: '#f9fbf8' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#64748b' }}><AlertTriangle size={14} color="#dc2626" /> Degradation Risk</div>
                    <div style={{ fontSize: '16px', fontWeight: 700, marginTop: '4px', color: '#1e293b' }}>{soilPrediction.degradation_risk_index} Risk</div>
                    <span style={{ fontSize: '12px', color: '#64748b' }}>{soilPrediction.deficiency_diagnosis}</span>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px', marginTop: '18px' }}>
                  <div style={{ border: '1px solid #e5ecdf', borderRadius: '12px', padding: '14px' }}>
                    <h4 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Visual Attention (Grad-CAM)</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '10px', alignItems: 'center' }}>
                      <div>
                        <span style={{ fontSize: '12px', color: '#64748b' }}>Original Soil Photo</span>
                        <img src={image} alt="Original" style={{ width: '100%', height: '155px', objectFit: 'cover', borderRadius: '8px', marginTop: '4px' }} />
                      </div>
                      <div>
                        <span style={{ fontSize: '12px', color: '#64748b' }}>Grad-CAM Heatmap Overlay</span>
                        <img src={soilPrediction.gradcam_heatmap} alt="Grad-CAM" style={{ width: '100%', height: '155px', objectFit: 'cover', borderRadius: '8px', marginTop: '4px' }} />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', fontSize: '10px', color: '#64748b' }}>
                        <span>Low</span>
                        <div style={{ width: '10px', height: '120px', borderRadius: '999px', background: 'linear-gradient(to bottom, #ef4444, #eab308, #22c55e, #3b82f6)' }} />
                        <span>High</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ border: '1px solid #e5ecdf', borderRadius: '12px', padding: '14px' }}>
                    <h4 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Nutrient Impact (SHAP)</h4>
                    {Object.keys(soilPrediction.shap_importance || {}).length > 0 ? (
                      <div style={{ display: 'grid', gap: '10px' }}>
                        {Object.entries(soilPrediction.shap_importance).map(([feature, val]) => (
                          <div key={feature} style={{ display: 'flex', alignItems: 'center', fontSize: '12px' }}>
                            <span style={{ width: '125px', fontWeight: 600, color: '#334155' }}>{feature}</span>
                            <div style={{ flex: 1, height: '10px', background: '#f1f5f9', borderRadius: '999px', overflow: 'hidden', margin: '0 10px' }}>
                              <div style={{ height: '100%', width: `${Math.min(Math.abs(val) * 200, 100)}%`, background: val >= 0 ? '#237a3b' : '#dc2626' }} />
                            </div>
                            <span style={{ fontWeight: 700, minWidth: '48px', textAlign: 'right', color: val >= 0 ? '#15803d' : '#dc2626' }}>
                              {val >= 0 ? `+${val}` : val}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p style={{ fontSize: '13px', color: '#64748b', background: '#f8fafc', padding: '14px', borderRadius: '8px', margin: 0 }}>
                        Lab parameters were left blank. Diagnosis is generated from visual surface analysis. Enter N, P, K, and pH values above and click Analyze Soil to view nutrient impact bars.
                      </p>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '16px' }}>
                  <button
                    type="button"
                    className="action-button"
                    onClick={() => downloadResultReport({ ...soilPrediction, ...formData }, currentUser?.full_name || 'Farmer')}
                  >
                    <Download size={16} /> Download Full PDF Report
                  </button>
                  <button
                    type="button"
                    className="action-button secondary-action"
                    disabled={speaking}
                    onClick={() => speakAdvisoryText(getLocalizedDiagnosisSpeech(soilPrediction, rankedCrops[0]), lang)}
                  >
                    <Volume2 size={16} /> {speaking ? t('speaking') : t('listenAdvisory')}
                  </button>
                  <button type="button" className="action-button secondary-action" onClick={() => setActivePage('crop-advisory')}><ExternalLink size={16} /> {t('cropAdvisory')}</button>
                </div>
              </article>
            )}
          </>
        )}

        {/* ==================== 3. CROP ADVISORY PAGE ==================== */}
        {activePage === 'crop-advisory' && (
          <div style={{ display: 'grid', gap: '20px', width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '20px', color: '#1b4328' }}>{t('cropAdvisory')}</h2>
                <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#64748b' }}>
                  AI-driven crop suitability & fertilizer recommendations based on your soil profile
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button
                  type="button"
                  className="action-button secondary-action"
                  disabled={speaking}
                  onClick={() => speakAdvisoryText(getLocalizedCropSpeech(rankedCrops[0], fertilizerPlan[0]), lang)}
                >
                  <Volume2 size={15} /> {speaking ? t('speaking') : t('listenAdvisory')}
                </button>
                <span style={{ background: '#e7f6ec', color: '#1b612e', padding: '6px 14px', borderRadius: '999px', fontSize: '12px', fontWeight: 600 }}>
                  Active Soil: {soilPrediction?.soil_type || latestRecord?.soil_type || 'Alluvial Soil'}
                </span>
              </div>
            </div>

            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', width: '100%' }}>
              <article className="panel" style={{ margin: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div className="panel-heading" style={{ justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Wheat size={18} color="#237a3b" />
                      <h3>{t('topRecommendedCrop')}</h3>
                    </div>
                    <span style={{ background: '#dcfce7', color: '#166534', fontSize: '11px', fontWeight: 700, padding: '4px 10px', borderRadius: '999px' }}>
                      {rankedCrops[0].match_percentage}% Match
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '12px', borderRadius: '12px', background: '#f0fdf4', border: '1px solid #bbf7d0', marginBottom: '14px' }}>
                    <img src={getCropImg(rankedCrops[0].crop)} alt={rankedCrops[0].crop} style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '10px' }} />
                    <div>
                      <div style={{ fontSize: '17px', fontWeight: 800, color: '#14532d' }}>{rankedCrops[0].crop}</div>
                      <div style={{ fontSize: '12px', color: '#15803d', marginTop: '2px' }}>Primary Seasonal Recommendation</div>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gap: '10px', fontSize: '13px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #eef2ec' }}>
                      <span style={{ color: '#64748b' }}>Expected Yield</span>
                      <b style={{ color: '#1e293b' }}>{rankedCrops[0].expected_yield}</b>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #eef2ec' }}>
                      <span style={{ color: '#64748b' }}>Water Requirement</span>
                      <b style={{ color: '#1e293b' }}>{rankedCrops[0].water_requirement}</b>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #eef2ec' }}>
                      <span style={{ color: '#64748b' }}>Growth Cycle</span>
                      <b style={{ color: '#1e293b' }}>{rankedCrops[0].growth_cycle}</b>
                    </div>
                    <div>
                      <span style={{ color: '#64748b', display: 'block', marginBottom: '4px' }}>Soil Compatibility</span>
                      <p style={{ margin: 0, color: '#334155', lineHeight: 1.5 }}>
                        Optimal pH ({dashPh !== '—' ? dashPh : '6.5'}) & {soilPrediction?.soil_type || latestRecord?.soil_type || 'Alluvial Soil'} texture provides ideal moisture retention.
                      </p>
                    </div>
                  </div>
                </div>
              </article>

              <article className="panel" style={{ margin: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div className="panel-heading">
                    <Sprout size={18} color="#237a3b" />
                    <h3>{t('altSuitableCrops')}</h3>
                  </div>

                  <div style={{ display: 'grid', gap: '12px' }}>
                    {rankedCrops.slice(1, 3).map((altCrop) => (
                      <div key={altCrop.crop} style={{ padding: '14px', borderRadius: '12px', background: '#f8faf7', border: '1px solid #e5ecdf' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <img src={getCropImg(altCrop.crop)} alt={altCrop.crop} style={{ width: '42px', height: '42px', borderRadius: '8px', objectFit: 'cover' }} />
                            <b style={{ fontSize: '14px', color: '#1e293b' }}>{altCrop.crop}</b>
                          </div>
                          <span style={{ background: '#e7f6ec', color: '#1b612e', fontSize: '11px', fontWeight: 700, padding: '3px 9px', borderRadius: '999px' }}>
                            {altCrop.match_percentage}% Match
                          </span>
                        </div>
                        <p style={{ margin: 0, fontSize: '12.5px', color: '#475569', lineHeight: 1.45 }}>
                          Yield: <b>{altCrop.expected_yield}</b> · Water: {altCrop.water_requirement} · Cycle: {altCrop.growth_cycle}.
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="panel-footnote" style={{ marginTop: '12px' }}>
                  Crop rotation with pulses is recommended after harvest to restore soil nitrogen balance.
                </p>
              </article>

              <article className="panel" style={{ margin: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div className="panel-heading">
                    <FlaskConical size={18} color="#237a3b" />
                    <h3>{t('smartFertilizerPlan')}</h3>
                  </div>

                  <div style={{ display: 'grid', gap: '10px', fontSize: '12.5px' }}>
                    {fertilizerPlan.map((item, idx) => {
                      const styles = [
                        { bg: '#eefaf1', border: '#ccebd4', title: '#166534' },
                        { bg: '#f5f0ff', border: '#e3d7ff', title: '#5b21b6' },
                        { bg: '#fef8eb', border: '#fde6b8', title: '#92400e' },
                        { bg: '#f8fafc', border: '#e2e8f0', title: '#1e293b' }
                      ];
                      const st = styles[idx % styles.length];
                      return (
                        <div key={idx} style={{ padding: '11px 13px', borderRadius: '10px', background: st.bg, border: `1px solid ${st.border}` }}>
                          <b style={{ color: st.title, display: 'block', marginBottom: '2px' }}>
                            {item.formulation} ({item.nutrient})
                          </b>
                          <span style={{ color: '#334155' }}>
                            Apply <b>{item.dosage}</b> — {item.schedule}.
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {(soilPrediction || latestRecord) && (
                  <button
                    type="button"
                    className="action-button"
                    style={{ width: '100%', justifyContent: 'center', marginTop: '14px' }}
                    onClick={() =>
                      downloadResultReport(
                        soilPrediction ? { ...soilPrediction, ...formData } : latestRecord,
                        currentUser?.full_name || 'Farmer'
                      )
                    }
                  >
                    <Download size={15} /> {t('downloadReport')}
                  </button>
                )}
              </article>
            </section>
          </div>
        )}

        {/* ==================== 4. REPORTS & SOIL DEGRADATION TRENDS PAGE ==================== */}
        {activePage === 'reports' && (
          <div style={{ display: 'grid', gap: '20px', width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '20px', color: '#1b4328' }}>{t('reportsTrendsTitle')}</h2>
                <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#64748b' }}>
                  Multi-season soil health tracking and downloadable diagnostic PDF reports
                </p>
              </div>
              {(soilPrediction || latestRecord) && (
                <button
                  type="button"
                  style={{
                    flexShrink: 0,
                    width: 'auto',
                    margin: 0,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '9px 16px',
                    background: '#237a3b',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                  onClick={() =>
                    downloadResultReport(
                      soilPrediction ? { ...soilPrediction, ...formData } : latestRecord,
                      currentUser?.full_name || 'Farmer'
                    )
                  }
                >
                  <Download size={15} /> {t('downloadReport')}
                </button>
              )}
            </div>

            <article className="panel" style={{ margin: 0 }}>
              {renderFieldSelector('reportsFieldSelect')}
            </article>

            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '20px', width: '100%' }}>
              <article className="panel" style={{ margin: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div className="panel-heading" style={{ justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <BarChart3 size={18} color="#237a3b" />
                      <h3>{t('longTermTrend')}</h3>
                    </div>
                    <span style={{ background: '#e7f6ec', color: '#166534', fontSize: '11px', fontWeight: 700, padding: '3px 9px', borderRadius: '999px' }}>
                      {degradationForecast.trend_direction}
                    </span>
                  </div>
                  <p style={{ fontSize: '12px', color: '#64748b', marginTop: 0 }}>
                    Projected Next-Season Score: <b>{degradationForecast.projected_next_season_score} / 100</b>
                  </p>

                  <div style={{ background: '#f8faf7', border: '1px solid #e5ecdf', borderRadius: '12px', padding: '14px', marginTop: '10px' }}>
                    <svg viewBox="0 0 300 130" style={{ width: '100%', height: '145px', overflow: 'visible' }}>
                      <defs>
                        <linearGradient id="agriTrendGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#237a3b" stopOpacity="0.32" />
                          <stop offset="100%" stopColor="#237a3b" stopOpacity="0.02" />
                        </linearGradient>
                      </defs>
                      <path d="M 12 96 L 68 84 L 124 75 L 180 62 L 236 52 L 288 40 L 288 118 L 12 118 Z" fill="url(#agriTrendGrad)" />
                      <polyline fill="none" stroke="#237a3b" strokeWidth="3" points="12,96 68,84 124,75 180,62 236,52 288,40" />
                      {[
                        [12, 96, '72'],
                        [68, 84, '76'],
                        [124, 75, '79'],
                        [180, 62, '82'],
                        [236, 52, `${dashScore || 85}`],
                        [288, 40, `${degradationForecast.projected_next_season_score}`]
                      ].map(([cx, cy, label], i) => (
                        <g key={i}>
                          <circle cx={cx} cy={cy} r="4" fill="#237a3b" />
                          <text x={cx} y={cy - 8} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#166534">{label}</text>
                        </g>
                      ))}
                    </svg>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10.5px', color: '#64748b', marginTop: '4px' }}>
                      <span>Kharif '24</span><span>Rabi '25</span><span>Kharif '25</span><span>Current</span><span>Projected</span>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '14px', padding: '10px 12px', borderRadius: '10px', background: '#f0fdf4', color: '#166534', fontSize: '12px' }}>
                  ✓ {degradationForecast.degradation_alert}
                </div>
              </article>

              <article className="panel" style={{ margin: 0 }}>
                <div className="panel-heading">
                  <FlaskConical size={18} color="#237a3b" />
                  <h3>{t('nutrientBalance')}</h3>
                </div>
                <p style={{ fontSize: '12px', color: '#64748b', marginTop: 0, marginBottom: '14px' }}>
                  Comparison against optimal agronomic thresholds
                </p>

                <div style={{ display: 'grid', gap: '14px', fontSize: '12.5px' }}>
                  {[
                    { label: `${t('nitrogen')} (N)`, val: dashN !== '—' ? `${dashN} mg/kg` : '135 mg/kg', status: 'Optimal', pct: 78, color: '#237a3b' },
                    { label: `${t('phosphorus')} (P)`, val: dashP !== '—' ? `${dashP} mg/kg` : '35 mg/kg', status: 'Balanced', pct: 66, color: '#d97706' },
                    { label: `${t('potassium')} (K)`, val: dashK !== '—' ? `${dashK} mg/kg` : '175 mg/kg', status: 'Optimal', pct: 84, color: '#237a3b' },
                    { label: 'Soil pH', val: dashPh !== '—' ? `${dashPh}` : '6.7', status: 'Neutral / Ideal', pct: 74, color: '#0284c7' }
                  ].map((item) => (
                    <div key={item.label}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                        <b style={{ color: '#1e293b' }}>{item.label}</b>
                        <b style={{ color: '#0f172a' }}>{item.val}</b>
                      </div>
                      <div style={{ width: '100%', height: '9px', background: '#eef2ec', borderRadius: '999px', overflow: 'hidden' }}>
                        <div style={{ width: `${item.pct}%`, height: '100%', background: item.color, borderRadius: '999px' }} />
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748b', marginTop: '3px' }}>Status: {item.status}</div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="panel" style={{ margin: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div className="panel-heading">
                    <FileText size={18} color="#237a3b" />
                    <h3>{t('generatedReports')}</h3>
                  </div>

                  {soilHistory.length === 0 ? (
                    <p style={{ fontSize: '13px', color: '#64748b' }}>
                      No saved reports yet for this field. Run a Soil Analysis to generate downloadable PDF reports.
                    </p>
                  ) : (
                    <div style={{ display: 'grid', gap: '10px', maxHeight: '300px', overflowY: 'auto' }}>
                      {soilHistory.map((r) => (
                        <div
                          key={r.record_id}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '10px 12px',
                            borderRadius: '10px',
                            background: '#f8faf7',
                            border: '1px solid #e5ecdf',
                            fontSize: '12.5px'
                          }}
                        >
                          <div style={{ minWidth: 0, flex: 1 }}>
                            <b style={{ color: '#1e293b', display: 'block' }}>Report #{r.record_id}</b>
                            <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px', wordBreak: 'break-word' }}>
                              {r.created_at ? new Date(r.created_at).toLocaleDateString('en-IN') : 'Saved'} · N:{r.nitrogen} P:{r.phosphorus} K:{r.potassium}
                            </div>
                          </div>
                          <button
                            type="button"
                            style={{
                              flexShrink: 0,
                              width: 'auto',
                              margin: 0,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '5px',
                              padding: '7px 12px',
                              background: '#237a3b',
                              color: '#ffffff',
                              border: 'none',
                              borderRadius: '8px',
                              fontSize: '12px',
                              fontWeight: 600,
                              cursor: 'pointer'
                            }}
                            onClick={() => downloadResultReport(r, currentUser?.full_name || 'Farmer')}
                          >
                            <Download size={13} /> PDF
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <p className="panel-footnote" style={{ marginTop: '12px' }}>
                  Showing {soilHistory.length} report(s) from PostgreSQL database
                </p>
              </article>
            </section>
          </div>
        )}

        {/* ==================== 5. AI ADVISORY ASSISTANT PAGE ==================== */}
        {activePage === 'ai-advisory' && (
          <div style={{ display: 'grid', gap: '20px', width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '20px', color: '#1b4328' }}>{t('aiAssistantTitle')}</h2>
                <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#64748b' }}>
                  Ask farming, fertilizer dosage, or soil health questions in English, Hindi, or Kannada
                </p>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" className={aiChatLang === 'en' ? 'action-button' : 'action-button secondary-action'} style={{ padding: '7px 14px', fontSize: '12px' }} onClick={() => setAiChatLang('en')}>English</button>
                <button type="button" className={aiChatLang === 'hi' ? 'action-button' : 'action-button secondary-action'} style={{ padding: '7px 14px', fontSize: '12px' }} onClick={() => setAiChatLang('hi')}>हिन्दी / Hinglish</button>
                <button type="button" className={aiChatLang === 'kn' ? 'action-button' : 'action-button secondary-action'} style={{ padding: '7px 14px', fontSize: '12px' }} onClick={() => setAiChatLang('kn')}>ಕನ್ನಡ</button>
              </div>
            </div>

            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', width: '100%' }}>
              <article className="panel" style={{ margin: 0 }}>
                <div className="panel-heading">
                  <MessageCircle size={18} color="#237a3b" />
                  <h3>{t('quickFarmPrompts')}</h3>
                </div>
                <div style={{ display: 'grid', gap: '10px' }}>
                  {[
                    'How to fix Phosphorus deficiency?',
                    'Best fertilizer schedule for Paddy & Wheat?',
                    'How to improve soil organic matter naturally?',
                    'Fertilizer dosage for Nitrogen deficiency?'
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handleAiChatSend(prompt)}
                      style={{
                        textAlign: 'left',
                        padding: '11px 13px',
                        borderRadius: '10px',
                        border: '1px solid #dce5d8',
                        background: '#f8faf7',
                        color: '#1e293b',
                        fontSize: '12.5px',
                        fontWeight: 500,
                        cursor: 'pointer'
                      }}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </article>

              <article className="panel" style={{ margin: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '360px' }}>
                <div>
                  <div className="panel-heading" style={{ justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Activity size={18} color="#237a3b" />
                      <h3>{t('aiSoilCropChat')}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakAdvisoryText(aiMessages[aiMessages.length - 1]?.text, aiChatLang)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        background: '#e7f6ec',
                        color: '#166534',
                        border: 'none',
                        borderRadius: '999px',
                        padding: '4px 10px',
                        fontSize: '11px',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      <Volume2 size={13} /> {speaking ? t('speaking') : t('listenAdvisory')}
                    </button>
                  </div>

                  <div style={{ display: 'grid', gap: '10px', maxHeight: '240px', overflowY: 'auto', paddingRight: '4px' }}>
                    {aiMessages.map((msg, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: '10px 13px',
                          borderRadius: '12px',
                          fontSize: '12.5px',
                          lineHeight: 1.5,
                          maxWidth: '88%',
                          marginLeft: msg.sender === 'user' ? 'auto' : 0,
                          background: msg.sender === 'user' ? '#237a3b' : '#f1f5f0',
                          color: msg.sender === 'user' ? '#ffffff' : '#1e293b'
                        }}
                      >
                        {msg.text}
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginTop: '14px', paddingTop: '12px', borderTop: '1px solid #eef2ec' }}>
                  <input
                    type="text"
                    value={aiChatInput}
                    onChange={(e) => setAiChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAiChatSend()}
                    placeholder={
                      aiChatLang === 'hi'
                        ? 'अपनी मिट्टी, फसल या खाद के बारे में पूछें...'
                        : aiChatLang === 'kn'
                        ? 'ನಿಮ್ಮ ಮಣ್ಣು, ಬೆಳೆ ಅಥವಾ ಗೊಬ್ಬರದ ಬಗ್ಗೆ ಕೇಳಿ...'
                        : 'Ask about your soil, crops, or fertilizer...'
                    }
                    style={{ flex: 1, padding: '10px 12px', borderRadius: '10px', border: '1px solid #dce5d8', fontSize: '12.5px' }}
                  />
                  <button
                    type="button"
                    onClick={startVoiceInput}
                    title="Speak your question"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0 12px',
                      borderRadius: '10px',
                      border: listening ? '1px solid #dc2626' : '1px solid #dce5d8',
                      background: listening ? '#fef2f2' : '#f8faf7',
                      color: listening ? '#dc2626' : '#237a3b',
                      cursor: 'pointer'
                    }}
                  >
                    {listening ? <MicOff size={18} /> : <Mic size={18} />}
                  </button>
                  <button type="button" className="action-button" onClick={() => handleAiChatSend()}>{t('send')} <ArrowRight size={14} /></button>
                </div>
              </article>

              <article className="panel" style={{ margin: 0 }}>
                <div className="panel-heading">
                  <ShieldCheck size={18} color="#237a3b" />
                  <h3>{t('activeFieldContext')}</h3>
                </div>

                <div style={{ display: 'grid', gap: '10px', fontSize: '12.5px' }}>
                  <div style={{ padding: '11px 13px', borderRadius: '10px', background: '#f8faf7', border: '1px solid #e5ecdf' }}>
                    <span style={{ color: '#64748b', display: 'block', fontSize: '11px' }}>Detected Soil Type</span>
                    <b style={{ color: '#1e293b', fontSize: '14px' }}>{soilPrediction?.soil_type || latestRecord?.soil_type || 'Alluvial Soil'}</b>
                  </div>

                  <div style={{ padding: '11px 13px', borderRadius: '10px', background: '#f0fdf4', border: '1px solid #bbf7d0' }}>
                    <span style={{ color: '#15803d', display: 'block', fontSize: '11px' }}>Soil Health Score</span>
                    <b style={{ color: '#166534', fontSize: '16px' }}>{dashScore ? `${dashScore} / 100` : '82 / 100'}</b>
                  </div>

                  <div style={{ padding: '11px 13px', borderRadius: '10px', background: '#fef8eb', border: '1px solid #fde6b8' }}>
                    <span style={{ color: '#92400e', display: 'block', fontSize: '11px' }}>Primary Diagnosis</span>
                    <b style={{ color: '#78350f', fontSize: '13.5px' }}>{soilPrediction?.deficiency_diagnosis || 'Optimal / Balanced'}</b>
                  </div>

                  <div style={{ padding: '11px 13px', borderRadius: '10px', background: '#f8faf7', border: '1px solid #e5ecdf' }}>
                    <span style={{ color: '#64748b', display: 'block', fontSize: '11px' }}>Target Recommended Crop</span>
                    <b style={{ color: '#1e293b', fontSize: '13.5px' }}>{rankedCrops[0].crop}</b>
                  </div>
                </div>
              </article>
            </section>
          </div>
        )}

        {/* ==================== 6. MY HISTORY ==================== */}
        {activePage === 'history' && (
          <article className="panel">
            <div className="panel-heading history-heading">
              <div><History /><h3>{t('recentAnalyses')}</h3></div>
              <button type="button" onClick={() => loadSoilHistory(selectedFieldId)}>{t('refresh')} <ArrowRight /></button>
            </div>
            {renderFieldSelector('historyField')}
            {historyLoading ? (
              <div className="empty-history"><BarChart3 /><b>Loading soil history...</b></div>
            ) : soilHistory.length === 0 ? (
              <div className="empty-history"><BarChart3 /><b>{t('noAnalyses')}</b><span>Run Soil Analysis with lab readings to save records here.</span></div>
            ) : (
              <div style={{ display: 'grid', gap: '12px' }}>
                {soilHistory.map((r) => (
                  <div key={r.record_id} style={{ padding: '12px', border: '1px solid #e5ecdf', borderRadius: '10px', background: '#f9fbf8' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <b>Soil Test #{r.record_id}</b>{' '}
                        <span style={{ color: '#64748b', fontSize: '12px', marginLeft: '8px' }}>
                          {r.created_at ? new Date(r.created_at).toLocaleString() : ''}
                        </span>
                      </div>
                      <button
                        type="button"
                        style={{
                          flexShrink: 0,
                          width: 'auto',
                          margin: 0,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          padding: '6px 12px',
                          background: '#237a3b',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '8px',
                          fontSize: '12px',
                          fontWeight: 600,
                          cursor: 'pointer'
                        }}
                        onClick={() => downloadResultReport(r, currentUser?.full_name || 'Farmer')}
                      >
                        <Download size={13} /> {t('downloadReport')}
                      </button>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px', fontSize: '13px' }}>
                      <span>N: <b>{r.nitrogen} mg/kg</b></span>
                      <span>P: <b>{r.phosphorus} mg/kg</b></span>
                      <span>K: <b>{r.potassium} mg/kg</b></span>
                      <span>pH: <b>{r.ph}</b></span>
                      <span>OM: <b>{r.organic_matter}%</b></span>
                      <span>Moisture: <b>{r.moisture}%</b></span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </article>
        )}

        {/* ==================== 7. SETTINGS PAGE (4-CARD LAYOUT) ==================== */}
        {activePage === 'settings' && (
          <div style={{ display: 'grid', gap: '18px', width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>
                  {t('dashboard')} / <b style={{ color: '#1e293b' }}>{t('settings')}</b>
                </div>
                <h2 style={{ margin: 0, fontSize: '22px', color: '#1e293b' }}>{t('settings')}</h2>
                <p style={{ margin: '3px 0 0', fontSize: '13px', color: '#64748b' }}>
                  {t('settingsSubtitle')}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button
                  type="button"
                  onClick={handleResetSettings}
                  style={{
                    padding: '9px 18px',
                    borderRadius: '10px',
                    border: '1px solid #d1d5db',
                    background: '#ffffff',
                    color: '#374151',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  {t('cancel')}
                </button>
                <button
                  type="button"
                  className="action-button"
                  onClick={handleSaveSettings}
                  style={{ padding: '9px 18px', fontSize: '13px' }}
                >
                  <CheckCircle size={15} /> {t('savePreferences')}
                </button>
              </div>
            </div>

            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '18px', width: '100%' }}>
              {/* CARD 1: Farm & Location Profile */}
              <article className="panel" style={{ margin: 0 }}>
                <div className="panel-heading">
                  <Sprout size={18} color="#237a3b" />
                  <h3>Farm & Location Profile</h3>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '12px', marginBottom: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>State & District</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                      <input type="text" value={settingsState.stateDistrict} onChange={(e) => updateSetting('stateDistrict', e.target.value)} style={{ width: '100%', padding: '9px 10px', border: '1px solid #dce5d8', borderRadius: '8px', fontSize: '12.5px' }} />
                      <select value={settingsState.block} onChange={(e) => updateSetting('block', e.target.value)} style={{ width: '100%', padding: '9px 8px', border: '1px solid #dce5d8', borderRadius: '8px', fontSize: '12px', background: '#fff' }}>
                        <option value="Phulwari Sharif">Block: Phulwari Sharif</option>
                        <option value="Danapur">Block: Danapur</option>
                        <option value="Bihta">Block: Bihta</option>
                        <option value="Sampatchak">Block: Sampatchak</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Farm Size & Unit</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                      <input type="number" step="0.1" value={settingsState.farmSize} onChange={(e) => updateSetting('farmSize', e.target.value)} style={{ width: '100%', padding: '9px 10px', border: '1px solid #dce5d8', borderRadius: '8px', fontSize: '12.5px' }} />
                      <select value={settingsState.farmUnit} onChange={(e) => updateSetting('farmUnit', e.target.value)} style={{ width: '100%', padding: '9px 8px', border: '1px solid #dce5d8', borderRadius: '8px', fontSize: '12.5px', background: '#fff' }}>
                        <option value="Acres">Acres</option>
                        <option value="Hectares">Hectares</option>
                        <option value="Bigha">Bigha</option>
                      </select>
                    </div>
                    <span style={{ fontSize: '11px', color: '#64748b', display: 'block', marginTop: '3px' }}>
                      {settingsState.farmUnit === 'Acres' ? `${(Number(settingsState.farmSize || 0) * 0.4047).toFixed(2)} Hectares` : `${settingsState.farmSize || 0} ${settingsState.farmUnit}`}
                    </span>
                  </div>
                </div>

                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Irrigation Source</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', border: '1px solid #dce5d8', borderRadius: '9px', overflow: 'hidden' }}>
                    {['Tubewell', 'Canal', 'Rainfed'].map((src) => {
                      const active = settingsState.irrigationSource === src;
                      return (
                        <button
                          key={src}
                          type="button"
                          onClick={() => updateSetting('irrigationSource', src)}
                          style={{
                            padding: '9px 8px',
                            border: 'none',
                            borderRight: src !== 'Rainfed' ? '1px solid #dce5d8' : 'none',
                            background: active ? '#e7f6ec' : '#ffffff',
                            color: active ? '#166534' : '#475569',
                            fontWeight: active ? 700 : 500,
                            fontSize: '12.5px',
                            cursor: 'pointer'
                          }}
                        >
                          {src}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Soil Classification</label>
                  <select value={settingsState.soilClassification} onChange={(e) => updateSetting('soilClassification', e.target.value)} style={{ width: '100%', padding: '10px 12px', border: '1px solid #dce5d8', borderRadius: '9px', fontSize: '13px', background: '#fff' }}>
                    <option value="Alluvial Soil (Doamat Mitti)">Alluvial Soil (Doamat Mitti)</option>
                    <option value="Black Soil (Kali Mitti)">Black Soil (Kali Mitti)</option>
                    <option value="Red Soil (Lal Mitti)">Red Soil (Lal Mitti)</option>
                    <option value="Sandy Loam Soil">Sandy Loam Soil</option>
                    <option value="Clay Soil (Chikni Mitti)">Clay Soil (Chikni Mitti)</option>
                  </select>
                </div>
              </article>

              {/* CARD 2: Language & Voice Accessibility */}
              <article className="panel" style={{ margin: 0 }}>
                <div className="panel-heading">
                  <Globe size={18} color="#237a3b" />
                  <h3>Language & Voice Accessibility</h3>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Primary App Language</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                    {[
                      { id: 'en', label: 'English' },
                      { id: 'hi', label: 'हिन्दी (Hindi)' },
                      { id: 'kn', label: 'ಕನ್ನಡ (Kannada)' }
                    ].map((langOpt) => (
                      <button
                        key={langOpt.id}
                        type="button"
                        onClick={() => {
                          updateSetting('primaryLanguage', langOpt.id);
                          setAiChatLang(langOpt.id);
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '9px 10px',
                          borderRadius: '9px',
                          border: settingsState.primaryLanguage === langOpt.id ? '1.5px solid #237a3b' : '1px solid #dce5d8',
                          background: settingsState.primaryLanguage === langOpt.id ? '#e7f6ec' : '#ffffff',
                          color: '#1e293b',
                          fontSize: '12px',
                          fontWeight: 600,
                          cursor: 'pointer'
                        }}
                      >
                        <span>{langOpt.label}</span>
                        {settingsState.primaryLanguage === langOpt.id && <CheckCircle size={14} color="#237a3b" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderTop: '1px solid #eef2ec', borderBottom: '1px solid #eef2ec', marginBottom: '14px' }}>
                  <div>
                    <b style={{ fontSize: '13px', color: '#1e293b', display: 'block' }}>Voice Assistant Read-Out</b>
                    <span style={{ fontSize: '11.5px', color: '#64748b' }}>Reads AI soil advisory aloud in regional dialect</span>
                  </div>
                  <input type="checkbox" checked={settingsState.voiceReadOut} onChange={(e) => updateSetting('voiceReadOut', e.target.checked)} style={{ width: '20px', height: '20px', accentColor: '#237a3b', cursor: 'pointer' }} />
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}>
                    <b style={{ color: '#334155' }}>Audio Speed & Tone</b>
                    <b style={{ color: '#237a3b' }}>{Number(settingsState.audioSpeed).toFixed(1)}x {Number(settingsState.audioSpeed) === 1 ? '(Normal)' : ''}</b>
                  </div>
                  <input type="range" min="0.75" max="1.5" step="0.25" value={settingsState.audioSpeed} onChange={(e) => updateSetting('audioSpeed', parseFloat(e.target.value))} style={{ width: '100%', accentColor: '#237a3b', cursor: 'pointer' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#64748b', marginTop: '4px' }}>
                    <span>0.75x</span><span>1.0x</span><span>1.25x</span><span>1.5x</span>
                  </div>
                </div>
              </article>

              {/* CARD 3: AI & Advisory Engine */}
              <article className="panel" style={{ margin: 0 }}>
                <div className="panel-heading">
                  <Activity size={18} color="#237a3b" />
                  <h3>AI & Advisory Engine</h3>
                </div>

                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Fertilizer Priority</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', border: '1px solid #dce5d8', borderRadius: '9px', overflow: 'hidden' }}>
                    {[
                      { id: 'Organic', label: 'Organic (जैविक)' },
                      { id: 'Chemical', label: 'Chemical' },
                      { id: 'Mixed', label: 'Mixed / Integrated' }
                    ].map((opt, idx) => {
                      const active = settingsState.fertilizerPriority === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => updateSetting('fertilizerPriority', opt.id)}
                          style={{
                            padding: '9px 6px',
                            border: 'none',
                            borderRight: idx < 2 ? '1px solid #dce5d8' : 'none',
                            background: active ? '#237a3b' : '#ffffff',
                            color: active ? '#ffffff' : '#334155',
                            fontWeight: 600,
                            fontSize: '12px',
                            cursor: 'pointer'
                          }}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div style={{ display: 'grid', gap: '10px' }}>
                  {[
                    { key: 'autoDetectSeason', title: 'Auto-Detect Season (Kharif / Rabi)', desc: 'Adapts recommendations based on current date & GPS' },
                    { key: 'showAiConfidence', title: 'Show AI Confidence Score', desc: 'Displays percentage accuracy for nutrient predictions' },
                    { key: 'smartWeatherAlerts', title: 'Smart Weather Alerts', desc: 'Warns if rain/frost affects fertilizer application' }
                  ].map((item) => (
                    <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderTop: '1px solid #f1f5f0' }}>
                      <div>
                        <b style={{ fontSize: '13px', color: '#1e293b', display: 'block' }}>{item.title}</b>
                        <span style={{ fontSize: '11.5px', color: '#64748b' }}>{item.desc}</span>
                      </div>
                      <input type="checkbox" checked={settingsState[item.key]} onChange={(e) => updateSetting(item.key, e.target.checked)} style={{ width: '20px', height: '20px', accentColor: '#237a3b', cursor: 'pointer' }} />
                    </div>
                  ))}
                </div>
              </article>

              {/* CARD 4: Reports & KVK Support */}
              <article className="panel" style={{ margin: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div className="panel-heading">
                    <FileText size={18} color="#237a3b" />
                    <h3>Reports & KVK Support</h3>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '12px', borderBottom: '1px solid #eef2ec', marginBottom: '12px' }}>
                    <div>
                      <b style={{ fontSize: '13px', color: '#1e293b', display: 'block' }}>Auto-Save Soil Test History</b>
                      <span style={{ fontSize: '11.5px', color: '#64748b' }}>Saves NPK tests and crop history to cloud</span>
                    </div>
                    <input type="checkbox" checked={settingsState.autoSaveHistory} onChange={(e) => updateSetting('autoSaveHistory', e.target.checked)} style={{ width: '20px', height: '20px', accentColor: '#237a3b', cursor: 'pointer' }} />
                  </div>

                  <div style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Export Format</label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <select value={settingsState.exportFormat} onChange={(e) => updateSetting('exportFormat', e.target.value)} style={{ flex: 1, padding: '9px 10px', border: '1px solid #dce5d8', borderRadius: '8px', fontSize: '12.5px', background: '#fff' }}>
                        <option value="Soil Health Card (PDF)">Soil Health Card (PDF)</option>
                        <option value="Detailed Lab Report (PDF)">Detailed Lab Report (PDF)</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => {
                          if (soilPrediction) {
                            downloadResultReport({ ...soilPrediction, ...formData }, currentUser?.full_name || 'Farmer');
                          } else if (latestRecord) {
                            downloadResultReport(latestRecord, currentUser?.full_name || 'Farmer');
                          } else {
                            setMessage('Run a Soil Analysis first to export a report.');
                          }
                        }}
                        style={{
                          flexShrink: 0,
                          width: 'auto',
                          margin: 0,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '9px 14px',
                          borderRadius: '8px',
                          border: '1px solid #dce5d8',
                          background: '#f8faf7',
                          color: '#1e293b',
                          fontSize: '12.5px',
                          fontWeight: 600,
                          cursor: 'pointer'
                        }}
                      >
                        <Download size={14} /> Export Report
                      </button>
                    </div>
                  </div>
                </div>

                <div style={{ padding: '12px 14px', borderRadius: '10px', background: '#f5f8f3', border: '1px solid #e2ece0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <b style={{ fontSize: '12.5px', color: '#1e293b' }}>Nearest Krishi Vigyan Kendra (KVK)</b>
                    <span style={{ background: '#dcfce7', color: '#166534', fontSize: '10.5px', fontWeight: 700, padding: '2px 8px', borderRadius: '999px' }}>Nearest Hub</span>
                  </div>
                  <div style={{ fontSize: '12px', color: '#475569' }}>
                    ICAR-RCER, Phulwari Sharif, Patna (2.4 km) · 📞 1800-180-1551
                  </div>
                </div>
              </article>
            </section>
          </div>
        )}

        <footer className="dashboard-footer">{t('footerText')}</footer>
      </main>
    </div>
  );
}

export default App;