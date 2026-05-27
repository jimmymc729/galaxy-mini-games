(function () {
  const defaultGames = [
    {
      slug: 'sea-monkey-simulator',
      title: 'Sea Monkey Simulator',
      tagline: 'Grow a tiny colony into a thriving neon ecosystem.',
      description:
        'Balance food, oxygen, and tank upgrades while your sea monkey colony expands through calm management loops.',
      genre: 'Simulation',
      players: 'Single Player',
      status: 'Playable',
      releaseWindow: 'Live Now',
      playUrl: 'play.html?slug=sea-monkey-simulator',
      gameFile: 'sea-monkey-simulator.html',
      previewImage: 'assets/previews/sea-monkey-simulator-preview.png'
    },
    {
      slug: 'microcosm',
      title: 'Microcosm',
      tagline: 'Guide a single-celled organism through a luminous microscopic arena.',
      description:
        'Absorb glucose, amino acids, and ATP while dodging predatory protozoa and viscous gel zones in a stylized microscope world.',
      genre: 'Arcade',
      players: 'Single Player + AI Bots',
      status: 'Playable',
      releaseWindow: 'Live Now',
      playUrl: 'play.html?slug=microcosm',
      gameFile: 'microcosm/index.html',
      previewImage: 'assets/previews/microcosm-preview.png'
    },
    {
      slug: 'infinite-runner',
      title: 'Space Runner',
      tagline: 'Dash the ring-depth and blast through alien swarms.',
      description:
        'Lane-shift, jump, and fire your way through a fast arcade run while your ship health and speed pressure climb.',
      genre: 'Arcade Runner',
      players: 'Single Player',
      status: 'Playable',
      releaseWindow: 'Live Now',
      playUrl: 'play.html?slug=infinite-runner',
      gameFile: 'infinite-runner/index.html',
      previewImage: 'assets/previews/space-runner-preview.png'
    },
    {
      slug: 'moonjet-cavern',
      title: 'Moonjet Cavern',
      tagline: 'Thread a jetpack astronaut through narrow lunar caverns.',
      description:
        'Tap to thrust, avoid stone pillars, and chase high scores in this tight one-button arcade challenge.',
      genre: 'Arcade',
      players: 'Single Player',
      status: 'Playable',
      releaseWindow: 'Live Now',
      playUrl: 'play.html?slug=moonjet-cavern',
      gameFile: 'moonjet-cavern/index.html',
      previewImage: 'assets/previews/moonjet-cavern-preview.png'
    },
    {
      slug: 'alien-invasion',
      title: 'Alien Invasion',
      tagline: 'Pilot your UFO and demolish the city skyline.',
      description:
        'Bomb buildings, dodge tank fire, and survive wave after wave in this arcade destruction run.',
      genre: 'Arcade',
      players: 'Single Player',
      status: 'Playable',
      releaseWindow: 'Live Now',
      playUrl: 'play.html?slug=alien-invasion',
      gameFile: 'alien-invasion/index.html',
      previewImage: 'assets/previews/alien-invasion-preview.png'
    },
    {
      slug: 'math-cannon',
      title: 'Pirate Math Cannon',
      tagline: 'Solve equations and launch the correct answer.',
      description:
        'A fast SteamLab arithmetic game where quick mental math powers each cannon shot.',
      genre: 'Math Arcade',
      players: 'Single Player',
      status: 'Playable',
      releaseWindow: 'SteamLab',
      playUrl: 'play.html?slug=math-cannon',
      gameFile: 'https://steamlab.games/math-cannon'
    },
    {
      slug: 'greater-gator',
      title: 'Greater Gator',
      tagline: 'Compare values and snap the greater number.',
      description:
        'A classroom-friendly SteamLab game focused on greater-than and less-than comparisons.',
      genre: 'Math Learning',
      players: 'Single Player',
      status: 'Playable',
      releaseWindow: 'SteamLab',
      playUrl: 'play.html?slug=greater-gator',
      gameFile: 'https://steamlab.games/greater-gator'
    },
    {
      slug: 'balloon-pop-quantities',
      title: 'Balloon Pop Quantities',
      tagline: 'Pop the matching quantity before it floats away.',
      description:
        'Practice counting and quantity recognition in a colorful SteamLab balloon-popping challenge.',
      genre: 'Math Learning',
      players: 'Single Player',
      status: 'Playable',
      releaseWindow: 'SteamLab',
      playUrl: 'play.html?slug=balloon-pop-quantities',
      gameFile: 'https://steamlab.games/balloon-pop-quantities'
    },
    {
      slug: 'fraction-frog',
      title: 'Fraction Frog',
      tagline: 'Leap to the right fraction and build your streak.',
      description:
        'Guide a frog through fraction choices in a quick-reaction SteamLab learning game.',
      genre: 'Math Learning',
      players: 'Single Player',
      status: 'Playable',
      releaseWindow: 'SteamLab',
      playUrl: 'play.html?slug=fraction-frog',
      gameFile: 'https://steamlab.games/fraction-frog'
    },
    {
      slug: 'pixel-print-classroom',
      title: 'Pixel Print Classroom',
      tagline: 'Design printable pixel art on a classroom grid.',
      description:
        'A SteamLab creative tool for building pixel art with classroom-ready controls and exports.',
      genre: 'Creative',
      players: 'Single Player',
      status: 'Playable',
      releaseWindow: 'SteamLab',
      playUrl: 'play.html?slug=pixel-print-classroom',
      gameFile: 'https://steamlab.games/pixel-print-classroom'
    }
  ];

  const defaultUpdates = [
    {
      date: '2026-03-01',
      title: 'Portal V1 Visual Pass',
      summary:
        'Shipped the retro-galactic visual direction with neon typography, atmospheric layers, and responsive card layouts.',
      type: 'Design'
    },
    {
      date: '2026-02-28',
      title: 'Sea Monkey Simulator Core Loop Drafted',
      summary:
        'Defined the initial colony growth loop, tank upgrade milestones, and progression pacing goals.',
      type: 'Gameplay'
    }
  ];

  function cloneEntries(entries) {
    return entries.map(function (entry) {
      return Object.assign({}, entry);
    });
  }

  function previewStorageKey(slug) {
    return 'gmg-preview-' + String(slug || 'unknown');
  }

  function getPreviewUrl(game) {
    if (!game || typeof game !== 'object') {
      return '';
    }

    if (typeof game.previewImage === 'string' && game.previewImage.length > 0) {
      return game.previewImage;
    }

    if (!game.slug) {
      return '';
    }

    try {
      return window.localStorage.getItem(previewStorageKey(game.slug)) || '';
    } catch (error) {
      console.warn('Preview storage unavailable', error);
      return '';
    }
  }

  function savePreviewUrl(slug, dataUrl) {
    if (!slug || typeof dataUrl !== 'string' || dataUrl.length === 0) {
      return false;
    }

    try {
      window.localStorage.setItem(previewStorageKey(slug), dataUrl);
      return true;
    } catch (error) {
      console.warn('Failed to save preview', error);
      return false;
    }
  }

  async function loadJson(path, fallbackEntries) {
    try {
      const response = await fetch(path, { cache: 'no-store' });

      if (!response.ok) {
        throw new Error('Request failed with status ' + response.status);
      }

      const data = await response.json();
      return Array.isArray(data) ? data : cloneEntries(fallbackEntries);
    } catch (error) {
      console.warn('Using fallback data for', path, error);
      return cloneEntries(fallbackEntries);
    }
  }

  window.GMGData = {
    defaultGames: defaultGames,
    defaultUpdates: defaultUpdates,
    loadJson: loadJson,
    getPreviewUrl: getPreviewUrl,
    savePreviewUrl: savePreviewUrl
  };
})();
