import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  AudioLines,
  BrainCircuit,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Globe2,
  Languages,
  Leaf,
  Lightbulb,
  MousePointer2,
  Network,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import ClayLogo from '../components/ClayLogo';
import ClayMotionMascot, { type ClayMascotAnimation } from '../components/ClayMotionMascot';
import ClayStudyMascot from '../components/ClayStudyMascot';
import ClayInterviewVideoCall from '../components/ClayInterviewVideoCall';
import { useLanguageMultilingual, SUPPORTED_LANGUAGES, type Language } from '../hooks/useLanguageMultilingual';
import { LANGUAGE_LABELS } from '../lib/languages';
import { listTracks } from '../lib/content/loader';
import { audioEngine } from '../lib/audioEngine';
import { usePageTitle } from '../hooks/usePageTitle';

interface HomeCopy {
  eyebrow: string;
  headline: string;
  description: string;
  start: string;
  preview: string;
  lessonTitle: string;
  lessonDescription: string;
  scenes: [string, string, string];
  narration: [string, string, string];
}

const HOME_COPY: Partial<Record<Language, HomeCopy>> = {
  en: {
    eyebrow: 'A friendly place to begin with AI',
    headline: 'AI, explained like a friend — in your language.',
    description: 'No coding. No intimidating math. Just short visual lessons that help you understand what AI is, where you meet it, and how it learns — one simple idea at a time.',
    start: 'Start learning free',
    preview: 'Preview a lesson',
    lessonTitle: 'Teach Clay to spot a mango',
    lessonDescription: 'A tiny, hands-on lesson. Tap a scene and watch the idea unfold.',
    scenes: ['Show examples', 'Spot the pattern', 'Try a new one'],
    narration: [
      'Let’s teach Clay with examples. Show pictures of mangoes and papayas, just like you would teach a friend.',
      'Clay compares the examples and notices clues that repeat. That is a pattern — not magic, and not a memorized rule.',
      'Now show Clay a fruit it has not seen. It uses the clues it learned to make a careful guess.',
    ],
  },
  hi: {
    eyebrow: 'AI सीखने की एक दोस्ताना शुरुआत',
    headline: 'AI को दोस्त की तरह समझें — अपनी भाषा में।',
    description: 'कोडिंग नहीं। मुश्किल गणित नहीं। बस छोटे और दृश्य पाठ, जो AI को आसान उदाहरणों से समझाते हैं — एक कदम, एक विचार।',
    start: 'मुफ़्त सीखना शुरू करें',
    preview: 'एक पाठ देखें',
    lessonTitle: 'Clay को आम पहचानना सिखाएँ',
    lessonDescription: 'एक छोटा, मज़ेदार पाठ। दृश्य चुनें और सीखने का तरीका देखें।',
    scenes: ['उदाहरण दिखाएँ', 'पैटर्न पहचानें', 'नई चीज़ आज़माएँ'],
    narration: [
      'आइए उदाहरणों से Clay को सिखाएँ। उसे आम और पपीते की तस्वीरें दिखाएँ।',
      'Clay बार-बार दिखने वाले संकेत पहचानता है। यही पैटर्न है — कोई जादू नहीं।',
      'अब एक नया फल दिखाएँ। Clay सीखे हुए संकेतों से अपना अनुमान लगाता है।',
    ],
  },
  te: {
    eyebrow: 'AI నేర్చుకోవడానికి స్నేహపూర్వక ఆరంభం',
    headline: 'AIని సులభంగా అర్థం చేసుకోండి — మీ భాషలో.',
    description: 'కోడింగ్ అవసరం లేదు. కఠినమైన గణితం లేదు. AIని చిన్న చిన్న దృశ్య పాఠాలతో, ఒక్కో ఆలోచనగా నేర్చుకోండి.',
    start: 'ఉచితంగా నేర్చుకోవడం మొదలుపెట్టండి',
    preview: 'ఒక పాఠం చూడండి',
    lessonTitle: 'మామిడిని గుర్తించడం Clayకి నేర్పండి',
    lessonDescription: 'చిన్న, సరదా పాఠం. ఒక దృశ్యాన్ని ఎంచుకుని ఆలోచన ఎలా బయటపడుతుందో చూడండి.',
    scenes: ['ఉదాహరణలు చూపండి', 'నమూనా గుర్తించండి', 'కొత్తదాన్ని ప్రయత్నించండి'],
    narration: [
      'ఉదాహరణలతో Clayకి నేర్పుదాం. స్నేహితుడికి చూపినట్లే మామిడి, బొప్పాయి చిత్రాలు చూపండి.',
      'మళ్లీ మళ్లీ కనిపించే సంకేతాలను Clay గమనిస్తుంది. అదే ఒక నమూనా — మాయ కాదు.',
      'ఇప్పుడు కొత్త పండును చూపండి. నేర్చుకున్న సంకేతాలతో Clay ఒక అంచనా వేస్తుంది.',
    ],
  },
  mr: {
    eyebrow: 'AI शिकण्याची मैत्रीपूर्ण सुरुवात',
    headline: 'AI समजून घ्या — अगदी सोप्या भाषेत.',
    description: 'कोडिंग नाही. कठीण गणित नाही. छोट्या दृश्य धड्यांतून, एका वेळी एक कल्पना शिकूया.',
    start: 'मोफत शिकायला सुरुवात करा',
    preview: 'एक धडा पाहा',
    lessonTitle: 'Clay ला आंबा ओळखायला शिकवा',
    lessonDescription: 'एक छोटासा, कृतीतून शिकवणारा धडा. दृश्य निवडा आणि कल्पना उलगडताना पाहा.',
    scenes: ['उदाहरणे दाखवा', 'नमुना ओळखा', 'नवीन उदाहरण वापरा'],
    narration: [
      'चला, उदाहरणांनी Clay ला शिकवूया. आंबा आणि पपईची चित्रे दाखवा.',
      'Clay पुन्हा पुन्हा दिसणारे संकेत शोधतो. तो एक नमुना आहे — जादू नाही.',
      'आता न पाहिलेले फळ दाखवा. शिकलेल्या संकेतांवरून Clay अंदाज लावतो.',
    ],
  },
  ta: {
    eyebrow: 'AI கற்க ஓர் இனிய தொடக்கம்',
    headline: 'AI-ஐ எளிமையாகப் புரிந்துகொள்ளுங்கள் — உங்கள் மொழியில்.',
    description: 'கோடிங் தேவையில்லை. கடினமான கணிதமும் இல்லை. சிறிய காட்சிப் பாடங்கள் மூலம், ஒவ்வொரு கருத்தாக AI-ஐப் புரிந்துகொள்வோம்.',
    start: 'இலவசமாகக் கற்கத் தொடங்குங்கள்',
    preview: 'ஒரு பாடத்தைப் பாருங்கள்',
    lessonTitle: 'மாம்பழத்தை அடையாளம் காண Clay-க்கு கற்பிக்கவும்',
    lessonDescription: 'சிறிய, செயல்முறைப் பாடம். ஒரு காட்சியைத் தேர்ந்தெடுத்து கருத்து விளங்குவதைப் பாருங்கள்.',
    scenes: ['உதாரணங்களைக் காட்டு', 'வடிவத்தைக் கண்டறி', 'புதியதை முயற்சி செய்'],
    narration: [
      'உதாரணங்கள் மூலம் Clay-க்கு கற்பிப்போம். மாம்பழம், பப்பாளிப் படங்களைக் காட்டுங்கள்.',
      'மீண்டும் வரும் குறிப்புகளை Clay கவனிக்கிறது. அதுதான் ஒரு முறை — மந்திரம் அல்ல.',
      'இப்போது புதிய பழத்தைக் காட்டுங்கள். கற்ற குறிப்புகளை வைத்து Clay ஒரு கணிப்பு செய்கிறது.',
    ],
  },
  ur: {
    eyebrow: 'مصنوعی ذہانت سیکھنے کا دوستانہ آغاز',
    headline: 'مصنوعی ذہانت کو اپنی زبان میں آسانی سے سمجھیں۔',
    description: 'کوڈنگ نہیں۔ مشکل ریاضی نہیں۔ صرف چھوٹے، بصری اسباق — ایک آسان خیال سے اگلے خیال تک۔',
    start: 'مفت سیکھنا شروع کریں',
    preview: 'سبق دیکھیں',
    lessonTitle: 'Clay کو آم پہچاننا سکھائیں',
    lessonDescription: 'ایک مختصر، عملی سبق۔ منظر منتخب کریں اور خیال کو سمجھتے دیکھیں۔',
    scenes: ['مثالیں دکھائیں', 'پیٹرن پہچانیں', 'نئی مثال آزمائیں'],
    narration: [
      'آئیے مثالوں سے Clay کو سکھائیں۔ آم اور پپیتے کی تصویریں دکھائیں۔',
      'Clay بار بار نظر آنے والی نشانیاں پہچانتا ہے۔ یہی پیٹرن ہے — کوئی جادو نہیں۔',
      'اب ایک نیا پھل دکھائیں۔ سیکھی ہوئی نشانیوں سے Clay اندازہ لگاتا ہے۔',
    ],
  },
  roman_ur: {
    eyebrow: 'AI seekhne ka ek dostana aaghaz',
    headline: 'AI ko dost ki tarah samjho — apni zubaan mein.',
    description: 'Coding nahi. Mushkil maths nahi. Bas chhote visual lessons, jo AI ko asaan misaalon se samjhate hain — ek waqt mein ek khayal.',
    start: 'Muft seekhna shuru karo',
    preview: 'Lesson ka preview dekho',
    lessonTitle: 'Clay ko aam pehchanna sikhao',
    lessonDescription: 'Ek chhota, hands-on lesson. Scene chuno aur idea ko saamne aate dekho.',
    scenes: ['Misaalein dikhao', 'Pattern pehchano', 'Naya try karo'],
    narration: [
      'Chalo misaalon se Clay ko sikhate hain. Aam aur papita ki tasveerein dikhao.',
      'Clay baar baar dikhne wale clues ko pehchanta hai. Isi ko pattern kehte hain — jadoo nahi.',
      'Ab ek naya phal dikhao. Seekhe hue clues se Clay ek andaza lagata hai.',
    ],
  },
  hinglish: {
    eyebrow: 'AI seekhne ka friendly start',
    headline: 'AI ko simple way mein samjho — apni language mein.',
    description: 'No coding. No scary maths. Bas short visual lessons jo AI ko everyday examples se samjhate hain — one idea at a time.',
    start: 'Free mein learning shuru karo',
    preview: 'Lesson preview dekho',
    lessonTitle: 'Clay ko mango pehchanna sikhao',
    lessonDescription: 'Ek mini hands-on lesson. Scene choose karo aur idea ko unfold hote dekho.',
    scenes: ['Examples dikhao', 'Pattern spot karo', 'Naya try karo'],
    narration: [
      'Chalo examples se Clay ko sikhate hain. Mango aur papaya ki pictures dikhao.',
      'Clay repeated clues notice karta hai. Yehi pattern hai — magic nahi.',
      'Ab ek naya fruit dikhao. Jo clues seekhe, unse Clay guess karta hai.',
    ],
  },
};

