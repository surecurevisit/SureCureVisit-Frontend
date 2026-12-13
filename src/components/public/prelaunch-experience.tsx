import { ArrowRight, ArrowUpRight, CalendarCheck2, ChevronDown, HeartHandshake, MapPin, Microscope, ShieldCheck, Stethoscope, Truck, LockKeyhole } from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";
import { LocaleSwitcher } from "@/components/shared/locale-switcher";
import { Container } from "@/components/public/layout";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";

/**
 * Informational prelaunch experience. No booking, signup, subscription or patient
 * information is collected here. The full marketplace homepage remains untouched
 * and becomes available only when LAUNCH_MODE is no longer "prelaunch".
 *
 * Marketing translations here are provisional and need native-speaker copy review
 * before a public language-quality signoff.
 */
const words = {
  en: {
    status: "A NEW WAY TO ACCESS CARE · COMING SOON",
    headlineA: "Healthcare.",
    headlineB: "Closer to home.",
    intro: "We're building a simpler way to connect with independent healthcare professionals and essential home-care services in your area.",
    action: "Ask about our launch",
    explore: "Explore what we're building",
    note: "Bookings and accounts are not open yet. Availability will depend on approved providers in your area.",
    preview: "THE CARE JOURNEY / PREVIEW",
    previewTitle: "One place to find care.",
    previewSubtitle: "A view of how the service will work, not a live booking.",
    steps: ["Discover", "Choose", "Request", "Receive care"],
    stage: "Provider confirmation required",
    servicesEyebrow: "THE PLATFORM",
    servicesTitle: "The care you need. One connected experience.",
    servicesIntro: "Four focused services, designed to make getting help at home less complicated.",
    services: [
      { title: "Doctor home visits", text: "Find doctors offering consultations at your address." },
      { title: "Home lab testing", text: "Explore diagnostic testing with home sample collection." },
      { title: "Scheduled transport", text: "Arrange non-emergency patient transport in advance." },
      { title: "Caretaker support", text: "Connect with home-care professionals and agencies." },
    ],
    howEyebrow: "HOW IT WILL WORK",
    howTitle: "Less searching. More clarity.",
    howText: "You choose who to request. The provider decides whether to accept. You'll know the status before relying on a visit.",
    details: ["Find services for your area.", "Compare relevant provider information.", "Send a request for a suitable time.", "Receive care after the provider accepts."],
    trustEyebrow: "BUILT RESPONSIBLY",
    trustTitle: "Trust is a process, not a marketing badge.",
    trustItems: [
      { title: "Verification first", text: "Providers must pass the applicable checks before becoming bookable." },
      { title: "Clear confirmation", text: "Sending a request never means a visit is confirmed." },
      { title: "Private by design", text: "Sensitive health information should be accessed only when necessary and authorized." },
    ],
    storyEyebrow: "WHY WE'RE BUILDING THIS",
    storyTitle: "Good care shouldn't be harder to find.",
    storyText: "SureCure Visit is being developed to bring home-based healthcare discovery and service coordination into one straightforward experience. We're starting with transparency about what is—and isn't—available.",
    storyLink: "Read our story",
    faqEyebrow: "BEFORE WE LAUNCH",
    faqTitle: "A few things worth knowing.",
    faqs: [
      { q: "Can I book a service today?", a: "Not yet. Account registration, provider directories and bookings remain closed during prelaunch." },
      { q: "Will services be available across India?", a: "The website can be accessed nationally, but actual bookings will only open in areas served by approved providers." },
      { q: "How will a booking be confirmed?", a: "You will choose a provider and submit a request. It becomes confirmed only after that provider accepts." },
      { q: "Is this an emergency ambulance service?", a: "No. Planned ambulance bookings are for scheduled, non-emergency transport. For urgent assistance in India, call 112." },
    ],
    finalEyebrow: "STAY IN THE LOOP",
    finalTitle: "We'll be here when care is ready.",
    finalText: "Want to know more about our launch or service availability? Reach us through our published contact channels. No fake waitlist.",
    finalAction: "Contact SureCure Visit",
    navigation: { services: "Services", process: "How it works", about: "About", faq: "FAQs", contact: "Contact" },
    footer: "Prelaunch information only. No online bookings are available.",
  },
  te: {
    status: "ఆరోగ్య సేవలకు కొత్త మార్గం · త్వరలో ప్రారంభం",
    headlineA: "ఆరోగ్య సేవలు.",
    headlineB: "మీ ఇంటికి మరింత చేరువగా.",
    intro: "మీ ప్రాంతంలోని స్వతంత్ర వైద్య నిపుణులను, ఇంటి వద్ద అవసరమైన సంరక్షణ సేవలను సులభంగా కనుగొనే వేదికను మేము రూపొందిస్తున్నాము.",
    action: "ప్రారంభం గురించి తెలుసుకోండి",
    explore: "మా సేవలను తెలుసుకోండి",
    note: "బుకింగ్‌లు, ఖాతాలు ఇంకా ప్రారంభం కాలేదు. మీ ప్రాంతంలోని ఆమోదిత సేవాదారుల ఆధారంగా లభ్యత ఉంటుంది.",
    preview: "సేవల ప్రక్రియ / నమూనా",
    previewTitle: "సంరక్షణ సేవలు ఒకేచోట.",
    previewSubtitle: "ఇది సేవలు ఎలా పనిచేస్తాయో చూపే నమూనా మాత్రమే; నిజమైన బుకింగ్ కాదు.",
    steps: ["కనుగొనండి", "ఎంచుకోండి", "అభ్యర్థించండి", "సేవ పొందండి"],
    stage: "సేవాదారు ఆమోదం అవసరం",
    servicesEyebrow: "మా వేదిక",
    servicesTitle: "మీకు కావలసిన సంరక్షణ. ఒకే అనుభవం.",
    servicesIntro: "ఇంటి వద్ద సహాయం పొందడం సులభం చేయడానికి నాలుగు ప్రధాన సేవలు.",
    services: [
      { title: "ఇంటికి వచ్చే డాక్టర్లు", text: "మీ చిరునామాలో సంప్రదింపులు అందించే వైద్యులను కనుగొనండి." },
      { title: "ఇంటి వద్ద ల్యాబ్ పరీక్షలు", text: "ఇంటివద్ద నమూనా సేకరణతో చేసే పరీక్షలను తెలుసుకోండి." },
      { title: "ముందుగా నిర్ణయించిన రవాణా", text: "అత్యవసరం కాని రోగుల రవాణాను ముందుగానే ఏర్పాటు చేసుకోండి." },
      { title: "సంరక్షకుల సహాయం", text: "ఇంటి సంరక్షణ నిపుణులు, ఏజెన్సీలతో అనుసంధానం అవ్వండి." },
    ],
    howEyebrow: "ఇది ఎలా పనిచేస్తుంది",
    howTitle: "వెతకడం తక్కువ. స్పష్టత ఎక్కువ.",
    howText: "మీరు సేవాదారును ఎంచుకుని అభ్యర్థన పంపుతారు. సేవాదారు అంగీకరించిన తర్వాతే సందర్శన నిర్ధారణ అవుతుంది.",
    details: ["మీ ప్రాంతంలో సేవలను వెతకండి.", "సేవాదారుల వివరాలను పోల్చండి.", "సమయాన్ని ఎంచుకుని అభ్యర్థించండి.", "అంగీకారం తర్వాత సేవ పొందండి."],
    trustEyebrow: "బాధ్యతతో రూపకల్పన",
    trustTitle: "నమ్మకం కేవలం ప్రచారం కాదు.",
    trustItems: [
      { title: "ముందుగా ధృవీకరణ", text: "బుకింగ్‌కు ముందు అవసరమైన సేవాదారు తనిఖీలు జరగాలి." },
      { title: "స్పష్టమైన నిర్ధారణ", text: "అభ్యర్థన పంపడమే బుకింగ్ నిర్ధారణ కాదు." },
      { title: "వ్యక్తిగత సమాచారం రక్షణ", text: "ఆరోగ్య వివరాలను అనుమతి ఉన్నవారు మాత్రమే అవసరమైనప్పుడు చూడాలి." },
    ],
    storyEyebrow: "మేము ఎందుకు నిర్మిస్తున్నాము",
    storyTitle: "మంచి సంరక్షణను కనుగొనడం సులభంగా ఉండాలి.",
    storyText: "ఇంటి వద్ద ఆరోగ్య సేవలను వెతకడం, సమన్వయం చేయడం సులభం చేసే వేదికగా SureCure Visit అభివృద్ధి చెందుతోంది. అందుబాటులో ఉన్న సేవల గురించి స్పష్టతకు ప్రాధాన్యం ఇస్తున్నాము.",
    storyLink: "మా కథ చదవండి",
    faqEyebrow: "ప్రారంభానికి ముందు",
    faqTitle: "మీకు ఉపయోగపడే సమాచారం.",
    faqs: [
      { q: "ఇప్పుడే బుక్ చేసుకోవచ్చా?", a: "ఇంకా కాదు. ప్రారంభానికి ముందు ఖాతాలు, సేవాదారుల జాబితాలు, బుకింగ్‌లు అందుబాటులో ఉండవు." },
      { q: "భారతదేశమంతా సేవలు ఉంటాయా?", a: "వెబ్‌సైట్ అందరికీ అందుబాటులో ఉంటుంది. బుకింగ్ మాత్రం ఆమోదిత సేవాదారులు పనిచేసే ప్రాంతాల్లోనే ప్రారంభమవుతుంది." },
      { q: "బుకింగ్ ఎలా నిర్ధారించబడుతుంది?", a: "మీరు సేవాదారును ఎంచుకుని అభ్యర్థిస్తారు. వారు అంగీకరించిన తర్వాతే బుకింగ్ నిర్ధారించబడుతుంది." },
      { q: "ఇది అత్యవసర అంబులెన్స్ సేవనా?", a: "కాదు. ముందుగా నిర్ణయించే, అత్యవసరం కాని రవాణా కోసం మాత్రమే. అత్యవసర సహాయం కోసం భారతదేశంలో 112కు కాల్ చేయండి." },
    ],
    finalEyebrow: "సమాచారం పొందండి",
    finalTitle: "సేవలు సిద్ధమైనప్పుడు తెలియజేస్తాము.",
    finalText: "ప్రారంభం లేదా సేవల లభ్యత గురించి ప్రశ్నలున్నాయా? ప్రచురించిన సంప్రదింపు మార్గాల ద్వారా మమ్మల్ని సంప్రదించండి.",
    finalAction: "SureCure Visitను సంప్రదించండి",
    navigation: { services: "సేవలు", process: "ఎలా పనిచేస్తుంది", about: "మా గురించి", faq: "ప్రశ్నలు", contact: "సంప్రదించండి" },
    footer: "ఇది ప్రారంభానికి ముందు సమాచారం మాత్రమే. ఆన్‌లైన్ బుకింగ్‌లు ఇంకా లేవు.",
  },
  hi: {
    status: "देखभाल का नया तरीका · जल्द आ रहा है",
    headlineA: "स्वास्थ्य सेवाएं.",
    headlineB: "आपके घर के और करीब.",
    intro: "हम आपके क्षेत्र में स्वतंत्र स्वास्थ्य पेशेवरों और घर पर मिलने वाली जरूरी देखभाल सेवाओं को आसानी से खोजने का एक नया तरीका बना रहे हैं।",
    action: "लॉन्च के बारे में पूछें",
    explore: "हमारी सेवाएं देखें",
    note: "बुकिंग और खाते अभी उपलब्ध नहीं हैं। सेवाएं आपके क्षेत्र में स्वीकृत प्रदाताओं की उपलब्धता पर निर्भर करेंगी।",
    preview: "देखभाल की प्रक्रिया / पूर्वावलोकन",
    previewTitle: "देखभाल की जानकारी, एक जगह.",
    previewSubtitle: "यह केवल प्रस्तावित प्रक्रिया का नमूना है, वास्तविक बुकिंग नहीं।",
    steps: ["खोजें", "चुनें", "अनुरोध करें", "देखभाल पाएं"],
    stage: "प्रदाता की स्वीकृति जरूरी",
    servicesEyebrow: "हमारा प्लेटफॉर्म",
    servicesTitle: "आपकी देखभाल. एक जुड़ा हुआ अनुभव.",
    servicesIntro: "घर पर मदद पाना आसान बनाने के लिए चार प्रमुख सेवाएं।",
    services: [
      { title: "घर पर डॉक्टर विज़िट", text: "अपने पते पर परामर्श देने वाले डॉक्टर खोजें।" },
      { title: "घर पर लैब जांच", text: "घर से नमूना संग्रह वाली जांच के बारे में जानें।" },
      { title: "निर्धारित मरीज परिवहन", text: "गैर-आपातकालीन मरीज परिवहन पहले से तय करें।" },
      { title: "देखभालकर्ता सहायता", text: "घर पर देखभाल करने वाले पेशेवरों और एजेंसियों से जुड़ें।" },
    ],
    howEyebrow: "यह कैसे चलेगा",
    howTitle: "कम तलाश. ज्यादा स्पष्टता.",
    howText: "आप प्रदाता चुनकर अनुरोध भेजेंगे। प्रदाता की स्वीकृति मिलने के बाद ही विज़िट पक्की होगी।",
    details: ["अपने क्षेत्र की सेवाएं खोजें।", "प्रदाता की जानकारी की तुलना करें।", "उचित समय पर अनुरोध भेजें।", "स्वीकृति के बाद सेवा पाएं।"],
    trustEyebrow: "जिम्मेदारी से बनाया गया",
    trustTitle: "विश्वास केवल एक दावा नहीं है.",
    trustItems: [
      { title: "पहले जांच", text: "बुकिंग शुरू होने से पहले प्रदाताओं की आवश्यक जांच होनी चाहिए।" },
      { title: "स्पष्ट पुष्टि", text: "अनुरोध भेजने का अर्थ पक्की बुकिंग नहीं है।" },
      { title: "निजता को प्राथमिकता", text: "स्वास्थ्य संबंधी निजी जानकारी केवल आवश्यक और अधिकृत पहुंच में रहनी चाहिए।" },
    ],
    storyEyebrow: "हम इसे क्यों बना रहे हैं",
    storyTitle: "अच्छी देखभाल ढूंढना मुश्किल नहीं होना चाहिए.",
    storyText: "SureCure Visit घर पर स्वास्थ्य सेवाओं की खोज और व्यवस्था को आसान बनाने के लिए विकसित किया जा रहा है। हम स्पष्ट रूप से बताएंगे कि क्या उपलब्ध है और क्या नहीं।",
    storyLink: "हमारी कहानी पढ़ें",
    faqEyebrow: "लॉन्च से पहले",
    faqTitle: "कुछ जरूरी बातें.",
    faqs: [
      { q: "क्या आज बुकिंग कर सकते हैं?", a: "अभी नहीं। लॉन्च से पहले खाते, प्रदाता डायरेक्टरी और बुकिंग बंद हैं।" },
      { q: "क्या पूरे भारत में सेवाएं होंगी?", a: "वेबसाइट पूरे देश में खुल सकती है, लेकिन बुकिंग केवल स्वीकृत प्रदाताओं वाले क्षेत्रों में शुरू होगी।" },
      { q: "बुकिंग कैसे पक्की होगी?", a: "आप प्रदाता चुनकर अनुरोध भेजेंगे। प्रदाता की स्वीकृति के बाद ही बुकिंग पक्की होगी।" },
      { q: "क्या यह आपातकालीन एम्बुलेंस सेवा है?", a: "नहीं। नियोजित सेवा गैर-आपातकालीन परिवहन के लिए है। भारत में तत्काल सहायता के लिए 112 डायल करें।" },
    ],
    finalEyebrow: "संपर्क में रहें",
    finalTitle: "देखभाल तैयार होगी, तो हम भी तैयार होंगे.",
    finalText: "लॉन्च या क्षेत्रीय उपलब्धता के बारे में जानना चाहते हैं? हमारी प्रकाशित संपर्क जानकारी से हमसे बात करें।",
    finalAction: "SureCure Visit से संपर्क करें",
    navigation: { services: "सेवाएं", process: "कैसे काम करेगा", about: "हमारे बारे में", faq: "प्रश्न", contact: "संपर्क" },
    footer: "यह लॉन्च-पूर्व जानकारी है। अभी ऑनलाइन बुकिंग उपलब्ध नहीं है।",
  },
} as const;

