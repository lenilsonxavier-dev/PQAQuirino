import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Palette, Trophy, BookOpen, Star, Menu, X, ArrowRight, Award, 
  Sparkles, Music, Heart, Smile, Sparkle, RefreshCw 
} from "lucide-react";
import { artworks, initialMissions } from "./data";
import { Artwork, Mission, UserProfile } from "./types";
import ArtworkDetail from "./components/ArtworkDetail";
import CertificateGenerator from "./components/CertificateGenerator";
import MissionsList from "./components/MissionsList";
import QuizzesSection from "./components/QuizzesSection";
import HistorySection from "./components/HistorySection";
import DanceTheatre from "./components/DanceTheatre";
import OurClasses from "./components/OurClasses";
import ArtImage from "./components/ArtImage";

// Extend the UserProfile interface to support avatars and customized setups
interface ExtendedProfile extends UserProfile {
  avatar: string;
  avatarName: string;
  favColor: string;
  isCreated: boolean;
}

const avatarsList = [
  { emoji: "🦊", name: "Raposa Pintora" },
  { emoji: "🦁", name: "Leão Dançarino" },
  { emoji: "🐼", name: "Panda do Teatro" },
  { emoji: "🦄", name: "Unicórnio Músico" },
  { emoji: "🐒", name: "Macaco do Circo" },
  { emoji: "🦖", name: "Dino Rupestre" },
  { emoji: "🦜", name: "Papagaio Cantor" },
  { emoji: "🦉", name: "Coruja Sabichona" }
];

const colorGradients: Record<string, string> = {
  orange: "from-orange-400 to-amber-500 border-orange-300 bg-orange-50",
  pink: "from-pink-400 to-rose-500 border-pink-300 bg-pink-50",
  yellow: "from-yellow-400 to-amber-500 border-yellow-300 bg-yellow-50",
  emerald: "from-emerald-400 to-teal-500 border-emerald-300 bg-emerald-50",
  sky: "from-sky-400 to-blue-500 border-sky-300 bg-sky-50",
  purple: "from-purple-400 to-indigo-500 border-purple-300 bg-purple-50"
};

