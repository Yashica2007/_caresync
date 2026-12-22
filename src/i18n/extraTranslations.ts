import { LanguageCode } from '@/types/caresync';

const extraEn = {
  'brand.safetyCare': 'CareSync – Your Safety, Our Care.',
  'sos.mainTitle': 'SOS – EMERGENCY HELP',
  'sos.tapSupport': 'Need help? Tap here.',
  'sos.tapForHelp': 'TAP FOR EMERGENCY HELP',
  'sos.shortcut': 'Emergency SOS',
  'sos.localAlertNote': 'Local Demo Alert Recorded (This Browser Only)',
  'sos.remoteNotConfigured':
    'Remote push/SMS delivery is not configured (no backend connected). CareSync does not contact police or ambulance.',
  'sos.locationGranted': 'Location captured',
  'sos.locationDenied': 'Location unavailable or permission denied',

  'voice.play': 'Play',
  'voice.pause': 'Pause',
  'voice.resume': 'Resume',
  'voice.stop': 'Stop',
  'voice.speed': 'Voice Speed',
  'voice.speakingNow': 'Speaking aloud...',
  'voice.paused': 'Paused',
  'voice.voiceAvailable': 'Voice active: {{voice}}',
  'voice.voiceMissing':
    'No {{lang}} voice is installed on this browser/device. CareSync will not pretend to speak it using an English voice.',
  'voice.micStart': 'Speak Question',
  'voice.micStop': 'Stop Mic',
  'voice.micListening': 'Listening ({{lang}})...',
  'voice.micUnsupported':
    'Speech recognition is not supported in this browser. You can type your question below.',

  'settings.highContrast': 'High-Contrast Mode',
  'settings.highContrastDesc': 'Boosts borders and text contrast for effortless reading.',
  'settings.darkMode': 'Dark Theme',
  'settings.darkModeDesc': 'Gentle deep indigo and teal backdrop for evening comfort.',
  'voice.readingLang': 'Reading in {{lang}}',
  'toast.languageChanged': 'Language switched to {{lang}}',
  'home.clickToExplore': 'Tap card to expand or open full view',

  'ai.q1': 'When should I take my medicine?',
  'ai.q2': 'How can I contact my caregiver?',
  'ai.q3': 'How do I use the SOS button?',
  'ai.q4': 'Show my health information.',
  'ai.q5': 'What should I do in an emergency?',
  'ai.demoAiNote':
    'Demo AI Mode: Uses safe local multilingual responses. No external AI model API is connected.',

  'home.upcomingReminders': 'Upcoming Reminders',
  'home.voiceShortcut': 'Voice Assistant',
  'home.accessibilityShortcut': 'Accessibility & Contrast',
  'home.locationSharingStatus': 'Location Status',
  'home.familyConnectionCard': 'Family & Caregivers',
  'home.readDashboard': 'Read Overview Aloud',

  'caregiver.recentActivities': 'Recent Activities',
  'caregiver.elderlyProfile': 'Elderly Member Profile',
  'caregiver.localSyncNotice':
    'Local Browser Demo: Information shown updates live from LocalStorage in this browser, not across separate physical devices.',

  'health.trendStable': 'Steady',
  'health.trendUp': 'Up from last',
  'health.trendDown': 'Down from last',
  'health.manualSourceNote':
    'Manually entered & demo records only — not measured by a connected medical sensor.',

  'loc.remoteNotice':
    'Local Demo Only: Location is saved in this browser. Remote family devices require backend sync.',

  'footer.rights': 'CareSync – Your Safety, Our Care.',
  'footer.disclaimer':
    'Prototype Demo: LocalStorage persistence only. Not a replacement for doctors or emergency dispatch (112 / 108 / 911).',
};

export type ExtraTranslationKey = keyof typeof extraEn;
type ExtraDict = Record<ExtraTranslationKey, string>;