type Copy = (typeof words)[AppLocale];

const serviceIcons = [Stethoscope, Microscope, Truck, HeartHandshake];
const trustIcons = [ShieldCheck, CalendarCheck2, LockKeyhole];

function copyFor(locale: AppLocale): Copy {
  return words[locale] as Copy;
}

export function PrelaunchHeader({ locale }: { locale: AppLocale }) {
  const w = copyFor(locale);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-paper/95 backdrop-blur-sm">
      <Container className="flex min-h-[76px] items-center justify-between gap-4">
        <BrandLogo />
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-ink lg:flex">
          <Link href="/#services" className="hover:text-forest">{w.navigation.services}</Link>
          <Link href="/#process" className="hover:text-forest">{w.navigation.process}</Link>
          <Link href="/about" className="hover:text-forest">{w.navigation.about}</Link>
          <Link href="/faq" className="hover:text-forest">{w.navigation.faq}</Link>
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <LocaleSwitcher compact className="inline-flex" />
          <Link href="/contact" className="inline-flex min-h-11 items-center rounded-md border border-forest px-3 text-sm font-semibold text-forest hover:bg-mist sm:px-5">
            {w.navigation.contact}
          </Link>
        </div>
      </Container>
      <nav aria-label="Mobile public navigation" className="flex items-center justify-around gap-3 overflow-x-auto border-t border-border px-4 py-2 text-xs font-semibold text-ink lg:hidden">
        <Link href="/#services" className="whitespace-nowrap py-1">{w.navigation.services}</Link>
        <Link href="/#process" className="whitespace-nowrap py-1">{w.navigation.process}</Link>
        <Link href="/about" className="whitespace-nowrap py-1">{w.navigation.about}</Link>
        <Link href="/faq" className="whitespace-nowrap py-1">{w.navigation.faq}</Link>
      </nav>
    </header>
  );
}

