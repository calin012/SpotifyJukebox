import { SpotifyPlaylist } from '@/hooks/useSpotify';
import { CassetteTape } from './CassetteTape';

interface TapeShelfProps {
  playlists: SpotifyPlaylist[];
  selectedPlaylistId?: string;
}

export const TapeShelf = ({ playlists, selectedPlaylistId }: TapeShelfProps) => {
  return (
    <div className="relative">
      {/* Shelf label */}
      <div className="mb-4 flex items-center gap-4">
        <h3 className="font-pixel text-sm text-neon-cyan text-glow-cyan">YOUR TAPES</h3>
        <div className="flex-1 h-px bg-gradient-to-r from-neon-cyan/50 to-transparent" />
      </div>
      
      {/* Wooden shelf */}
      <div className="relative">
        {/* Shelf top surface */}
        <div className="relative bg-gradient-to-b from-amber-900/80 to-amber-950/80 rounded-t-lg p-4 pb-6 border-t-2 border-amber-700/50">
          {/* Tapes container with horizontal scroll */}
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-neon-pink/30 scrollbar-track-transparent">
            {playlists.length === 0 ? (
              <div className="flex-1 flex items-center justify-center py-8">
                <p className="font-retro text-xl text-muted-foreground">No playlists found...</p>
              </div>
            ) : (
              playlists.map((playlist, index) => (
                <div key={playlist.id} className="flex-shrink-0">
                  <CassetteTape 
                    playlist={playlist} 
                    index={index}
                    isSelected={playlist.id === selectedPlaylistId}
                  />
                </div>
              ))
            )}
          </div>
        </div>
        
        {/* Shelf edge (3D effect) */}
        <div className="h-4 bg-gradient-to-b from-amber-800 to-amber-950 rounded-b-lg border-b-4 border-amber-950/80 shadow-lg" />
        
        {/* Shelf shadow */}
        <div className="absolute -bottom-4 left-4 right-4 h-4 bg-black/40 blur-md rounded-full" />
      </div>
      
      {/* Instructions */}
      <p className="mt-6 font-retro text-lg text-muted-foreground text-center animate-pulse">
        ↑ DRAG A TAPE TO THE PLAYER ↑
      </p>
    </div>
  );
};