const extraTa: ExtraDict = {
  'brand.safetyCare': 'CareSync – உங்கள் பாதுகாப்பு, எங்கள் அக்கறை.',
  'sos.mainTitle': 'SOS – அவசர உதவி',
  'sos.tapSupport': 'உதவி வேண்டுமா? இங்கே தட்டவும்.',
  'sos.tapForHelp': 'அவசர உதவிக்கு இங்கே தட்டவும்',
  'sos.shortcut': 'அவசர SOS',
  'sos.localAlertNote': 'உள்ளூர் மாதிரி எச்சரிக்கை பதிவு செய்யப்பட்டது (இந்த உலாவி மட்டும்)',
  'sos.remoteNotConfigured':
    'தொலைதூர SMS/அறிவிப்பு சேவை இணைக்கப்படவில்லை. CareSync காவல்துறை அல்லது ஆம்புலன்ஸை அழைக்காது.',
  'sos.locationGranted': 'இருப்பிடம் பதிவு செய்யப்பட்டது',
  'sos.locationDenied': 'இருப்பிடம் கிடைக்கவில்லை அல்லது அனுமதி மறுக்கப்பட்டது',

  'voice.play': 'இயக்கு',
  'voice.pause': 'இடைநிறுத்து',
  'voice.resume': 'தொடர்',
  'voice.stop': 'நிறுத்து',
  'voice.speed': 'குரல் வேகம்',
  'voice.speakingNow': 'தமிழில் / தேர்ந்தெடுத்த மொழியில் பேசுகிறது...',
  'voice.paused': 'இடைநிறுத்தப்பட்டது',
  'voice.voiceAvailable': 'குரல் தயார்: {{voice}}',
  'voice.voiceMissing':
    'இந்த சாதனத்தில் {{lang}} குரல் நிறுவப்படவில்லை. ஆங்கிலக் குரலில் போலியாகப் பேசாது.',
  'voice.micStart': 'பேசி கேளுங்கள்',
  'voice.micStop': 'மைக் நிறுத்து',
  'voice.micListening': 'கேட்கிறது ({{lang}})...',
  'voice.micUnsupported':
    'இந்த உலாவியில் குரல் உள்ளீடு ஆதரிக்கப்படவில்லை. கீழே தட்டச்சு செய்யவும்.',

  'settings.highContrast': 'உயர்-மாறுபாடு பயன்முறை (High Contrast)',
  'settings.highContrastDesc': 'எளிதாகப் படிக்க எழுத்து மற்றும் ஓரங்களைத் தெளிவாக்கும்.',
  'settings.darkMode': 'இருண்ட தீம் (Dark Mode)',
  'settings.darkModeDesc': 'இரவு நேர வசதிக்கான ஆழமான நீல-பச்சை பின்னணி.',
  'voice.readingLang': '{{lang}} மொழியில் படிக்கிறது',
  'toast.languageChanged': 'மொழி {{lang}} ஆக மாற்றப்பட்டது',
  'home.clickToExplore': 'விவரங்களைப் பார்க்க தட்டவும்',

  'ai.q1': 'நான் என் மருந்தை எப்போது எடுக்க வேண்டும்?',
  'ai.q2': 'என் பராமரிப்பாளரை எப்படித் தொடர்பு கொள்வது?',
  'ai.q3': 'SOS பொத்தானை எப்படிப் பயன்படுத்துவது?',
  'ai.q4': 'என் உடல்நலத் தகவலைக் காட்டு.',
  'ai.q5': 'அவசர நிலையில் நான் என்ன செய்ய வேண்டும்?',
  'ai.demoAiNote':
    'மாதிரி AI நிலை: பாதுகாப்பான உள்ளூர் பதில்கள் மட்டுமே. வெளிப்புற AI API இணைக்கப்படவில்லை.',

  'home.upcomingReminders': 'வரவிருக்கும் நினைவூட்டல்கள்',
  'home.voiceShortcut': 'குரல் உதவியாளர்',
  'home.accessibilityShortcut': 'எழுத்து & மாறுபாடு',
  'home.locationSharingStatus': 'இருப்பிட நிலை',
  'home.familyConnectionCard': 'குடும்பம் & பராமரிப்பாளர்கள்',
  'home.readDashboard': 'சுருக்கத்தை உரக்கப் படி',

  'caregiver.recentActivities': 'சமீபத்திய செயல்பாடுகள்',
  'caregiver.elderlyProfile': 'முதியோர் சுயவிவரம்',
  'caregiver.localSyncNotice':
    'உள்ளூர் உலாவி மாதிரி: இந்தத் தகவல்கள் இந்த உலாவியின் LocalStorage-இலிருந்து மட்டுமே புதுப்பிக்கப்படுகின்றன.',

  'health.trendStable': 'சீரானது',
  'health.trendUp': 'முந்தையதை விட அதிகம்',
  'health.trendDown': 'முந்தையதை விட குறைவு',
  'health.manualSourceNote':
    'பயனர் உள்ளிட்ட மற்றும் மாதிரி பதிவுகள் மட்டுமே — மருத்துவ சென்சாரிலிருந்து அல்ல.',

  'loc.remoteNotice':
    'மாதிரி நிலை மட்டும்: இருப்பிடம் இந்த உலாவியில் சேமிக்கப்படுகிறது. தொலைதூர குடும்ப சாதனங்களுக்கு பின்தள இணைப்பு தேவை.',

  'footer.rights': 'CareSync – உங்கள் பாதுகாப்பு, எங்கள் அக்கறை.',
  'footer.disclaimer':
    'மாதிரி செயலி: LocalStorage மட்டுமே. மருத்துவர் அல்லது அவசர சேவைக்கு (112 / 108) மாற்றல்ல.',
};