export function PrelaunchFooter({ locale }: { locale: AppLocale }) {
  const w = copyFor(locale);
  return (
    <footer className="border-t border-border bg-forest-strong text-on-forest">
      <Container className="grid gap-8 py-10 md:grid-cols-2 md:items-end">
        <div className="grid justify-items-start gap-4">
          <BrandLogo tone="paper" />
          <p className="max-w-sm text-sm text-on-forest-muted">{w.footer}</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm md:justify-end">
          <Link href="/contact" className="hover:underline">{w.navigation.contact}</Link>
          <Link href="/about" className="hover:underline">{w.navigation.about}</Link>
          <Link href="/faq" className="hover:underline">{w.navigation.faq}</Link>
          <Link href="/privacy" className="hover:underline">Privacy</Link>
          <Link href="/terms" className="hover:underline">Terms</Link>
        </div>
      </Container>
    </footer>
  );
}

export function PrelaunchHome({ locale }: { locale: AppLocale }) {
  const w = copyFor(locale);
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16 lg:py-28">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-9 inline-flex items-center gap-3 border-l-2 border-teal pl-4 text-xs font-bold tracking-[0.16em] text-forest">
              <span aria-hidden className="size-2 rounded-full bg-teal" />
              {w.status}
            </p>
            <h1 className="font-sans text-[clamp(3.2rem,5.4vw,6.8rem)] leading-[0.98] font-semibold tracking-[-0.065em] text-ink">
              <span className="block">{w.headlineA}</span>
              <span className="block text-forest">{w.headlineB}</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{w.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex min-h-12 items-center gap-3 rounded-md bg-forest px-6 text-base font-semibold text-white transition-colors hover:bg-forest-strong">
                {w.action}<ArrowUpRight aria-hidden className="size-4" />
              </Link>
              <Link href="/#services" className="inline-flex min-h-12 items-center gap-3 rounded-md border border-border-strong px-6 text-base font-semibold text-ink hover:bg-mist">
                {w.explore}<ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
            <p className="mt-7 max-w-xl border-l border-border-strong pl-4 text-sm leading-relaxed text-muted">{w.note}</p>
          </div>

          <div aria-label={w.previewSubtitle} className="relative min-w-0">
            <div className="absolute -right-5 -top-5 -z-10 size-44 border-t border-r border-forest/20" aria-hidden />
            <div className="overflow-hidden rounded-lg border border-border bg-surface shadow-raised">
              <div className="flex items-center justify-between border-b border-border bg-mist/50 px-6 py-5">
                <span className="text-[11px] font-bold tracking-[0.15em] text-forest">{w.preview}</span>
                <span className="flex items-center gap-1.5 text-xs text-muted"><span className="size-1.5 rounded-full bg-teal" /> 01 / 04</span>
              </div>
              <div className="p-6 sm:p-8">
                <h2 className="max-w-[17ch] font-sans text-3xl font-semibold leading-tight tracking-[-0.04em] text-ink sm:text-4xl">{w.previewTitle}</h2>
                <p className="mt-3 text-sm text-muted">{w.previewSubtitle}</p>
                <ol className="mt-8 grid gap-0">
                  {w.steps.map((step, i) => (
                    <li key={i} className="relative flex min-h-16 items-center gap-5 border-t border-border py-3">
                      <span className="text-xs font-semibold tabular text-teal">0{i + 1}</span>
                      <span className="flex-1 text-base font-semibold text-ink">{step}</span>
                      <span aria-hidden className="size-2 rounded-full border border-forest" />
                    </li>
                  ))}
                </ol>
              </div>
              <div className="flex items-center gap-3 bg-forest px-6 py-4 text-sm font-medium text-on-forest sm:px-8">
                <CalendarCheck2 aria-hidden className="size-4" />
                {w.stage}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="services" aria-labelledby="scv-services" className="scroll-mt-32 py-20 md:py-28">
        <Container>
          <p className="text-xs font-bold tracking-[0.18em] text-teal">{w.servicesEyebrow}</p>
          <div className="mt-5 grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <h2 id="scv-services" className="max-w-3xl font-sans text-[clamp(2rem,3.5vw,3.8rem)] font-semibold leading-[1.08] tracking-[-0.05em] text-ink">{w.servicesTitle}</h2>
            <p className="max-w-md text-lg text-muted">{w.servicesIntro}</p>
          </div>
          <div className="mt-12 grid border-t border-border md:grid-cols-2 md:gap-x-12">
            {w.services.map((service, i) => {
              const Icon = serviceIcons[i];
              return (
                <article key={i} className="group flex gap-5 border-b border-border py-8 sm:gap-8">
                  <span className="pt-1 text-xs font-bold text-teal tabular">0{i + 1}</span>
                  <div className="flex-1">
                    <Icon aria-hidden className="mb-6 size-8 stroke-[1.5] text-forest" />
                    <h3 className="font-sans text-2xl font-semibold tracking-[-0.035em] text-ink">{service.title}</h3>
                    <p className="mt-2 max-w-sm leading-relaxed text-muted">{service.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section id="process" aria-labelledby="scv-process" className="scroll-mt-32 bg-forest-strong py-20 text-on-forest md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-on-forest-muted">{w.howEyebrow}</p>
            <h2 id="scv-process" className="mt-5 max-w-lg font-sans text-[clamp(2rem,3.2vw,3.5rem)] font-semibold leading-[1.07] tracking-[-0.05em]">{w.howTitle}</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-on-forest-muted">{w.howText}</p>
          </div>
          <ol className="grid border-t border-on-forest/30">
            {w.details.map((detail, i) => (
              <li key={i} className="flex items-start gap-6 border-b border-on-forest/30 py-6">
                <span className="pt-1 text-sm font-semibold tabular text-on-forest-muted">0{i + 1}</span>
                <p className="text-lg font-medium leading-relaxed">{detail}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="scv-trust" className="py-20 md:py-28">
        <Container>
          <p className="text-xs font-bold tracking-[0.18em] text-teal">{w.trustEyebrow}</p>
          <h2 id="scv-trust" className="mt-4 max-w-3xl font-sans text-[clamp(2rem,3vw,3.4rem)] font-semibold leading-[1.1] tracking-[-0.05em] text-ink">{w.trustTitle}</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {w.trustItems.map((item, i) => {
              const Icon = trustIcons[i];
              return (
                <article key={i} className="border-t-2 border-forest pt-6">
                  <Icon aria-hidden className="size-7 text-forest" />
                  <h3 className="mt-6 text-xl font-semibold text-ink">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-mist/40 py-20 md:py-24">
        <Container className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
          <div className="flex aspect-[4/3] items-end overflow-hidden rounded-lg bg-forest p-8 text-on-forest sm:p-12">
            <div>
              <MapPin aria-hidden className="mb-8 size-9 text-on-forest-muted" />
              <p className="max-w-sm font-sans text-[clamp(2rem,3.1vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.05em]">{w.headlineB}</p>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-teal">{w.storyEyebrow}</p>
            <h2 className="mt-5 max-w-xl font-sans text-[clamp(2rem,3vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.05em] text-ink">{w.storyTitle}</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">{w.storyText}</p>
            <Link href="/our-story" className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-forest underline underline-offset-8 hover:text-ink">
              {w.storyLink}<ArrowUpRight aria-hidden className="size-5" />
            </Link>
          </div>
        </Container>
      </section>

      <section aria-labelledby="scv-faq" className="py-20 md:py-28">
        <Container className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-teal">{w.faqEyebrow}</p>
            <h2 id="scv-faq" className="mt-4 font-sans text-[clamp(2rem,3vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.05em] text-ink">{w.faqTitle}</h2>
          </div>
          <div className="border-t border-border">
            {w.faqs.map((faq, i) => (
              <details key={i} className="group border-b border-border">
                <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronDown aria-hidden className="size-5 shrink-0 text-forest transition-transform group-open:rotate-180" />
                </summary>
                <p className="max-w-2xl pb-7 leading-relaxed text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20 md:py-24">
        <Container className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-teal">{w.finalEyebrow}</p>
            <h2 className="mt-4 max-w-2xl font-sans text-[clamp(2.25rem,3.5vw,4rem)] font-semibold leading-[1.06] tracking-[-0.05em] text-ink">{w.finalTitle}</h2>
            <p className="mt-5 max-w-xl text-lg text-muted">{w.finalText}</p>
          </div>
          <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-forest px-7 font-semibold text-white hover:bg-forest-strong">
            {w.finalAction}<ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </Container>
      </section>
    </>
  );
}
