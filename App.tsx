
import React, { useState } from 'react';
import { SongParameters, GeneratedSong } from './types';
import InputSection from './components/InputSection';
import OutputDisplay from './components/OutputDisplay';
import { generateDevotionalSong } from './services/geminiService';

const App: React.FC = () => {
  const [params, setParams] = useState<SongParameters>({
    lyrical_topic: "The power of the third eye opening amidst cosmic chaos.",
    deity: "Shiva",
    language: "Sanskrit & Hindi Mix",
    music_genre: "Psy-Trance",
    mood_atmosphere: "Aggressive Tandav",
    tempo_bpm: "138 BPM",
    vocal_gender: "Male Heavy",
    vocal_texture: "Deep with Granular Reverb",
    primary_instruments: ["Electric Sitar", "Distorted Guitar", "Bansuri"],
    percussion_type: "Damru & Shankh Beats",
    sfx_ambience: "Cosmic Winds & Fire Crackle",
    repeating_hook: "Om Namah Shivaya",
    song_structure: "Verse-Chorus-Drop-Outro",
    lyrical_theme_focus: "Destruction for Rebirth",
    time_of_day: "Midnight",
    artist_vibe: "Cinematic Hansraj Style",
    energy_level: 9,
    instrumental_intro: "Long Atmosphere Build",
    chorus_density: "Solo with Huge Hall Reverb",
    mixing_style: "8D Audio",
    ending_style: "Big Crash",
    special_instructions: "Make the transition to the drop extremely visceral."
  });

  const [isLoading, setIsLoading] = useState(false);
  const [song, setSong] = useState<GeneratedSong | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateDevotionalSong(params);
      setSong(result);
    } catch (err) {
      console.error(err);
      setError("Failed to channel the divine frequency. Check your connectivity or API key.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-mystic selection:bg-amber-500/30">
      <nav className="border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center bg-black/20 sticky top-0 z-50 backdrop-blur-md">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-amber-600 to-orange-400 rounded-full flex items-center justify-center text-white shadow-lg">
            <i className="fas fa-om text-xl"></i>
          </div>
          <span className="text-xl font-cinzel font-bold tracking-widest accent-gradient hidden sm:inline">DIVINITY STUDIO</span>
        </div>
        <div className="flex items-center space-x-6 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-amber-400 transition-colors">Temple</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Library</a>
            <button className="bg-amber-600/10 border border-amber-600/20 text-amber-500 px-4 py-2 rounded-full hover:bg-amber-600/20 transition-all">
                Studio V2
            </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
          {/* Left Column: Input (All 20 inputs) */}
          <div className="xl:col-span-5 space-y-6">
            <div className="space-y-2 mb-8">
              <h1 className="text-3xl font-cinzel font-bold text-white">Song Architect</h1>
              <p className="text-gray-400 font-lora">Configure all 20 sacred parameters for your composition.</p>
            </div>
            
            <InputSection 
              params={params} 
              setParams={setParams} 
              onGenerate={handleGenerate} 
              isLoading={isLoading} 
            />

            {error && (
              <div className="p-4 bg-red-900/20 border border-red-500/50 rounded-xl text-red-200 text-sm flex items-center">
                <i className="fas fa-exclamation-circle mr-2"></i>
                {error}
              </div>
            )}
          </div>

          {/* Right Column: Results */}
          <div className="xl:col-span-7 min-h-[600px]">
            {isLoading ? (
               <div className="h-full flex flex-col items-center justify-center text-center p-12 glass-panel rounded-2xl">
                 <div className="relative mb-8">
                    <div className="w-24 h-24 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
                    <i className="fas fa-om absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl text-amber-500 animate-pulse"></i>
                 </div>
                 <h3 className="text-2xl font-cinzel accent-gradient animate-pulse">Assembling Sacred Resonance</h3>
                 <p className="text-gray-500 font-lora mt-2">Harmonizing 20+ parameters into a singular divine vision...</p>
               </div>
            ) : (
              <OutputDisplay song={song} />
            )}
          </div>
        </div>
      </main>

      <footer className="mt-12 py-12 border-t border-white/5 text-center text-gray-500 text-sm">
        <p className="font-cinzel tracking-widest">&copy; 2024 DIVINITY STUDIO AI. ALL SACRED RIGHTS RESERVED.</p>
        <p className="mt-2 opacity-50">Advanced multi-parameter devotional synthesis.</p>
      </footer>

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(245, 158, 11, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(245, 158, 11, 0.4);
        }
      `}</style>
    </div>
  );
};

export default App;
