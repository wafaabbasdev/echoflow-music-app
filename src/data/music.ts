export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  cover: string;
  duration: number; // seconds
  audio?: string;
  plays: number;
  genre: string;
  year: number;
  lyrics: string[];
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  cover: string;
  year: number;
  trackIds: string[];
  gradient: string;
}

export interface Artist {
  id: string;
  name: string;
  image: string;
  bio: string;
  monthlyListeners: number;
  trackIds: string[];
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  cover: string;
  trackIds: string[];
  curator: string;
  gradient: string;
}

const A = {
  neon1: 'https://images.pexels.com/photos/11518798/pexels-photo-11518798.jpeg?auto=compress&cs=tinysrgb&w=800',
  neon2: 'https://images.pexels.com/photos/37897851/pexels-photo-37897851.jpeg?auto=compress&cs=tinysrgb&w=800',
  neon3: 'https://images.pexels.com/photos/12089403/pexels-photo-12089403.jpeg?auto=compress&cs=tinysrgb&w=800',
  neon4: 'https://images.pexels.com/photos/6199739/pexels-photo-6199739.jpeg?auto=compress&cs=tinysrgb&w=800',
  neon5: 'https://images.pexels.com/photos/13312405/pexels-photo-13312405.jpeg?auto=compress&cs=tinysrgb&w=800',
  neon6: 'https://images.pexels.com/photos/4391611/pexels-photo-4391611.jpeg?auto=compress&cs=tinysrgb&w=800',
  neon7: 'https://images.pexels.com/photos/1687516/pexels-photo-1687516.png?auto=compress&cs=tinysrgb&w=800',
  neon8: 'https://images.pexels.com/photos/13312404/pexels-photo-13312404.jpeg?auto=compress&cs=tinysrgb&w=800',
  neon9: 'https://images.pexels.com/photos/9965283/pexels-photo-9965283.jpeg?auto=compress&cs=tinysrgb&w=800',
  neon10: 'https://images.pexels.com/photos/8659276/pexels-photo-8659276.jpeg?auto=compress&cs=tinysrgb&w=800',
  neon11: 'https://images.pexels.com/photos/9483894/pexels-photo-9483894.jpeg?auto=compress&cs=tinysrgb&w=800',
  neon12: 'https://images.pexels.com/photos/8882645/pexels-photo-8882645.jpeg?auto=compress&cs=tinysrgb&w=800',
  neon13: 'https://images.pexels.com/photos/8168564/pexels-photo-8168564.png?auto=compress&cs=tinysrgb&w=800',
  neon14: 'https://images.pexels.com/photos/26765065/pexels-photo-26765065.png?auto=compress&cs=tinysrgb&w=800',
  neon15: 'https://images.pexels.com/photos/17483850/pexels-photo-17483850.png?auto=compress&cs=tinysrgb&w=800',
};

const P = {
  artist1: 'https://images.pexels.com/photos/32085445/pexels-photo-32085445.jpeg?auto=compress&cs=tinysrgb&w=800',
  artist2: 'https://images.pexels.com/photos/29388202/pexels-photo-29388202.jpeg?auto=compress&cs=tinysrgb&w=800',
  artist3: 'https://images.pexels.com/photos/38276974/pexels-photo-38276974.jpeg?auto=compress&cs=tinysrgb&w=800',
  artist4: 'https://images.pexels.com/photos/30770887/pexels-photo-30770887.jpeg?auto=compress&cs=tinysrgb&w=800',
  artist5: 'https://images.pexels.com/photos/18390141/pexels-photo-18390141.jpeg?auto=compress&cs=tinysrgb&w=800',
  artist6: 'https://images.pexels.com/photos/19674597/pexels-photo-19674597.jpeg?auto=compress&cs=tinysrgb&w=800',
  artist7: 'https://images.pexels.com/photos/16756716/pexels-photo-16756716.jpeg?auto=compress&cs=tinysrgb&w=800',
  artist8: 'https://images.pexels.com/photos/14544887/pexels-photo-14544887.jpeg?auto=compress&cs=tinysrgb&w=800',
  artist9: 'https://images.pexels.com/photos/6189102/pexels-photo-6189102.jpeg?auto=compress&cs=tinysrgb&w=800',
  artist10: 'https://images.pexels.com/photos/7586660/pexels-photo-7586660.jpeg?auto=compress&cs=tinysrgb&w=800',
  artist11: 'https://images.pexels.com/photos/28003174/pexels-photo-28003174.jpeg?auto=compress&cs=tinysrgb&w=800',
  artist12: 'https://images.pexels.com/photos/29388210/pexels-photo-29388210.jpeg?auto=compress&cs=tinysrgb&w=800',
};

