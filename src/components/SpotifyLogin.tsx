import { Music } from 'lucide-react';

interface SpotifyLoginProps {
  onLogin: () => void;
}

export const SpotifyLogin = ({ onLogin }: SpotifyLoginProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center crt-scanlines crt-subtle crt-flicker relative overflow-hidden">
      {/* Background grid */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--neon-cyan) / 0.3) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--neon-cyan) / 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
      
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-pink/20 rounded-full blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-cyan/20 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
      
      {/* Main content */}
      <div className="relative z-10 text-center">
        {/* TV Frame */}
        <div className="tv-3d bg-gradient-to-b from-zinc-700 to-zinc-900 p-8 rounded-lg border-4 border-zinc-600">
          {/* Screen bezel */}
          <div className="bg-crt-black p-6 rounded border-8 border-zinc-800 crt-scanlines crt-harsh">
            {/* Screen content */}
            <div className="bg-crt-dark p-8 rounded-sm min-w-[400px]">
              {/* Logo */}
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <Music className="w-24 h-24 text-neon-pink animate-pulse-glow" />
                  <div className="absolute inset-0 w-24 h-24 bg-neon-pink/30 blur-xl rounded-full" />
                </div>
              </div>
              
              {/* Title */}
              <h1 className="font-pixel text-2xl text-neon-cyan text-glow-cyan mb-4 tracking-wider">
                RETRO
              </h1>
              <h2 className="font-pixel text-lg text-neon-pink text-glow-pink mb-8">
                CASSETTE PLAYER
              </h2>
              
              {/* Subtitle */}
              <p className="font-retro text-2xl text-foreground/80 mb-12">
                Connect your Spotify to begin
              </p>
              
              {/* Login button */}
              <button
                onClick={onLogin}
                className="retro-button group"
              >
                <span className="relative z-10 flex items-center gap-3">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                  </svg>
                  LOGIN WITH SPOTIFY
                </span>
              </button>
              
              {/* Decorative elements */}
              <div className="mt-12 flex justify-center gap-4">
                <div className="w-3 h-3 rounded-full bg-neon-pink animate-pulse" />
                <div className="w-3 h-3 rounded-full bg-neon-cyan animate-pulse" style={{ animationDelay: '0.3s' }} />
                <div className="w-3 h-3 rounded-full bg-neon-purple animate-pulse" style={{ animationDelay: '0.6s' }} />
              </div>
            </div>
          </div>
          
          {/* TV controls */}
          <div className="flex justify-center gap-6 mt-4">
            <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-zinc-600 shadow-inner" />
            <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-zinc-600 shadow-inner" />
          </div>
        </div>
        
        {/* TV stand */}
        <div className="flex justify-center">
          <div className="w-48 h-4 bg-gradient-to-b from-zinc-700 to-zinc-800 rounded-b-lg" />
        </div>
      </div>
    </div>
  );
};