const extraHi: ExtraDict = {
  'brand.safetyCare': 'CareSync – आपकी सुरक्षा, हमारी देखभाल।',
  'sos.mainTitle': 'SOS – आपातकालीन सहायता',
  'sos.tapSupport': 'मदद चाहिए? यहाँ दबाएं।',
  'sos.tapForHelp': 'आपातकालीन मदद के लिए दबाएं',
  'sos.shortcut': 'आपातकालीन SOS',
  'sos.localAlertNote': 'स्थानीय डेमो अलर्ट दर्ज किया गया (केवल यह ब्राउज़र)',
  'sos.remoteNotConfigured':
    'रिमोट डिलीवरी कॉन्फ़िगर नहीं है (बैकएंड नहीं जुड़ा)। CareSync पुलिस या एम्बुलेंस को कॉल नहीं करता।',
  'sos.locationGranted': 'स्थान प्राप्त हुआ',
  'sos.locationDenied': 'स्थान उपलब्ध नहीं या अनुमति अस्वीकृत',

  'voice.play': 'चलाएं',
  'voice.pause': 'रोकें',
  'voice.resume': 'फिर शुरू करें',
  'voice.stop': 'बंद करें',
  'voice.speed': 'आवाज़ की गति',
  'voice.speakingNow': 'बोलकर सुना रहा है...',
  'voice.paused': 'रुका हुआ',
  'voice.voiceAvailable': 'सक्रिय आवाज़: {{voice}}',
  'voice.voiceMissing':
    'इस डिवाइस पर {{lang}} आवाज़ उपलब्ध नहीं है। CareSync अंग्रेज़ी आवाज़ से नकली उच्चारण नहीं करेगा।',
  'voice.micStart': 'बोलकर पूछें',
  'voice.micStop': 'माइक बंद करें',
  'voice.micListening': 'सुन रहा है ({{lang}})...',
  'voice.micUnsupported':
    'इस ब्राउज़र में वॉइस इनपुट समर्थित नहीं है। कृपया नीचे टाइप करें।',

  'settings.highContrast': 'हाई-कंट्रास्ट मोड',
  'settings.highContrastDesc': 'आसान पढ़ने के लिए बॉर्डर और टेक्स्ट को और स्पष्ट बनाता है।',
  'settings.darkMode': 'डार्क थीम (Dark Mode)',
  'settings.darkModeDesc': 'शाम के समय आंखों के आराम के लिए गहरा नीला-टील्स बैकग्राउंड।',
  'voice.readingLang': '{{lang}} में बोल रहा है',
  'toast.languageChanged': 'भाषा {{lang}} में बदली गई',
  'home.clickToExplore': 'विवरण देखने के लिए टैप करें',

  'ai.q1': 'मुझे अपनी दवा कब लेनी चाहिए?',
  'ai.q2': 'मैं अपने देखभालकर्ता से कैसे संपर्क करूँ?',
  'ai.q3': 'मैं SOS बटन का उपयोग कैसे करूँ?',
  'ai.q4': 'मेरी स्वास्थ्य जानकारी दिखाएं।',
  'ai.q5': 'आपात स्थिति में मुझे क्या करना चाहिए?',
  'ai.demoAiNote':
    'डेमो AI मोड: सुरक्षित स्थानीय बहुभाषी उत्तर। कोई बाहरी AI API जुड़ा नहीं है।',

  'home.upcomingReminders': 'आगामी रिमाइंडर',
  'home.voiceShortcut': 'वॉइस सहायक',
  'home.accessibilityShortcut': 'फ़ॉन्ट और कंट्रास्ट',
  'home.locationSharingStatus': 'स्थान स्थिति',
  'home.familyConnectionCard': 'परिवार और देखभालकर्ता',
  'home.readDashboard': 'सारांश सुनें',

  'caregiver.recentActivities': 'हाल की गतिविधियाँ',
  'caregiver.elderlyProfile': 'वरिष्ठ सदस्य प्रोफ़ाइल',
  'caregiver.localSyncNotice':
    'स्थानीय ब्राउज़र डेमो: यहाँ दिखाया गया डेटा केवल इसी ब्राउज़र के LocalStorage से अपडेट होता है।',

  'health.trendStable': 'स्थिर',
  'health.trendUp': 'पिछले से अधिक',
  'health.trendDown': 'पिछले से कम',
  'health.manualSourceNote':
    'केवल मैनुअल रूप से दर्ज और डेमो रिकॉर्ड — किसी सेंसर से नहीं।',

  'loc.remoteNotice':
    'केवल स्थानीय डेमो: स्थान इस ब्राउज़र में सहेजा गया है। दूरस्थ परिवार सिंक के लिए बैकएंड आवश्यक है।',

  'footer.rights': 'CareSync – आपकी सुरक्षा, हमारी देखभाल।',
  'footer.disclaimer':
    'प्रोटोटाइप डेमो: केवल LocalStorage। डॉक्टर या आपातकालीन सेवा (112 / 108) का विकल्प नहीं।',
};

