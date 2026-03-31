import React, { useEffect, useState } from 'react';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return p + Math.floor(Math.random() * 15) + 5;
      });
    }, 150);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-[#050505] z-50 flex flex-col items-center justify-center font-mono">
      <div className="text-4xl mb-8 neon-text-cyan glitch-text" data-text="BOOTING_SYSTEM">BOOTING_SYSTEM</div>
      <div className="w-64 h-4 border border-magenta-500 p-1">
        <div 
          className="h-full bg-magenta-500 shadow-[0_0_10px_#ff00ff] transition-all duration-100"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <div className="mt-4 text-cyan-400">
        {progress < 100 ? `LOADING_MODULES... ${Math.min(progress, 100)}%` : 'SYSTEM_READY'}
      </div>
    </div>
  );
}
