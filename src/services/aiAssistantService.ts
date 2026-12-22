import { CareSyncState, LanguageCode } from '@/types/caresync';

export interface AiAssistantConfig {
  /**
   * Set to a secure backend proxy endpoint (never store API keys in frontend code).
   */
  backendEndpoint?: string;
}

type IntentId =
  | 'dizzy'
  | 'urgent'
  | 'medicine_schedule'
  | 'missed_med'
  | 'health_info'
  | 'sos_howto'
  | 'hydration_sleep'
  | 'family_help'
  | 'greeting'
  | 'fallback';

const INTENT_PATTERNS: { intent: IntentId; keywords: string[] }[] = [
  {
    intent: 'sos_howto',
    keywords: [
      'use the sos',
      'sos button',
      'how do i use sos',
      'sos பொத்தான்',
      'sos बटन',
      'sos బటన్',
      'sos ബട്ടൺ',
      'sos ಬಟನ್',
    ],
  },
  {
    intent: 'urgent',
    keywords: [
      'emergency',
      'chest pain',
      'cannot breathe',
      "can't breathe",
      'breathing',
      'faint',
      'heart attack',
      'stroke',
      'bleeding',
      'severe pain',
      'அவசர',
      'நெஞ்சு வலி',
      'மூச்சு',
      'आपात',
      'सीने में दर्द',
      'सांस',
      'అత్యవసర',
      'ఛాతీ నొప్పి',
      'ఊపిరి',
      'അടിയന്തര',
      'നെഞ്ചുവേദന',
      'ശ്വാസം',
      'ತುರ್ತು',
      'ಎದೆ ನೋವು',
      'ಉಸಿರು',
    ],
  },
  {
    intent: 'health_info',
    keywords: [
      'health information',
      'my health',
      'vitals',
      'blood pressure',
      'heart rate',
      'blood sugar',
      'உடல்நல',
      'இரத்த அழுத்தம்',
      'स्वास्थ्य जानकारी',
      'रक्तचाप',
      'ఆరోగ్య సమాచారం',
      'రక్తపోటు',
      'ആരോഗ്യ വിവരങ്ങൾ',
      'രക്തസമ്മർദ്ദം',
      'ಆರೋಗ್ಯ ಮಾಹಿತಿ',
      'ರಕ್ತದೊತ್ತಡ',
    ],
  },
  {
    intent: 'medicine_schedule',
    keywords: [
      'when should i take',
      'my medicine',
      'medicine schedule',
      'எப்போது எடுக்க',
      'என் மருந்து',
      'दवा कब',
      'మందును ఎప్పుడు',
      'മരുന്ന് കഴിക്കേണ്ടത്',
      'ಔಷಧಿಯನ್ನು ಯಾವಾಗ',
    ],
  },
  {
    intent: 'dizzy',
    keywords: [
      'dizzy',
      'dizziness',
      'lightheaded',
      'spinning',
      'weak',
      'தலை சுற்ற',
      'மயக்கம்',
      'चक्कर',
      'कमजोरी',
      'తల తిరుగు',
      'నీరసం',
      'തലകറക്കം',
      'ക്ഷീണം',
      'ತಲೆ ಸುತ್ತು',
      'ತಲೆಸುತ್ತು',
    ],
  },
  {
    intent: 'missed_med',
    keywords: [
      'missed',
      'forgot',
      'medicine',
      'tablet',
      'pill',
      'dose',
      'மருந்து',
      'மாத்திரை',
      'மறந்து',
      'दवा',
      'गोली',
      'छूट',
      'भूल',
      'మందు',
      'మాత్ర',
      'మిస్',
      'മരുന്ന്',
      'ഗുളിക',
      'വിട്ടുപോയി',
      'ಔಷಧಿ',
      'ಮಾತ್ರೆ',
      'ತಪ್ಪಿ',
    ],
  },
  {
    intent: 'hydration_sleep',
    keywords: [
      'water',
      'sleep',
      'tired',
      'rest',
      'hydrate',
      'தண்ணீர்',
      'தூக்க',
      'நீர்',
      'पानी',
      'नींद',
      'सोने',
      'నీరు',
      'నిద్ర',
      'വെള്ളം',
      'ഉറക്ക',
      'ನೀರು',
      'ನಿದ್ರೆ',
    ],
  },
  {
    intent: 'family_help',
    keywords: [
      'family',
      'caregiver',
      'contact my caregiver',
      'son',
      'daughter',
      'call',
      'reach',
      'குடும்ப',
      'பராமரிப்பாளர்',
      'அழை',
      'परिवार',
      'देखभालकर्ता',
      'कॉल',
      'కుటుంబ',
      'సంరక్షకుని',
      'కాల్',
      'കുടുംബ',
      'പരിചാരകനെ',
      'വിളിക്ക',
      'ಕುಟುಂಬ',
      'ಆರೈಕೆದಾರ',
      'ಕರೆ',
    ],
  },
  {
    intent: 'greeting',
    keywords: [
      'hello',
      'hi',
      'namaste',
      'vanakkam',
      'good morning',
      'good evening',
      'வணக்கம்',
      'नमस्ते',
      'నమస్కారం',
      'നമസ്കാരം',
      'ನಮಸ್ಕಾರ',
    ],
  },
];

