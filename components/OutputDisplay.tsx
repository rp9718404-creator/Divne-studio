
import React from 'react';
import { GeneratedSong } from '../types';

interface OutputDisplayProps {
  song: GeneratedSong | null;
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({ song }) => {
  if (!song) return (
    <div className="h-full flex flex-col items-center justify-center text-center p-12 glass-panel rounded-2xl border-dashed border-2 border-white/5">
      <i className="fas fa-music text-5xl text-white/10 mb-4"></i>
      <p className="text-gray-500 font-lora italic">The silence awaits your invocation...</p>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="text-center space-y-2">
        <h1 className="text-4xl md:text-5xl font-cinzel accent-gradient">{song.title}</h1>
        <div className="h-0.5 w-32 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto"></div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Lyrics Section */}
        <div className="glass-panel p-6 rounded-2xl shadow-xl">
          <h3 className="text-xl font-cinzel text-amber-400 mb-6 flex items-center">
            <i className="fas fa-scroll mr-3"></i> Sacred Verses
          </h3>
          <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            {song.lyrics.map((lyric, idx) => (
              <div key={idx} className="space-y-2">
                <span className="text-[10px] uppercase tracking-[0.2em] text-amber-500/60 font-bold">{lyric.section}</span>
                <p className="whitespace-pre-line text-lg font-lora leading-relaxed text-gray-200 pl-4 border-l border-amber-500/20 italic">
                  {lyric.content}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Concept */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl shadow-xl bg-amber-950/5">
            <h3 className="text-xl font-cinzel text-amber-400 mb-4 flex items-center">
              <i className="fas fa-sliders-h mr-3"></i> Audio Architecture
            </h3>
            <div className="space-y-4 text-sm text-gray-300">
              <div>
                <h4 className="font-bold text-white mb-1">Production Ethos</h4>
                <p>{song.audio_concept.production_notes}</p>
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Layering & Textures</h4>
                <p>{song.audio_concept.instrumentation_detail}</p>
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Vocal Direction</h4>
                <p>{song.audio_concept.vocal_delivery_guide}</p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl shadow-xl bg-blue-950/5">
            <h3 className="text-xl font-cinzel text-blue-400 mb-4 flex items-center">
              <i className="fas fa-eye mr-3"></i> Visual Aura
            </h3>
            <p className="text-sm text-gray-300 italic mb-4">"Imagine the atmosphere of this composition..."</p>
            <p className="text-sm bg-black/40 p-4 rounded-lg border border-white/5 leading-relaxed">
              {song.visual_prompt}
            </p>
            <div className="mt-4 flex space-x-2">
                <button className="text-xs bg-white/5 hover:bg-white/10 px-3 py-1 rounded transition-colors" onClick={() => navigator.clipboard.writeText(song.visual_prompt)}>
                    <i className="far fa-copy mr-1"></i> Copy Prompt
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutputDisplay;
