export type Locale = "en" | "te" | "hi"

export interface LocaleInfo {
  code: Locale
  label: string
  nativeLabel: string
}

export const LOCALES: LocaleInfo[] = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "te", label: "Telugu", nativeLabel: "తెలుగు" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी" },
]

type TranslationDict = Record<string, Record<Locale, string>>

const translations: TranslationDict = {
  // Navbar
  "nav.features": { en: "Features", te: "లక్షణాలు", hi: "विशेषताएँ" },
  "nav.howItWorks": { en: "How It Works", te: "ఎలా పనిచేస్తుంది", hi: "यह कैसे काम करता है" },
  "nav.technology": { en: "Technology", te: "సాంకేతికత", hi: "तकनीक" },
  "nav.tryIt": { en: "Try It", te: "ప్రయత్నించండి", hi: "आज़माएँ" },
  "nav.startDetecting": { en: "Start Detecting", te: "గుర్తించడం ప్రారంభించండి", hi: "पहचान शुरू करें" },

  // Hero
  "hero.badge": { en: "Powered by Deep Learning & Transfer Learning", te: "డీప్ లెర్నింగ్ & ట్రాన్స్ఫర్ లెర్నింగ్ ద్వారా", hi: "डीप लर्निंग और ट्रांसफर लर्निंग द्वारा संचालित" },
  "hero.title.detect": { en: "Detect Plant Diseases", te: "మొక్కల వ్యాధులను గుర్తించండి", hi: "पौधों की बीमारियों का पता लगाएँ" },
  "hero.title.instantly": { en: "Instantly", te: "తక్షణమే", hi: "तुरंत" },
  "hero.title.withAI": { en: "with AI", te: "AI తో", hi: "AI के साथ" },
  "hero.description": {
    en: "Upload a leaf image and let our CNN-powered engine identify diseases in seconds. Built with MobileNet transfer learning for accurate, real-time classification.",
    te: "ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి మరియు మా CNN-ఆధారిత ఇంజిన్ సెకన్లలో వ్యాధులను గుర్తించనివ్వండి. ఖచ్చితమైన, నిజ-సమయ వర్గీకరణ కోసం MobileNet ట్రాన్స్ఫర్ లెర్నింగ్‌తో నిర్మించబడింది.",
    hi: "एक पत्ती की छवि अपलोड करें और हमारे CNN-संचालित इंजन को सेकंडों में बीमारियों की पहचान करने दें। सटीक, रीयल-टाइम वर्गीकरण के लिए MobileNet ट्रांसफर लर्निंग के साथ निर्मित।",
  },
  "hero.analyzeLeaf": { en: "Analyze a Leaf", te: "ఆకును విశ్లేషించండి", hi: "एक पत्ती का विश्लेषण करें" },
  "hero.learnHow": { en: "Learn How It Works", te: "ఎలా పనిచేస్తుందో తెలుసుకోండి", hi: "जानें यह कैसे काम करता है" },
  "hero.stat.species": { en: "Plant Species", te: "మొక్కల జాతులు", hi: "पौधों की प्रजातियाँ" },
  "hero.stat.accuracy": { en: "Accuracy Rate", te: "ఖచ్చితత్వ రేటు", hi: "सटीकता दर" },
  "hero.stat.detectionTime": { en: "Detection Time", te: "గుర్తింపు సమయం", hi: "पहचान समय" },
  "hero.stat.imagesTrained": { en: "Images Trained", te: "శిక్షణ పొందిన చిత్రాలు", hi: "प्रशिक्षित छवियाँ" },
  "hero.healthy": { en: "Healthy", te: "ఆరోగ్యకరం", hi: "स्वस्थ" },
  "hero.analyzing": { en: "Analyzing...", te: "విశ్లేషిస్తోంది...", hi: "विश्लेषण हो रहा है..." },
  "hero.diseased": { en: "Diseased", te: "వ్యాధిగ్రస్తం", hi: "रोगग्रस्त" },

  // Features
  "features.subtitle": { en: "Capabilities", te: "సామర్థ్యాలు", hi: "क्षमताएँ" },
  "features.title": { en: "Advanced Plant Diagnostics", te: "అధునాతన మొక్క నిర్ధారణ", hi: "उन्नत पौधा निदान" },
  "features.description": {
    en: "Our engine combines state-of-the-art deep learning with agricultural domain expertise to deliver precise, actionable plant health insights.",
    te: "మా ఇంజిన్ ఖచ్చితమైన, చర్య తీసుకోగల మొక్కల ఆరోగ్య అంతర్దృష్టులను అందించడానికి అత్యాధునిక డీప్ లెర్నింగ్‌ను వ్యవసాయ డొమైన్ నైపుణ్యంతో మిళితం చేస్తుంది.",
    hi: "हमारा इंजन सटीक, कार्रवाई योग्य पौधा स्वास्थ्य जानकारी देने के लिए अत्याधुनिक डीप लर्निंग को कृषि विशेषज्ञता के साथ जोड़ता है।",
  },
  "features.cnn.title": { en: "CNN-Powered Detection", te: "CNN-ఆధారిత గుర్తింపు", hi: "CNN-संचालित पहचान" },
  "features.cnn.desc": {
    en: "Deep convolutional neural networks analyze leaf patterns, textures, and discoloration to identify diseases with high precision.",
    te: "డీప్ కన్వల్యూషనల్ న్యూరల్ నెట్‌వర్క్‌లు అధిక ఖచ్చితత్వంతో వ్యాధులను గుర్తించడానికి ఆకు నమూనాలు, ఆకృతులు మరియు రంగుమారడాన్ని విశ్లేషిస్తాయి.",
    hi: "डीप कन्वोल्यूशनल न्यूरल नेटवर्क उच्च सटीकता के साथ बीमारियों की पहचान करने के लिए पत्ती के पैटर्न, बनावट और रंग विकृति का विश्लेषण करते हैं।",
  },
  "features.realtime.title": { en: "Real-Time Results", te: "నిజ-సమయ ఫలితాలు", hi: "रीयल-टाइम परिणाम" },
  "features.realtime.desc": {
    en: "Get instant disease predictions in under 2 seconds. Optimized inference pipeline for fast, reliable classification.",
    te: "2 సెకన్లలోపు తక్షణ వ్యాధి అంచనాలను పొందండి. వేగవంతమైన, నమ్మదగిన వర్గీకరణ కోసం ఆప్టిమైజ్ చేయబడిన ఇన్ఫరెన్స్ పైప్‌లైన్.",
    hi: "2 सेकंड से कम में तत्का���� रोग भविष्यवाणी प्राप्त करें। तेज, विश्वसनीय वर्गीकरण के लिए अनुकूलित इन्फरेंस पाइपलाइन।",
  },
  "features.transfer.title": { en: "Transfer Learning", te: "ట్రాన్స్ఫర్ లెర్నింగ్", hi: "ट्रांसफर लर्निंग" },
  "features.transfer.desc": {
    en: "Built on MobileNetV2 pretrained on ImageNet, fine-tuned on the PlantVillage dataset for agricultural accuracy.",
    te: "ImageNet పై ప్రీట్రైన్డ్ MobileNetV2 పై నిర్మించబడింది, వ్యవసాయ ఖచ్చితత్వం కోసం PlantVillage డేటాసెట్‌పై ఫైన్-ట్యూన్ చేయబడింది.",
    hi: "ImageNet पर प्रीट्रेंड MobileNetV2 पर निर्मित, कृषि सटीकता के लिए PlantVillage डेटासेट पर फाइन-ट्यून किया गया।",
  },
  "features.multiclass.title": { en: "Multi-Class Detection", te: "బహుళ-తరగతి గుర్తింపు", hi: "बहु-श्रेणी पहचान" },
  "features.multiclass.desc": {
    en: "Identifies 38+ disease categories across multiple plant species including tomato, potato, corn, and grape.",
    te: "టమాటా, బంగాళాదుంప, మొక్కజొన్న మరియు ద్రాక్ష సహా అనేక మొక్కల జాతులలో 38+ వ్యాధి వర్గాలను గుర్తిస్తుంది.",
    hi: "टमाटर, आलू, मक्का और अंगूर सहित कई पौधों की प्रजातियों में 38+ रोग श्रेणियों की पहचान करता है।",
  },
  "features.accuracy.title": { en: "Reliable Accuracy", te: "నమ్మదగిన ఖచ్చితత్వం", hi: "विश्वसनीय सटीकता" },
  "features.accuracy.desc": {
    en: "Achieves over 98% accuracy through robust data augmentation, preprocessing, and validated model architecture.",
    te: "బలమైన డేటా ఆగ్మెంటేషన్, ప్రీప్రాసెసింగ్ మరియు ధ్రువీకరించిన మోడల్ ఆర్కిటెక్చర్ ద్వారా 98% కంటే ఎక్కువ ఖచ్చితత్వాన్ని సాధిస్తుంది.",
    hi: "मजबूत डेटा ऑग्मेंटेशन, प्रीप्रोसेसिंग और मान्य मॉडल आर्किटेक्चर के माध्यम से 98% से अधिक सटीकता प्राप्त करता है।",
  },
  "features.confidence.title": { en: "Confidence Scoring", te: "విశ్వాస స్కోరింగ్", hi: "कॉन्फिडेंस स्कोरिंग" },
  "features.confidence.desc": {
    en: "Every prediction comes with a confidence score so you know exactly how certain the AI is about its diagnosis.",
    te: "ప్రతి అంచనా ఒక కాన్ఫిడెన్స్ స్కోర్‌తో వస్తుంది, కాబట్టి AI తన రోగనిర్ధారణ గురించి ఎంత నిశ్చయంగా ఉందో మీకు ఖచ్చితంగా తెలుసు.",
    hi: "हर भविष्यवाणी एक कॉन्फिडेंस स्कोर के साथ आती है ताकि आप जान सकें कि AI अपने निदान के बारे में कितना निश्चित है।",
  },

  // How It Works
  "howItWorks.subtitle": { en: "Workflow", te: "వర్క్‌ఫ్లో", hi: "कार्यप्रवाह" },
  "howItWorks.title": { en: "Three Simple Steps", te: "మూడు సరళ దశలు", hi: "तीन सरल चरण" },
  "howItWorks.description": {
    en: "From leaf image to disease diagnosis in seconds. Our streamlined pipeline makes plant health analysis effortless.",
    te: "ఆకు చిత్రం నుండి సెకన్లలో వ్యాధి నిర్ధారణ వరకు. మా స్ట్రీమ్‌లైన్డ్ పైప్‌లైన్ మొక్కల ఆరోగ్య విశ్లేషణను అనాయాసంగా చేస్తుంది.",
    hi: "पत्ती की छवि से सेकंडों में रोग निदान तक। हमारी सुव्यवस्थित पाइपलाइन पौधा स्वास्थ्य विश्लेषण को सहज बनाती है।",
  },
  "howItWorks.step1.title": { en: "Upload Image", te: "చిత్రాన్ని అప్‌లోడ్ చేయండి", hi: "छवि अपलोड करें" },
  "howItWorks.step1.desc": {
    en: "Capture or select a photo of a plant leaf. Our system accepts JPG, PNG, and WebP formats up to 10MB.",
    te: "మొక్క ఆకు యొక్క ఫోటోను తీయండి లేదా ఎంచుకోండి. మా సిస్టమ్ 10MB వరకు JPG, PNG మరియు WebP ఫార్మాట్‌లను అంగీకరిస్తుంది.",
    hi: "पौधे की पत्ती की फोटो लें या चुनें। हमारी प्रणाली 10MB तक JPG, PNG और WebP प्रारूप स्वीकार करती है।",
  },
  "howItWorks.step2.title": { en: "AI Processing", te: "AI ప్రాసెసింగ్", hi: "AI प्रोसेसिंग" },
  "howItWorks.step2.desc": {
    en: "The image is resized to 224x224px, normalized, and fed through our MobileNetV2-based CNN for feature extraction and classification.",
    te: "చిత్రం 224x224px కు రీసైజ్ చేయబడుతుంది, నార్మలైజ్ చేయబడుతుంది మరియు ఫీచర్ ఎక్స్‌ట్రాక్షన్ మరియు క్లాసిఫికేషన్ కోసం మా MobileNetV2-ఆధారిత CNN ద్వారా ఫీడ్ చేయబడుతుంది.",
    hi: "छवि को 224x224px में रीसाइज किया जाता है, सामान्यीकृत किया जाता है, और फीचर एक्सट्रैक्शन और वर्गीकरण के लिए हमारे MobileNetV2-आधारित CNN के माध्यम से फीड किया जाता है।",
  },
  "howItWorks.step3.title": { en: "Get Results", te: "ఫలితాలు పొందండి", hi: "परिणाम प्राप्त करें" },
  "howItWorks.step3.desc": {
    en: "Receive a detailed diagnosis including the identified disease, confidence score, and recommended treatment actions.",
    te: "గుర్తించిన వ్యాధి, కాన్ఫిడెన్స్ స్కోర్ మరియు సిఫార్సు చేయబడిన చికిత్స చర్యలతో సహా వివరమైన రోగనిర్ధారణను స్వీకరించండి.",
    hi: "पहचानी गई बीमारी, कॉन्फिडेंस स्कोर और अनुशंसित उपचार कार्रवाइयों सहित विस्तृत निदान प्राप्त करें।",
  },
  "howItWorks.architecture": { en: "System Architecture", te: "సిస్టమ్ ఆర్కిటెక్చర్", hi: "सिस्टम आर्किटेक्चर" },
  "howItWorks.inputImage": { en: "Input Image", te: "ఇన్‌పుట్ చిత్రం", hi: "इनपुट छवि" },
  "howItWorks.preprocessing": { en: "Preprocessing", te: "ప���������్రాసెసింగ్", hi: "प्रीप्रोसेसिंग" },
  "howItWorks.cnnModel": { en: "CNN Model", te: "CNN మోడల్", hi: "CNN मॉडल" },
  "howItWorks.prediction": { en: "Prediction", te: "అంచనా", hi: "भविष्यवाणी" },
  "howItWorks.result": { en: "Result", te: "ఫలితం", hi: "परिणाम" },

  // Technology
  "tech.subtitle": { en: "Stack", te: "స్టాక్", hi: "स्टैक" },
  "tech.title": { en: "Built on Proven Technology", te: "నిరూపితమైన సాంకేతికతతో నిర్మితం", hi: "सिद्ध तकनीक पर निर्मित" },
  "tech.description": {
    en: "Our classification engine leverages industry-standard deep learning tools and datasets trusted by researchers worldwide.",
    te: "మా వర్గీకరణ ఇంజిన్ ప్రపంచవ్యాప్తంగా పరిశోధకులు విశ్వసించే పరిశ్రమ-ప్రమాణ డీప్ లెర్నింగ్ సాధనాలు మరియు డేటాసెట్‌లను ఉపయోగిస్తుంది.",
    hi: "हमारा वर्गीकरण इंजन दुनिया भर के शोधकर्ताओं द्वारा विश्वसनीय उद्योग-मानक डीप लर्निंग उपकरणों और डेटासेट का लाभ उठाता है।",
  },
  "tech.modelArchitecture": { en: "Model Architecture", te: "మోడల్ ఆర్కిటెక్చర్", hi: "मॉडल आर्किटेक्चर" },
  "tech.trainingConfig": { en: "Training Config", te: "శిక్షణ కాన్ఫిగ్", hi: "प्रशिक्षण कॉन्फ़िगरेशन" },
  "tech.optimizer": { en: "Optimizer", te: "ఆప్టిమైజర్", hi: "ऑप्टिमाइज़र" },
  "tech.lossFunction": { en: "Loss Function", te: "లాస్ ఫంక్షన్", hi: "लॉस फंक्शन" },
  "tech.inputSize": { en: "Input Size", te: "ఇన్‌పుట్ సైజ్", hi: "इनपुट साइज़" },
  "tech.batchSize": { en: "Batch Size", te: "బ్యాచ్ సైజ్", hi: "बैच साइज़" },

  // Detection
  "detect.subtitle": { en: "Detection Engine", te: "గుర్తింపు ఇంజిన్", hi: "पहचान इंजन" },
  "detect.title": { en: "Analyze Your Plant", te: "మీ మొక్కను విశ్లేషించండి", hi: "अपने पौधे का विश्लेषण करें" },
  "detect.description": {
    en: "Upload a leaf image below to run it through our CNN-powered classification engine and receive an instant diagnosis.",
    te: "మా CNN-ఆధారిత వర్గీకరణ ఇంజిన్ ద్వారా నడిపించడానికి మరియు తక్షణ రోగనిర్ధారణ పొందడానికి క్రింద ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి.",
    hi: "हमारे CNN-संचालित वर्गीकरण इंजन के माध्यम से चलाने और तत्काल निदान प्राप्त करने के लिए नीचे एक पत्ती की छवि अपलोड करें।",
  },
  "detect.dropHere": { en: "Drop your leaf image here", te: "మీ ఆకు చిత్రాన్ని ఇక్కడ వదలండి", hi: "अपनी पत्ती की छवि यहाँ छोड़ें" },
  "detect.browseHint": {
    en: "or click to browse. Supports JPG, PNG, WebP up to 10MB",
    te: "లేదా బ్రౌజ్ చేయడానికి క్లిక్ చేయండి. 10MB వరకు JPG, PNG, WebP సపోర్ట్ చేస్తుంది",
    hi: "या ब्राउज़ करने के लिए क्लिक करें। 10MB तक JPG, PNG, WebP सपोर्ट करता है",
  },
  "detect.preprocessing": { en: "Preprocessing image...", te: "చిత్రాన్ని ప్రీప్రాసెస్ చేస్తోంది...", hi: "छवि प्रीप्रोसेसिंग..." },
  "detect.inference": { en: "Running CNN inference...", te: "CNN ఇన్ఫరెన్స్ రన్ అవుతోంది...", hi: "CNN इन्फरेंस चल रहा है..." },
  "detect.classifying": { en: "Classifying features...", te: "ఫీచర్‌లను వర్గీకరిస్తోంది...", hi: "फ़ीचर्स वर्गीकृत हो रहे हैं..." },
  "detect.finalizing": { en: "Finalizing prediction...", te: "అంచనాను ఖరారు చేస్తోంది...", hi: "भविष्यवाणी अंतिम रूप दे रहा है..." },
  "detect.processing": { en: "Processing through MobileNetV2 classification pipeline", te: "MobileNetV2 వర్గీకరణ పైప్‌లైన్ ద్వారా ప్రాసెస్ అవుతోంది", hi: "MobileNetV2 वर्गीकरण पाइपलाइन के माध्यम से प्रोसेसिंग" },
  "detect.healthy": { en: "Healthy", te: "ఆరోగ్యకరం", hi: "स्वस्थ" },
  "detect.diseaseDetected": { en: "Disease Detected", te: "వ్యాధి గుర్తించబడింది", hi: "बीमारी का पता चला" },
  "detect.plant": { en: "Plant", te: "మొక్క", hi: "पौधा" },
  "detect.confidence": { en: "Confidence", te: "కాన్ఫిడెన్స్", hi: "कॉन्फिडेंस" },
  "detect.recommendation": { en: "Recommendation", te: "సిఫార్సు", hi: "सिफारिश" },
  "detect.runDetection": { en: "Run Disease Detection", te: "వ్యాధి గుర్తింపు రన్ చేయండి", hi: "रोग पहचान चलाएँ" },
  "detect.analyzeAnother": { en: "Analyze Another Leaf", te: "మర��� ఆకును విశ్లేషించండి", hi: "एक और पत्ती का विश्लेषण करें" },
  "detect.selectPlant": { en: "Select Plant Type", te: "మొక్క రకాన్ని ఎంచుకోండి", hi: "पौधे का प्रकार चुनें" },
  "detect.selectPlantHint": { en: "Choose the plant species for accurate diagnosis", te: "ఖచ్చితమైన రోగనిర్ధారణ కోసం మొక్క జాతిని ఎంచుకోండి", hi: "सटीक निदान के लिए पौधे की प्रजाति चुनें" },
  "detect.plant.tomato": { en: "Tomato", te: "టమాటా", hi: "टमाटर" },
  "detect.plant.potato": { en: "Potato", te: "బంగాళాదుంప", hi: "आलू" },
  "detect.plant.grape": { en: "Grape", te: "ద్రాక్ష", hi: "अंगूर" },
  "detect.plant.corn": { en: "Corn", te: "మొక్కజొన్న", hi: "मक्का" },
  "detect.plant.apple": { en: "Apple", te: "ఆపిల్", hi: "सेब" },
  "detect.plant.pepper": { en: "Pepper", te: "మిర్చి", hi: "मिर्च" },
  "detect.plant.rice": { en: "Rice", te: "వరి", hi: "चावल" },
  "detect.plant.brinjal": { en: "Brinjal", te: "వంకాయ", hi: "बैंगन" },
  "detect.plant.cotton": { en: "Cotton", te: "పత్తి", hi: "कपास" },
  "detect.severity": { en: "Severity", te: "తీవ్రత", hi: "गंभीरता" },
  "detect.severity.none": { en: "No Disease", te: "వ్యాధి లేదు", hi: "कोई बीमारी नहीं" },
  "detect.severity.mild": { en: "Mild", te: "తేలికపాటి", hi: "हल्का" },
  "detect.severity.moderate": { en: "Moderate", te: "మధ్యస్థం", hi: "मध्यम" },
  "detect.severity.severe": { en: "Severe", te: "తీవ్రమైన", hi: "गंभीर" },
  "detect.cause": { en: "What Caused This", te: "దీనికి కారణం", hi: "इसका कारण" },
  "detect.symptoms": { en: "Symptoms Observed", te: "గమనించిన లక్షణాలు", hi: "देखे गए लक्षण" },
  "detect.actionSteps": { en: "Steps to Take Now", te: "ఇప్పుడు తీసుకోవలసిన చర్యలు", hi: "अभी उठाए जाने वाले कदम" },
  "detect.prevention": { en: "Future Prevention", te: "భవిష్యత్ నివారణ", hi: "भविष्य की रोकथाम" },
  "detect.demo": { en: "Demo Simulation", te: "డెమో సిమ్యులేషన్", hi: "डेमो सिमुलेशन" },
  "detect.demoNote": {
    en: "This is a simulated result for demonstration purposes. In production, the CNN model analyzes the actual leaf image.",
    te: "ఇది ప్రదర్శన ప్రయోజనాల కోసం సిమ్యులేట్ చేయబడిన ఫలితం. ఉత్పత్తిలో, CNN మోడల్ అసలు ఆకు చిత్రాన్ని విశ్లేషిస్తుంది.",
    hi: "यह प्रदर्शन उद्देश्यों के लिए एक अनुकरणित परिणाम है। उत्पादन में, CNN मॉडल वास्तविक पत्ती छवि का विश्लेषण करता है।",
  },

  // Farmer Contact Form
  "contact.title": { en: "Need Expert Help?", te: "నిపుణుల సహాయం కావాలా?", hi: "विशेषज्ञ सहायता चाहिए?" },
  "contact.desc": {
    en: "Share your phone number and describe your problem. Our agricultural expert will call you back with personalized advice.",
    te: "మీ ఫోన్ నంబర్ భాగస్వామ్యం చేయండి మరియు మీ సమస్యను వివరించండి. మా వ్యవసాయ నిపుణుడు వ్యక్తిగత సలహాతో మీకు తిరిగి కాల్ చేస్తారు.",
    hi: "अपना फोन नंबर साझा करें और अपनी समस्या बताएं। हमारे कृषि विशेषज्ञ व्यक्तिगत सलाह के साथ आपको कॉल करेंगे।",
  },
  "contact.farmerName": { en: "Your Name", te: "మీ పేరు", hi: "आपका नाम" },
  "contact.phone": { en: "Phone Number", te: "ఫోన్ నంబర్", hi: "फोन नंबर" },
  "contact.village": { en: "Village / City", te: "గ్రామం / నగరం", hi: "गाँव / शहर" },
  "contact.problemDesc": { en: "Describe Your Problem", te: "మీ సమస్యను వివరించండి", hi: "अपनी समस्या बताएं" },
  "contact.problemPlaceholder": {
    en: "E.g., My brinjal leaves have brown spots and are falling off. The fruit is turning yellow...",
    te: "ఉదా., నా వంకాయ ఆకులకు గోధుమ రంగు మచ్చలు ఉన్నాయి మరియు రాలిపోతున్నాయి. పండు పసుపు రంగులోకి మారుతోంది...",
    hi: "जैसे, मेरे बैंगन की पत्तियों पर भूरे धब्बे हैं और वे गिर रही हैं। फल पीला हो रहा है...",
  },
  "contact.submit": { en: "Request Callback", te: "కాల్‌బ్యాక్ అభ్యర్థించండి", hi: "कॉलबैक का अनुरोध करें" },
  "contact.submitting": { en: "Submitting...", te: "సమర్పిస్తోంది...", hi: "सबमिट हो रहा है..." },
  "contact.success.title": { en: "Request Submitted!", te: "అభ్యర్థన సమర్పించబడింది!", hi: "अनुरोध सबमिट हो गया!" },
  "contact.success.desc": {
    en: "Our agricultural expert will contact you within 24 hours on your provided phone number. Keep your leaf sample ready for reference.",
    te: "మా వ్యవసాయ నిపుణుడు 24 గంటలలోపు మీరు అందించిన ఫోన్ నంబర్‌లో మిమ్మల్ని సంప్రదిస్తారు. సూచన కోసం మీ ఆకు నమూనాను సిద్ధంగా ఉంచుకోండి.",
    hi: "हमारे कृषि विशेषज्ञ 24 घंटे के भीतर आपके दिए गए फोन नंबर पर संपर्क करेंगे। संदर्भ के लिए अपना पत्ता नमूना तैयार रखें।",
  },
  "contact.newRequest": { en: "Submit Another Request", te: "మరొక అభ్యర్థన సమర్పించండి", hi: "एक और अनुरोध सबमिट करें" },
  "contact.imageAttached": { en: "Leaf image attached", te: "ఆకు చిత్రం జోడించబడింది", hi: "पत्ती की छवि संलग्न" },
  "contact.diagnosisAttached": { en: "AI diagnosis included", te: "AI రోగనిర్ధారణ చేర్చబడింది", hi: "AI निदान शामिल" },

  // Footer
  "footer.tagline": { en: "Plant Disease Classification Engine", te: "మొక్కల వ్యాధి వర్గీకరణ ఇంజిన్", hi: "पौधा रोग वर्गीकरण इंजन" },

  // Chatbot
  "chat.title": { en: "Plant Health Assistant", te: "మొక్కల ఆరోగ్య సహాయకుడు", hi: "पौधा स्वास्थ्य सहायक" },
  "chat.placeholder": { en: "Ask about plant diseases...", te: "మొక్కల వ్యాధుల గురించి అడగండి...", hi: "पौधों की बीमारियों के बारे में पूछें..." },
  "chat.welcome": {
    en: "Hello! I'm your Plant Health Assistant. Ask me about plant diseases, symptoms, treatments, or any agricultural query.",
    te: "నమస్కారం! నేను మీ మొక్కల ఆరోగ్య సహాయకుడిని. మొక్కల వ్యాధులు, లక్షణాలు, చికిత్సలు లేదా ఏదైనా వ్యవసాయ ప్రశ్న గురించి నన్ను అడగండి.",
    hi: "नमस्ते! मैं आपका पौधा स्वास्थ्य सहायक हूँ। मुझसे पौधों की बीमारियों, लक्षणों, उपचार या किसी भी कृषि प्रश्न के बारे में पूछें।",
  },
}

export function getTranslation(key: string, locale: Locale): string {
  return translations[key]?.[locale] ?? translations[key]?.["en"] ?? key
}
