import { useDroppable } from '@dnd-kit/core';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { PlayerState, SpotifyPlaylist } from '@/hooks/useSpotify';
import { useState, useEffect } from 'react';

interface CassettePlayerProps {
  playerState: PlayerState;
  currentPlaylist: SpotifyPlaylist | null;
  isInserting: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onSeek: (position: number) => void;
}

export const CassettePlayer = ({
  playerState,
  currentPlaylist,
  isInserting,
  onTogglePlay,
  onNext,
  onPrevious,
  onSeek,
}: CassettePlayerProps) => {
  const { setNodeRef, isOver } = useDroppable({ id: 'player' });
  const [displayPosition, setDisplayPosition] = useState(0);

  // Update position display
  useEffect(() => {
    if (!playerState.isPlaying) {
      setDisplayPosition(playerState.position);
      return;
    }

    const interval = setInterval(() => {
      setDisplayPosition((prev) => Math.min(prev + 1000, playerState.duration));
    }, 1000);

    return () => clearInterval(interval);
  }, [playerState.isPlaying, playerState.position, playerState.duration]);

  useEffect(() => {
    setDisplayPosition(playerState.position);
  }, [playerState.position]);

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercent = playerState.duration > 0 
    ? (displayPosition / playerState.duration) * 100 
    : 0;

  return (
    <div className="relative">
      {/* TV Frame */}
      <div className="tv-3d bg-gradient-to-b from-zinc-600 to-zinc-800 p-6 rounded-xl border-4 border-zinc-500">
        {/* Screen bezel */}
        <div 
          ref={setNodeRef}
          className={`
            relative bg-crt-black p-4 rounded-lg border-8 border-zinc-700 
            crt-scanlines crt-harsh overflow-hidden
            transition-all duration-300
            ${isOver ? 'box-glow-pink scale-[1.02]' : ''}
          `}
        >
          {/* Screen content */}
          <div className="bg-crt-dark rounded min-h-[300px] relative">
            {/* CRT curvature effect */}
            <div className="absolute inset-0 rounded pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at center, transparent 0%, hsl(var(--crt-black) / 0.3) 100%)',
              }}
            />

            {/* No tape inserted state */}
            {!currentPlaylist && !isInserting && (
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className={`
                  w-48 h-8 rounded bg-black/50 border-2 border-dashed 
                  ${isOver ? 'border-neon-pink animate-pulse' : 'border-zinc-600'}
                  flex items-center justify-center
                `}>
                  <span className="font-pixel text-xs text-muted-foreground">
                    INSERT TAPE
                  </span>
                </div>
                <p className="mt-4 font-retro text-lg text-muted-foreground animate-pulse">
                  Drag a tape here to play
                </p>
              </div>
            )}

            {/* Tape inserting animation */}
            {isInserting && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="animate-tape-insert">
                  <div className="w-44 h-28 rounded-lg bg-gradient-to-br from-zinc-700 to-zinc-900 border border-white/10" />
                </div>
                <p className="absolute bottom-8 font-pixel text-sm text-neon-cyan text-glow-cyan animate-pulse">
                  LOADING...
                </p>
              </div>
            )}

            {/* Playing state */}
            {currentPlaylist && !isInserting && (
              <div className="p-6 h-full flex flex-col">
                {/* Now playing header */}
                <div className="text-center mb-4">
                  <p className="font-pixel text-xs text-neon-pink text-glow-pink mb-1">NOW PLAYING</p>
                  <p className="font-pixel text-sm text-neon-cyan truncate">{currentPlaylist.name.toUpperCase()}</p>
                </div>

                {/* Tape deck visualization */}
                <div className="flex-1 flex items-center justify-center">
                  <div className="relative w-64 h-20 bg-black/60 rounded-lg border border-zinc-600 flex items-center justify-center gap-16 p-4">
                    {/* Left reel */}
                    <div className={`
                      w-14 h-14 rounded-full bg-zinc-800 border-4 border-zinc-600
                      flex items-center justify-center
                      ${playerState.isPlaying ? 'animate-tape-spin' : ''}
                    `}>
                      <div className="w-8 h-8 rounded-full bg-tape-brown border-2 border-zinc-500">
                        <div className="w-full h-full rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-zinc-400" />
                        </div>
                      </div>
                    </div>

                    {/* Tape path */}
                    <div className="absolute left-[72px] right-[72px] top-1/2 -translate-y-1/2 h-1 bg-tape-brown/50" />

                    {/* Right reel */}
                    <div className={`
                      w-14 h-14 rounded-full bg-zinc-800 border-4 border-zinc-600
                      flex items-center justify-center
                      ${playerState.isPlaying ? 'animate-tape-spin' : ''}
                    `}
                      style={{ animationDirection: 'reverse' }}
                    >
                      <div className="w-8 h-8 rounded-full bg-tape-brown border-2 border-zinc-500">
                        <div className="w-full h-full rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-zinc-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Track info */}
                {playerState.currentTrack && (
                  <div className="text-center my-4">
                    <p className="font-retro text-2xl text-foreground truncate">
                      {playerState.currentTrack.name}
                    </p>
                    <p className="font-retro text-lg text-muted-foreground truncate">
                      {playerState.currentTrack.artists.map(a => a.name).join(', ')}
                    </p>
                  </div>
                )}

                {/* Progress bar */}
                <div className="mb-4">
                  <div 
                    className="relative h-2 bg-zinc-800 rounded-full cursor-pointer overflow-hidden"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const percent = (e.clientX - rect.left) / rect.width;
                      onSeek(percent * playerState.duration);
                    }}
                  >
                    <div 
                      className="absolute left-0 top-0 h-full bg-gradient-to-r from-neon-pink to-neon-cyan progress-glow transition-all duration-100"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-1 font-retro text-sm text-muted-foreground">
                    <span>{formatTime(displayPosition)}</span>
                    <span>{formatTime(playerState.duration)}</span>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center gap-6">
                  <button
                    onClick={onPrevious}
                    className="w-12 h-12 rounded-full bg-zinc-800 border-2 border-zinc-600 flex items-center justify-center
                             hover:border-neon-cyan hover:box-glow-cyan transition-all duration-200"
                  >
                    <SkipBack className="w-5 h-5 text-foreground" />
                  </button>
                  
                  <button
                    onClick={onTogglePlay}
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-neon-pink to-pink-700 border-2 border-neon-pink
                             flex items-center justify-center box-glow-pink
                             hover:scale-105 transition-all duration-200"
                  >
                    {playerState.isPlaying ? (
                      <Pause className="w-7 h-7 text-white" />
                    ) : (
                      <Play className="w-7 h-7 text-white ml-1" />
                    )}
                  </button>
                  
                  <button
                    onClick={onNext}
                    className="w-12 h-12 rounded-full bg-zinc-800 border-2 border-zinc-600 flex items-center justify-center
                             hover:border-neon-cyan hover:box-glow-cyan transition-all duration-200"
                  >
                    <SkipForward className="w-5 h-5 text-foreground" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* TV Controls */}
        <div className="flex items-center justify-between mt-4 px-4">
          {/* Channel/Volume knobs */}
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-zinc-900 border-2 border-zinc-600 shadow-inner flex items-center justify-center">
              <div className="w-1 h-3 bg-zinc-500 rounded" />
            </div>
            <div className="w-10 h-10 rounded-full bg-zinc-900 border-2 border-zinc-600 shadow-inner flex items-center justify-center">
              <div className="w-1 h-3 bg-zinc-500 rounded" />
            </div>
          </div>

          {/* Brand badge */}
          <div className="px-4 py-1 bg-zinc-700 rounded">
            <span className="font-pixel text-xs text-zinc-400">RETRO-2000</span>
          </div>

          {/* Power LED */}
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${currentPlaylist ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-red-900'}`} />
            <span className="font-retro text-xs text-zinc-500">POWER</span>
          </div>
        </div>
      </div>

      {/* TV Stand */}
      <div className="flex justify-center">
        <div className="w-32 h-3 bg-gradient-to-b from-zinc-600 to-zinc-700 rounded-b-lg" />
      </div>
      <div className="flex justify-center gap-24 -mt-1">
        <div className="w-4 h-8 bg-zinc-700 rounded-b" />
        <div className="w-4 h-8 bg-zinc-700 rounded-b" />
      </div>
    </div>
  );
};