const LOCALIZED_REPLIES: Record<LanguageCode, Record<IntentId, string>> = {
  en: {
    sos_howto:
      'Tap the huge red "SOS – EMERGENCY HELP" button at the top of your screen. A confirmation box ("Do you need emergency help?") will appear so nothing happens by accident. Tap "YES, SEND ALERT" to record an alert and notify caregivers in this demo app.',
    urgent:
      'If you have an emergency, tap the big red "SOS – EMERGENCY HELP" button right away to alert your family in CareSync, stay seated safely, and call local emergency services (112 / 108 / 911) immediately for urgent medical help.',
    medicine_schedule:
      'Here is your medicine schedule in CareSync: {{meds}}. Open "My Medicines" to mark doses Taken or Missed, or tap Listen to hear your reminders.',
    health_info:
      'Your latest recorded entry shows Heart Rate {{hr}} bpm, Blood Pressure {{bp}} mmHg, Blood Sugar {{sugar}} mg/dL, and Weight {{wt}} kg. Note: These are user-entered or demo records, not from a medical sensor.',
    dizzy:
      "I'm sorry you're feeling unwell. Please sit or lie down somewhere safe, sip a little water if comfortable, and contact your caregiver. If symptoms feel severe, seek local emergency medical care right away.",
    missed_med:
      'Please do not take a double dose without checking first. Open "My Medicines" to review your schedule, and call your doctor, pharmacist, or family caregiver for guidance.',
    hydration_sleep:
      'Sipping water regularly during the day and keeping a calm bedtime routine can help comfort. Consult your doctor if you have fluid limits or ongoing sleep difficulty.',
    family_help:
      'You can reach your connected caregivers ({{caregivers}}) by opening "My Family" on the Home screen and tapping Call, or by using the red SOS button for urgent alerts.',
    greeting:
      'Hello! I am CareSync Assistant. You can ask me by typing or speaking in your language about your medicines, health logs, SOS button, or contacting family.',
    fallback:
      'Thank you for asking. In this local demo mode (no external AI API connected), I provide safe general CareSync guidance only and cannot diagnose or prescribe. Please contact your caregiver or doctor for medical advice.',
  },
  ta: {
    sos_howto:
      'திரையின் மேலே உள்ள பெரிய சிவப்பு "SOS – அவசர உதவி" பொத்தானைத் தட்டவும். தவறுதலாக அழுத்தப்படாமல் இருக்க உறுதிப்படுத்தல் பெட்டி தோன்றும். "ஆம், எச்சரிக்கை அனுப்பு" என்பதைத் தட்டினால் இந்த டெமோ செயலியில் பராமரிப்பாளர்களுக்கு தகவல் பதிவு செய்யப்படும்.',
    urgent:
      'அவசர நிலையில் உடனே மேலே உள்ள பெரிய சிவப்பு "SOS – அவசர உதவி" பொத்தானை அழுத்தி குடும்பத்தினருக்குத் தெரிவிக்கவும். உயிர் ஆபத்தான நிலையில் உடனே 112 / 108 அவசர எண்ணை அழைக்கவும்.',
    medicine_schedule:
      'CareSync-இல் உள்ள உங்கள் இன்றைய மருந்து அட்டவணை: {{meds}}. "என் மருந்துகள்" பகுதியில் எடுத்தேன் / தவறியது எனப் பதிவு செய்யலாம்.',
    health_info:
      'உங்கள் சமீபத்திய பதிவு: இதயத் துடிப்பு {{hr}} bpm, இரத்த அழுத்தம் {{bp}} mmHg, இரத்த சர்க்கரை {{sugar}} mg/dL, எடை {{wt}} kg. குறிப்பு: இவை பயனர் பதிவு செய்த / மாதிரி தகவல்கள் மட்டுமே.',
    dizzy:
      'உங்களுக்கு நலமில்லாமல் இருப்பதற்கு வருந்துகிறேன். பாதுகாப்பான இடத்தில் உட்காரவும், வசதியென்றால் சிறிது தண்ணீர் குடித்து உங்கள் பராமரிப்பாளரைத் தொடர்பு கொள்ளவும்.',
    missed_med:
      'மருத்துவர் ஆலோசனையின்றி இரண்டு மடங்கு மருந்து எடுக்க வேண்டாம். "என் மருந்துகள்" பகுதியில் நேரத்தைப் பார்த்து உங்கள் மருத்துவர் அல்லது பராமரிப்பாளரிடம் கேளுங்கள்.',
    hydration_sleep:
      'நாள் முழுவதும் சிறிது சிறிதாகத் தண்ணீர் குடிப்பதும், ஒரே நேரத்தில் உறங்கச் செல்வதும் நலம் தரும். உங்களுக்கு நீர் கட்டுப்பாடு இருந்தால் மருத்துவரிடம் கேளுங்கள்.',
    family_help:
      'முகப்புத் திரையில் "என் குடும்பம்" என்பதைத் திறந்து உங்கள் பராமரிப்பாளர்களை ({{caregivers}}) அழைக்கலாம், அல்லது அவசரத்திற்கு சிவப்பு SOS பொத்தானைப் பயன்படுத்தலாம்.',
    greeting:
      'வணக்கம்! நான் CareSync உதவியாளர். மருந்து நேரம், உடல்நலப் பதிவு, SOS பொத்தான் அல்லது குடும்பத்தைத் தொடர்பு கொள்ளுதல் பற்றி தமிழில் தட்டச்சு செய்தோ பேசியோ கேட்கலாம்.',
    fallback:
      'கேட்டதற்கு நன்றி. இந்த உள்ளூர் டெமோ நிலையில் நான் பொதுவான CareSync வழிகாட்டுதலை மட்டுமே தருகிறேன்; நோய் கண்டறியவோ மருந்து பரிந்துரைக்கவோ முடியாது. மருத்துவ ஆலோசனைக்கு மருத்துவரை அணுகவும்.',
  },
  hi: {
    sos_howto:
      'स्क्रीन के ऊपर बड़े लाल "SOS – आपातकालीन सहायता" बटन को दबाएं। गलती से दबने से रोकने के लिए एक पुष्टिकरण बॉक्स खुलेगा। इस डेमो ऐप में अलर्ट दर्ज करने के लिए "हाँ, अलर्ट भेजें" दबाएं।',
    urgent:
      'आपात स्थिति में तुरंत ऊपर दिए गए बड़े लाल "SOS – आपातकालीन सहायता" बटन को दबाएं, सुरक्षित स्थान पर बैठें, और तुरंत 112 / 108 आपातकालीन सेवाओं को कॉल करें।',
    medicine_schedule:
      'CareSync में आपकी आज की दवा समय-सारणी: {{meds}}। खुराक दर्ज करने के लिए "मेरी दवाएं" खोलें।',
    health_info:
      'आपका नवीनतम रिकॉर्ड: हृदय गति {{hr}} bpm, रक्तचाप {{bp}} mmHg, ब्लड शुगर {{sugar}} mg/dL, वज़न {{wt}} kg। नोट: ये उपयोगकर्ता द्वारा दर्ज या डेमो मान हैं।',
    dizzy:
      'कृपया किसी सुरक्षित स्थान पर बैठ जाएं, आरामदायक हो तो थोड़ा पानी पिएं और अपने देखभालकर्ता से संपर्क करें। लक्षण गंभीर हों तो तुरंत चिकित्सा सहायता लें।',
    missed_med:
      'बिना पूछे दोहरी खुराक न लें। समय देखने के लिए "मेरी दवाएं" खोलें और डॉक्टर या देखभालकर्ता से सलाह लें।',
    hydration_sleep:
      'दिन भर थोड़ा-थोड़ा पानी पीना और नियमित समय पर सोना आरामदायक होता है। यदि पानी सीमित रखने की सलाह है तो डॉक्टर से पूछें।',
    family_help:
      'होम स्क्रीन पर "मेरा परिवार" खोलकर आप अपने देखभालकर्ताओं ({{caregivers}}) को कॉल कर सकते हैं, या तुरंत मदद के लिए लाल SOS बटन दबाएं।',
    greeting:
      'नमस्ते! मैं CareSync सहायक हूँ। आप मुझसे अपनी दवाओं, स्वास्थ्य रिकॉर्ड, SOS बटन या परिवार से संपर्क करने के बारे में लिखकर या बोलकर पूछ सकते हैं।',
    fallback:
      'पूछने के लिए धन्यवाद। इस स्थानीय डेमो मोड में मैं केवल सामान्य CareSync जानकारी दे सकता हूँ, बीमारी का निदान नहीं कर सकता। चिकित्सा सलाह के लिए डॉक्टर से संपर्क करें।',
  },
  te: {
    sos_howto:
      'స్క్రీన్ పైభాగంలో ఉన్న పెద్ద ఎరుపు "SOS – అత్యవసర సహాయం" బటన్‌ను నొక్కండి. పొరపాటున నొక్కకుండా నిర్ధారణ బాక్స్ కనిపిస్తుంది. ఈ డెమో యాప్‌లో హెచ్చరిక పంపడానికి "అవును, హెచ్చరిక పంపండి" నొక్కండి.',
    urgent:
      'అత్యవసర పరిస్థితిలో వెంటనే పెద్ద ఎరుపు "SOS – అత్యవసర సహాయం" బటన్ నొక్కండి, సురక్షితంగా కూర్చోండి మరియు 112 / 108 అత్యవసర సేవలకు కాల్ చేయండి.',
    medicine_schedule:
      'CareSync‌లో మీ నేటి మందుల షెడ్యూల్: {{meds}}. "నా మందులు" తెరిచి తీసుకున్నట్లు గుర్తించవచ్చు.',
    health_info:
      'మీ తాజా నమోదు: గుండె వేగం {{hr}} bpm, రక్తపోటు {{bp}} mmHg, బ్లడ్ షుగర్ {{sugar}} mg/dL, బరువు {{wt}} kg. గమనిక: ఇవి వినియోగదారు నమోదు చేసిన / డెమో విలువలు మాత్రమే.',
    dizzy:
      'దయచేసి సురక్షితమైన చోట కూర్చోండి, వీలైతే కొద్దిగా నీరు తాగి మీ సంరక్షకుని సంప్రదించండి. తీవ్రంగా ఉంటే వెంటనే వైద్య సహాయం పొందండి.',
    missed_med:
      'వైద్యుల సలహా లేకుండా రెండు మోతాదులు ఒకేసారి వేసుకోవద్దు. సమయం చూడటానికి "నా మందులు" తెరిచి డాక్టర్ లేదా సంరక్షకుని అడగండి.',
    hydration_sleep:
      'రోజంతా కొద్దికొద్దిగా నీరు తాగడం మరియు సమయానికి నిద్రపోవడం మంచిది. నీటి పరిమితి ఉంటే డాక్టర్‌ను అడగండి.',
    family_help:
      'హోమ్ స్క్రీన్‌పై "నా కుటుంబం" తెరిచి మీ సంరక్షకులకు ({{caregivers}}) కాల్ చేయవచ్చు లేదా అత్యవసరమైతే ఎరుపు SOS బటన్ నొక్కవచ్చు.',
    greeting:
      'నమస్కారం! నేను CareSync సహాయకుడిని. మందులు, ఆరోగ్య వివరాలు, SOS బటన్ లేదా కుటుంబాన్ని సంప్రదించడం గురించి టైప్ చేసి లేదా మాట్లాడి అడగండి.',
    fallback:
      'అడిగినందుకు ధన్యవాదాలు. ఈ స్థానిక డెమో మోడ్‌లో నేను సాధారణ CareSync సమాచారం మాత్రమే అందించగలను, వ్యాధి నిర్ధారణ చేయలేను. వైద్య సలహా కోసం డాక్టర్‌ను సంప్రదించండి.',
  },
  ml: {
    sos_howto:
      'സ്ക്രീനിന്റെ മുകളിലുള്ള വലിയ ചുവന്ന "SOS – അടിയന്തര സഹായം" ബട്ടൺ അമർത്തുക. അബദ്ധത്തിൽ അമർത്താതിരിക്കാൻ സ്ഥിരീകരണ ബോക്സ് വരും. ഈ ഡെമോ ആപ്പിൽ മുന്നറിയിപ്പ് നൽകാൻ "അതെ, അലർട്ട് അയയ്ക്കുക" ടാപ്പ് ചെയ്യുക.',
    urgent:
      'അടിയന്തര സാഹചര്യത്തിൽ ഉടൻ തന്നെ വലിയ ചുവന്ന "SOS – അടിയന്തര സഹായം" ബട്ടൺ അമർത്തുക, സുരക്ഷിതമായി ഇരിക്കുക, ഉടൻ 112 / 108 വിളിക്കുക.',
    medicine_schedule:
      'CareSync-ലെ നിങ്ങളുടെ ഇന്നത്തെ മരുന്ന് പട്ടിക: {{meds}}. "എന്റെ മരുന്നുകൾ" തുറന്ന് രേഖപ്പെടുത്താം.',
    health_info:
      'നിങ്ങളുടെ പുതിയ രേഖ: ഹൃദയമിടിപ്പ് {{hr}} bpm, രക്തസമ്മർദ്ദം {{bp}} mmHg, ബ്ലഡ് ഷുഗർ {{sugar}} mg/dL, ഭാരം {{wt}} kg. കുറിപ്പ്: ഇവ ഉപയോക്താവ് നൽകിയ / ഡെമോ വിവരങ്ങൾ മാത്രമാണ്.',
    dizzy:
      'സുരക്ഷിതമായ ഒരിടത്ത് ഇരിക്കുക, സൗകര്യമെങ്കിൽ അല്പം വെള്ളം കുടിച്ച് നിങ്ങളുടെ പരിചാരകനെ ബന്ധപ്പെടുക. കഠിനമാണെങ്കിൽ അടിയന്തര വൈദ്യസഹായം തേടുക.',
    missed_med:
      'ചോദിക്കാതെ ഇരട്ടി ഡോസ് കഴിക്കരുത്. സമയം കാണാൻ "എന്റെ മരുന്നുകൾ" തുറക്കുക, ഡോക്ടറോട് അല്ലെങ്കിൽ പരിചാരകനോട് ചോദിക്കുക.',
    hydration_sleep:
      'പകൽ സമയത്ത് കുറേശ്ശെ വെള്ളം കുടിക്കുന്നതും കൃത്യസമയത്ത് ഉറങ്ങുന്നതും നല്ലതാണ്. വെള്ളം നിയന്ത്രണമുണ്ടെങ്കിൽ ഡോക്ടറോട് ചോദിക്കുക.',
    family_help:
      'ഹോം സ്ക്രീനിൽ "എന്റെ കുടുംബം" തുറന്ന് നിങ്ങളുടെ പരിചാരകരെ ({{caregivers}}) വിളിക്കാം, അല്ലെങ്കിൽ അടിയന്തര സഹായത്തിന് ചുവന്ന SOS ബട്ടൺ അമർത്തുക.',
    greeting:
      'നമസ്കാരം! ഞാൻ CareSync സഹായിയാണ്. മരുന്നുകൾ, ആരോഗ്യ വിവരങ്ങൾ, SOS ബട്ടൺ, കുടുംബത്തെ ബന്ധപ്പെടൽ എന്നിവയെക്കുറിച്ച് ടൈപ്പ് ചെയ്തോ സംസാരിച്ചോ ചോദിക്കാം.',
    fallback:
      'ചോദിച്ചതിന് നന്ദി. ഈ പ്രാദേശിക ഡെമോ മോഡിൽ എനിക്ക് പൊതുവായ CareSync വിവരങ്ങൾ മാത്രമേ നൽകാനാകൂ, രോഗനിർണയം നടത്താനാവില്ല. വൈദ്യോപദേശത്തിന് ഡോക്ടറെ സമീപിക്കുക.',
  },
  kn: {
    sos_howto:
      'ಪರದೆಯ ಮೇಲಿರುವ ದೊಡ್ಡ ಕೆಂಪು "SOS – ತುರ್ತು ಸಹಾಯ" ಬಟನ್ ಒತ್ತಿರಿ. ಆಕಸ್ಮಿಕವಾಗಿ ಒತ್ತದಂತೆ ದೃಢೀಕರಣ ಬಾಕ್ಸ್ ಕಾಣಿಸುತ್ತದೆ. ಈ ಡೆಮೊ ಆ್ಯಪ್‌ನಲ್ಲಿ ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸಲು "ಹೌದು, ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸಿ" ಒತ್ತಿರಿ.',
    urgent:
      'ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ತಕ್ಷಣ ದೊಡ್ಡ ಕೆಂಪು "SOS – ತುರ್ತು ಸಹಾಯ" ಬಟನ್ ಒತ್ತಿರಿ, ಸುರಕ್ಷಿತವಾಗಿ ಕುಳಿತುಕೊಳ್ಳಿ ಮತ್ತು ತಕ್ಷಣ 112 / 108 ತುರ್ತು ಸೇವೆಗಳಿಗೆ ಕರೆ ಮಾಡಿ.',
    medicine_schedule:
      'CareSync ನಲ್ಲಿ ನಿಮ್ಮ ಇಂದಿನ ಔಷಧಿ ವೇಳಾಪಟ್ಟಿ: {{meds}}. ದಾಖಲಿಸಲು "ನನ್ನ ಔಷಧಿಗಳು" ತೆರೆಯಿರಿ.',
    health_info:
      'ನಿಮ್ಮ ಇತ್ತೀಚಿನ ದಾಖಲೆ: ಹೃದಯ ಬಡಿತ {{hr}} bpm, ರಕ್ತದೊತ್ತಡ {{bp}} mmHg, ಬ್ಲಡ್ ಶುಗರ್ {{sugar}} mg/dL, ತೂಕ {{wt}} kg. ಸೂಚನೆ: ಇವು ಬಳಕೆದಾರರು ನಮೂದಿಸಿದ / ಡೆಮೊ ಮಾಹಿತಿ ಮಾತ್ರ.',
    dizzy:
      'ದಯವಿಟ್ಟು ಸುರಕ್ಷಿತ ಸ್ಥಳದಲ್ಲಿ ಕುಳಿತುಕೊಳ್ಳಿ, ಸಾಧ್ಯವಾದರೆ ಸ್ವಲ್ಪ ನೀರು ಕುಡಿದು ನಿಮ್ಮ ಆರೈಕೆದಾರರನ್ನು ಸಂಪರ್ಕಿಸಿ. ತೀವ್ರವಾಗಿದ್ದರೆ ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ.',
    missed_med:
      'ಕೇಳದೆ ಎರಡು ಡೋಸ್ ತೆಗೆದುಕೊಳ್ಳಬೇಡಿ. ವೇಳಾಪಟ್ಟಿ ನೋಡಲು "ನನ್ನ ಔಷಧಿಗಳು" ತೆರೆಯಿರಿ ಮತ್ತು ವೈದ್ಯರು ಅಥವಾ ಆರೈಕೆದಾರರನ್ನು ಕೇಳಿ.',
    hydration_sleep:
      'ದಿನವಿಡೀ ಸ್ವಲ್ಪ ಸ್ವಲ್ಪ ನೀರು ಕುಡಿಯುವುದು ಮತ್ತು ನಿಯಮಿತ ಸಮಯದಲ್ಲಿ ಮಲಗುವುದು ಆರಾಮದಾಯಕ. ನೀರಿನ ಮಿತಿ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಕೇಳಿ.',
    family_help:
      'ಹೋಮ್ ಪರದೆಯಲ್ಲಿ "ನನ್ನ ಕುಟುಂಬ" ತೆರೆದು ನಿಮ್ಮ ಆರೈಕೆದಾರರಿಗೆ ({{caregivers}}) ಕರೆ ಮಾಡಬಹುದು, ಅಥವಾ ತುರ್ತು ಸಹಾಯಕ್ಕೆ ಕೆಂಪು SOS ಬಟನ್ ಒತ್ತಿರಿ.',
    greeting:
      'ನಮಸ್ಕಾರ! ನಾನು CareSync ಸಹಾಯಕ. ಔಷಧಿಗಳು, ಆರೋಗ್ಯ ಮಾಹಿತಿ, SOS ಬಟನ್ ಅಥವಾ ಕುಟುಂಬವನ್ನು ಸಂಪರ್ಕಿಸುವ ಬಗ್ಗೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾತನಾಡಿ ಕೇಳಬಹುದು.',
    fallback:
      'ಕೇಳಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು. ಈ ಸ್ಥಳೀಯ ಡೆಮೊ ಮೋಡ್‌ನಲ್ಲಿ ನಾನು ಸಾಮಾನ್ಯ CareSync ಮಾರ್ಗದರ್ಶನವನ್ನು ಮಾತ್ರ ನೀಡಬಲ್ಲೆ, ರೋಗನಿರ್ಣಯ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ. ವೈದ್ಯಕೀಯ ಸಲಹೆಗೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
  },
};

