
import React, { useState } from 'react';
import { SongParameters } from '../types';

interface InputSectionProps {
  params: SongParameters;
  setParams: React.Dispatch<React.SetStateAction<SongParameters>>;
  onGenerate: () => void;
  isLoading: boolean;
}

const GENRES = [
  "Psy-Trance", "Classical Bhajan", "Lo-Fi", "Cinematic Orchestral", "Vedic Chant", "Indie Folk", 
  "Deep House", "Progressive Rock", "Traditional Folk", "Ambient", "Ethno-Techno", "Sufi Rock",
  "Classical Carnatic", "Classical Hindustani", "Heavy Metal", "Trap", "Chillstep", "Ghazal",
  "Kirtan Fusion", "Downtempo", "Melodic Techno", "Drum & Bass", "New Age", "World Beat",
  "Vocal Trance", "Future Bass", "Synthwave", "Cyberpunk", "Tribal Percussion", "Jazz Fusion",
  "Orchestral Hybrid", "Piano Solo", "Acoustic Pop", "Reggae", "Dubstep", "Hardstyle",
  "Psy-Ambient", "Zen Meditation", "Dark Forest Psy", "Uplifting Trance", "Space Ambient",
  "Indian Classical Fusion", "Qawwali Fusion", "Post-Rock", "Cinematic Epic", "Dark Techno",
  "Liquid DnB", "Industrial", "Experimental", "Avant-Garde"
];

const MANTRAS = [
  "Om Namah Shivaya", "Hare Krishna Hare Rama", "Om Mani Padme Hum", "Gayatri Mantra", 
  "Maha Mrityunjaya Mantra", "Om Gam Ganapataye Namaha", "Shree Ram Jai Ram", 
  "Om Namo Bhagavate Vasudevaya", "Jai Mata Di", "Om Namo Narayanaya", "Durga Mantra",
  "Saraswati Vandana", "Hanuman Chalisa Hook", "Lokah Samastah Sukhino Bhavantu",
  "Om Dum Durgayei Namaha", "Om Aim Hreem Kleem", "Govinda Bolo Hari", "Radhe Radhe",
  "Jai Bajrangbali", "Har Har Gange", "Om Shanti Shanti Shanti", "Vande Mataram",
  "Allah Hu", "Sat Nam", "Waheguru Hook", "Om Sarve Bhavantu Sukhinah", "Buddham Saranam Gachami",
  "Shiva Tandav Stotram Hook", "Achyutam Keshavan", "Damodarastakam Hook", "Jai Ambe Gauri",
  "Bhole Nath Hook", "Shambhoo Hook", "Namo Namo Ji Shankara", "Gajananam Hook",
  "Jai Ganesh Deva", "Mahishasura Mardini Hook", "Kalabhairava Ashtakam Hook", "Shreem Brzee",
  "Kleem Mantra", "Hreem Mantra", "So Hum", "Aham Brahmasmi", "Tat Tvam Asi",
  "Nirvana Shatakam Hook", "Guru Brahma Guru Vishnu", "Om Purnamadah", "Asato Ma Sadgamaya",
  "Custom (Enter Below)"
];