const extraTe: ExtraDict = {
  'brand.safetyCare': 'CareSync – మీ భద్రత, మా సంరక్షణ.',
  'sos.mainTitle': 'SOS – అత్యవసర సహాయం',
  'sos.tapSupport': 'సహాయం కావాలా? ఇక్కడ నొక్కండి.',
  'sos.tapForHelp': 'అత్యవసర సహాయం కోసం నొక్కండి',
  'sos.shortcut': 'అత్యవసర SOS',
  'sos.localAlertNote': 'స్థానిక డెమో హెచ్చరిక నమోదైంది (ఈ బ్రౌజర్ మాత్రమే)',
  'sos.remoteNotConfigured':
    'రిమోట్ డెలివరీ కాన్ఫిగర్ చేయలేదు (బ్యాకెండ్ లేదు). CareSync పోలీసు లేదా అంబులెన్స్‌కు కాల్ చేయదు.',
  'sos.locationGranted': 'స్థానం నమోదైంది',
  'sos.locationDenied': 'స్థానం అందుబాటులో లేదు లేదా అనుమతి లేదు',

  'voice.play': 'ప్లే',
  'voice.pause': 'పాజ్',
  'voice.resume': 'కొనసాగించు',
  'voice.stop': 'ఆపు',
  'voice.speed': 'వాయిస్ వేగం',
  'voice.speakingNow': 'చదివి వినిపిస్తోంది...',
  'voice.paused': 'పాజ్ చేయబడింది',
  'voice.voiceAvailable': 'వాయిస్ సిద్ధం: {{voice}}',
  'voice.voiceMissing':
    'ఈ పరికరంలో {{lang}} వాయిస్ లేదు. CareSync ఇంగ్లీష్ వాయిస్‌తో నకిలీగా మాట్లాడదు.',
  'voice.micStart': 'మాట్లాడి అడగండి',
  'voice.micStop': 'మైక్ ఆపు',
  'voice.micListening': 'వింటోంది ({{lang}})...',
  'voice.micUnsupported':
    'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు. దయచేసి టైప్ చేయండి.',

  'settings.highContrast': 'హై-కాంట్రాస్ట్ మోడ్',
  'settings.highContrastDesc': 'సులభంగా చదవడానికి అక్షరాలు మరియు అంచులను స్పష్టంగా చూపుతుంది.',
  'settings.darkMode': 'డార్క్ థీమ్ (Dark Mode)',
  'settings.darkModeDesc': 'సాయంత్రం కళ్ళకు సౌకర్యవంతమైన గాఢ నీలపు-టీల్ నేపథ్యం.',
  'voice.readingLang': '{{lang}} భాషలో చదువుతోంది',
  'toast.languageChanged': 'భాష {{lang}}కి మార్చబడింది',
  'home.clickToExplore': 'వివరాలు చూడటానికి నొక్కండి',

  'ai.q1': 'నేను నా మందును ఎప్పుడు వేసుకోవాలి?',
  'ai.q2': 'నా సంరక్షకుని ఎలా సంప్రదించాలి?',
  'ai.q3': 'SOS బటన్‌ను ఎలా ఉపయోగించాలి?',
  'ai.q4': 'నా ఆరోగ్య సమాచారం చూపించు.',
  'ai.q5': 'అత్యవసర పరిస్థితిలో నేను ఏమి చేయాలి?',
  'ai.demoAiNote':
    'డెమో AI మోడ్: సురక్షితమైన స్థానిక సమాధానాలు మాత్రమే. బాహ్య AI API అనుసంధానించబడలేదు.',

  'home.upcomingReminders': 'రాబోయే గుర్తుంపులు',
  'home.voiceShortcut': 'వాయిస్ సహాయకుడు',
  'home.accessibilityShortcut': 'అక్షర పరిమాణం & కాంట్రాస్ట్',
  'home.locationSharingStatus': 'స్థాన స్థితి',
  'home.familyConnectionCard': 'కుటుంబం & సంరక్షకులు',
  'home.readDashboard': 'సారాంశం వినండి',

  'caregiver.recentActivities': 'ఇటీవలి కార్యకలాపాలు',
  'caregiver.elderlyProfile': 'వృద్ధ సభ్యుని ప్రొఫైల్',
  'caregiver.localSyncNotice':
    'స్థానిక బ్రౌజర్ డెమో: ఇక్కడి సమాచారం ఈ బ్రౌజర్ LocalStorage నుండి మాత్రమే అప్‌డేట్ అవుతుంది.',

  'health.trendStable': 'స్థిరంగా ఉంది',
  'health.trendUp': 'మునుపటి కంటే ఎక్కువ',
  'health.trendDown': 'మునుపటి కంటే తక్కువ',
  'health.manualSourceNote':
    'చేతితో నమోదు చేసిన & డెమో వివరాలు మాత్రమే — సెన్సార్ నుండి కాదు.',

  'loc.remoteNotice':
    'స్థానిక డెమో మాత్రమే: స్థానం ఈ బ్రౌజర్‌లో సేవ్ అవుతుంది. దూర కుటుంబ పరికరాలకు బ్యాకెండ్ అవసరం.',

  'footer.rights': 'CareSync – మీ భద్రత, మా సంరక్షణ.',
  'footer.disclaimer':
    'ప్రోటోటైప్ డెమో: LocalStorage మాత్రమే. వైద్యులు లేదా అత్యవసర సేవలకు (112 / 108) ప్రత్యామ్నాయం కాదు.',
};

