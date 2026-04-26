import { useState, useEffect, useRef, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Lock, Unlock, Coffee, Moon, Utensils, Send } from 'lucide-react';

// --- Background Components ---

const FloatingHearts = ({ count = 20, speed = 1 }) => {
  const [hearts, setHearts] = useState<any[]>([]);

  useEffect(() => {
    const newHearts = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: `${6 + Math.random() * 10}s`,
      delay: `${Math.random() * 5}s`,
      size: `${20 + Math.random() * 30}px`,
      opacity: 0.3 + Math.random() * 0.4,
    }));
    setHearts(newHearts);
  }, [count]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="heart text-pink-400"
          style={{
            left: heart.left,
            bottom: '-10%',
            animationDuration: heart.duration,
            animationDelay: heart.delay,
            fontSize: heart.size,
            opacity: heart.opacity,
          }}
        >
          <Heart fill="currentColor" />
        </div>
      ))}
    </div>
  );
};

const SparkleParticles = ({ count = 30 }) => {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`,
    }));
    setParticles(newParticles);
  }, [count]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <div
          key={p.id}
          className="sparkle"
          style={{
            left: p.left,
            top: p.top,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
};

// --- Helper Components ---

const Typewriter = ({ text, delay = 100, onComplete }: { text: string; delay?: number; onComplete?: () => void }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i === text.length) {
        clearInterval(interval);
        if (onComplete) onComplete();
      }
    }, delay);
    return () => clearInterval(interval);
  }, [text, delay]);

  return <span>{displayedText}</span>;
};

const Gif = ({ category, className, alt = "kawaii gif" }: { category: string; className?: string; alt?: string }) => {
  const [url, setUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGif = async () => {
      setLoading(true);
      try {
        const catMap: Record<string, string> = {
          eat: 'nom',
          nom: 'nom',
          confused: 'shrug',
          shrug: 'shrug',
          blush: 'blush',
          pout: 'pout',
          sleep: 'sleep',
          hug: 'hug'
        };
        const apiCategory = catMap[category] || category;
        const res = await fetch(`https://nekos.best/api/v2/${apiCategory}`);
        
        if (!res.ok) throw new Error('API Error');
        
        const data = await res.json();
        if (data.results && data.results[0]?.url) {
          setUrl(data.results[0].url);
        }
      } catch (e) {
        console.error("Failed to fetch dynamic gif:", e);
        // Fallback for stability
        const fallbacks: Record<string, string> = {
          blush: "https://media.tenor.com/2HId8B8T0V8AAAAC/anime-blush.gif",
          pout: "https://media.tenor.com/C7YI-K9gRkQAAAAC/pout-anime.gif",
          sleep: "https://media.tenor.com/fA71_1Q-6pUAAAAC/umaru-sleeping.gif",
          nom: "https://media.tenor.com/m52EbeYvDmkAAAAC/anime-food.gif",
          shrug: "https://media.tenor.com/T_Yp4L86lX4AAAAC/anime-confused.gif",
          hug: "https://media.tenor.com/86jG66e1_mAAAAAC/anime-hug.gif",
        };
        setUrl(fallbacks[category] || fallbacks.blush);
      } finally {
        setLoading(false);
      }
    };
    fetchGif();
  }, [category]);

  return (
    <div className={`relative overflow-hidden bg-pink-500/5 flex items-center justify-center ${className}`}>
      {loading && !url && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Heart className="text-pink-300 animate-pulse" size={32} />
        </div>
      )}
      {url && (
        <motion.img
          key={url}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          src={url}
          alt={alt}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
          crossOrigin="anonymous"
          onLoad={() => setLoading(false)}
        />
      )}
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [section, setSection] = useState(0);
  const [smilingChoice, setSmilingChoice] = useState<string | null>(null);
  const [cardsClicked, setCardsClicked] = useState<Set<number>>(new Set());
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [typingText, setTypingText] = useState('');

  const nextSection = () => setSection(s => s + 1);

  // Section configs
  const sections = [
    // 0: Intro
    <Section key="intro" align="center">
      <div className="space-y-8">
        <h1 className="text-4xl md:text-6xl font-heading text-pink-300">
          <Typewriter text="Hey you… 🥺💗" delay={150} />
        </h1>
        <p className="text-xl text-pink-100/80">
          <Typewriter text="Don't rush… I made something for you…" delay={80} />
          <span className="animate-pulse inline-block w-1 h-6 bg-pink-400 ml-1" />
        </p>
        <motion.button
          onClick={nextSection}
          className="btn-pink group"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          Start 💖
          <Heart className="inline ml-2 group-hover:scale-125 transition-transform" size={20} fill="currentColor" />
        </motion.button>
      </div>
    </Section>,

    // 1: You've Been Chosen
    <Section key="chosen" align="center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-6"
      >
        <h2 className="text-3xl md:text-5xl font-heading text-pink-200">Out of everyone…</h2>
        <motion.p 
          className="text-2xl text-pink-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Someone special was chosen…
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          className="relative"
        >
          <h3 className="text-4xl md:text-7xl font-heading text-pink-400 drop-shadow-lg">It’s you 😳💖</h3>
          <motion.div 
            className="absolute -inset-4 pointer-events-none"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.5, 0] }}
            transition={{ delay: 2.2, duration: 1 }}
          >
             <div className="flex justify-center items-center h-full">
               <Heart className="text-pink-500" size={100} fill="currentColor" />
             </div>
          </motion.div>
        </motion.div>
        <Gif
          category="blush"
          className="mx-auto rounded-2xl w-64 shadow-xl border-4 border-pink-300/30 aspect-square"
          alt="Shy blush"
        />
        <motion.button onClick={nextSection} className="btn-pink mt-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }}>
          Wait, really? 😳
        </motion.button>
      </motion.div>
    </Section>,

    // 2: Playful Interaction
    <Section key="interaction" align="center">
      <div className="space-y-8">
        <h2 className="text-3xl md:text-5xl font-heading text-pink-200">
          Wait… are you smiling right now? 😏
        </h2>
        <div className="flex justify-center gap-6">
          <button 
            onClick={() => { setSmilingChoice('no'); setTimeout(nextSection, 2500); }}
            className="px-8 py-3 rounded-full bg-gray-500/50 hover:bg-gray-500/80 transition-colors"
          >
            No 😐
          </button>
          <button 
            onClick={() => { setSmilingChoice('maybe'); setTimeout(nextSection, 2500); }}
            className="px-8 py-3 rounded-full bg-pink-500/50 hover:bg-pink-500/80 transition-colors"
          >
            Maybe 😳
          </button>
        </div>

        <AnimatePresence mode="wait">
          {smilingChoice === 'no' && (
            <motion.div 
              key="choice-no"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <Gif category="pout" className="mx-auto rounded-xl w-48 aspect-video" alt="Pout" />
              <p className="text-xl font-heading text-pink-300">Liar… you’re definitely smiling 😌💗</p>
            </motion.div>
          )}
          {smilingChoice === 'maybe' && (
            <motion.div 
              key="choice-maybe"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <Gif category="blush" className="mx-auto rounded-xl w-48 aspect-video" alt="Blush" />
              <p className="text-xl font-heading text-pink-300">Aww… that’s cute 😳💞</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>,

    // 3: Food + Sleep
    <Section key="personal" align="center">
      <div className="space-y-6">
        <h2 className="text-3xl font-heading text-pink-300">Also… I noticed something 😏</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-6">
          <motion.div 
            className="glass p-6 space-y-4"
            whileHover={{ scale: 1.05 }}
          >
            <Moon className="text-blue-300 mx-auto" size={40} />
            <p className="text-lg">You really love sleeping… 😴</p>
            <Gif category="sleep" className="w-full rounded-lg aspect-video" alt="Sleeping" />
          </motion.div>

          <motion.div 
            className="glass p-6 space-y-4"
            whileHover={{ scale: 1.05 }}
          >
            <Utensils className="text-orange-300 mx-auto" size={40} />
            <p className="text-lg">And food… don't even get me started 🍜😂</p>
            <Gif category="nom" className="w-full rounded-lg aspect-video" alt="Eating" />
          </motion.div>
        </div>

        <motion.p 
          className="text-2xl font-heading text-pink-200 mt-6"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          And somehow… that makes you even more adorable 💖
        </motion.p>
        
        <button onClick={nextSection} className="btn-pink mt-8">I know right? 🥺</button>
      </div>
    </Section>,

    // 4: Card Popups
    <Section key="cards" align="center">
      <div className="space-y-8 max-w-4xl mx-auto">
        <h2 className="text-3xl font-heading text-pink-300">Why you're too cute 🥺</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4">
          {[
            { id: 1, text: "Your sleepy face 😴💗", sub: "Honestly, I could watch you sleep for hours... you look so peaceful and precious 🥺", icon: <Moon size={24} /> },
            { id: 2, text: "The way you enjoy food 😭🍓", sub: "Seeing you happy while eating makes me so happy too. You're like a cute little squirrel 🐿️", icon: <Coffee size={24} /> },
            { id: 3, text: "Your shy reactions 😳", sub: "When you blush or hide your face... my heart actually skips a beat. You're too pure 💖", icon: <Heart size={24} /> },
            { id: 4, text: "How you make everything soft 🥺", sub: "Just being around you makes the whole world feel warmer and safer. You're my comfort human ☁️", icon: <Sparkles size={24} /> }
          ].map((card) => (
            <div key={card.id} className="perspective-1000 w-full h-48">
              <motion.div
                className="relative w-full h-full preserve-3d cursor-pointer transition-all duration-700"
                animate={{ rotateY: cardsClicked.has(card.id) ? 180 : 0 }}
                onClick={() => {
                  const next = new Set(cardsClicked);
                  if (next.has(card.id)) next.delete(card.id);
                  else next.add(card.id);
                  setCardsClicked(next);
                }}
              >
                {/* Front */}
                <div className="absolute inset-0 backface-hidden glass flex items-center justify-center p-6 gap-4">
                  <span className="p-3 bg-pink-400/20 rounded-full text-pink-300">{card.icon}</span>
                  <p className="text-lg font-medium">{card.text}</p>
                </div>
                
                {/* Back */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 glass bg-pink-500/20 flex flex-col items-center justify-center p-6 text-center">
                  <Heart className="text-pink-400 mb-2" size={32} fill="currentColor" />
                  <p className="text-sm md:text-base leading-relaxed text-pink-100 italic">"{card.sub}"</p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
        
        {cardsClicked.size >= 1 && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={nextSection}
            className="btn-pink mt-8"
          >
            I'm blushing... stop 🙈
          </motion.button>
        )}
      </div>
    </Section>,

    // 5: Profile Report
    <Section key="profile" align="center">
      <div className="space-y-8">
        <h2 className="text-3xl font-heading text-pink-300">Official Report: My Favorite Human 🥺</h2>
        <motion.div 
          className="glass p-6 md:p-8 max-w-[300px] sm:max-w-md mx-auto text-left relative overflow-hidden"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <div className="absolute top-4 right-4 animate-spin-slow">
            <Sparkles className="text-yellow-300" size={24} />
          </div>
          <div className="space-y-4">
            <p><span className="text-pink-300 font-bold">Name:</span> <span className="font-heading tracking-wide">Ines Vanserspek 💖</span></p>
            <p><span className="text-pink-300 font-bold">Status:</span> Professional sleepy baby 😴</p>
            <p><span className="text-pink-300 font-bold">Favorite activity:</span> Eating + sleeping + being adorable 🍜💤</p>
            <p><span className="text-pink-300 font-bold">Special skill:</span> Making me smile without trying 😳</p>
            <p><span className="text-pink-300 font-bold">Weakness:</span> Gets shy too easily 🥺</p>
            <p><span className="text-pink-300 font-bold">Danger level:</span> Extremely cute 💀💘</p>
          </div>
          <div className="mt-8">
            <Gif category="sleep" className="w-full rounded-xl aspect-video" alt="Hugging pillow" />
          </div>
        </motion.div>
        <button onClick={nextSection} className="btn-pink">Next report... 📁</button>
      </div>
    </Section>,

    // 6: Locked Page
    <Section key="locked" align="center">
      <div className="space-y-8 max-w-[280px] sm:max-w-sm mx-auto">
        <h2 className="text-3xl font-heading text-pink-300">Okay… this one is special 🥺</h2>
        <p className="text-pink-100/70">Only YOU can open it 💖</p>
        
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative glass p-8 space-y-6">
            <div className="flex justify-center mb-4">
              {isUnlocked ? <Unlock className="text-green-400 animate-bounce" size={48} /> : <Lock className="text-pink-400" size={48} />}
            </div>
            <input 
              type="text" 
              placeholder="The magic word?"
              className={`w-full bg-black/50 border ${passwordError ? 'border-red-500 animate-shake' : 'border-pink-500/30'} rounded-xl px-4 py-3 outline-none focus:border-pink-500 transition-all text-center`}
              value={password}
              onChange={(e) => { setPassword(e.target.value); setPasswordError(false); }}
              onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
            />
            <button 
              onClick={handleUnlock}
              className="w-full py-3 bg-pink-500 rounded-xl hover:bg-pink-600 transition-colors flex items-center justify-center gap-2 font-semibold shadow-lg shadow-pink-500/20"
            >
              Unlock 💗
            </button>
            <p className="text-xs text-pink-400/50">Hint: What do you love most? (No, not food... something related to us! 🤭)</p>
          </div>
        </div>

        {passwordError && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
            <Gif category="shrug" className="mx-auto rounded-xl w-32 aspect-square" alt="Confused" />
            <p className="text-red-400">Hmm… try again sleepyhead 😴</p>
          </motion.div>
        )}
      </div>
    </Section>,

    // 7: Final Confession
    <Section key="confession" align="center">
      <div className="space-y-12 max-w-2xl mx-auto px-4">
        <div className="space-y-6 text-xl md:text-2xl leading-relaxed text-pink-100 font-medium italic">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            Okay… you made it here 😳
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}>
            I wasn't sure if I should show you this…
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 5 }}>
            But… I'm really glad it's you reading it 🥺💖
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 8 }} className="text-3xl font-heading text-pink-400">
            You're kinda… my favorite person right now 😌
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 11 }}>
            And yeah… I like you more than I pretend to 😭💞
          </motion.p>
        </div>

        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 14 }}
          onClick={nextSection}
          className="btn-pink text-2xl h-16 w-64 shadow-[0_0_50px_rgba(236,72,153,0.5)]"
        >
          Come here 🥺
        </motion.button>
      </div>
    </Section>,

    // 8: French Poetry 📜
    <Section key="poetry" align="center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-xl mx-auto space-y-10 px-6 py-12 glass relative border-pink-500/20"
      >
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 p-3 bg-pink-500 rounded-full shadow-lg">
          <Heart className="text-white fill-current" size={24} />
        </div>
        
        <div className="font-handwriting text-2xl md:text-4xl text-pink-100 leading-relaxed space-y-6">
          <motion.p initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
            Dans tes yeux, je vois mon monde,
          </motion.p>
          <motion.p initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 2 }}>
            Dans ton sourire, ma plus belle seconde.
          </motion.p>
          <motion.p initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 3.5 }}>
            Tu es mon trésor, ma douce Ines,
          </motion.p>
          <motion.p initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 5 }}>
            Celle qui comble mon cœur d'allégresse.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 7 }}
          className="pt-4"
        >
          <button onClick={nextSection} className="btn-pink text-lg px-10">
            Finally... 🫂
          </button>
        </motion.div>
      </motion.div>
    </Section>,

    // 9: Final Hug 🫂
    <Section key="hug" align="center">
      <div className="space-y-8">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-heading text-pink-300"
        >
          Finally… 🫂
        </motion.h2>
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ delay: 1 }}
        >
          <Gif category="hug" className="mx-auto rounded-3xl w-72 md:w-96 shadow-2xl border-4 border-pink-400/20 aspect-video" alt="Sweet hug" />
        </motion.div>
        <div className="space-y-4">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
            className="text-2xl text-pink-100 italic"
          >
            “Come here for a real one soon…”
          </motion.p>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4 }}
            className="text-pink-300 font-medium text-xl"
          >
            I love you, Ines 💖
          </motion.p>
        </div>
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 6 }}
           className="text-pink-400/50 text-sm mt-12"
        >
          (The end... for now 🥺💗)
        </motion.div>
      </div>
    </Section>
  ];

  function handleUnlock() {
    const p = password.toLowerCase().trim();
    if (p === 'sleepyhead' || p === 'iloveyou' || p === 'love' || p === 'cute') {
      setIsUnlocked(true);
      setTimeout(nextSection, 1500);
    } else {
      setPasswordError(true);
      setPassword('');
    }
  }

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-b from-black via-purple-900/40 to-pink-900/20 overflow-hidden selection:bg-pink-500/30">
      <FloatingHearts count={25} />
      <SparkleParticles count={40} />

      <main className="relative z-10 w-full min-h-screen flex items-center justify-center p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={section}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -20 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-4xl"
          >
            {sections[section]}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="fixed bottom-6 left-0 w-full text-center z-50 pointer-events-none opacity-30 text-xs text-pink-300">
        Made with 💖 for my favorite human
      </footer>
    </div>
  );
}

// --- Helper Components ---

interface SectionProps {
  children: ReactNode;
  align?: 'left' | 'center' | 'right';
  key?: string | number;
}

function Section({ children, align = 'center' }: SectionProps) {
  const alignmentClass = align === 'left' ? 'text-left' : align === 'right' ? 'text-right' : 'text-center';
  return (
    <div className={`w-full ${alignmentClass}`}>
      {children}
    </div>
  );
}