function detectIntent(input: string): IntentId {
  const normalized = input.trim().toLowerCase();
  for (const group of INTENT_PATTERNS) {
    if (group.keywords.some((kw) => normalized.includes(kw.toLowerCase()))) {
      return group.intent;
    }
  }
  return 'fallback';
}

export async function askCareSyncAssistant(
  prompt: string,
  language: LanguageCode,
  appState?: CareSyncState,
  config?: AiAssistantConfig
): Promise<string> {
  // Architecture ready for secure backend AI endpoint (never store API keys in browser code)
  if (config?.backendEndpoint) {
    const response = await fetch(config.backendEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, language }),
    });
    if (response.ok) {
      const data = (await response.json()) as { reply?: string };
      if (data.reply) return data.reply;
    }
  }

  await new Promise((resolve) => setTimeout(resolve, 380));
  const intent = detectIntent(prompt);
  let template = LOCALIZED_REPLIES[language]?.[intent] ?? LOCALIZED_REPLIES.en[intent];

  if (appState) {
    const medSummary =
      appState.medicines.map((m) => `${m.timeLabel} ${m.name} (${m.status})`).join(', ') || 'None';
    const latest = appState.healthReadings[appState.healthReadings.length - 1];
    const caregiverList = appState.caregivers.map((c) => `${c.name} (${c.relation})`).join(', ') || 'Family';

    template = template
      .replace('{{meds}}', medSummary)
      .replace('{{hr}}', latest ? String(latest.heartRate) : '--')
      .replace('{{bp}}', latest ? `${latest.systolicBp}/${latest.diastolicBp}` : '--/--')
      .replace('{{sugar}}', latest ? String(latest.bloodSugar) : '--')
      .replace('{{wt}}', latest ? String(latest.weight) : '--')
      .replace('{{caregivers}}', caregiverList);
  }

  return template;
}