const extraMl: ExtraDict = {
  'brand.safetyCare': 'CareSync – നിങ്ങളുടെ സുരക്ഷ, ഞങ്ങളുടെ കരുതൽ.',
  'sos.mainTitle': 'SOS – അടിയന്തര സഹായം',
  'sos.tapSupport': 'സഹായം വേണോ? ഇവിടെ ടാപ്പ് ചെയ്യുക.',
  'sos.tapForHelp': 'അടിയന്തര സഹായത്തിനായി ടാപ്പ് ചെയ്യുക',
  'sos.shortcut': 'അടിയന്തര SOS',
  'sos.localAlertNote': 'പ്രാദേശിക ഡെമോ അലർട്ട് രേഖപ്പെടുത്തി (ഈ ബ്രൗസർ മാത്രം)',
  'sos.remoteNotConfigured':
    'റിമോട്ട് ഡെലിവറി സജ്ജീകരിച്ചിട്ടില്ല (ബാക്കെൻഡ് ഇല്ല). CareSync പോലീസിനെയോ ആംബുലൻസിനെയോ വിളിക്കില്ല.',
  'sos.locationGranted': 'ലൊക്കേഷൻ ലഭിച്ചു',
  'sos.locationDenied': 'ലൊക്കേഷൻ ലഭ്യമല്ല അല്ലെങ്കിൽ അനുമതിയില്ല',

  'voice.play': 'പ്ലേ',
  'voice.pause': 'താൽക്കാലികമായി നിർത്തുക',
  'voice.resume': 'തുടരുക',
  'voice.stop': 'നിർത്തുക',
  'voice.speed': 'ശബ്ദ വേഗത',
  'voice.speakingNow': 'വായിച്ചു കേൾപ്പിക്കുന്നു...',
  'voice.paused': 'നിർത്തിവച്ചു',
  'voice.voiceAvailable': 'ശബ്ദം തയ്യാർ: {{voice}}',
  'voice.voiceMissing':
    'ഈ ഉപകരണത്തിൽ {{lang}} ശബ്ദം ലഭ്യമല്ല. ഇംഗ്ലീഷ് ശബ്ദം ഉപയോഗിച്ച് വ്യാജമായി വായിക്കില്ല.',
  'voice.micStart': 'സംസാരിച്ചു ചോദിക്കുക',
  'voice.micStop': 'മൈക്ക് നിർത്തുക',
  'voice.micListening': 'കേൾക്കുന്നു ({{lang}})...',
  'voice.micUnsupported':
    'ഈ ബ്രൗസറിൽ വോയ്സ് ഇൻപുട്ട് ലഭ്യമല്ല. താഴെ ടൈപ്പ് ചെയ്യുക.',

  'settings.highContrast': 'ഹൈ-കോൺട്രാസ്റ്റ് മോഡ്',
  'settings.highContrastDesc': 'എളുപ്പത്തിൽ വായിക്കാൻ അക്ഷരങ്ങളും ബോർഡറുകളും വ്യക്തമാക്കുന്നു.',
  'settings.darkMode': 'ഡാർക്ക് തീം (Dark Mode)',
  'settings.darkModeDesc': 'രാത്രിയിലെ സൗകര്യത്തിനായി ആഴത്തിലുള്ള ഇൻഡിഗോ-ടീൽ പശ്ചാത്തലം.',
  'voice.readingLang': '{{lang}} ഭാഷയിൽ വായിക്കുന്നു',
  'toast.languageChanged': 'ഭാഷ {{lang}} ആയി മാറ്റി',
  'home.clickToExplore': 'വിവരങ്ങൾ കാണാൻ ടാപ്പ് ചെയ്യുക',

  'ai.q1': 'ഞാൻ എപ്പോഴാണ് മരുന്ന് കഴിക്കേണ്ടത്?',
  'ai.q2': 'എന്റെ പരിചാരകനെ എങ്ങനെ ബന്ധപ്പെടാം?',
  'ai.q3': 'SOS ബട്ടൺ എങ്ങനെ ഉപയോഗിക്കാം?',
  'ai.q4': 'എന്റെ ആരോഗ്യ വിവരങ്ങൾ കാണിക്കൂ.',
  'ai.q5': 'അടിയന്തര സാഹചര്യത്തിൽ ഞാൻ എന്തുചെയ്യണം?',
  'ai.demoAiNote':
    'ഡെമോ AI മോഡ്: സുരക്ഷിത പ്രാദേശിക മറുപടികൾ മാത്രം. ബാഹ്യ AI API ബന്ധിപ്പിച്ചിട്ടില്ല.',

  'home.upcomingReminders': 'വരാനിരിക്കുന്ന ഓർമ്മപ്പെടുത്തലുകൾ',
  'home.voiceShortcut': 'ശബ്ദ സഹായി',
  'home.accessibilityShortcut': 'അക്ഷര വലിപ്പവും കോൺട്രാസ്റ്റും',
  'home.locationSharingStatus': 'ലൊക്കേഷൻ നില',
  'home.familyConnectionCard': 'കുടുംബവും പരിചാരകരും',
  'home.readDashboard': 'സംഗ്രഹം വായിച്ചു കേൾപ്പിക്കുക',

  'caregiver.recentActivities': 'സമീപകാല പ്രവർത്തനങ്ങൾ',
  'caregiver.elderlyProfile': 'മുതിർന്ന അംഗത്തിന്റെ പ്രൊഫൈൽ',
  'caregiver.localSyncNotice':
    'പ്രാദേശിക ബ്രൗസർ ഡെമോ: വിവരങ്ങൾ ഈ ബ്രൗസറിലെ LocalStorage-ൽ നിന്ന് മാത്രമേ പുതുക്കുകയുള്ളൂ.',

  'health.trendStable': 'സ്ഥിരം',
  'health.trendUp': 'മുമ്പത്തേക്കാൾ കൂടുതൽ',
  'health.trendDown': 'മുമ്പത്തേക്കാൾ കുറവ്',
  'health.manualSourceNote':
    'കൈകൊണ്ട് നൽകിയതും ഡെമോ വിവരങ്ങളും മാത്രം — സെൻസറിൽ നിന്നല്ല.',

  'loc.remoteNotice':
    'പ്രാദേശിക ഡെമോ മാത്രം: ലൊക്കേഷൻ ഈ ബ്രൗസറിൽ സേവ് ചെയ്യുന്നു. മറ്റ് ഉപകരണങ്ങളിലേക്ക് ബാക്കെൻഡ് ആവശ്യമാണ്.',

  'footer.rights': 'CareSync – നിങ്ങളുടെ സുരക്ഷ, ഞങ്ങളുടെ കരുതൽ.',
  'footer.disclaimer':
    'പ്രോട്ടോടൈപ്പ് ഡെമോ: LocalStorage മാത്രം. ഡോക്ടർക്കോ അടിയന്തര സേവനങ്ങൾക്കോ (112 / 108) പകരമല്ല.',
};