const INSTRUMENTS = [
  "Sitar", "Sarod", "Bansuri", "Shehnai", "Harmonium", "Veena", "Santoor", "Violin", "Cello", "Electric Guitar",
  "Acoustic Guitar", "Piano", "Synthesizer", "Ektara", "Dilruba", "Esraj", "Sarangi", "Tanpura", "Oud", "Bouzouki",
  "Flute (Western)", "Clarinet", "Oboe", "Trumpet", "Saxophone", "Mandolin", "Ukelele", "Harp", "Pipe Organ",
  "Didgeridoo", "Hang Drum", "Tuned Percussion", "Kalimba", "Marimba", "Hammered Dulcimer", "Zither", "Koto", "Pipa",
  "Erhu", "Bamboo Flute", "Whistle", "Voice Pads", "Glitch Synths", "Wobble Bass", "Sub Bass", "808 Lead", "Moog Synth",
  "Acid Lead", "Pad Textures", "Orchestral Strings", "Brass Section", "Epic Horns", "Celtic Fiddle", "Bagpipes",
  "Accordion", "Melodica", "Bulbul Tarang", "Swarmandal", "Ravanahatha", "Mohan Veena", "Guzheng", "Shamisen",
  "Sitar (Electric)", "Fretless Bass", "Upright Bass", "Slide Guitar", "Wah Guitar", "Distorted Guitar",
  "Cinematic Braams", "Crystal Bowls", "Tibetan Bowls", "Gongs", "Wind Chimes", "Etheric Bells", "Celesta",
  "Rhodes", "Wurlitzer", "Vox Humana", "Choir (Male)", "Choir (Female)", "Gregorian Chant Pads", "Throat Singing Textures",
  "Waterphone", "Theremin", "Analog Strings", "FM Synths", "Granular Textures", "Vinyl Crackle", "Lo-fi Keys",
  "Tape Saturation Textures", "Modular Synth Patches", "Bitcrushed Lead", "Shimmer Reverb Tail", "Nadaswaram",
  "Shruti Box", "Gottuvadhyam", "Morsing", "Jaltarang"
];

