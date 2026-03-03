import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { SpotifyPlaylist } from '@/hooks/useSpotify';

interface CassetteTapeProps {
  playlist: SpotifyPlaylist;
  index: number;
  isSelected?: boolean;
}

// Color variations for tapes
const TAPE_COLORS = [
  { body: 'from-rose-900 to-rose-950', label: 'bg-rose-200', accent: 'bg-rose-400' },
  { body: 'from-amber-800 to-amber-950', label: 'bg-amber-100', accent: 'bg-amber-400' },
  { body: 'from-emerald-900 to-emerald-950', label: 'bg-emerald-200', accent: 'bg-emerald-400' },
  { body: 'from-sky-900 to-sky-950', label: 'bg-sky-200', accent: 'bg-sky-400' },
  { body: 'from-violet-900 to-violet-950', label: 'bg-violet-200', accent: 'bg-violet-400' },
  { body: 'from-orange-800 to-orange-950', label: 'bg-orange-100', accent: 'bg-orange-400' },
];

export const CassetteTape = ({ playlist, index, isSelected }: CassetteTapeProps) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: playlist.id,
    data: { playlist },
  });

  const colors = TAPE_COLORS[index % TAPE_COLORS.length];
  
  const style = {
    transform: CSS.Translate.toString(transform),
    zIndex: isDragging ? 100 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        cursor-grab active:cursor-grabbing transition-all duration-200
        ${isDragging ? 'scale-110 rotate-2' : 'hover:scale-105 hover:-translate-y-2'}
        ${isSelected ? 'ring-2 ring-neon-cyan ring-offset-2 ring-offset-background' : ''}
      `}
    >
      {/* Cassette body */}
      <div className={`
        relative w-44 h-28 rounded-lg bg-gradient-to-br ${colors.body}
        tape-3d border border-white/10
        transition-shadow duration-200
        ${isDragging ? 'box-glow-pink' : 'hover:box-glow-cyan'}
      `}>
        {/* Top edge detail */}
        <div className="absolute top-0 left-4 right-4 h-2 bg-black/30 rounded-b" />
        
        {/* Cassette label */}
        <div className={`absolute top-4 left-3 right-3 h-14 ${colors.label} rounded-sm p-2 overflow-hidden`}>
          {/* Label lines */}
          <div className="space-y-1">
            <div className="h-px bg-gray-300" />
            <div className="h-px bg-gray-300" />
          </div>
          
          {/* Playlist name */}
          <p className="font-pixel text-[8px] text-gray-800 mt-1 truncate leading-tight">
            {playlist.name.toUpperCase()}
          </p>
          <p className="font-retro text-xs text-gray-600 truncate">
            {playlist.tracks.total} tracks
          </p>
        </div>
        
        {/* Tape reels */}
        <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-10">
          <div className="relative">
            {/* Reel window */}
            <div className="w-8 h-8 rounded-full bg-black/80 border-2 border-zinc-600 flex items-center justify-center">
              {/* Inner reel */}
              <div className={`w-5 h-5 rounded-full ${colors.accent} border border-white/20`}>
                <div className="w-full h-full rounded-full border-2 border-black/20" />
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-black/80 border-2 border-zinc-600 flex items-center justify-center">
              <div className={`w-5 h-5 rounded-full ${colors.accent} border border-white/20`}>
                <div className="w-full h-full rounded-full border-2 border-black/20" />
              </div>
            </div>
          </div>
        </div>
        
        {/* Side notches */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-black/40 rounded-r" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-black/40 rounded-l" />
        
        {/* Bottom edge holes */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2">
          <div className="w-2 h-1 bg-black/60 rounded-t" />
          <div className="w-2 h-1 bg-black/60 rounded-t" />
        </div>
      </div>
      
      {/* Drag hint glow */}
      {isDragging && (
        <div className="absolute inset-0 bg-neon-pink/20 blur-xl rounded-lg -z-10" />
      )}
    </div>
  );
};