const SCENES = [0, 1, 2] as const;

type ClayCharacter = 'mood' | 'notebook' | 'network';

const MASCOT_CHOICES: { id: ClayCharacter; name: string; caption: string }[] = [
  { id: 'mood', name: 'Mood Clay', caption: 'Orange + moods' },
  { id: 'notebook', name: 'Notebook Clay', caption: 'Ready to learn' },
  { id: 'network', name: 'Network Clay', caption: 'AI connections' },
];

const MASCOT_DEMOS: {
  animation: ClayMascotAnimation;
  number: string;
  title: string;
  timing: string;
  context: string;
  background: string;
}[] = [
  { animation: 'idle', number: '01', title: 'Idle float', timing: '2.8s loop', context: 'Home hero and helper moments.', background: 'bg-[#F7F5F0] clay-demo-dot-grid' },
  { animation: 'xp', number: '02', title: '+XP jump', timing: '1.4s bounce', context: 'A quiz win or learning streak.', background: 'bg-[#BEFFDD]' },
  { animation: 'thinking', number: '03', title: 'Thinking', timing: '3s orbit', context: 'Hints and interview questions.', background: 'bg-[#F3EEFF]' },
  { animation: 'teaching', number: '04', title: 'Teaching', timing: '0.9s wave', context: 'Lessons and onboarding.', background: 'bg-[#FFEDE7]' },
  { animation: 'oops', number: '05', title: 'Try again', timing: '1.2s wobble', context: 'Kind feedback after a wrong answer.', background: 'bg-[#F7F5F0] clay-demo-dot-grid' },
  { animation: 'chai', number: '06', title: 'Chai break', timing: '2.2s steam', context: 'Rest moments and empty states.', background: 'bg-[#F7F5F0] clay-demo-dot-grid' },
];

