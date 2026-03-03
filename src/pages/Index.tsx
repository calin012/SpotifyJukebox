import { useSpotify } from '@/hooks/useSpotify';
import { SpotifyLogin } from '@/components/SpotifyLogin';
import { MusicPlayer } from '@/components/MusicPlayer';

const Index = () => {
  const { isAuthenticated, login, logout } = useSpotify();

  return (
    <>
      {isAuthenticated ? (
        <MusicPlayer onLogout={logout} />
      ) : (
        <SpotifyLogin onLogin={login} />
      )}
    </>
  );
};

export default Index;
