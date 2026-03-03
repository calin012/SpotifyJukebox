import { useState, useEffect, useCallback } from 'react';

const CLIENT_ID = '8082fc848eb74747bd3b4754704af034';
const REDIRECT_URI = 'http://127.0.0.1:8080';
const SCOPES = [
  'streaming',
  'user-read-email',
  'user-read-private',
  'user-read-playback-state',
  'user-modify-playback-state',
  'playlist-read-private',
  'playlist-read-collaborative',
].join(' ');

export interface SpotifyPlaylist {
  id: string;
  name: string;
  images: { url: string }[];
  tracks: { total: number };
}

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: { name: string }[];
  album: {
    name: string;
    images: { url: string }[];
  };
  duration_ms: number;
}

export interface PlayerState {
  isPlaying: boolean;
  currentTrack: SpotifyTrack | null;
  position: number;
  duration: number;
}

// Define a simpler type for the player to avoid namespace issues
type SpotifyPlayerInstance = {
  connect: () => Promise<boolean>;
  disconnect: () => void;
  addListener: (event: string, callback: (state: any) => void) => void;
  togglePlay: () => Promise<void>;
  nextTrack: () => Promise<void>;
  previousTrack: () => Promise<void>;
  seek: (position_ms: number) => Promise<void>;
};

export const useSpotify = () => {
  const [token, setToken] = useState<string | null>(null);
  const [player, setPlayer] = useState<SpotifyPlayerInstance | null>(null);
  const [deviceId, setDeviceId] = useState<string | null>(null);
  const [playlists, setPlaylists] = useState<SpotifyPlaylist[]>([]);
  const [playerState, setPlayerState] = useState<PlayerState>({
    isPlaying: false,
    currentTrack: null,
    position: 0,
    duration: 0,
  });
  const [isReady, setIsReady] = useState(false);

  // Check for token in URL hash on mount
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const params = new URLSearchParams(hash.substring(1));
      const accessToken = params.get('access_token');
      if (accessToken) {
        setToken(accessToken);
        window.location.hash = '';
        localStorage.setItem('spotify_token', accessToken);
      }
    } else {
      const storedToken = localStorage.getItem('spotify_token');
      if (storedToken) {
        setToken(storedToken);
      }
    }
  }, []);

  // Initialize Spotify Player SDK
  useEffect(() => {
    if (!token) return;

    const initializePlayer = (currentToken: string) => {
      // @ts-ignore - Spotify SDK types
      const spotifyPlayer = new window.Spotify.Player({
        name: 'Retro Cassette Player',
        getOAuthToken: (cb: (token: string) => void) => cb(currentToken),
        volume: 0.5,
      });

      spotifyPlayer.addListener('ready', ({ device_id }: { device_id: string }) => {
        console.log('Ready with Device ID', device_id);
        setDeviceId(device_id);
        setIsReady(true);
      });

      spotifyPlayer.addListener('not_ready', ({ device_id }: { device_id: string }) => {
        console.log('Device ID has gone offline', device_id);
        setIsReady(false);
      });

      spotifyPlayer.addListener('player_state_changed', (state: any) => {
        if (!state) return;
        
        const track = state.track_window.current_track;
        setPlayerState({
          isPlaying: !state.paused,
          currentTrack: track ? {
            id: track.id,
            name: track.name,
            artists: track.artists,
            album: {
              name: track.album.name,
              images: track.album.images,
            },
            duration_ms: track.duration_ms,
          } : null,
          position: state.position,
          duration: state.duration,
        });
      });

      spotifyPlayer.connect();
      setPlayer(spotifyPlayer);
    };

    // Check if SDK is already loaded
    // @ts-ignore
    if (window.Spotify) {
      initializePlayer(token);
      return;
    }

    // Check if script already exists
    if (!document.querySelector('script[src="https://sdk.scdn.co/spotify-player.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://sdk.scdn.co/spotify-player.js';
      script.async = true;
      document.body.appendChild(script);
    }

    window.onSpotifyWebPlaybackSDKReady = () => {
      initializePlayer(token);
    };

    return () => {
      if (player) {
        player.disconnect();
      }
    };
  }, [token]);

  // Fetch user playlists
  useEffect(() => {
    if (!token) return;

    const fetchPlaylists = async () => {
      try {
        const response = await fetch('https://api.spotify.com/v1/me/playlists?limit=50', {
          headers: { Authorization: `Bearer ${token}` },
        });
        
        if (response.status === 401) {
          localStorage.removeItem('spotify_token');
          setToken(null);
          return;
        }
        
        const data = await response.json();
        setPlaylists(data.items || []);
      } catch (error) {
        console.error('Failed to fetch playlists:', error);
      }
    };

    fetchPlaylists();
  }, [token]);

  const login = useCallback(() => {
    const authUrl = `https://accounts.spotify.com/authorize?client_id=${CLIENT_ID}&response_type=token&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=${encodeURIComponent(SCOPES)}`;
    window.location.href = authUrl;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('spotify_token');
    setToken(null);
    if (player) {
      player.disconnect();
    }
  }, [player]);

  const playPlaylist = useCallback(async (playlistId: string) => {
    if (!token || !deviceId) return;

    try {
      await fetch(`https://api.spotify.com/v1/me/player/play?device_id=${deviceId}`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          context_uri: `spotify:playlist:${playlistId}`,
        }),
      });
    } catch (error) {
      console.error('Failed to play playlist:', error);
    }
  }, [token, deviceId]);

  const togglePlay = useCallback(async () => {
    if (!player) return;
    await player.togglePlay();
  }, [player]);

  const nextTrack = useCallback(async () => {
    if (!player) return;
    await player.nextTrack();
  }, [player]);

  const previousTrack = useCallback(async () => {
    if (!player) return;
    await player.previousTrack();
  }, [player]);

  const seek = useCallback(async (position: number) => {
    if (!player) return;
    await player.seek(position);
  }, [player]);

  return {
    isAuthenticated: !!token,
    isReady,
    playlists,
    playerState,
    login,
    logout,
    playPlaylist,
    togglePlay,
    nextTrack,
    previousTrack,
    seek,
  };
};