const H = {
  concert1: 'https://images.pexels.com/photos/13230484/pexels-photo-13230484.jpeg?auto=compress&cs=tinysrgb&w=1200',
  concert2: 'https://images.pexels.com/photos/5193526/pexels-photo-5193526.jpeg?auto=compress&cs=tinysrgb&w=1200',
  concert3: 'https://images.pexels.com/photos/4218027/pexels-photo-4218027.jpeg?auto=compress&cs=tinysrgb&w=1200',
  concert4: 'https://images.pexels.com/photos/167605/pexels-photo-167605.jpeg?auto=compress&cs=tinysrgb&w=1200',
};

export const heroImages = H;

const lyricsFor = (title: string) => {
  const base = [
    `In the silence I can hear you calling`,
    `Every beat reminds me of the falling`,
    `Through the neon lights we drift away`,
    `${title}, take me where the echoes play`,
    `Feel every beat inside your soul`,
    `Let the rhythm take control`,
    `We are infinite, we are the sound`,
    `Never let the music slow us down`,
    `Hold me close under violet skies`,
    `See the universe reflecting in your eyes`,
    `Time dissolves into a melody`,
    `This is where we're meant to be`,
  ];
  return base;
};

const audioFiles = [
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
];

export const tracks: Track[] = [
  { id: 't1', title: 'Neon Dreams', artist: 'Aurora Vale', album: 'Neon Dreams', cover: A.neon1, duration: 224, audio: audioFiles[0], plays: 18420000, genre: 'Synthwave', year: 2025, lyrics: lyricsFor('Neon Dreams') },
  { id: 't2', title: 'Midnight Frequency', artist: 'Aurora Vale', album: 'Neon Dreams', cover: A.neon1, duration: 198, audio: audioFiles[1], plays: 12300000, genre: 'Synthwave', year: 2025, lyrics: lyricsFor('Midnight Frequency') },
  { id: 't3', title: 'Velvet Skyline', artist: 'Aurora Vale', album: 'Neon Dreams', cover: A.neon1, duration: 241, audio: audioFiles[2], plays: 9800000, genre: 'Synthwave', year: 2025, lyrics: lyricsFor('Velvet Skyline') },
  { id: 't4', title: 'Pulse Theory', artist: 'Kairo Vex', album: 'Pulse', cover: A.neon2, duration: 187, audio: audioFiles[3], plays: 22100000, genre: 'Electronic', year: 2026, lyrics: lyricsFor('Pulse Theory') },
  { id: 't5', title: 'Gravity Hymn', artist: 'Kairo Vex', album: 'Pulse', cover: A.neon2, duration: 256, audio: audioFiles[4], plays: 15600000, genre: 'Electronic', year: 2026, lyrics: lyricsFor('Gravity Hymn') },
  { id: 't6', title: 'Crimson Echo', artist: 'Lumen Skye', album: 'Crimson', cover: A.neon3, duration: 212, audio: audioFiles[5], plays: 8900000, genre: 'Indie', year: 2025, lyrics: lyricsFor('Crimson Echo') },
  { id: 't7', title: 'Hollow Light', artist: 'Lumen Skye', album: 'Crimson', cover: A.neon3, duration: 233, audio: audioFiles[6], plays: 7200000, genre: 'Indie', year: 2025, lyrics: lyricsFor('Hollow Light') },
  { id: 't8', title: 'Glass Horizon', artist: 'Nova Reign', album: 'Horizon', cover: A.neon4, duration: 268, audio: audioFiles[7], plays: 17400000, genre: 'Alt-Pop', year: 2026, lyrics: lyricsFor('Glass Horizon') },
  { id: 't9', title: 'Static Bloom', artist: 'Nova Reign', album: 'Horizon', cover: A.neon4, duration: 205, audio: audioFiles[8], plays: 11200000, genre: 'Alt-Pop', year: 2026, lyrics: lyricsFor('Static Bloom') },
  { id: 't10', title: 'Solar Drift', artist: 'Ember Cross', album: 'Drift', cover: A.neon5, duration: 219, audio: audioFiles[9], plays: 6500000, genre: 'Rock', year: 2024, lyrics: lyricsFor('Solar Drift') },
  { id: 't11', title: 'Tidal Memory', artist: 'Ember Cross', album: 'Drift', cover: A.neon5, duration: 244, audio: audioFiles[10], plays: 5400000, genre: 'Rock', year: 2024, lyrics: lyricsFor('Tidal Memory') },
  { id: 't12', title: 'Pastel Wires', artist: 'Mira Sol', album: 'Wires', cover: A.neon6, duration: 176, audio: audioFiles[11], plays: 13800000, genre: 'Dream Pop', year: 2025, lyrics: lyricsFor('Pastel Wires') },
  { id: 't13', title: 'Soft Geometry', artist: 'Mira Sol', album: 'Wires', cover: A.neon6, duration: 201, audio: audioFiles[12], plays: 9100000, genre: 'Dream Pop', year: 2025, lyrics: lyricsFor('Soft Geometry') },
  { id: 't14', title: 'Prism', artist: 'Vael', album: 'Prism', cover: A.neon7, duration: 259, audio: audioFiles[13], plays: 26800000, genre: 'Electronic', year: 2026, lyrics: lyricsFor('Prism') },
  { id: 't15', title: 'Iridescent', artist: 'Vael', album: 'Prism', cover: A.neon7, duration: 231, audio: audioFiles[14], plays: 19200000, genre: 'Electronic', year: 2026, lyrics: lyricsFor('Iridescent') },
  { id: 't16', title: 'Afterglow', artist: 'Sable Moon', album: 'Afterglow', cover: A.neon8, duration: 214, audio: audioFiles[15], plays: 7700000, genre: 'R&B', year: 2025, lyrics: lyricsFor('Afterglow') },
  { id: 't17', title: 'Lavender State', artist: 'Sable Moon', album: 'Afterglow', cover: A.neon8, duration: 247, audio: audioFiles[0], plays: 6100000, genre: 'R&B', year: 2025, lyrics: lyricsFor('Lavender State') },
  { id: 't18', title: 'Kinetic', artist: 'Orion Pax', album: 'Kinetic', cover: A.neon9, duration: 188, audio: audioFiles[1], plays: 14500000, genre: 'Techno', year: 2026, lyrics: lyricsFor('Kinetic') },
  { id: 't19', title: 'Override', artist: 'Orion Pax', album: 'Kinetic', cover: A.neon9, duration: 223, audio: audioFiles[2], plays: 10800000, genre: 'Techno', year: 2026, lyrics: lyricsFor('Override') },
  { id: 't20', title: 'Wavelength', artist: 'Cira Dove', album: 'Wavelength', cover: A.neon10, duration: 236, audio: audioFiles[3], plays: 8300000, genre: 'Pop', year: 2025, lyrics: lyricsFor('Wavelength') },
  { id: 't21', title: 'Daydream Loop', artist: 'Cira Dove', album: 'Wavelength', cover: A.neon10, duration: 209, audio: audioFiles[4], plays: 6900000, genre: 'Pop', year: 2025, lyrics: lyricsFor('Daydream Loop') },
  { id: 't22', title: 'Obsidian', artist: 'Ren Voss', album: 'Obsidian', cover: A.neon11, duration: 261, audio: audioFiles[5], plays: 11900000, genre: 'Dark Pop', year: 2026, lyrics: lyricsFor('Obsidian') },
  { id: 't23', title: 'Mirrorshade', artist: 'Ren Voss', album: 'Obsidian', cover: A.neon11, duration: 248, audio: audioFiles[6], plays: 8700000, genre: 'Dark Pop', year: 2026, lyrics: lyricsFor('Mirrorshade') },
  { id: 't24', title: 'Halcyon', artist: 'Thorne', album: 'Halcyon', cover: A.neon12, duration: 274, audio: audioFiles[7], plays: 9400000, genre: 'Ambient', year: 2024, lyrics: lyricsFor('Halcyon') },
  { id: 't25', title: 'Equinox', artist: 'Thorne', album: 'Halcyon', cover: A.neon12, duration: 252, audio: audioFiles[8], plays: 7200000, genre: 'Ambient', year: 2024, lyrics: lyricsFor('Equinox') },
  { id: 't26', title: 'Vapor Trail', artist: 'Aurora Vale', album: 'Singles', cover: A.neon13, duration: 196, audio: audioFiles[9], plays: 12700000, genre: 'Synthwave', year: 2026, lyrics: lyricsFor('Vapor Trail') },
  { id: 't27', title: 'Chromatic', artist: 'Vael', album: 'Singles', cover: A.neon14, duration: 218, audio: audioFiles[10], plays: 16100000, genre: 'Electronic', year: 2026, lyrics: lyricsFor('Chromatic') },
  { id: 't28', title: 'Lucid', artist: 'Nova Reign', album: 'Singles', cover: A.neon15, duration: 207, audio: audioFiles[11], plays: 13300000, genre: 'Alt-Pop', year: 2026, lyrics: lyricsFor('Lucid') },
];