// Navbar component with brand customization and points display
const Navbar = ({ profile, onReset }: { profile: ExtendedProfile; onReset: () => void }) => (
  <nav className="bg-white border-b-4 border-yellow-400 sticky top-0 z-50 px-4 py-3 shadow-md">
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
      <Link to="/" className="flex items-center gap-2 font-black text-2xl text-orange-500">
        <Sparkles className="w-8 h-8 text-yellow-500 fill-current animate-pulse" />
        <span className="tracking-tight uppercase text-lg sm:text-2xl text-center">
          Pequenos Artistas do Quirino 🎨
        </span>
      </Link>
      
      {profile.isCreated && (
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <div className="flex items-center gap-6 text-gray-700 font-black uppercase text-xs">
            <Link to="/gallery" className="hover:text-orange-500 transition-colors">Galeria</Link>
            <Link to="/missions" className="hover:text-orange-500 transition-colors">Missões</Link>
            <Link to="/quizzes" className="hover:text-orange-500 transition-colors">Quizzes</Link>
            <Link to="/history" className="hover:text-orange-500 transition-colors">Histórias</Link>
            <Link to="/dancetheatre" className="hover:text-orange-500 transition-colors">Dança e Teatro</Link>
            <Link to="/classes" className="hover:text-orange-500 transition-colors">Nossas Aulas</Link>
          </div>
          
          <div className="flex items-center gap-2.5 bg-yellow-100 px-3.5 py-1.5 rounded-full border-2 border-yellow-250">
            <span className="text-xl select-none">{profile.avatar}</span>
            <span className="text-xs font-black text-orange-600 uppercase tracking-tight hidden md:inline">
              {profile.displayName}
            </span>
            <div className="w-0.5 h-3 bg-yellow-300" />
            <span className="text-xs font-black text-orange-500 flex items-center gap-0.5">
               {profile.points} ⭐
            </span>
          </div>

          <button 
            onClick={onReset}
            title="Trocar de Personagem"
            className="p-1 px-2.5 bg-gray-150 hover:bg-gray-200 border-2 border-gray-300 rounded-xl text-gray-700 transition"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  </nav>
);

// Welcome & Customization Entrance screen (Tela de Entrada) modeled after Quinti style
const WelcomeScreen = ({ onRegister }: { onRegister: (name: string, avatar: { emoji: string; name: string }, color: string) => void }) => {
  const [typedName, setTypedName] = useState("");
  const [selectedAvatarIdx, setSelectedAvatarIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState("orange");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedName.trim()) return;
    onRegister(typedName.trim(), avatarsList[selectedAvatarIdx], selectedColor);
  };

  return (
    <div className="max-w-5xl mx-auto py-4 px-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[32px] p-6 md:p-10 shadow-2xl border-6 border-yellow-300 relative overflow-hidden text-center space-y-6"
      >
        <div className="absolute top-0 left-0 w-full h-3 bg-orange-500 animate-pulse" />
        
        <div className="space-y-2">
          <div className="flex justify-center items-center gap-3 text-5xl animate-bounce">
            <span>🎨</span>
            <img src="https://i.imgur.com/EqHzrZ1.jpeg" alt="Abaporu" className="w-12 h-12 rounded-full border-4 border-yellow-350 shadow object-cover" referrerPolicy="no-referrer" />
            <span>✨</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-tight uppercase">
            Olá, Artista!
          </h1>
          <p className="text-gray-500 text-sm md:text-base font-bold leading-tight max-w-lg mx-auto">
            Seja muito bem-vindo ao mundo mágico das tradições, teatros e danças brasileiras!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          {/* 1. Name input */}
          <div className="space-y-2">
            <label className="block text-base font-black text-gray-800 flex items-center gap-1.5 uppercase">
              <Smile className="text-orange-500 w-5 h-5" /> 1. Qual é o seu nome?
            </label>
            <input 
              type="text"
              required
              value={typedName}
              onChange={(e) => setTypedName(e.target.value)}
              placeholder="Digite seu nome ou apelido alegre..."
              className="w-full text-lg font-black bg-yellow-50 px-5 py-3.5 rounded-[20px] border-2 border-yellow-250 outline-none text-orange-900 placeholder-amber-900/40 focus:border-orange-500 transition-all text-center sm:text-left animate-fade-in"
            />
          </div>

          {/* 2. Choose Avatar */}
          <div className="space-y-2">
            <label className="block text-base font-black text-gray-800 flex items-center gap-1.5 uppercase">
              <Sparkles className="text-orange-400 w-5 h-5" /> 2. Escolha seu Mascote Guardião:
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {avatarsList.map((av, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setSelectedAvatarIdx(idx)}
                  className={`p-2 py-3.5 rounded-[20px] border-3 transition-all flex flex-col items-center justify-center cursor-pointer ${selectedAvatarIdx === idx ? "border-orange-500 bg-orange-50 scale-102" : "border-gray-100 bg-gray-50 hover:border-orange-200 text-gray-600"}`}
                >
                  <span className="text-3xl block mb-1">{av.emoji}</span>
                  <span className="text-[8px] font-black uppercase text-center leading-tight tracking-tighter select-none">
                    {av.name.split(" ")[0]}<br/>{av.name.split(" ")[1] || ""}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Favorite Color selection */}
          <div className="space-y-2">
            <label className="block text-base font-black text-gray-800 flex items-center gap-1.5 uppercase">
              <Palette className="text-orange-500 w-5 h-5" /> 3. Escolha sua cor de fundo:
            </label>
            <div className="flex flex-wrap justify-center sm:justify-start gap-3">
              {Object.keys(colorGradients).map((col) => (
                <button
                  type="button"
                  key={col}
                  onClick={() => setSelectedColor(col)}
                  className={`w-9 h-9 rounded-full border-3 cursor-pointer transition-all ${col === "orange" ? "bg-orange-500" : col === "pink" ? "bg-pink-500" : col === "yellow" ? "bg-yellow-400" : col === "emerald" ? "bg-emerald-500" : col === "sky" ? "bg-sky-500" : "bg-purple-500"} ${selectedColor === col ? "border-black scale-110 shadow-md" : "border-white shadow-sm"}`}
                />
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 font-black text-xl text-white py-4.5 rounded-[28px] hover:bg-orange-600 transition-all shadow-[0_6px_0_0_#9a3412] active:translate-y-1 active:shadow-none mb-2 flex items-center justify-center gap-3 mt-4"
          >
            <div className="flex items-center justify-center gap-2">
              <img src="https://i.imgur.com/EqHzrZ1.jpeg" alt="Abaporu" className="w-7 h-7 rounded-full border-2 border-white object-cover" referrerPolicy="no-referrer" />
              <span>ENTRAR NO MUNDO MÁGICO!</span>
            </div>
          </button>
        </form>
      </motion.div>
    </div>
  );
};

// Playful dashboard showing cute directory selections
const Dashboard = ({ profile, onReset }: { profile: ExtendedProfile; onReset: () => void }) => {
  const customGrad = colorGradients[profile.favColor] || colorGradients.orange;

  return (
    <div className="space-y-6">
      {/* Dynamic customizable Header depending on student color preferences */}
      <header className={`bg-linear-to-r ${customGrad.split(" ")[0]} ${customGrad.split(" ")[1]} rounded-[28px] p-5 md:p-7 text-white shadow-lg relative overflow-hidden`}>
        <div className="absolute top-[-20px] right-[-20px] opacity-15">
          <img src="https://i.imgur.com/EqHzrZ1.jpeg" alt="Abaporu" className="w-40 h-40 rounded-full rotate-12 object-cover border-4 border-white" referrerPolicy="no-referrer" />
        </div>
        <div className="max-w-4xl relative z-10 space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-4xl md:text-5xl animate-bounce shrink-0">{profile.avatar}</span>
            <h1 className="text-2xl md:text-3xl font-black drop-shadow-md leading-tight">
              Oi, {profile.displayName}!
            </h1>
          </div>
          <p className="text-white/90 text-sm md:text-base font-bold max-w-2xl">
            Sua jornada artística está incrível! Você é um magnífico <span className="underline font-black">{profile.avatarName}</span> e já tem <span className="bg-white/20 px-2.5 py-0.5 rounded-full text-yellow-250 font-extrabold">{profile.points} estrelas</span>!
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2">
            <Link to="/gallery" className="bg-white text-orange-600 px-5 py-2.5 rounded-xl font-black text-sm hover:scale-102 transition-all flex items-center gap-1.5 shadow-md">
              Estudar Galeria <Palette className="w-4 h-4" />
            </Link>
            <Link to="/missions" className="bg-orange-500 hover:bg-orange-600 text-white border-b-2 border-orange-750 px-5 py-2.5 rounded-xl font-black text-sm hover:scale-102 transition-all flex items-center gap-1.5 shadow-md">
              Aventurar-se no Painel <img src="https://i.imgur.com/EqHzrZ1.jpeg" alt="Abaporu" className="w-5 h-5 rounded-full object-cover border border-white shrink-0 shadow-xs" referrerPolicy="no-referrer" />
            </Link>
            <button 
              onClick={onReset}
              className="bg-purple-500 hover:bg-purple-600 border-b-2 border-purple-750 text-white px-5 py-2.5 rounded-xl font-black text-sm hover:scale-102 transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 animate-spin" style={{ animationDuration: '8s' }} /> Voltar para o Cadastro!
            </button>
            {profile.points >= 150 && (
              <Link to="/certificate" className="bg-green-500 text-white border-b-2 border-green-750 px-5 py-2.5 rounded-xl font-black text-sm hover:scale-102 transition-all flex items-center gap-1.5 shadow-md">
                <Award className="w-4 h-4 animate-pulse" /> Baixar Prêmio!
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main Children Directory of Features (The Grid) */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-gray-800 flex items-center gap-1.5">
          <Sparkle className="text-yellow-500 fill-current w-5 h-5" /> Atividades do Quirino
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* 1. Galeria */}
          <Link to="/gallery" className="bg-white border-2 border-gray-150/70 hover:border-orange-300 rounded-[24px] p-5 shadow-sm transition-all flex flex-col gap-3 text-center items-center group">
            <div className="w-12 h-12 bg-orange-100 rounded-[14px] flex items-center justify-center text-3xl group-hover:scale-105 transition-transform">🎨</div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-gray-800 leading-tight">Caminho das Cores</h3>
              <p className="text-gray-500 text-xs font-bold mt-1 leading-snug">Conheça as obras famosas, Tarsila, Van Gogh e muito mais!</p>
            </div>
            <span className="text-orange-500 font-black text-xs flex items-center gap-0.5 mt-auto">Explorar Galeria <ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>

          {/* 2. Missões */}
          <Link to="/missions" className="bg-white border-2 border-gray-150/70 hover:border-orange-300 rounded-[24px] p-5 shadow-sm transition-all flex flex-col gap-3 text-center items-center group">
            <div className="w-12 h-12 bg-yellow-100 rounded-[14px] flex items-center justify-center text-3xl group-hover:scale-105 transition-transform">🗺️</div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-gray-800 leading-tight">Mapa de Missões</h3>
              <p className="text-gray-500 text-xs font-bold mt-1 leading-snug">Solte pipas virtuais, brinque com o boizinho e complete missões!</p>
            </div>
            <span className="text-orange-500 font-black text-xs flex items-center gap-0.5 mt-auto">Ir para o Mapa <ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>

          {/* 3. Quizzes */}
          <Link to="/quizzes" className="bg-white border-2 border-gray-150/70 hover:border-orange-300 rounded-[24px] p-5 shadow-sm transition-all flex flex-col gap-3 text-center items-center group">
            <div className="w-12 h-12 bg-blue-100 rounded-[14px] flex items-center justify-center text-3xl group-hover:scale-105 transition-transform">🧠</div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-gray-800 leading-tight">Super Quizzes</h3>
              <p className="text-gray-500 text-xs font-bold mt-1 leading-snug">Seja coroado rei ou rainha do quiz do Boi e descobridores de arte!</p>
            </div>
            <span className="text-orange-500 font-black text-xs flex items-center gap-0.5 mt-auto">Abrir Quizzes <ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>

          {/* 4. História da Arte */}
          <Link to="/history" className="bg-white border-2 border-gray-150/70 hover:border-orange-300 rounded-[24px] p-5 shadow-sm transition-all flex flex-col gap-3 text-center items-center group">
            <div className="w-12 h-12 bg-pink-100 rounded-[14px] flex items-center justify-center text-3xl group-hover:scale-105 transition-transform">📚</div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-gray-800 leading-tight">Histórias Curtas</h3>
              <p className="text-gray-500 text-xs font-bold mt-1 leading-snug">História da arte resumida de forma super leve e divertida para ler.</p>
            </div>
            <span className="text-orange-500 font-black text-xs flex items-center gap-0.5 mt-auto">Ler Contos <ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>

          {/* 5. Dança e Teatro */}
          <Link to="/dancetheatre" className="bg-white border-2 border-gray-150/70 hover:border-orange-300 rounded-[24px] p-5 shadow-sm transition-all flex flex-col gap-3 text-center items-center group">
            <div className="w-12 h-12 bg-emerald-100 rounded-[14px] flex items-center justify-center text-3xl group-hover:scale-105 transition-transform">🎭</div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-gray-800 leading-tight">Dança e Teatro</h3>
              <p className="text-gray-500 text-xs font-bold mt-1 leading-snug">Brinque com o boi, coco de roda, cavalo marinho e monte seu palco de folia!</p>
            </div>
            <span className="text-orange-500 font-black text-xs flex items-center gap-0.5 mt-auto">Abrir o Palco <ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>

          {/* 6. Nossa Aulas */}
          <Link to="/classes" className="bg-white border-2 border-gray-150/70 hover:border-orange-300 rounded-[24px] p-5 shadow-sm transition-all flex flex-col gap-3 text-center items-center group">
            <div className="w-12 h-12 bg-neutral-100 rounded-[14px] flex items-center justify-center text-3xl group-hover:scale-105 transition-transform">🎒</div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-gray-800 leading-tight">Nossas Aulas</h3>
              <p className="text-gray-500 text-xs font-bold mt-1 leading-snug">Leia as principais matérias de artes dadas pelo seu amado professor!</p>
            </div>
            <span className="text-orange-500 font-black text-xs flex items-center gap-0.5 mt-auto">Estudar Aulas <ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>
        </div>
      </section>

      {/* Featured Missions section */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h2 className="text-2xl font-black text-gray-800 flex items-center gap-1.5">
            <Trophy className="w-6 h-6 text-yellow-500" /> Destaque de Aventuras
          </h2>
          <Link to="/missions" className="text-orange-500 font-black text-sm hover:underline">Ver tudo</Link>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {initialMissions.slice(0, 2).map((mission) => {
            const artwork = artworks.find(a => a.id === mission.artworkId);
            return (
              <motion.div 
                key={mission.id}
                whileHover={{ y: -4, scale: 1.01 }}
                className="bg-white border-2 border-gray-150/70 rounded-[24px] p-5 shadow-sm hover:border-orange-200 transition-all flex flex-col sm:flex-row gap-5"
              >
                <div className="w-24 h-24 rounded-[16px] overflow-hidden shrink-0 border-2 border-yellow-105 shadow-inner bg-yellow-50 flex items-center justify-center">
                  <ArtImage 
                    src={artwork?.imageUrl || ""} 
                    alt={artwork?.title || ""} 
                    className="w-full h-full object-cover" 
                    emoji={artwork?.emoji || "🎨"}
                    color={artwork?.color || "from-orange-400 to-yellow-400"}
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-[9px] font-black bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full uppercase tracking-wider">{mission.type}</span>
                      <span className="text-base font-black text-green-500">+{mission.rewardPoints}⭐</span>
                    </div>
                    <h3 className="text-lg font-black text-gray-900 mb-1 leading-tight">{mission.title}</h3>
                    <p className="text-gray-500 font-bold text-xs mb-3 leading-snug">{mission.description}</p>
                  </div>
                  <Link to={`/artwork/${artwork?.id}`} className="bg-orange-500 text-white font-black py-2 px-4 rounded-xl text-center hover:bg-orange-600 transition-all flex items-center justify-center gap-1.5 shadow-sm text-sm">
                    Descobrir! <img src="https://i.imgur.com/EqHzrZ1.jpeg" alt="Abaporu" className="w-5 h-5 rounded-full object-cover border border-white shrink-0 shadow-xs" referrerPolicy="no-referrer" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

// Gallery Grid View with Kid layout and colored card backgrounds
const Gallery = () => (
  <div className="space-y-12 pb-20">
    <div className="flex flex-col gap-3 text-center md:text-left">
      <h1 className="text-4xl font-black text-gray-900 tracking-tight">Caminho das Cores 🎨</h1>
      <p className="text-lg text-gray-500 font-bold">Inicie sua expedição clicando sobre qualquer criador, arte ou folclore brasileiro!</p>
    </div>
    
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      {artworks.map((art, idx) => (
        <motion.div 
          key={art.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: idx * 0.05 }}
          whileHover={{ scale: 1.05 }}
          className="group cursor-pointer"
        >
          <Link to={`/artwork/${art.id}`}>
            <div className="aspect-square rounded-[40px] overflow-hidden mb-6 relative border-8 border-white shadow-2xl group-hover:border-yellow-300 transition-all bg-yellow-50 flex items-center justify-center">
              <ArtImage 
                src={art.imageUrl} 
                alt={art.title} 
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300" 
                emoji={art.emoji}
                color={art.color}
              />
              <div className="absolute inset-0 bg-linear-to-t from-orange-600/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                <span className="text-white font-black text-xl flex items-center gap-3">
                  Vamos jogar! <img src="https://i.imgur.com/EqHzrZ1.jpeg" alt="Abaporu" className="w-6 h-6 rounded-full object-cover border-2 border-white animate-bounce shrink-0" referrerPolicy="no-referrer" />
                </span>
              </div>
            </div>
            <div className="px-2">
              <span className="text-xs font-black uppercase text-orange-500 tracking-widest">{art.category}</span>
              <h3 className="font-black text-gray-900 text-2xl mb-1 leading-tight">{art.title}</h3>
              <p className="text-orange-500 font-black text-lg">{art.artist} ({art.year})</p>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  </div>
);

export default function App() {
  const [profile, setProfile] = useState<ExtendedProfile>(() => {
    const saved = localStorage.getItem('artedu_profile_extended');
    if (saved) return JSON.parse(saved);
    return {
      uid: "pequeno-artista",
      displayName: "",
      points: 0,
      level: 1,
      completedMissions: [],
      certificates: [],
      avatar: "🦊",
      avatarName: "Raposa Pintora",
      favColor: "orange",
      isCreated: false
    };
  });

  useEffect(() => {
    localStorage.setItem('artedu_profile_extended', JSON.stringify(profile));
  }, [profile]);

  const handleRegister = (name: string, avatar: { emoji: string; name: string }, color: string) => {
    setProfile(p => ({
      ...p,
      displayName: name,
      avatar: avatar.emoji,
      avatarName: avatar.name,
      favColor: color,
      isCreated: true,
      points: 100 // Welcome stars!
    }));
  };

  const handleReset = () => {
    const freshProfile = {
      uid: "pequeno-artista",
      displayName: "",
      points: 0,
      level: 1,
      completedMissions: [],
      certificates: [],
      avatar: "🦊",
      avatarName: "Raposa Pintora",
      favColor: "orange",
      isCreated: false
    };
    localStorage.setItem('artedu_profile_extended', JSON.stringify(freshProfile));
    setProfile(freshProfile);
    window.location.href = "/";
  };

  const addPoints = (amount: number) => {
    setProfile(p => {
      const nextPoints = p.points + amount;
      const nextLevel = Math.floor(nextPoints / 120) + 1; // Easy fun level up formula
      return {
        ...p,
        points: nextPoints,
        level: nextLevel
      };
    });
  };

  const handleCompleteMission = (missionId: string, amount: number) => {
    if (profile.completedMissions.includes(missionId)) return;
    setProfile(p => {
      const nextPoints = p.points + amount;
      const nextLevel = Math.floor(nextPoints / 120) + 1;
      const nextCompletedMissions = [...p.completedMissions, missionId];
      return {
        ...p,
        points: nextPoints,
        level: nextLevel,
        completedMissions: nextCompletedMissions
      };
    });
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-orange-100">
        <Navbar profile={profile} onReset={handleReset} />
        
        <main className="max-w-7xl mx-auto px-4 py-4 md:py-6">
          <AnimatePresence mode="wait">
            {!profile.isCreated ? (
              <WelcomeScreen onRegister={handleRegister} />
            ) : (
              <Routes>
                <Route path="/" element={<Dashboard profile={profile} onReset={handleReset} />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/missions" element={<MissionsList completedMissions={profile.completedMissions} />} />
                <Route path="/quizzes" element={<QuizzesSection points={profile.points} onAddPoints={addPoints} />} />
                <Route path="/history" element={<HistorySection />} />
                <Route path="/dancetheatre" element={<DanceTheatre onAddPoints={addPoints} />} />
                <Route path="/classes" element={<OurClasses onAddPoints={addPoints} />} />
                <Route path="/artwork/:id" element={<ArtworkDetail completedMissions={profile.completedMissions} onCompleteMission={handleCompleteMission} />} />
                <Route path="/certificate" element={<CertificateGenerator profile={profile} />} />
              </Routes>
            )}
          </AnimatePresence>
        </main>
      </div>
    </Router>
  );
}