function LessonArtwork({ scene }: { scene: number }) {
  return (
    <div className="relative flex min-h-[310px] items-center justify-center overflow-hidden rounded-[22px] border-2 border-[#0B1020] bg-[#F7F5F0] px-4 py-8 sm:min-h-[360px] sm:px-8">
      <div className="absolute inset-0 opacity-50" aria-hidden="true" style={{ backgroundImage: 'radial-gradient(#D6D1C7 1px, transparent 1px)', backgroundSize: '18px 18px' }} />
      <div className="absolute -left-12 -top-14 h-40 w-40 rounded-full bg-[#FF7A45]/10 blur-2xl" aria-hidden="true" />
      <div className="absolute -bottom-16 -right-10 h-48 w-48 rounded-full bg-[#6C5CE7]/10 blur-2xl" aria-hidden="true" />

      <AnimatePresence mode="wait">
        {scene === 0 ? (
          <motion.div key="examples" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="relative z-10 grid w-full max-w-[390px] grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
            <div className="grid gap-3">
              <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="rounded-2xl border-2 border-[#0B1020] bg-white p-3 text-center shadow-[3px_3px_0_#0B1020] sm:p-4">
                <span className="text-4xl sm:text-5xl" role="img" aria-label="mango">🥭</span><p className="mt-1 text-xs font-bold text-[#414658]">mango</p>
              </motion.div>
              <motion.div animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 3.4 }} className="rounded-2xl border-2 border-[#0B1020] bg-white p-3 text-center shadow-[3px_3px_0_#0B1020] sm:p-4">
                <span className="text-4xl sm:text-5xl" role="img" aria-label="papaya">🍈</span><p className="mt-1 text-xs font-bold text-[#414658]">papaya</p>
              </motion.div>
            </div>
            <div className="flex flex-col items-center gap-2 text-[#6C5CE7]" aria-hidden="true">
              <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}><ArrowRight className="h-7 w-7" /></motion.div>
              <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.8, delay: 0.3 }}><ArrowRight className="h-7 w-7" /></motion.div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <motion.div animate={{ y: [0, -7, 0], rotate: [0, 2, 0] }} transition={{ repeat: Infinity, duration: 3.6 }} className="rounded-[28px] border-2 border-[#0B1020] bg-white p-4 shadow-[4px_4px_0_#0B1020] sm:p-5">
                <ClayLogo size={74} />
              </motion.div>
              <span className="rounded-full border border-[#0B1020] bg-[#FFEDE7] px-3 py-1 font-mono text-[11px] font-bold text-[#5B1B00]">CLAY</span>
            </div>
          </motion.div>
        ) : null}

        {scene === 1 ? (
          <motion.div key="pattern" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} className="relative z-10 flex w-full max-w-[470px] flex-col items-center gap-6">
            <div className="flex items-center gap-3 rounded-full border-2 border-[#0B1020] bg-white px-4 py-2 font-mono text-xs font-bold shadow-[3px_3px_0_#0B1020]">
              <BrainCircuit className="h-4 w-4 text-[#6C5CE7]" /> Clay notices shared clues
            </div>
            <div className="relative flex h-36 w-full items-center justify-center">
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 460 150" fill="none" aria-hidden="true">
                <path d="M56 42L210 75M56 108L210 75M210 75L404 42M210 75L404 108" stroke="#6C5CE7" strokeWidth="3" strokeDasharray="7 8" />
                <motion.circle r="5" fill="#FF7A45" animate={{ cx: [56, 210, 404], cy: [42, 75, 42] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }} />
                <motion.circle r="5" fill="#2EE6A6" animate={{ cx: [56, 210, 404], cy: [108, 75, 108] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'linear', delay: 0.3 }} />
              </svg>
              <div className="absolute left-2 top-1 rounded-2xl border-2 border-[#0B1020] bg-white p-3 text-3xl shadow-[3px_3px_0_#0B1020] sm:left-5">🥭</div>
              <div className="absolute bottom-1 left-2 rounded-2xl border-2 border-[#0B1020] bg-white p-3 text-3xl shadow-[3px_3px_0_#0B1020] sm:left-5">🍈</div>
              <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="relative z-10 rounded-[24px] border-2 border-[#0B1020] bg-white p-3 shadow-[4px_4px_0_#0B1020]">
                <Network className="h-11 w-11 text-[#6C5CE7]" />
              </motion.div>
              <div className="absolute right-2 top-1 rounded-2xl border-2 border-[#0B1020] bg-[#FFEDE7] p-3 text-3xl shadow-[3px_3px_0_#0B1020] sm:right-5">🥭</div>
              <div className="absolute bottom-1 right-2 rounded-2xl border-2 border-[#0B1020] bg-[#BEFFDD] p-3 text-3xl shadow-[3px_3px_0_#0B1020] sm:right-5">🍈</div>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {['shape', 'colour', 'texture'].map((clue, index) => (
                <motion.span key={clue} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.16 }} className="rounded-full border border-[#0B1020] bg-white px-3 py-1 font-mono text-[11px] font-bold text-[#414658]">{clue}</motion.span>
              ))}
            </div>
          </motion.div>
        ) : null}

        {scene === 2 ? (
          <motion.div key="guess" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="relative z-10 flex w-full max-w-[410px] flex-col items-center gap-5">
            <div className="flex w-full items-center justify-between gap-3">
              <motion.div initial={{ x: -18, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 160 }} className="rounded-2xl border-2 border-[#0B1020] bg-white p-4 text-center shadow-[3px_3px_0_#0B1020]">
                <span className="text-5xl" role="img" aria-label="new fruit">🥭</span><p className="mt-1 text-xs font-bold">New fruit</p>
              </motion.div>
              <motion.div animate={{ x: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}><ArrowRight className="h-7 w-7 text-[#6C5CE7]" /></motion.div>
              <div className="rounded-2xl border-2 border-[#0B1020] bg-white p-3 shadow-[3px_3px_0_#0B1020]"><ClayLogo size={66} /></div>
            </div>
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.28, type: 'spring' }} className="flex w-full items-center gap-3 rounded-2xl border-2 border-[#0B1020] bg-[#BEFFDD] p-4 shadow-[4px_4px_0_#0B1020]">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#0B1020] bg-white"><Check className="h-5 w-5 text-emerald-700" /></span>
              <div><p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#003825]">Clay's guess</p><p className="text-lg font-extrabold text-[#003825]">Looks like a mango!</p></div>
              <Sparkles className="ml-auto h-5 w-5 text-[#6C5CE7]" />
            </motion.div>
            <p className="text-center text-xs font-medium text-[#414658]">A guess from examples — not a magical answer.</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default function HomePage() {
  const { lang, setLang } = useLanguageMultilingual();
  const [activeScene, setActiveScene] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedMascot, setSelectedMascot] = useState<ClayCharacter>('notebook');
  const copy = HOME_COPY[lang] ?? HOME_COPY.en!;
  const selectedMascotName = MASCOT_CHOICES.find((mascot) => mascot.id === selectedMascot)?.name ?? 'Clay';
  const tracks = useMemo(() => listTracks(lang), [lang]);

  usePageTitle(
    'Learn AI from zero, in your language',
    'A free, beginner-first AI learning experience with Clay: visual lessons, plain-language explanations, and eight language options.',
  );

  useEffect(() => () => audioEngine.stopSpeaking(), []);

  const toggleNarration = () => {
    if (isSpeaking) {
      audioEngine.stopSpeaking();
      setIsSpeaking(false);
      return;
    }

    setIsSpeaking(true);
    audioEngine.speak(copy.narration[activeScene], lang, () => setIsSpeaking(false));
  };

  const changeLanguage = (language: Language) => {
    audioEngine.stopSpeaking();
    setIsSpeaking(false);
    setLang(language);
  };

  const selectScene = (scene: number) => {
    if (isSpeaking) {
      audioEngine.stopSpeaking();
      setIsSpeaking(false);
    }
    setActiveScene(scene);
  };

  return (
    <div className="overflow-hidden bg-[#F7F5F0] text-[#0B1020]">
      <nav aria-label="Homepage sections" className="border-b-2 border-[#0B1020] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex shrink-0 items-center gap-2 rounded-lg text-sm font-black tracking-tight sm:text-base" aria-label="Clayverse home">
            <ClayLogo size={34} /><span>Clayverse</span>
          </Link>
          <div className="order-3 flex w-full items-center gap-x-5 overflow-x-auto whitespace-nowrap pb-1 text-xs font-bold sm:text-sm md:order-none md:w-auto md:pb-0">
            <a href="#overview" className="text-[#414658] transition-colors hover:text-[#6C5CE7]">Overview</a>
            <a href="#animated-teacher" className="text-[#414658] transition-colors hover:text-[#6C5CE7]">Meet Clay</a>
            <a href="#languages" className="text-[#414658] transition-colors hover:text-[#6C5CE7]">Languages</a>
            <a href="#signup-card" className="text-[#414658] transition-colors hover:text-[#6C5CE7]">Get started</a>
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <Link to="/login" className="rounded-lg px-2 py-2 text-xs font-extrabold text-[#0B1020] underline decoration-2 underline-offset-4 hover:text-[#6C5CE7] sm:px-3 sm:text-sm">Sign in</Link>
            <a href="#signup-card" className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#0B1020] bg-[#FF7A45] px-3 py-2 text-xs font-extrabold shadow-[2px_2px_0_#0B1020] transition-transform hover:-translate-y-0.5 sm:text-sm">Start free<ArrowRight className="h-3.5 w-3.5" /></a>
          </div>
        </div>
      </nav>

      <section id="overview" className="relative isolate scroll-mt-24 border-b-2 border-[#0B1020]">
        <div className="absolute inset-0 -z-10 opacity-60" aria-hidden="true" style={{ backgroundImage: 'radial-gradient(#D6D1C7 1.2px, transparent 1.2px)', backgroundSize: '20px 20px' }} />
        <div className="absolute -left-36 top-8 -z-10 h-96 w-96 rounded-full bg-[#FF7A45]/10 blur-3xl" aria-hidden="true" />
        <div className="absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#6C5CE7]/10 blur-3xl" aria-hidden="true" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-24 lg:pt-20">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B1020] bg-white px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wide shadow-[2px_2px_0_#0B1020]">
              <Sparkles className="h-3.5 w-3.5 text-[#6C5CE7]" aria-hidden="true" />
              {copy.eyebrow}
            </div>

            <h1 className="mt-6 max-w-2xl text-balance font-display text-[42px] font-black leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-[68px]">
              {copy.headline.split(' — ')[0]}{' '}
              {copy.headline.includes(' — ') ? <span className="relative inline-block text-[#D95D2E]">— {copy.headline.split(' — ').slice(1).join(' — ')}<svg className="absolute -bottom-2 left-0 h-3 w-full" viewBox="0 0 260 12" fill="none" aria-hidden="true"><path d="M3 8C62 2 146 2 257 7" stroke="#FF7A45" strokeWidth="4" strokeLinecap="round" /></svg></span> : null}
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-[#414658] sm:text-lg sm:leading-8">{copy.description}</p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/articles/what-is-ai" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-[#0B1020] bg-[#FF7A45] px-5 py-3 text-sm font-extrabold shadow-[4px_4px_0_#0B1020] transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#0B1020] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6C5CE7]/30">
                {copy.start}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <a href="#lesson-preview" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-[#0B1020] bg-white px-5 py-3 text-sm font-bold shadow-[3px_3px_0_#0B1020] transition-transform hover:-translate-y-0.5">
                <Play className="h-4 w-4 fill-current text-[#6C5CE7]" aria-hidden="true" />{copy.preview}
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#414658]">
              <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-700" />No account needed to explore</span>
              <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-700" />Made for complete beginners</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#0B1020]/15 pt-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-[#414658]"><Languages className="h-4 w-4 text-[#6C5CE7]" />Learn in your language</span>
              <label className="sr-only" htmlFor="home-language">Choose your language</label>
              <select id="home-language" value={lang} onChange={(event) => changeLanguage(event.target.value as Language)} className="h-10 min-w-48 rounded-lg border-2 border-[#0B1020] bg-white px-3 text-sm font-bold shadow-[2px_2px_0_#0B1020] outline-none focus-visible:ring-4 focus-visible:ring-[#6C5CE7]/30">
                {SUPPORTED_LANGUAGES.map((language) => <option key={language} value={language}>{LANGUAGE_LABELS[language]}</option>)}
              </select>
              <span className="text-[11px] text-[#414658]">8 language choices · switch anytime</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.65, delay: 0.12 }} className="lg:col-span-6">
            <div className="relative mx-auto max-w-[590px]">
              <div className="absolute -right-3 -top-3 z-20 hidden -rotate-3 items-center gap-2 rounded-lg border-2 border-[#0B1020] bg-[#BEFFDD] px-3 py-2 font-mono text-[11px] font-bold shadow-[3px_3px_0_#0B1020] sm:inline-flex"><AudioLines className="h-4 w-4" />VISUAL + AUDIO</div>
              <div id="lesson-preview" className="scroll-mt-24 rounded-[26px] border-2 border-[#0B1020] bg-white p-4 shadow-[8px_8px_0_#0B1020] sm:p-6">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#0B1020] bg-[#FFEDE7]"><Lightbulb className="h-5 w-5 text-[#B94E25]" /></div>
                    <div><p className="font-mono text-[10px] font-bold uppercase tracking-[0.13em] text-[#6C5CE7]">LESSON PREVIEW · 01</p><h2 className="mt-0.5 text-sm font-extrabold sm:text-base">{copy.lessonTitle}</h2></div>
                  </div>
                  <button type="button" onClick={toggleNarration} className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#0B1020] bg-white transition-colors hover:bg-[#F3EEFF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6C5CE7]/30" aria-label={isSpeaking ? 'Stop Clay narration' : 'Listen to Clay explain this scene'} title={isSpeaking ? 'Stop narration' : 'Listen to Clay'}>
                    {isSpeaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                </div>
                <p className="mb-4 text-xs leading-5 text-[#414658]">{copy.lessonDescription}</p>
                <LessonArtwork scene={activeScene} />
                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border-2 border-[#0B1020]/15 bg-white px-3 py-3">
                  <button type="button" onClick={() => selectScene(activeScene - 1)} disabled={activeScene === 0} aria-label="Previous lesson scene" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#0B1020] bg-white transition-colors hover:bg-[#F3EEFF] disabled:cursor-not-allowed disabled:opacity-35">
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <div className="flex min-w-0 flex-col items-center gap-2">
                    <p className="text-center text-xs font-extrabold text-[#414658]">Scene {activeScene + 1} of 3 · {copy.scenes[activeScene]}</p>
                    <div className="flex items-center gap-2" role="group" aria-label="Choose lesson scene">
                      {SCENES.map((scene) => (
                        <button key={scene} type="button" onClick={() => selectScene(scene)} aria-label={`Go to scene ${scene + 1}: ${copy.scenes[scene]}`} aria-pressed={activeScene === scene} className={`h-3 rounded-full transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6C5CE7]/30 ${activeScene === scene ? 'w-7 bg-[#6C5CE7]' : 'w-3 bg-[#D6D1C7] hover:bg-[#9A91CC]'}`} />
                      ))}
                    </div>
                  </div>
                  <button type="button" onClick={() => selectScene(activeScene + 1)} disabled={activeScene === SCENES.length - 1} aria-label="Next lesson scene" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#0B1020] bg-white transition-colors hover:bg-[#F3EEFF] disabled:cursor-not-allowed disabled:opacity-35">
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
                <AnimatePresence mode="wait">
                  <motion.div key={`${lang}-${activeScene}`} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="mt-4 flex items-start gap-3 rounded-xl border-2 border-[#0B1020] bg-[#F7F5F0] p-3 sm:p-4">
                    <motion.div animate={{ y: isSpeaking ? [0, -3, 0] : [0, -2, 0] }} transition={{ duration: isSpeaking ? 0.45 : 3, repeat: Infinity }} className="shrink-0 rounded-full bg-[#FF7A45] p-1.5"><ClayLogo size={34} /></motion.div>
                    <div className="min-w-0"><p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#6C5CE7]">CLAY · YOUR LEARNING BUDDY</p><p className="mt-1 text-xs leading-5 text-[#414658] sm:text-sm">{copy.narration[activeScene]}</p></div>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="absolute -bottom-5 -left-3 -z-10 h-20 w-28 rounded-2xl border-2 border-[#0B1020] bg-[#6C5CE7] sm:-left-5 sm:w-40" aria-hidden="true" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-b-2 border-[#0B1020] bg-white">
        <div className="mx-auto grid max-w-7xl gap-3 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { icon: CircleHelp, title: 'Start from zero', detail: 'No tech background or prerequisites.' },
            { icon: MousePointer2, title: 'Learn by exploring', detail: 'Tap through animated ideas, not long lectures.' },
            { icon: BrainCircuit, title: 'Understand the “why”', detail: 'Everyday examples make big ideas feel simple.' },
            { icon: Globe2, title: 'Keep your language', detail: 'Choose from 8 language options at any time.' },
          ].map((item) => {
            const Icon = item.icon;
            return <div key={item.title} className="flex items-center gap-3 rounded-xl px-3 py-3 sm:justify-center sm:border-r sm:border-[#0B1020]/10 last:sm:border-r-0"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#0B1020] bg-[#F3EEFF]"><Icon className="h-5 w-5 text-[#6C5CE7]" /></span><div><h2 className="text-sm font-extrabold">{item.title}</h2><p className="mt-0.5 text-xs text-[#414658]">{item.detail}</p></div></div>;
          })}
        </div>
      </section>

      <section id="animated-teacher" className="scroll-mt-24 mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-center lg:px-8">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#6C5CE7]">A TEACHER, NOT A TEXTBOOK</p>
          <h2 className="mt-3 max-w-lg font-display text-3xl font-black leading-tight tracking-tight sm:text-4xl">Meet Clay, your patient AI learning buddy.</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#414658] sm:text-base">Clay breaks big-sounding ideas into friendly scenes, everyday comparisons, and small steps. Pause, replay, or switch the scene whenever you need — there is no rush and no “silly” question.</p>
          <div className="mt-6 space-y-3">
            {[
              'Explains the idea before introducing technical words',
              'Uses examples you can picture from everyday life',
              'Lets you listen to the current explanation in your selected language',
            ].map((item) => <p key={item} className="flex items-start gap-2.5 text-sm font-semibold text-[#263044]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />{item}</p>)}
          </div>
          <Link to="/articles/what-is-ai" className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-[#0B1020] underline decoration-2 underline-offset-4 hover:text-[#6C5CE7]">Try the first real lesson<ChevronRight className="h-4 w-4" /></Link>
        </div>

        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-[28px] border-2 border-[#0B1020] bg-[#161B2B] p-5 text-white shadow-[6px_6px_0_#6C5CE7] sm:p-8">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#6C5CE7]/20 blur-3xl" aria-hidden="true" />
            <div className="relative grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
              <div><span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#BEFFDD]">The Clayverse way</span><h3 className="mt-4 max-w-md text-2xl font-extrabold leading-tight sm:text-3xl">From “What is AI?” to “I get it.”</h3><p className="mt-3 max-w-md text-sm leading-6 text-white/70">The lesson is right here on the page — with pictures, motion, and a quick check when you’re ready. No video-link detour required.</p></div>
              <motion.button type="button" onClick={toggleNarration} aria-pressed={isSpeaking} aria-label={isSpeaking ? 'Stop Clay narration' : `Listen to ${selectedMascotName} explain this scene`} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} animate={{ y: [0, -7, 0], rotate: [0, 1, 0] }} transition={{ duration: 4, repeat: Infinity }} className="mx-auto block h-32 w-32 overflow-hidden rounded-[24px] border-2 border-white/20 bg-[#F7F5F0] shadow-[0_8px_24px_rgba(0,0,0,0.2)] outline-none focus-visible:ring-4 focus-visible:ring-[#BEFFDD]/70 sm:mx-0 sm:h-40 sm:w-40">
                {selectedMascot === 'mood' ? <ClayMotionMascot animation={isSpeaking ? 'teaching' : 'idle'} size={160} className="h-full w-full" /> : null}
                {selectedMascot === 'notebook' ? <ClayStudyMascot size={160} isSpeaking={isSpeaking} className="h-full w-full" /> : null}
                {selectedMascot === 'network' ? <ClayLogo size={136} className="mx-auto" /> : null}
              </motion.button>
            </div>
            <div className="relative mt-5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#BEFFDD]">Choose your Clay</h4>
                <span className="text-[10px] text-white/55">{selectedMascotName} selected</span>
              </div>
              <div role="group" aria-label="Select a Clay mascot" className="grid grid-cols-3 gap-2">
                {MASCOT_CHOICES.map((mascot) => (
                  <button key={mascot.id} type="button" onClick={() => setSelectedMascot(mascot.id)} aria-pressed={selectedMascot === mascot.id} className={`flex min-w-0 flex-col items-center gap-1.5 rounded-xl border-2 p-2 text-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#BEFFDD]/60 ${selectedMascot === mascot.id ? 'border-[#BEFFDD] bg-[#BEFFDD]/15 text-white' : 'border-white/15 bg-white/[0.04] text-white/75 hover:border-white/40 hover:bg-white/10'}`}>
                    <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg border border-[#0B1020]/20 bg-[#F7F5F0]">
                      {mascot.id === 'mood' ? <ClayMotionMascot animation="idle" size={48} className="h-full w-full" /> : null}
                      {mascot.id === 'notebook' ? <ClayStudyMascot size={48} className="h-full w-full" /> : null}
                      {mascot.id === 'network' ? <ClayLogo size={46} /> : null}
                    </span>
                    <span className="text-[10px] font-extrabold leading-tight sm:text-xs">{mascot.name}</span>
                    <span className="hidden text-[9px] leading-tight text-white/55 sm:block">{mascot.caption}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="relative mt-7">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                <div><p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#BEFFDD]">Six little moods</p><h4 className="mt-1 text-lg font-extrabold">Clay reacts as you learn.</h4></div>
                <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[10px] text-white/70">SVG motion · reduced-motion friendly</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {MASCOT_DEMOS.map((demo) => (
                  <article key={demo.animation} className="rounded-xl border-2 border-white/15 bg-white/[0.06] p-3">
                    <div className={`flex h-28 items-center justify-center overflow-hidden rounded-lg border-2 border-[#0B1020] ${demo.background}`}>
                      <ClayMotionMascot animation={demo.animation} size={104} />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold text-[#BEFFDD]">{demo.number} · {demo.title}</span>
                      <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 font-mono text-[9px] text-white/65">{demo.timing}</span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-4 text-white/70">{demo.context}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="relative mt-7">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                <div><p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#BEFFDD]">MOCK INTERVIEW CALL</p><h4 className="mt-1 text-lg font-extrabold">Clay asks, in its voice.</h4></div>
              </div>
              <ClayInterviewVideoCall />
            </div>
          </div>
        </div>
      </section>

      <section id="languages" className="scroll-mt-24 border-y-2 border-[#0B1020] bg-[#EFECE4]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#6C5CE7]">YOUR LANGUAGE BELONGS HERE</p>
            <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl">AI learning should sound like you.</h2>
            <p className="mt-3 text-sm leading-6 text-[#414658] sm:text-base">Choose a language now. The choice carries into the platform, and lessons show a clear fallback when a translation is still being prepared.</p>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {SUPPORTED_LANGUAGES.map((language) => (
              <button key={language} type="button" onClick={() => changeLanguage(language)} aria-pressed={lang === language} className={`rounded-full border-2 px-4 py-2.5 text-sm font-bold shadow-[2px_2px_0_#0B1020] transition-all hover:-translate-y-0.5 ${lang === language ? 'border-[#0B1020] bg-[#0B1020] text-white' : 'border-[#0B1020]/30 bg-white text-[#0B1020] hover:border-[#0B1020]'}`}>
                {LANGUAGE_LABELS[language]}
              </button>
            ))}
          </div>
          <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-3 rounded-2xl border-2 border-[#0B1020] bg-white p-5 text-center shadow-[4px_4px_0_#0B1020] sm:flex-row sm:text-left">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-[#0B1020] bg-[#F3EEFF]"><Languages className="h-6 w-6 text-[#6C5CE7]" /></span>
            <div className="flex-1"><p className="text-sm font-extrabold">Your preference is remembered on this device.</p><p className="mt-1 text-xs leading-5 text-[#414658]">English · Hindi · Telugu · Marathi · Tamil · Urdu · Roman Urdu · Hinglish</p></div>
            <span className="rounded-full border border-[#0B1020] bg-[#BEFFDD] px-3 py-1 font-mono text-[10px] font-bold text-[#003825]">{LANGUAGE_LABELS[lang]}</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#6C5CE7]">A CLEAR PATH, AT YOUR PACE</p><h2 className="mt-2 font-display text-3xl font-black tracking-tight sm:text-4xl">Where curiosity can take you.</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-[#414658] sm:text-base">Start with the basics. Move on when you feel ready. Every path opens into real lessons inside Clayverse.</p></div>
          <Link to="/tracks" className="inline-flex shrink-0 items-center gap-2 text-sm font-extrabold underline decoration-2 underline-offset-4">See all learning paths<ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {tracks.map((track, index) => {
            const icons = [Leaf, BrainCircuit, Sparkles];
            const Icon = icons[index % icons.length];
            const labels = ['Begin with familiar ideas', 'Understand how models learn', 'Explore the AI behind new tools'];
            return <Link key={track.slug} to={`/tracks/${track.slug}`} className="group flex min-h-[230px] flex-col rounded-2xl border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#0B1020] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6C5CE7]/30 sm:p-6">
              <div className="flex items-start justify-between"><span className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#0B1020] ${index === 0 ? 'bg-[#FFEDE7]' : index === 1 ? 'bg-[#F3EEFF]' : 'bg-[#BEFFDD]'}`}><Icon className="h-6 w-6" /></span><span className="font-mono text-xs font-bold text-[#414658]">0{index + 1}</span></div>
              <p className="mt-5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#6C5CE7]">{labels[index] ?? 'Explore at your pace'}</p>
              <h3 className="mt-1 text-xl font-extrabold">{track.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#414658]">{track.description}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-extrabold">Open this path<ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>;
          })}
        </div>
      </section>

      <section id="signup-card" className="scroll-mt-24 border-y-2 border-[#0B1020] bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:px-8">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#6C5CE7]">YOUR NEXT STEP</p>
            <h2 className="mt-3 max-w-xl font-display text-3xl font-black tracking-tight sm:text-4xl">A friendly first step into AI starts here.</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#414658] sm:text-base">Explore the lessons for free, at your own pace. Sign-in and account creation are being rebuilt, so you can browse everything as a guest today.</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link to="/articles/what-is-ai" className="inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-[#0B1020] bg-[#FF7A45] px-5 py-3 text-sm font-extrabold shadow-[4px_4px_0_#0B1020] transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#0B1020]">Start learning free<ArrowRight className="h-4 w-4" /></Link>
              <Link to="/login" className="text-sm font-extrabold underline decoration-2 underline-offset-4 hover:text-[#6C5CE7]">Sign in</Link>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-[#0B1020] bg-[#F7F5F0] p-5 shadow-[5px_5px_0_#0B1020] sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div><p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#6C5CE7]">ACCOUNT SIGN-UP</p><h3 className="mt-1 text-xl font-extrabold">Create your learning profile</h3></div>
              <span className="rounded-full border border-[#0B1020]/20 bg-white px-2.5 py-1 text-[10px] font-bold text-[#414658]">Coming soon</span>
            </div>
            <p className="mt-3 text-xs leading-5 text-[#414658]">Account creation is temporarily unavailable. This form is a preview only—your details are not collected or sent.</p>
            <form className="mt-5 space-y-3" aria-label="Account sign-up preview">
              <label className="block text-xs font-bold text-[#263044]">Your name<input disabled type="text" autoComplete="name" placeholder="e.g. Aanya Sharma" className="mt-1.5 h-11 w-full rounded-lg border-2 border-[#0B1020]/15 bg-white px-3 text-sm font-medium text-[#414658] placeholder:text-[#8A8D98] disabled:cursor-not-allowed disabled:opacity-70" /></label>
              <label className="block text-xs font-bold text-[#263044]">Email or phone<input disabled type="text" autoComplete="email" placeholder="you@example.com or phone number" className="mt-1.5 h-11 w-full rounded-lg border-2 border-[#0B1020]/15 bg-white px-3 text-sm font-medium text-[#414658] placeholder:text-[#8A8D98] disabled:cursor-not-allowed disabled:opacity-70" /></label>
              <label className="block text-xs font-bold text-[#263044]">Preferred learning language<select disabled value={lang} className="mt-1.5 h-11 w-full rounded-lg border-2 border-[#0B1020]/15 bg-white px-3 text-sm font-medium text-[#414658] disabled:cursor-not-allowed disabled:opacity-70">{SUPPORTED_LANGUAGES.map((language) => <option key={language} value={language}>{LANGUAGE_LABELS[language]}</option>)}</select></label>
              <button type="button" disabled className="mt-1 min-h-11 w-full cursor-not-allowed rounded-lg border-2 border-[#0B1020]/15 bg-[#E8E6E0] px-4 text-sm font-extrabold text-[#777A84]">Sign-up is not available yet</button>
            </form>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[28px] border-2 border-[#0B1020] bg-[#FF7A45] shadow-[7px_7px_0_#0B1020]">
          <div className="grid items-center gap-6 p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:p-12">
            <div><div className="inline-flex items-center gap-2 rounded-full border border-[#0B1020]/30 bg-white/30 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider"><Sparkles className="h-3.5 w-3.5" />Your first step is small</div><h2 className="mt-4 max-w-2xl font-display text-3xl font-black leading-tight tracking-tight sm:text-4xl">You don’t need to be technical to understand AI.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-[#321708]/80 sm:text-base">Start with one short lesson. Learn at your own pace, in a language that feels familiar. No account is needed to explore.</p></div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col"><Link to="/articles/what-is-ai" className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#0B1020] bg-[#0B1020] px-5 py-3 text-sm font-extrabold text-white shadow-[3px_3px_0_#fff] transition-transform hover:-translate-y-0.5">Open lesson one<ArrowRight className="h-4 w-4" /></Link><Link to="/login" className="text-center text-xs font-bold underline decoration-2 underline-offset-4">Already have an account? Sign in</Link></div>
          </div>
        </div>
      </section>

    </div>
  );
}
