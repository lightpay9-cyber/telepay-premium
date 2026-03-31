const SOUND_URLS = {
  click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  action: 'https://assets.mixkit.co/active_storage/sfx/2570/2570-preview.mp3',
  success: 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3',
  copy: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
  toggle: 'https://assets.mixkit.co/active_storage/sfx/2567/2567-preview.mp3',
  // A pleasant, slow ambient intro sound for a premium feel
  open: 'https://assets.mixkit.co/active_storage/sfx/2434/2434-preview.mp3', 
};

export type SoundType = keyof typeof SOUND_URLS;

const audioCache: Record<string, HTMLAudioElement> = {};

export const playSound = (type: SoundType, playbackRate = 1.0) => {
  try {
    const url = SOUND_URLS[type];
    if (!audioCache[url]) {
      audioCache[url] = new Audio(url);
    }
    const audio = audioCache[url];
    audio.currentTime = 0;
    audio.playbackRate = playbackRate;
    // Set volume for professional impact
    audio.volume = type === 'open' ? 0.6 : 0.5;
    audio.play().catch(err => console.warn('Audio playback failed:', err));
  } catch (err) {
    console.error('Sound error:', err);
  }
};

export const useSound = () => {
  return {
    playClick: () => playSound('click'),
    playAction: () => playSound('action'),
    playSuccess: () => playSound('success'),
    playCopy: () => playSound('copy'),
    playToggle: () => playSound('toggle'),
    playOpen: (rate = 1.0) => playSound('open', rate),
  };
};