export const albums: Album[] = [
  { id: 'a1', title: 'Neon Dreams', artist: 'Aurora Vale', cover: A.neon1, year: 2025, trackIds: ['t1', 't2', 't3', 't26'], gradient: 'from-violet-600 to-cyan-400' },
  { id: 'a2', title: 'Pulse', artist: 'Kairo Vex', cover: A.neon2, year: 2026, trackIds: ['t4', 't5'], gradient: 'from-fuchsia-600 to-purple-500' },
  { id: 'a3', title: 'Crimson', artist: 'Lumen Skye', cover: A.neon3, year: 2025, trackIds: ['t6', 't7'], gradient: 'from-rose-600 to-red-500' },
  { id: 'a4', title: 'Horizon', artist: 'Nova Reign', cover: A.neon4, year: 2026, trackIds: ['t8', 't9', 't28'], gradient: 'from-blue-600 to-indigo-500' },
  { id: 'a5', title: 'Drift', artist: 'Ember Cross', cover: A.neon5, year: 2024, trackIds: ['t10', 't11'], gradient: 'from-amber-500 to-orange-600' },
  { id: 'a6', title: 'Wires', artist: 'Mira Sol', cover: A.neon6, year: 2025, trackIds: ['t12', 't13'], gradient: 'from-pink-500 to-rose-400' },
  { id: 'a7', title: 'Prism', artist: 'Vael', cover: A.neon7, year: 2026, trackIds: ['t14', 't15', 't27'], gradient: 'from-cyan-500 to-teal-400' },
  { id: 'a8', title: 'Afterglow', artist: 'Sable Moon', cover: A.neon8, year: 2025, trackIds: ['t16', 't17'], gradient: 'from-purple-500 to-violet-400' },
  { id: 'a9', title: 'Kinetic', artist: 'Orion Pax', cover: A.neon9, year: 2026, trackIds: ['t18', 't19'], gradient: 'from-emerald-500 to-green-400' },
  { id: 'a10', title: 'Wavelength', artist: 'Cira Dove', cover: A.neon10, year: 2025, trackIds: ['t20', 't21'], gradient: 'from-sky-500 to-blue-400' },
  { id: 'a11', title: 'Obsidian', artist: 'Ren Voss', cover: A.neon11, year: 2026, trackIds: ['t22', 't23'], gradient: 'from-slate-600 to-zinc-500' },
  { id: 'a12', title: 'Halcyon', artist: 'Thorne', cover: A.neon12, year: 2024, trackIds: ['t24', 't25'], gradient: 'from-indigo-500 to-violet-400' },
];

