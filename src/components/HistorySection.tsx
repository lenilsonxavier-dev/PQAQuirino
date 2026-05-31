import { useState } from "react";
import { BookOpen, Smile, Sparkles, Heart, Star, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";

interface HistoryStory {
  id: string;
  title: string;
  period: string;
  summary: string;
  story: string;
  emoji: string;
  color: string;
  gameTip: string;
}

const artHistoryStories: HistoryStory[] = [
  {
    id: "h-rock",
    title: "O Pincel de Caverna 🦴🎨",
    period: "A Primeira Arte da Terra",
    summary: "Como as pessoas antigas pintavam usando terra preta, vermelha, carvão e gordura de coco nas pedras das cavernas!",
    story: "Sabia que muito antes de inventarem as tintas em bisnaga, as crianças das cavernas já desenhavam seus bichos favoritos? Elas sopravam pó colorido através de ossos de animais e deixavam a marca de suas mãozinhas na rocha! No Brasil, o Parque da Serra da Capivara é como uma galeria aberta gigante com desenhos de mais de dezenas de milhares de anos!",
    emoji: "🦌",
    color: "from-amber-500 to-orange-700",
    gameTip: "Tente achar um carvão ou terra vermelha no quintal e desenhe em uma pedra lisa!"
  },
  {
    id: "h-renaissance",
    title: "Os Super Clássicos de Itália 🏛️",
    period: "Da Vinci e Michelangelo",
    summary: "Dois grandes gênios que inventavam robôs voadores e esculpiam estátuas incríveis !",
    story: "Leonardo da Vinci era tão curioso que passava horas observando o vôo dos mosquitos e das aves para tentar desenhar uma máquina voadora! Já Michelangelo ficava olhando blocos gigantes de pedra de mármore e dizia que os bonecos já moravam lá dentro, ele só precisava tirar as sobras com o cinzel!",
    emoji: "🦉",
    color: "from-amber-600 to-rose-700",
    gameTip: "Olhe para as nuvens no céu e tente achar o formato de bichos escondidos lá!"
  },
  {
    id: "h-modern-europe",
    title: "O Céu Gira e Dança ✨🌌",
    period: "Vincent van Gogh e Frida Kahlo",
    summary: "Artistas que usavam as pinceladas para pintar o vento, o brilho das estrelas e as próprias emoções!",
    story: "Van Gogh achava que as estrelas do céu deviam brilhar tão forte que criavam ondas e redemoinhos de luz! Ele pintava tudo bem rápido, usando pinceladas grossas parecidas com cobrinhas de tinta. Já a Frida Kahlo morava em uma casa azul vibrante no México e se pintava cercada por seus animaizinhos preferidos: macacos ruidosos e papagaios verdes!",
    emoji: "🌻",
    color: "from-blue-600 to-yellow-500",
    gameTip: "Pinte uma folha usando as cores que representam sua felicidade!"
  },
  {
    id: "h-brazilian-moderns",
    title: "Nosso Brasil Multicultural 🇧🇷🌳",
    period: "Tarsila do Amaral e Cândido Portinari",
    summary: "As cores do nosso país, as brincadeiras nas ruas e os monstros engraçados de nossa cultura!",
    story: "Tarsila do Amaral passava as férias na fazenda ouvindo histórias sobre assombrações e sacis. Quando cresceu, desenhou o 'Abaporu', um gigante de pé grande sob um sol radiante de laranja! Seu amigo Portinari adorava ver os meninos descalços jogando bola de meia na poeira vermelha e soltando pipas coloridas no infinito do céu!",
    emoji: " Kite 🪁",
    color: "from-green-500 to-yellow-600",
    gameTip: "Faça um desenho usando apenas guache verde, amarelo e azul, como a bandeira do Brasil!"
  },
  {
    id: "h-modern-indigenous",
    title: "A Arte Sagrada da Floresta 🏹🦜",
    period: "Daiara Tukano e Arte Indígena",
    summary: "As belas e tradicionais pinturas de linhas que protegem quem as usa e contam histórias da mata!",
    story: "A arte indígena não fica presa em museus; ela vive nas cestas de taquara, nos vasos de cerâmica e na pele das pessoas! Daiara Tukano é uma maravilhosa artista indígena contemporânea que pinta murais da altura de prédios inteiros, mostrando a força e a beleza dos cantos sagrados e dos animais protetores da Amazônia!",
    emoji: "🦜",
    color: "from-teal-500 to-green-700",
    gameTip: "Observe estampas de animais brasileiros e faça um padrão geométrico no seu caderno!"
  },
  {
    id: "h-women-power",
    title: "Palavras e Casas Coloridas 🏚️🏘️",
    period: "Carolina Maria de Jesus e Francina Ndimande",
    summary: "Mulheres fantásticas que usaram a escrita e a pintura para transformar o mundo!",
    story: "Carolina Maria de Jesus catava papéis e neles registrava um diário fantástico de resistência e sabedoria que conquistou livreiros do mundo todo! Já na África do Sul, Francina Ndimande pintava as paredes de sua comunidade usando penas de galinha, desenhando triângulos e listras super coloridas em fachadas gigantes!",
    emoji: "🏘️",
    color: "from-pink-500 to-purple-600",
    gameTip: "Pegue papéis velhos que iriam para o lixo e faça um pequeno livrinho de histórias!"
  }
];

export default function HistorySection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="max-w-4xl mx-auto pb-20 space-y-12">
      <div className="text-center md:text-left flex flex-col gap-2">
        <h1 className="text-4xl font-black text-gray-900 tracking-tight">Histórias Curtas da Arte 📚✨</h1>
        <p className="text-lg text-gray-500 font-bold">Viaje no tempo com lendas divertidas e descubra os segredos dos criadores!</p>
      </div>

      <div className="grid gap-6">
        {artHistoryStories.map((story) => {
          const isExpanded = expandedId === story.id;
          return (
            <motion.div
              key={story.id}
              layout
              className={`bg-white rounded-[32px] p-6 md:p-8 border-4 transition-all shadow-md overflow-hidden ${isExpanded ? "border-orange-300" : "border-yellow-50 hover:border-orange-100"}`}
            >
              <div 
                onClick={() => setExpandedId(isExpanded ? null : story.id)}
                className="flex items-center gap-6 cursor-pointer justify-between"
              >
                <div className="flex items-center gap-5">
                  <div className={`w-16 h-16 rounded-[20px] bg-linear-to-br ${story.color} flex items-center justify-center text-3xl text-white shadow-inner shrink-0`}>
                    {story.emoji}
                  </div>
                  <div>
                    <span className="text-xs font-black text-orange-500 uppercase tracking-widest">{story.period}</span>
                    <h3 className="text-2xl font-black text-gray-900 leading-tight">{story.title}</h3>
                  </div>
                </div>
                <button className="bg-orange-100 text-orange-600 px-4 py-2 rounded-xl font-black text-sm uppercase shrink-0">
                  {isExpanded ? "Fechar" : "Ler!"}
                </button>
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 pt-6 border-t-2 border-dashed border-yellow-100 space-y-6"
                  >
                    <p className="text-xl text-gray-700 font-bold leading-relaxed">
                      {story.story}
                    </p>

                    <div className="bg-orange-50 p-6 rounded-[24px] border-2 border-orange-100 space-y-2">
                      <span className="text-xs font-black bg-orange-200 text-orange-700 px-3 py-1 rounded-full uppercase tracking-wider">
                        Desafio no Quintal! 🏡
                      </span>
                      <p className="text-gray-800 font-bold leading-snug">
                        {story.gameTip}
                      </p>
                    </div>

                    <div className="flex justify-between items-center bg-yellow-50 p-4 rounded-xl text-sm font-bold text-gray-600">
                      <span className="flex items-center gap-2 text-orange-500 font-black">
                        <Heart className="w-5 h-5 fill-current text-red-500" /> Curiosidade Histórica
                      </span>
                      <span>1 Bíbimestre</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
