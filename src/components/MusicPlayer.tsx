import { useState, useCallback } from 'react';
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent } from '@dnd-kit/core';
import { LogOut } from 'lucide-react';
import { useSpotify, SpotifyPlaylist } from '@/hooks/useSpotify';
import { TapeShelf } from './TapeShelf';
import { CassettePlayer } from './CassettePlayer';
import { CassetteTape } from './CassetteTape';

interface MusicPlayerProps {
  onLogout: () => void;
}

export const MusicPlayer = ({ onLogout }: MusicPlayerProps) => {
  const {
    playlists,
    playerState,
    isReady,
    playPlaylist,
    togglePlay,
    nextTrack,
    previousTrack,
    seek,
  } = useSpotify();

  const [currentPlaylist, setCurrentPlaylist] = useState<SpotifyPlaylist | null>(null);
  const [isInserting, setIsInserting] = useState(false);
  const [activeDragPlaylist, setActiveDragPlaylist] = useState<SpotifyPlaylist | null>(null);

  const handleDragStart = (event: DragStartEvent) => {
    const playlist = event.active.data.current?.playlist as SpotifyPlaylist;
    setActiveDragPlaylist(playlist);
  };

  const handleDragEnd = useCallback(async (event: DragEndEvent) => {
    setActiveDragPlaylist(null);
    
    if (event.over?.id === 'player' && event.active.data.current?.playlist) {
      const playlist = event.active.data.current.playlist as SpotifyPlaylist;
      
      // Start insertion animation
      setIsInserting(true);
      
      // Wait for animation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setCurrentPlaylist(playlist);
      setIsInserting(false);
      
      // Play the playlist
      if (isReady) {
        playPlaylist(playlist.id);
      }
    }
  }, [isReady, playPlaylist]);

  return (
    <div className="min-h-screen crt-scanlines crt-subtle crt-flicker relative overflow-hidden">
      {/* Background effects */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--neon-cyan) / 0.2) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--neon-cyan) / 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      
      {/* Gradient orbs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-neon-pink/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-neon-cyan/10 rounded-full blur-[150px]" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between p-6 border-b border-border/20">
        <div className="flex items-center gap-4">
          <h1 className="font-pixel text-xl text-neon-pink text-glow-pink">RETRO PLAYER</h1>
          {!isReady && (
            <span className="font-retro text-sm text-muted-foreground animate-pulse">
              Connecting to Spotify...
            </span>
          )}
        </div>
        
        <button
          onClick={onLogout}
          className="flex items-center gap-2 px-4 py-2 font-retro text-lg text-muted-foreground
                   hover:text-neon-pink transition-colors duration-200"
        >
          <LogOut className="w-4 h-4" />
          LOGOUT
        </button>
      </header>

      {/* Main content */}
      <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <main className="relative z-10 container mx-auto px-6 py-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Cassette Player */}
            <div className="order-1 lg:order-2">
              <CassettePlayer
                playerState={playerState}
                currentPlaylist={currentPlaylist}
                isInserting={isInserting}
                onTogglePlay={togglePlay}
                onNext={nextTrack}
                onPrevious={previousTrack}
                onSeek={seek}
              />
            </div>

            {/* Tape Shelf */}
            <div className="order-2 lg:order-1">
              <TapeShelf 
                playlists={playlists} 
                selectedPlaylistId={currentPlaylist?.id}
              />
            </div>
          </div>
        </main>

        {/* Drag overlay */}
        <DragOverlay>
          {activeDragPlaylist && (
            <div className="opacity-80">
              <CassetteTape 
                playlist={activeDragPlaylist} 
                index={playlists.findIndex(p => p.id === activeDragPlaylist.id)}
              />
            </div>
          )}
        </DragOverlay>
      </DndContext>

      {/* Footer */}
      <footer className="absolute bottom-0 left-0 right-0 p-4 text-center border-t border-border/20">
        <p className="font-retro text-sm text-muted-foreground">
          ▸ DRAG TAPES TO PLAYER ▸ USE CONTROLS TO NAVIGATE ▸
        </p>
      </footer>
    </div>
  );
};