export const artists: Artist[] = [
  { id: 'ar1', name: 'Aurora Vale', image: P.artist1, bio: 'Synthwave architect crafting cinematic soundscapes from a studio in Reykjavik.', monthlyListeners: 18420000, trackIds: ['t1', 't2', 't3', 't26'] },
  { id: 'ar2', name: 'Kairo Vex', image: P.artist2, bio: 'Electronic producer pushing the boundaries of bass and texture.', monthlyListeners: 22100000, trackIds: ['t4', 't5'] },
  { id: 'ar3', name: 'Lumen Skye', image: P.artist3, bio: 'Indie auteur blending raw guitars with shimmering production.', monthlyListeners: 8900000, trackIds: ['t6', 't7'] },
  { id: 'ar4', name: 'Nova Reign', image: P.artist4, bio: 'Alt-pop visionary with a voice that haunts and heals.', monthlyListeners: 17400000, trackIds: ['t8', 't9', 't28'] },
  { id: 'ar5', name: 'Ember Cross', image: P.artist5, bio: 'Rock revivalist channeling stadium energy into intimate records.', monthlyListeners: 6500000, trackIds: ['t10', 't11'] },
  { id: 'ar6', name: 'Mira Sol', image: P.artist6, bio: 'Dream pop songwriter weaving pastel textures into golden hooks.', monthlyListeners: 13800000, trackIds: ['t12', 't13'] },
  { id: 'ar7', name: 'Vael', image: P.artist7, bio: 'Electronic polymath and festival headliner redefining the dancefloor.', monthlyListeners: 26800000, trackIds: ['t14', 't15', 't27'] },
  { id: 'ar8', name: 'Sable Moon', image: P.artist8, bio: 'R&B singer with a velvet tone and a pen for late-night confessions.', monthlyListeners: 7700000, trackIds: ['t16', 't17'] },
  { id: 'ar9', name: 'Orion Pax', image: P.artist9, bio: 'Techno purist building hypnotic sets from modular synths.', monthlyListeners: 14500000, trackIds: ['t18', 't19'] },
  { id: 'ar10', name: 'Cira Dove', image: P.artist10, bio: 'Pop chameleon turning heartbreak into anthems.', monthlyListeners: 8300000, trackIds: ['t20', 't21'] },
  { id: 'ar11', name: 'Ren Voss', image: P.artist11, bio: 'Dark pop provocateur with a cinematic eye and a heavy heart.', monthlyListeners: 11900000, trackIds: ['t22', 't23'] },
  { id: 'ar12', name: 'Thorne', image: P.artist12, bio: 'Ambient composer scoring the space between thoughts.', monthlyListeners: 9400000, trackIds: ['t24', 't25'] },
];