const extraKn: ExtraDict = {
  'brand.safetyCare': 'CareSync – ನಿಮ್ಮ ಸುರಕ್ಷತೆ, ನಮ್ಮ ಕಾಳಜಿ.',
  'sos.mainTitle': 'SOS – ತುರ್ತು ಸಹಾಯ',
  'sos.tapSupport': 'ಸಹಾಯ ಬೇಕೇ? ಇಲ್ಲಿ ಒತ್ತಿರಿ.',
  'sos.tapForHelp': 'ತುರ್ತು ಸಹಾಯಕ್ಕಾಗಿ ಒತ್ತಿರಿ',
  'sos.shortcut': 'ತುರ್ತು SOS',
  'sos.localAlertNote': 'ಸ್ಥಳೀಯ ಡೆಮೊ ಎಚ್ಚರಿಕೆ ದಾಖಲಾಗಿದೆ (ಈ ಬ್ರೌಸರ್ ಮಾತ್ರ)',
  'sos.remoteNotConfigured':
    'ರಿಮೋಟ್ ವಿತರಣೆ ಕಾನ್ಫಿಗರ್ ಮಾಡಲಾಗಿಲ್ಲ (ಬ್ಯಾಕೆಂಡ್ ಇಲ್ಲ). CareSync ಪೊಲೀಸ್ ಅಥವಾ ಆಂಬ್ಯುಲೆನ್ಸ್‌ಗೆ ಕರೆ ಮಾಡುವುದಿಲ್ಲ.',
  'sos.locationGranted': 'ಸ್ಥಳ ದಾಖಲಾಗಿದೆ',
  'sos.locationDenied': 'ಸ್ಥಳ ಲಭ್ಯವಿಲ್ಲ ಅಥವಾ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ',

  'voice.play': 'ಪ್ಲೇ',
  'voice.pause': 'ವಿರಾಮ',
  'voice.resume': 'ಮುಂದುವರಿಸಿ',
  'voice.stop': 'ನಿಲ್ಲಿಸಿ',
  'voice.speed': 'ಧ್ವನಿ ವೇಗ',
  'voice.speakingNow': 'ಓದಿ ಹೇಳುತ್ತಿದೆ...',
  'voice.paused': 'ವಿರಾಮಗೊಳಿಸಲಾಗಿದೆ',
  'voice.voiceAvailable': 'ಧ್ವನಿ ಸಿದ್ಧ: {{voice}}',
  'voice.voiceMissing':
    'ಈ ಸಾಧನದಲ್ಲಿ {{lang}} ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. CareSync ಇಂಗ್ಲಿಷ್ ಧ್ವನಿಯಲ್ಲಿ ನಕಲಿಯಾಗಿ ಓದುವುದಿಲ್ಲ.',
  'voice.micStart': 'ಮಾತನಾಡಿ ಕೇಳಿ',
  'voice.micStop': 'ಮೈಕ್ ನಿಲ್ಲಿಸಿ',
  'voice.micListening': 'ಕೇಳುತ್ತಿದೆ ({{lang}})...',
  'voice.micUnsupported':
    'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲವಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',

  'settings.highContrast': 'ಹೈ-ಕಾಂಟ್ರಾಸ್ಟ್ ಮೋಡ್',
  'settings.highContrastDesc': 'ಸುಲಭವಾಗಿ ಓದಲು ಪಠ್ಯ ಮತ್ತು ಅಂಚುಗಳನ್ನು ಸ್ಪಷ್ಟಗೊಳಿಸುತ್ತದೆ.',
  'settings.darkMode': 'ಡಾರ್ಕ್ ಥೀಮ್ (Dark Mode)',
  'settings.darkModeDesc': 'ಸಂಜೆಯ ಆರಾಮಕ್ಕಾಗಿ ಆಳವಾದ ಇಂಡಿಗೋ-ಟೀಲ್ ಹಿನ್ನೆಲೆ.',
  'voice.readingLang': '{{lang}} ಭಾಷೆಯಲ್ಲಿ ಓದುತ್ತಿದೆ',
  'toast.languageChanged': 'ಭಾಷೆಯನ್ನು {{lang}} ಗೆ ಬದಲಾಯಿಸಲಾಗಿದೆ',
  'home.clickToExplore': 'ವಿವರಗಳನ್ನು ನೋಡಲು ಒತ್ತಿರಿ',

  'ai.q1': 'ನಾನು ನನ್ನ ಔಷಧಿಯನ್ನು ಯಾವಾಗ ತೆಗೆದುಕೊಳ್ಳಬೇಕು?',
  'ai.q2': 'ನನ್ನ ಆರೈಕೆದಾರರನ್ನು ಹೇಗೆ ಸಂಪರ್ಕಿಸುವುದು?',
  'ai.q3': 'SOS ಬಟನ್ ಅನ್ನು ಹೇಗೆ ಬಳಸುವುದು?',
  'ai.q4': 'ನನ್ನ ಆರೋಗ್ಯ ಮಾಹಿತಿಯನ್ನು ತೋರಿಸಿ.',
  'ai.q5': 'ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ನಾನು ಏನು ಮಾಡಬೇಕು?',
  'ai.demoAiNote':
    'ಡೆಮೊ AI ಮೋಡ್: ಸುರಕ್ಷಿತ ಸ್ಥಳೀಯ ಬಹುಭಾಷಾ ಉತ್ತರಗಳು. ಬಾಹ್ಯ AI API ಸಂಪರ್ಕಿಸಿಲ್ಲ.',

  'home.upcomingReminders': 'ಮುಂಬರುವ ನೆನಪುಗಳು',
  'home.voiceShortcut': 'ಧ್ವನಿ ಸಹಾಯಕ',
  'home.accessibilityShortcut': 'ಅಕ್ಷರ ಗಾತ್ರ & ಕಾಂಟ್ರಾಸ್ಟ್',
  'home.locationSharingStatus': 'ಸ್ಥಳ ಸ್ಥಿತಿ',
  'home.familyConnectionCard': 'ಕುಟುಂಬ & ಆರೈಕೆದಾರರು',
  'home.readDashboard': 'ಸಾರಾಂಶ ಕೇಳಿ',

  'caregiver.recentActivities': 'ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆಗಳು',
  'caregiver.elderlyProfile': 'ಹಿರಿಯ ಸದಸ್ಯರ ಪ್ರೊಫೈಲ್',
  'caregiver.localSyncNotice':
    'ಸ್ಥಳೀಯ ಬ್ರೌಸರ್ ಡೆಮೊ: ಇಲ್ಲಿರುವ ಮಾಹಿತಿ ಈ ಬ್ರೌಸರ್‌ನ LocalStorage ನಿಂದ ಮಾತ್ರ ನವೀಕರಣಗೊಳ್ಳುತ್ತದೆ.',

  'health.trendStable': 'ಸ್ಥಿರವಾಗಿದೆ',
  'health.trendUp': 'ಹಿಂದಿನದಕ್ಕಿಂತ ಹೆಚ್ಚು',
  'health.trendDown': 'ಹಿಂದಿನದಕ್ಕಿಂತ ಕಡಿಮೆ',
  'health.manualSourceNote':
    'ಕೈಯಿಂದ ನಮೂದಿಸಿದ & ಡೆಮೊ ದಾಖಲೆಗಳು ಮಾತ್ರ — ವೈದ್ಯಕೀಯ ಸೆನ್ಸಾರ್‌ನಿಂದಲ್ಲ.',

  'loc.remoteNotice':
    'ಸ್ಥಳೀಯ ಡೆಮೊ ಮಾತ್ರ: ಸ್ಥಳವು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ. ದೂರದ ಕುಟುಂಬ ಸಾಧನಗಳಿಗೆ ಬ್ಯಾಕೆಂಡ್ ಅಗತ್ಯ.',

  'footer.rights': 'CareSync – ನಿಮ್ಮ ಸುರಕ್ಷತೆ, ನಮ್ಮ ಕಾಳಜಿ.',
  'footer.disclaimer':
    'ಪ್ರೋಟೋಟೈಪ್ ಡೆಮೊ: LocalStorage ಮಾತ್ರ. ವೈದ್ಯರು ಅಥವಾ ತುರ್ತು ಸೇವೆಗಳಿಗೆ (112 / 108) ಪರ್ಯಾಯವಲ್ಲ.',
};

export const EXTRA_TRANSLATIONS: Record<LanguageCode, ExtraDict> = {
  en: extraEn,
  ta: extraTa,
  hi: extraHi,
  te: extraTe,
  ml: extraMl,
  kn: extraKn,
};