const InputSection: React.FC<InputSectionProps> = ({ params, setParams, onGenerate, isLoading }) => {
  const [activeTab, setActiveTab] = useState<'intent' | 'sonic' | 'production'>('intent');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setParams(prev => ({ ...prev, [name]: name === 'energy_level' ? parseInt(value) : value }));
  };

  const toggleInstrument = (inst: string) => {
    setParams(prev => ({
      ...prev,
      primary_instruments: prev.primary_instruments.includes(inst)
        ? prev.primary_instruments.filter(i => i !== inst)
        : [...prev.primary_instruments, inst]
    }));
  };

  const TabButton = ({ id, label, icon }: { id: typeof activeTab, label: string, icon: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex-1 py-3 px-2 text-xs font-cinzel tracking-wider transition-all border-b-2 flex flex-col items-center space-y-1 ${
        activeTab === id ? "border-amber-500 text-amber-500 bg-white/5" : "border-transparent text-gray-500 hover:text-gray-300"
      }`}
    >
      <i className={`fas ${icon}`}></i>
      <span>{label}</span>
    </button>
  );

  return (
    <div className="glass-panel rounded-2xl overflow-hidden flex flex-col h-[700px]">
      <div className="flex bg-black/40">
        <TabButton id="intent" label="Sacred Intent" icon="fa-scroll" />
        <TabButton id="sonic" label="Sonic Body" icon="fa-wave-square" />
        <TabButton id="production" label="Final Aura" icon="fa-sliders-h" />
      </div>

      <div className="flex-1 overflow-y-auto p-6 custom-scrollbar space-y-6">
        {activeTab === 'intent' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase">1. Lyrical Topic / Lines</label>
              <textarea 
                name="lyrical_topic" 
                rows={3}
                placeholder="Paste some lyrics or describe the story/concept..."
                value={params.lyrical_topic}
                onChange={handleChange}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-amber-500 outline-none resize-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">2. Deity</label>
                <input name="deity" type="text" value={params.deity} onChange={handleChange} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">3. Language</label>
                <input name="language" type="text" value={params.language} onChange={handleChange} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase">12. Mantra Hook (50+ Options)</label>
              <select name="repeating_hook" value={params.repeating_hook} onChange={handleChange} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none">
                {MANTRAS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
              {params.repeating_hook === "Custom (Enter Below)" && (
                <input 
                  type="text" 
                  placeholder="Type your custom mantra..." 
                  className="mt-2 w-full bg-black/40 border border-amber-500/30 rounded-lg px-3 py-2 text-sm outline-none"
                  onChange={(e) => setParams(p => ({...p, repeating_hook: e.target.value}))}
                />
              )}
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase">14. Lyrical Theme Focus</label>
              <input name="lyrical_theme_focus" type="text" placeholder="Surrender, Victory, Morning Prayer..." value={params.lyrical_theme_focus} onChange={handleChange} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
            </div>
          </div>
        )}

        {activeTab === 'sonic' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase">4. Music Genre (50 Options)</label>
              <select name="music_genre" value={params.music_genre} onChange={handleChange} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none">
                {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">5. Mood</label>
                <input name="mood_atmosphere" type="text" value={params.mood_atmosphere} onChange={handleChange} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">6. Tempo (BPM)</label>
                <input name="tempo_bpm" type="text" value={params.tempo_bpm} onChange={handleChange} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase">9. Lead Instruments (Multi-Select: 100)</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-40 overflow-y-auto p-2 bg-black/20 rounded-lg border border-white/5 custom-scrollbar">
                {INSTRUMENTS.map(inst => (
                  <button
                    key={inst}
                    onClick={() => toggleInstrument(inst)}
                    className={`text-[10px] px-2 py-1 rounded border transition-all ${
                      params.primary_instruments.includes(inst) 
                      ? "bg-amber-500/20 border-amber-500 text-amber-400" 
                      : "bg-white/5 border-transparent text-gray-500 hover:bg-white/10"
                    }`}
                  >
                    {inst}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase">10. Percussion Type</label>
              <select name="percussion_type" value={params.percussion_type} onChange={handleChange} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none">
                <option>Tabla & Dholak</option>
                <option>Damru & Shankh Beats</option>
                <option>808 Trap Beats</option>
                <option>Electronic 4/4 Kick</option>
                <option>Mridangam & Ghatam</option>
                <option>Drums & Cinematic Toms</option>
                <option>Orchestral Timpani</option>
                <option>Minimal Shakers & Bells</option>
              </select>
            </div>
          </div>
        )}

        {activeTab === 'production' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">7. Vocal Gender</label>
                <select name="vocal_gender" value={params.vocal_gender} onChange={handleChange} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none">
                  <option>Male Heavy</option>
                  <option>Male Soft</option>
                  <option>Female Power</option>
                  <option>Female Soft</option>
                  <option>Monk Chant</option>
                  <option>Group Choir</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">17. Energy (1-10)</label>
                <input name="energy_level" type="range" min="1" max="10" value={params.energy_level} onChange={handleChange} className="w-full accent-amber-500" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">19. Mixing Style</label>
                <select name="mixing_style" value={params.mixing_style} onChange={handleChange} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none">
                  <option>Bass Boosted</option>
                  <option>8D Audio</option>
                  <option>Acoustic / Raw</option>
                  <option>Wall of Sound</option>
                  <option>Lo-fi Crushed</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">20. Ending Style</label>
                <select name="ending_style" value={params.ending_style} onChange={handleChange} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none">
                  <option>Fade Out</option>
                  <option>Big Crash</option>
                  <option>Om Chant</option>
                  <option>Sudden Silence</option>
                </select>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase">Special Instructions</label>
              <input name="special_instructions" type="text" placeholder="Add specific details like 'use heavy delay' or 'whisper intro'..." value={params.special_instructions} onChange={handleChange} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-black/20 border-t border-white/5">
        <button
          onClick={onGenerate}
          disabled={isLoading}
          className={`w-full py-4 rounded-xl font-cinzel text-lg tracking-widest transition-all duration-300 shadow-2xl ${
            isLoading 
            ? "bg-gray-800 cursor-not-allowed text-gray-500" 
            : "bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 shadow-orange-900/20 active:scale-[0.98]"
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center space-x-2">
              <i className="fas fa-om fa-spin text-xl"></i>
              <span>ARCHITECTING FREQUENCY...</span>
            </span>
          ) : "COMMENCE INVOCATION"}
        </button>
      </div>
    </div>
  );
};

export default InputSection;