export const playlists: Playlist[] = [
  { id: 'p1', title: 'Midnight Drive', description: 'Synth-soaked anthems for the open road after dark.', cover: A.neon1, trackIds: ['t1', 't4', 't14', 't18', 't26', 't27'], curator: 'EchoFlow Editorial', gradient: 'from-violet-600 to-cyan-400' },
  { id: 'p2', title: 'Deep Focus', description: 'Ambient and instrumental flows for total immersion.', cover: A.neon12, trackIds: ['t24', 't25', 't15', 't13'], curator: 'EchoFlow Editorial', gradient: 'from-indigo-500 to-violet-400' },
  { id: 'p3', title: 'Neon Nights', description: 'The best in modern electronic and synthwave.', cover: A.neon2, trackIds: ['t4', 't14', 't15', 't18', 't27'], curator: 'EchoFlow Editorial', gradient: 'from-fuchsia-600 to-purple-500' },
  { id: 'p4', title: 'Indie Glow', description: 'Shimmering guitars and intimate vocals.', cover: A.neon3, trackIds: ['t6', 't7', 't12', 't13', 't10'], curator: 'EchoFlow Editorial', gradient: 'from-rose-600 to-red-500' },
  { id: 'p5', title: 'Late Night R&B', description: 'Velvet grooves for the quiet hours.', cover: A.neon8, trackIds: ['t16', 't17', 't20', 't21'], curator: 'EchoFlow Editorial', gradient: 'from-purple-500 to-violet-400' },
  { id: 'p6', title: 'Alt Pop Rising', description: 'The next wave of alternative pop voices.', cover: A.neon4, trackIds: ['t8', 't9', 't28', 't20', 't22'], curator: 'EchoFlow Editorial', gradient: 'from-blue-600 to-indigo-500' },
  { id: 'p7', title: 'Festival Energy', description: 'Big drops and bigger crowds. Turn it up.', cover: A.neon9, trackIds: ['t18', 't19', 't14', 't4'], curator: 'EchoFlow Editorial', gradient: 'from-emerald-500 to-green-400' },
  { id: 'p8', title: 'Dreamscape', description: 'Float away with pastel dream pop textures.', cover: A.neon6, trackIds: ['t12', 't13', 't6', 't24'], curator: 'EchoFlow Editorial', gradient: 'from-pink-500 to-rose-400' },
];

export const trackMap: Record<string, Track> = Object.fromEntries(tracks.map((t) => [t.id, t]));
export const albumMap: Record<string, Album> = Object.fromEntries(albums.map((a) => [a.id, a]));
export const artistMap: Record<string, Artist> = Object.fromEntries(artists.map((a) => [a.id, a]));
export const playlistMap: Record<string, Playlist> = Object.fromEntries(playlists.map((p) => [p.id, p]));

export const formatPlays = (n: number): string => {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return `${n}`;
};

export const formatDuration = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

export const trendingTracks = [...tracks].sort((a, b) => b.plays - a.plays).slice(0, 12);
export const newReleases = tracks.filter((t) => t.year === 2026).slice(0, 12);
export const allGenres = ['All', ...Array.from(new Set(tracks.map((t) => t.genre)))];
