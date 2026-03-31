/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import LoadingScreen from './components/LoadingScreen';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans crt-flicker relative overflow-hidden flex flex-col items-center justify-center p-4">
      <div className="scanlines" />
      
      {/* Background animated gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyan-900/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-magenta-900/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />

      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <div className="relative z-10 w-full max-w-4xl flex flex-col items-center gap-8 animate-in fade-in duration-1000">
          <header className="text-center mb-4">
            <h1 className="text-5xl md:text-6xl font-bold font-mono glitch-text neon-text-cyan uppercase tracking-tighter" data-text="NEON_SERPENT">
              NEON_SERPENT
            </h1>
            <p className="text-magenta-500 mt-2 font-mono tracking-widest text-sm">PROTOCOL_v1.0.4</p>
          </header>

          <main className="w-full flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
            <div className="flex-1 w-full flex justify-center">
              <SnakeGame />
            </div>
            <div className="w-full lg:w-96 flex flex-col gap-4">
              <MusicPlayer />
              
              <div className="glass-panel p-4 font-mono text-xs text-cyan-400/70 mt-4">
                <h3 className="text-magenta-500 mb-2 uppercase">&gt;&gt; MANUAL_OVERRIDE</h3>
                <ul className="space-y-1">
                  <li>[↑][↓][←][→] : NAVIGATE_GRID</li>
                  <li>[SPACE] : PAUSE_EXECUTION</li>
                  <li>[ENTER] : REBOOT_SYSTEM</li>
                </ul>
              </div>
            </div>
          </main>
        </div>
      )}
    </div>
  );
}
