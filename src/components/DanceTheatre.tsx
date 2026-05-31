import { useState } from "react";
import { Play, Sparkles, Star, Moon, Sun, Music, Info, Award, Smile } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Tradition {
  id: string;
  name: string;
  emoji: string;
  color: string;
  songtext: string;
  choreography: string;
  items: string[];
}

const traditions: Tradition[] = [
  {
    id: "boi",
    name: "Bumba Meu Boi 🐂",
    emoji: "🐂",
    color: "bg-red-500",
    songtext: "É boi! É boi! É bumba de Maranhão! O Boi do Quirino dança no terreiro da nossa escola!",
    choreography: "Dê três pulinhos felizes para o lado esquerdo, balance os ombros e gire como um boizinho faceiro!",
    items: ["Boi de Fitas", "Catirina", "Pajé Curador", "Seu Francisco"]
  },
  {
    id: "marinho",
    name: "Cavalo Marinho 🐴",
    emoji: "🐴",
    color: "bg-blue-500",
    songtext: "O Cavalo Marinho chegou na cidade! Chapéu de fita, pandeiro e pandeireiro!",
    choreography: "Finja estar cavalgando em um cavalinho de cabo de vassoura de ouro! Salte e grite: UHUU!",
    items: ["Galante", "Mateus da gaita", "Pandeiristas", "Cavaleiros"]
  },
  {
    id: "caboclos",
    name: "Caboclinhos 🏹",
    emoji: "🏹",
    color: "bg-emerald-500",
    songtext: "Nas matas de Pernambuco, as setas cantam e o arco faz estalar no ritmo da flauta!",
    choreography: "Agache-se como um guerreiro na floresta, estale os dedos e pule bem rápido batendo palmas no chão!",
    items: ["Chefe da Tribo", "Flautistas", "Caciques", "Pequenos Caboclos"]
  },
  {
    id: "coco",
    name: "Coco de Roda 🥥",
    emoji: "🥥",
    color: "bg-yellow-500",
    songtext: "Quebra coco, joga a casca fora! É na batida do tamanco de madeira agora!",
    choreography: "Bata o pé direito no chão duas vezes fortes (Plac, Plac), depois dê as mãos em roda para quem está do seu lado!",
    items: ["Roda de Crianças", "Mestre Cantor", "Tamancos de Madeira"]
  }
];

export default function DanceTheatre({ onAddPoints }: { onAddPoints: (pts: number) => void }) {
  const [selectedTradition, setSelectedTradition] = useState<Tradition>(traditions[0]);
  
  // Elementos do Teatro
  const [showActors, setShowActors] = useState(true);
  const [showScenery, setShowScenery] = useState(true);
  const [showLights, setShowLights] = useState(true);
  const [showCostumes, setShowCostumes] = useState(true);
  const [pointsClaimed, setPointsClaimed] = useState<string[]>([]);

  const togglePointClaim = (actionId: string) => {
    if (pointsClaimed.includes(actionId)) return;
    setPointsClaimed([...pointsClaimed, actionId]);
    onAddPoints(80); // add 80 XP stars
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20">
      <div className="text-center md:text-left flex flex-col gap-2">
        <h1 className="text-4xl font-black text-gray-900 tracking-tight">Dança e Teatro Mágico 🎭💃</h1>
        <p className="text-lg text-gray-500 font-bold">Gerencie seu próprio palco virtual e dance as antigas tradições brasileiras!</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Stage Simulator Settings (Left Column) */}
        <div className="bg-white rounded-[32px] p-8 border-4 border-yellow-105 shadow-md space-y-8 h-fit">
          <div>
            <h3 className="text-xl font-black text-gray-800 mb-4 flex items-center gap-2">
              <Star className="text-yellow-500 fill-current w-5 h-5" /> 1. Escolha a Festa:
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {traditions.map((trad) => (
                <button
                  key={trad.id}
                  onClick={() => setSelectedTradition(trad)}
                  className={`py-4 px-3 rounded-2xl font-black text-xs text-center border-2 transition-all cursor-pointer ${selectedTradition.id === trad.id ? "bg-orange-500 border-orange-600 text-white shadow-md scale-102" : "bg-gray-50 border-gray-100 text-gray-700 hover:border-orange-200"}`}
                >
                  <span className="text-xl block mb-1">{trad.emoji}</span>
                  {trad.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-black text-gray-800 mb-4 flex items-center gap-2">
              <Sparkles className="text-yellow-500 fill-current w-5 h-5" /> 2. Elementos de Teatro:
            </h3>
            <div className="space-y-3">
              <button
                onClick={() => setShowActors(!showActors)}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl border-2 font-black text-sm transition-all ${showActors ? "bg-green-50 border-green-400 text-green-900" : "bg-gray-50 border-gray-100 text-gray-400"}`}
              >
                <span>🎭 Personagens/Atores</span>
                <span>{showActors ? "LIGADO! 🌟" : "DESLIGADO"}</span>
              </button>

              <button
                onClick={() => setShowScenery(!showScenery)}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl border-2 font-black text-sm transition-all ${showScenery ? "bg-green-50 border-green-400 text-green-900" : "bg-gray-50 border-gray-100 text-gray-400"}`}
              >
                <span>🌳 Cenário Natural</span>
                <span>{showScenery ? "LIGADO! 🌟" : "DESLIGADO"}</span>
              </button>

              <button
                onClick={() => setShowLights(!showLights)}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl border-2 font-black text-sm transition-all ${showLights ? "bg-green-50 border-green-400 text-green-900" : "bg-gray-50 border-gray-100 text-gray-400"}`}
              >
                <span>☀️ Iluminação (Sol/Lua)</span>
                <span>{showLights ? "DIA ☀️" : "NOITE 🌙"}</span>
              </button>

              <button
                onClick={() => setShowCostumes(!showCostumes)}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl border-2 font-black text-sm transition-all ${showCostumes ? "bg-green-50 border-green-400 text-green-900" : "bg-gray-50 border-gray-100 text-gray-400"}`}
              >
                <span>🎀 Fitas e Adereços</span>
                <span>{showCostumes ? "LIGADO! 🌟" : "DESLIGADO"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Visual Palco Virtual (Middle and Right Column combined) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Palco */}
          <div className={`w-full rounded-[48px] border-8 border-white shadow-2xl relative overflow-hidden transition-all duration-500 h-[380px] p-6 flex flex-col justify-between ${showLights ? "bg-linear-to-b from-sky-400 to-amber-100" : "bg-linear-to-b from-indigo-950 to-indigo-800"}`}>
            {/* Sun / Moon lights */}
            {showLights ? (
              <Sun className="w-16 h-16 text-yellow-300 fill-current animate-spin [animation-duration:12s] absolute top-6 right-8" />
            ) : (
              <Moon className="w-14 h-14 text-yellow-100 fill-current absolute top-6 right-8 animate-pulse" />
            )}

            {/* Scenery Trees/Foliage */}
            {showScenery && (
              <div className="absolute bottom-12 left-0 w-full flex justify-between px-6 pointer-events-none opacity-90">
                <span className="text-6xl select-none">🌴</span>
                <span className="text-6xl select-none">🎄</span>
                <span className="text-5xl select-none">🌵</span>
                <span className="text-6xl select-none">🌴</span>
              </div>
            )}

            {/* Festoon / Ribbons overhead */}
            {showCostumes && (
              <div className="absolute top-1 left-0 w-full flex justify-around select-none">
                <span className="text-2xl text-yellow-300 animate-bounce">🎀</span>
                <span className="text-2xl text-pink-400 animate-bounce [animation-delay:0.3s]">🎀</span>
                <span className="text-2xl text-cyan-400 animate-bounce [animation-delay:0.6s]">🎀</span>
                <span className="text-2xl text-purple-400 animate-bounce [animation-delay:0.2s]">🎀</span>
              </div>
            )}

            {/* Mid stage message sound track */}
            <div className="bg-black/40 backdrop-blur-xs p-4 rounded-2xl max-w-md mx-auto text-center border border-white/20 select-none z-10">
              <span className="text-xs font-black text-yellow-400 uppercase tracking-widest block mb-1">📢 Trilha Sonora:</span>
              <p className="text-white text-base font-bold leading-tight flex items-center justify-center gap-2">
                <Music className="w-4 h-4 text-pink-300 animate-pulse shrink-0" />
                "{selectedTradition.songtext}"
              </p>
            </div>

            {/* Actors/Characters in action */}
            <div className="flex justify-center items-end gap-6 h-40 z-10 select-none relative">
              <AnimatePresence>
                {showActors && selectedTradition.items.map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={{ scale: 0, y: 50 }}
                    animate={{ 
                      scale: 1, 
                      y: 0,
                      x: [0, idx % 2 === 0 ? 10 : -10, 0] 
                    }}
                    transition={{
                      x: { repeat: Infinity, duration: 1.5 + idx * 0.2, ease: "easeInOut" },
                      scale: { duration: 0.3 }
                    }}
                    exit={{ scale: 0, y: 50 }}
                    className="flex flex-col items-center bg-white/90 backdrop-blur-xs px-4 py-3 rounded-2xl border-2 border-yellow-200 shadow-lg text-center"
                  >
                    <span className="text-3xl block filter drop-shadow-md">
                      {item === "Boi de Fitas" ? "🐂" : item === "Catirina" ? "👩‍🌾" : item === "Mateus da gaita" ? "🤡" : "🧒"}
                    </span>
                    <span className="text-[10px] uppercase font-black text-gray-800 tracking-tight mt-1">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Floor wooden platform */}
            <div className="w-full bg-linear-to-r from-amber-800 to-amber-700 h-6 rounded-lg border-t-4 border-yellow-400" />
          </div>

          {/* Choreography Directives / Challenges */}
          <div className="bg-yellow-50 rounded-[32px] p-8 border-4 border-yellow-250 border-dashed space-y-6">
            <div className="flex items-center gap-3">
              <Smile className="w-8 h-8 text-orange-500" />
              <h3 className="text-2xl font-black text-orange-950">Seu Desafio Físico de Coreografia!🕺</h3>
            </div>
            <p className="text-xl font-bold leading-relaxed text-orange-900">
              {selectedTradition.choreography}
            </p>

            <button
              onClick={() => togglePointClaim(selectedTradition.id)}
              disabled={pointsClaimed.includes(selectedTradition.id)}
              className={`w-full py-4 rounded-2xl font-black text-xl flex items-center justify-center gap-3 transition-all ${pointsClaimed.includes(selectedTradition.id) ? "bg-green-100 text-green-700 border-2 border-green-300" : "bg-orange-500 text-white hover:bg-orange-600 shadow-[0_6px_0_0_#9a3412] active:translate-y-1 active:shadow-none pointer-events-auto"}`}
            >
              {pointsClaimed.includes(selectedTradition.id) ? (
                <>Desafio Concluído! +80 Desbloqueados ⭐</>
              ) : (
                <>Eu Fiz Essa Dança! (+80 Estrelas ⭐)</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
