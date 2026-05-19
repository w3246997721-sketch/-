import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, Search, Library, User, Heart, ListMusic, 
  History, Download, Smartphone, Settings, Compass,
  Music2, Disc, Mic2, Play, Pause, SkipBack, SkipForward,
  Volume2, MoreVertical, ChevronUp, ChevronLeft, ChevronRight,
  Bird, Sparkles, ScrollText, ShieldAlert
} from 'lucide-react';
import { PlayerProvider, usePlayer } from '@/src/contexts/PlayerContext';
import { mockSongs, Song } from '@/src/data/mockSongs';

// --- Types ---
type ViewState = 
  | 'HOME' | 'DISCOVER' | 'LIBRARY' | 'PLAYER' | 'LYRICS' 
  | 'PROFILE' | 'FAVORITES' | 'PLAYLISTS' | 'PLAYLIST_DETAIL' 
  | 'ARTIST_DETAIL' | 'ALBUM_DETAIL' | 'HISTORY' | 'OFFLINE' 
  | 'LOCAL' | 'SETTINGS' | 'THEME_PICKER' | 'ACHIEVEMENTS';

const SunBirdDecoration = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
    <path d="M50 10c-25 0-40 30-40 40 0 10 15 40 40 40s40-30 40-40c0-10-15-40-40-40zm0 65c-14 0-25-11-25-25s11-25 25-25 25 11 25 25-11 25-25 25z" />
    <circle cx="50" cy="50" r="10" />
    <path d="M50 20l5 10h-10zM80 50l-10-5v10zM50 80l-5-10h10zM20 50l10 5v-10z" />
  </svg>
);

// --- Shared Components ---

const Sidebar = ({ currentView, setView }: { currentView: ViewState, setView: (v: ViewState) => void }) => {
  const navItems = [
    { id: 'HOME', icon: Home, label: '首页' },
    { id: 'DISCOVER', icon: Compass, label: '发现' },
    { id: 'LIBRARY', icon: Library, label: '曲库' },
    { id: 'PROFILE', icon: User, label: '个人' },
  ];

  const secondaryItems = [
    { id: 'HISTORY', icon: History, label: '最近' },
    { id: 'OFFLINE', icon: Download, label: '下载' },
    { id: 'LOCAL', icon: Smartphone, label: '本地' },
    { id: 'SETTINGS', icon: Settings, label: '设置' },
  ];

  return (
    <aside className="w-64 glass-panel h-full flex flex-col p-6 space-y-8 hidden md:flex">
      <div className="flex items-center space-y-4 flex-col">
        <div className="w-12 h-12 eye-decoration flex items-center justify-center">
           <div className="w-4 h-4 bg-black rounded-full" />
        </div>
        <h1 className="text-2xl font-display font-medium text-ancient-gold tracking-widest uppercase">古蜀乐章</h1>
      </div>

      <nav className="flex-1 space-y-2">
        <p className="text-xs uppercase tracking-widest text-bronze/60 px-4 mb-4">主菜单</p>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as ViewState)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
              currentView === item.id 
                ? 'bg-patina/20 text-ancient-gold border-r-2 border-ancient-gold active-glow' 
                : 'text-bronze-light/70 hover:bg-white/5'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
        
        <p className="text-xs uppercase tracking-widest text-bronze/60 px-4 mt-8 mb-4">库</p>
        {secondaryItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as ViewState)}
            className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg transition-all ${
              currentView === item.id 
                ? 'text-ancient-gold' 
                : 'text-bronze-light/70 hover:text-bronze-light'
            }`}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="p-4 bg-bronze/10 rounded-xl border border-bronze/20">
        <div className="flex items-center space-x-2 text-ancient-gold mb-1">
          <Bird size={14} />
          <span className="text-xs font-bold uppercase">考古等级: Lvl 12</span>
        </div>
        <div className="w-full bg-bronze/20 h-1 rounded-full overflow-hidden">
          <div className="bg-ancient-gold h-full w-[65%]" />
        </div>
      </div>
    </aside>
  );
};

const PlayerControlBar = ({ setView }: { setView: (v: ViewState) => void }) => {
  const { currentSong, isPlaying, togglePlay, nextSong, prevSong, progress, duration, seek } = usePlayer();

  if (!currentSong) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 glass-panel border-t border-bronze/20 z-50 px-4 flex items-center justify-between">
      {/* Song Info */}
      <div className="flex items-center space-x-4 w-1/4" onClick={() => setView('PLAYER')}>
        <div className="w-14 h-14 rounded-lg overflow-hidden border border-bronze/30 shadow-lg">
          <img src={currentSong.coverUrl} alt={currentSong.title} className="w-full h-full object-cover" />
        </div>
        <div className="truncate cursor-pointer hover:text-ancient-gold transition-colors">
          <h3 className="font-bold text-sm text-bronze-light">{currentSong.title}</h3>
          <p className="text-xs text-bronze/60">{currentSong.artist}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center w-2/4 max-w-xl">
        <div className="flex items-center space-x-8 mb-2">
          <button onClick={prevSong} className="text-bronze-light hover:text-ancient-gold"><SkipBack size={20} /></button>
          <button 
            onClick={togglePlay}
            className="w-12 h-12 bg-ancient-gold text-ancient-black rounded-full flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
          </button>
          <button onClick={nextSong} className="text-bronze-light hover:text-ancient-gold"><SkipForward size={20} /></button>
        </div>
        <div className="w-full flex items-center space-x-3">
          <span className="text-[10px] text-bronze/40 font-mono w-10 text-right">
            {Math.floor(progress / 60)}:{Math.floor(progress % 60).toString().padStart(2, '0')}
          </span>
          <div className="flex-1 h-1 bg-bronze/20 rounded-full relative group cursor-pointer" onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              seek((x / rect.width) * duration);
          }}>
            <div 
              className="absolute h-full bg-ancient-gold rounded-full" 
              style={{ width: `${(progress / duration) * 100}%` }}
            />
            <div 
              className="absolute h-3 w-3 bg-white rounded-full -top-1 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ left: `${(progress / duration) * 100}%`, marginLeft: '-6px' }}
            />
          </div>
          <span className="text-[10px] text-bronze/40 font-mono w-10">
            {Math.floor(duration / 60)}:{Math.floor(duration % 60).toString().padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Extra */}
      <div className="flex items-center justify-end space-x-6 w-1/4">
        <button className="text-bronze/60 hover:text-ancient-gold transition-colors" onClick={() => setView('LYRICS')}>
          <Mic2 size={18} />
        </button>
        <div className="flex items-center space-x-2 w-32 group">
          <Volume2 size={18} className="text-bronze/60" />
          <div className="flex-1 h-1 bg-bronze/20 rounded-full">
            <div className="h-full bg-bronze/60 w-3/4 rounded-full" />
          </div>
        </div>
        <button className="text-bronze/60 md:hidden" onClick={() => setView('PLAYER')}><ChevronUp size={24} /></button>
      </div>
    </div>
  );
};

// --- Views ---

const SongListView = ({ title, songs }: { title: string, songs: Song[] }) => {
  const { playSong, currentSong } = usePlayer();
  return (
    <div className="flex-1 flex flex-col p-8 overflow-y-auto scrollbar-hide touch-pan-y shadow-inner">
      <div className="flex items-end space-x-6 mb-12">
         <div className="w-56 h-56 sanxingdui-card flex items-center justify-center p-8 bg-gradient-to-br from-bronze to-ancient-black">
            <Disc className="w-full h-full text-ancient-gold/20" />
         </div>
         <div className="flex-1">
            <p className="text-xs uppercase tracking-widest text-ancient-gold mb-2">Collection</p>
            <h2 className="text-6xl font-display font-medium text-white mb-4">{title}</h2>
            <p className="text-bronze-light/70 max-w-2xl italic">"听，那是来自三千年前的声音。在泥土与青铜的交织中，寻找蜀地的灵魂。"</p>
         </div>
      </div>

      <div className="space-y-1">
        <div className="grid grid-cols-[40px_1fr_1fr_1fr_80px] p-4 text-xs font-bold uppercase tracking-tighter text-bronze/40 border-b border-bronze/10">
          <span>#</span>
          <span>标题</span>
          <span>艺术家</span>
          <span>专辑</span>
          <span className="text-right">时长</span>
        </div>
        {songs.map((song, index) => (
          <div 
            key={song.id} 
            onClick={() => playSong(song)}
            className={`grid grid-cols-[40px_1fr_1fr_1fr_80px] p-4 rounded-lg group hover:bg-white/5 transition-colors items-center cursor-pointer ${
              currentSong?.id === song.id ? 'active-glow bg-white/5' : 'text-bronze-light'
            }`}
          >
            <span className="text-xs group-hover:hidden">{index + 1}</span>
            <Play size={14} className="hidden group-hover:block text-ancient-gold" />
            <div className="flex items-center space-x-3 font-medium truncate">
               <img src={song.coverUrl} className="w-8 h-8 rounded shrink-0 object-cover" />
               <span className="truncate">{song.title}</span>
            </div>
            <span className="text-sm text-bronze/60 truncate">{song.artist}</span>
            <span className="text-sm text-bronze/60 truncate">{song.album}</span>
            <span className="text-sm text-bronze/60 text-right opacity-60 font-mono">
              {Math.floor(song.duration / 60)}:{Math.floor(song.duration % 60).toString().padStart(2, '0')}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const HomeView = ({ setView }: { setView: (v: ViewState) => void }) => {
  const [query, setQuery] = useState('');
  const { playSong } = usePlayer();
  
  const filteredSongs = mockSongs.filter(s => 
    s.title.toLowerCase().includes(query.toLowerCase()) || 
    s.artist.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex-1 p-6 md:p-8 overflow-y-auto scrollbar-hide pb-32 touch-pan-y">
       <header className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl md:text-4xl font-display font-medium text-white">日出金沙</h1>
            <div className="hidden md:block w-64">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-bronze/40" />
                  <input 
                    type="text" 
                    placeholder="搜寻远古音韵"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full bg-bronze/10 border border-bronze/20 rounded-full py-2 pl-10 pr-4 text-xs focus:ring-1 focus:ring-ancient-gold outline-none"
                  />
                </div>
            </div>
          </div>
          
          <div className="md:hidden relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ancient-gold opacity-50" size={18} />
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="寻找沉睡的音律..."
              className="w-full h-12 glass-panel rounded-xl pl-12 pr-4 text-sm font-display text-white placeholder:text-bronze/30 outline-none"
            />
          </div>
       </header>

       {query !== '' ? (
         <section className="mb-12">
            <h3 className="text-xl font-display text-ancient-gold mb-6">搜索结果</h3>
            <div className="space-y-1">
               {filteredSongs.length > 0 ? (
                 filteredSongs.map(song => (
                    <div key={song.id} onClick={() => playSong(song)} className="flex items-center space-x-4 p-3 hover:bg-white/5 rounded-xl transition-colors group cursor-pointer">
                       <img src={song.coverUrl} className="w-12 h-12 rounded-lg object-cover" />
                       <div className="flex-1">
                          <h4 className="font-bold text-bronze-light">{song.title}</h4>
                          <p className="text-xs text-bronze/60">{song.artist}</p>
                       </div>
                       <Play size={18} className="text-ancient-gold opacity-0 group-hover:opacity-100" />
                    </div>
                 ))
               ) : (
                 <p className="text-sm text-bronze/40 italic py-8">"秘境中并无回响..."</p>
               )}
            </div>
         </section>
       ) : (
         <>
           <section className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-display text-ancient-gold">发现秘境</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {mockSongs.slice(0, 4).map(song => (
                  <div key={song.id} className="sanxingdui-card group p-3 cursor-pointer" onClick={() => playSong(song)}>
                      <div className="aspect-square rounded-lg overflow-hidden mb-4 relative">
                        <img src={song.coverUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                           <Play className="text-white fill-white" size={32} />
                        </div>
                      </div>
                      <h4 className="font-bold text-white truncate text-sm">{song.title}</h4>
                      <p className="text-[10px] text-bronze/70 truncate">{song.artist}</p>
                  </div>
                ))}
              </div>
           </section>

           <section className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
              <div className="h-48 md:h-64 rounded-2xl bg-gradient-to-r from-jade/40 to-ancient-black border border-jade/30 p-6 md:p-8 flex flex-col justify-between overflow-hidden relative group">
                 <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:rotate-12 transition-transform duration-700">
                    <Disc size={200} className="text-white" />
                 </div>
                 <div>
                    <h3 className="text-2xl md:text-3xl font-display text-white mb-2">青铜交响</h3>
                    <p className="text-white/60 text-xs md:text-sm max-w-[200px] md:max-w-xs">穿越三千年的祭祀典礼。</p>
                 </div>
                 <button className="w-fit bg-white/10 backdrop-blur px-4 md:px-6 py-2 rounded-full border border-white/20 text-xs transition-all">聆听</button>
              </div>
              <div className="h-48 md:h-64 rounded-2xl bg-gradient-to-r from-bronze/40 to-ancient-black border border-bronze/30 p-6 md:p-8 flex flex-col justify-between overflow-hidden relative group">
                <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:rotate-12 transition-transform duration-700">
                    <Music2 size={200} className="text-white" />
                 </div>
                 <div>
                    <h3 className="text-2xl md:text-3xl font-display text-white mb-2">神树遗音</h3>
                    <p className="text-white/60 text-xs md:text-sm max-w-[200px] md:max-w-xs">以枝叶为弦，以金乌为灵。</p>
                 </div>
                 <button className="w-fit bg-white/10 backdrop-blur px-4 md:px-6 py-2 rounded-full border border-white/20 text-xs transition-all">探索</button>
              </div>
           </section>
         </>
       )}
    </div>
  );
};

const ImmersivePlayerView = ({ onClose }: { onClose: () => void }) => {
  const { currentSong, isPlaying, togglePlay, progress, duration, seek } = usePlayer();
  const [prophecy, setProphecy] = useState<string | null>(null);

  useEffect(() => {
    // Call our server for a prophecy
    const fetchProphecy = async () => {
       try {
         const res = await fetch('/api/mystic-echo', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({ songTitle: currentSong?.title, artist: currentSong?.artist })
         });
         const data = await res.json();
         setProphecy(data.prophecy);
       } catch (e) {
         setProphecy("众神保持着沉默。 (The gods remain silent.)");
       }
    };
    if (currentSong) fetchProphecy();
  }, [currentSong]);

  if (!currentSong) return null;

  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 100 }}
      className="fixed inset-0 z-[100] bg-ancient-black overflow-hidden flex flex-col items-center p-8 md:p-12"
    >
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-jade/20 blur-[120px] animate-pulse-jade" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-bronze/20 blur-[120px] animate-pulse-jade" style={{ animationDelay: '2s' }} />
          <div className="w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#8B5E3C 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <header className="w-full flex justify-between items-center z-10 mb-8 max-w-6xl">
        <button onClick={onClose} className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-all"><ChevronLeft size={32} /></button>
        <div className="flex flex-col items-center">
            <p className="text-[10px] uppercase tracking-[0.3em] text-ancient-gold">Now Manifesting</p>
            <h2 className="text-sm font-medium tracking-widest text-bronze/60">三星堆之魅</h2>
        </div>
        <button className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-all"><MoreVertical size={24} /></button>
      </header>

      <main className="flex-1 w-full max-w-6xl flex flex-col md:flex-row items-center md:items-start justify-center md:justify-around space-y-12 md:space-y-0 z-10 overflow-hidden">
         {/* Cover Art */}
         <div className="relative group perspective-1000">
            <motion.div 
              animate={{ rotateZ: isPlaying ? [0, 360] : 0 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="w-64 h-64 md:w-96 md:h-96 rounded-full border-[12px] border-bronze-dark/80 p-2 shadow-2xl relative"
            >
               <img src={currentSong.coverUrl} alt="" className="w-full h-full rounded-full object-cover" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 bg-ancient-black/40 backdrop-blur rounded-full border border-white/20 flex items-center justify-center">
                    <Disc className="text-ancient-gold" size={40} />
                  </div>
               </div>
            </motion.div>
            
            {/* Prophecy Overlay */}
            {prophecy && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                key={prophecy}
                className="mt-12 text-center max-w-md mx-auto"
              >
                  <p className="font-display italic text-ancient-gold text-lg leading-relaxed">
                    "{prophecy}"
                  </p>
                  <div className="mt-4 flex items-center justify-center space-x-2 text-bronze/40 uppercase text-[10px] tracking-widest">
                     <Bird size={12} />
                     <span>面具之灵的低语</span>
                  </div>
              </motion.div>
            )}
         </div>

         {/* Info & Lyrics */}
         <div className="flex flex-col flex-1 max-w-xl h-full justify-between items-center md:items-start text-center md:text-left py-4">
            <div>
               <h1 className="text-4xl md:text-6xl font-display font-medium text-white mb-2">{currentSong.title}</h1>
               <p className="text-xl text-ancient-gold/80 mb-8">{currentSong.artist}</p>
               
               <div className="h-[40vh] overflow-y-auto scrollbar-hide mask-fade py-8 md:pr-8 w-full">
                  <div className="space-y-6">
                    {currentSong.lyrics.split('\n').map((line, i) => {
                      const isActive = line.includes('00:'); // Simplified for demo
                      return (
                        <p 
                          key={i} 
                          className={`text-2xl transition-all duration-500 font-display ${
                            i === 2 ? 'text-white scale-105 opacity-100' : 'text-white/20 opacity-40 hover:opacity-60 cursor-pointer'
                          }`}
                        >
                          {line.replace(/\[.*\]/, '')}
                        </p>
                      );
                    })}
                  </div>
               </div>
            </div>

            {/* Controls */}
            <div className="w-full space-y-6">
               <div className="w-full flex items-center space-x-4">
                 <span className="text-xs font-mono text-bronze/40">
                  {Math.floor(progress / 60)}:{Math.floor(progress % 60).toString().padStart(2, '0')}
                 </span>
                 <div className="flex-1 h-1.5 bg-white/10 rounded-full cursor-pointer relative" onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    seek((x / rect.width) * duration);
                 }}>
                    <motion.div 
                      className="absolute h-full bg-ancient-gold rounded-full" 
                      style={{ width: `${(progress / duration) * 100}%` }}
                    />
                 </div>
                 <span className="text-xs font-mono text-bronze/40">
                  {Math.floor(duration / 60)}:{Math.floor(duration % 60).toString().padStart(2, '0')}
                 </span>
               </div>
               
               <div className="flex items-center justify-center space-x-12">
                  <button className="text-bronze/40 hover:text-ancient-gold"><Disc size={28} /></button>
                  <div className="flex items-center space-x-8">
                    <button onClick={() => {}} className="text-white hover:text-ancient-gold transition-colors"><SkipBack size={40} /></button>
                    <button 
                      onClick={togglePlay}
                      className="w-20 h-20 bg-ancient-gold text-ancient-black rounded-full flex items-center justify-center hover:scale-110 transition-all shadow-[0_0_30px_rgba(212,175,55,0.3)]"
                    >
                      {isPlaying ? <Pause size={40} /> : <Play size={40} className="ml-2" />}
                    </button>
                    <button onClick={() => {}} className="text-white hover:text-ancient-gold transition-colors"><SkipForward size={40} /></button>
                  </div>
                  <button className="text-bronze/40 hover:text-ancient-gold"><Heart size={28} /></button>
               </div>
            </div>
         </div>
      </main>
    </motion.div>
  );
};

const DetailView = ({ type, title, setView }: { type: string, title?: string, setView: (v: ViewState) => void }) => {
  const { playSong } = usePlayer();
  return (
    <div className="flex-1 p-6 md:p-8 overflow-y-auto scrollbar-hide safe-bottom">
       <button onClick={() => setView('PROFILE')} className="flex items-center space-x-2 text-ancient-gold mb-8 hover:active-glow transition-all">
          <ChevronLeft size={20} />
          <span className="text-sm font-bold uppercase tracking-widest">返回</span>
       </button>
       
       <div className="flex flex-col md:flex-row items-end space-y-6 md:space-y-0 md:space-x-8 mb-12">
          <div className="w-48 h-48 md:w-64 md:h-64 sanxingdui-card shrink-0 flex items-center justify-center p-8">
             <div className="w-full h-full opacity-20"><SunBirdDecoration /></div>
          </div>
          <div className="flex-1">
             <p className="text-[10px] uppercase tracking-[0.3em] text-ancient-gold mb-2">{type}</p>
             <h2 className="text-4xl md:text-6xl font-display font-medium text-white mb-4 line-clamp-2">{title || '未知秘迹'}</h2>
             <div className="flex items-center space-x-4">
                <button 
                  onClick={() => playSong(mockSongs[0])}
                  className="px-8 py-3 bg-ancient-gold text-ancient-black rounded-full font-bold flex items-center space-x-2 hover:scale-105 transition-all shadow-lg"
                >
                   <Play size={18} fill="currentColor" />
                   <span>开始祭祀</span>
                </button>
                <button className="p-3 glass-panel rounded-full text-ancient-gold"><Heart size={20} /></button>
                <button className="p-3 glass-panel rounded-full text-ancient-gold"><Download size={20} /></button>
             </div>
          </div>
       </div>

       <div className="space-y-1">
          {mockSongs.map((song, i) => (
             <div key={song.id} onClick={() => playSong(song)} className="flex items-center space-x-4 p-4 hover:bg-white/5 rounded-xl group cursor-pointer transition-all border border-transparent hover:border-ancient-gold/10">
                <span className="w-6 text-bronze/40 text-xs font-mono">{i+1}</span>
                <div className="flex-1">
                   <h4 className="font-bold text-bronze-light">{song.title}</h4>
                   <p className="text-xs text-bronze/40">{song.artist}</p>
                </div>
                <span className="text-xs text-bronze/40 font-mono hidden md:block">05:12</span>
                <button className="p-2 opacity-0 group-hover:opacity-100 text-ancient-gold"><MoreVertical size={18} /></button>
             </div>
          ))}
       </div>
    </div>
  );
};

const SettingsView = ({ setView }: { setView: (v: ViewState) => void }) => (
  <div className="flex-1 p-8 overflow-y-auto pb-48 touch-pan-y">
     <h2 className="text-3xl font-display text-white mb-8">仪式配置 (Settings)</h2>
     <div className="space-y-8 max-w-2xl">
        <section className="space-y-4">
           <h3 className="text-ancient-gold uppercase text-[10px] tracking-widest font-bold">听觉感知</h3>
           <div className="glass-panel p-4 rounded-xl flex items-center justify-between" onClick={() => setView('THEME_PICKER')}>
              <span>主题仪式</span>
              <div className="flex items-center space-x-2 text-ancient-gold">
                 <span className="text-sm">青铜时代</span>
                 <ChevronRight size={16} />
              </div>
           </div>
           <div className="glass-panel p-4 rounded-xl flex items-center justify-between">
              <span>音质选择</span>
              <select className="bg-transparent text-ancient-gold border-none outline-none cursor-pointer text-sm">
                 <option>无损 (Master)</option>
                 <option>极高</option>
                 <option>平衡</option>
              </select>
           </div>
        </section>
        
        <section className="space-y-4">
           <h3 className="text-ancient-gold uppercase text-[10px] tracking-widest font-bold">账户与安全</h3>
           <div className="glass-panel p-4 rounded-xl flex items-center justify-between text-sm">
              <span>绑定远古契约 (Account)</span>
              <span className="text-bronze/40">已同步</span>
           </div>
           <div className="glass-panel p-4 rounded-xl flex items-center justify-between text-sm text-red-500/60">
              <span>注销身份</span>
              <ChevronRight size={16} />
           </div>
        </section>

        <section className="space-y-4">
           <h3 className="text-ancient-gold uppercase text-[10px] tracking-widest font-bold">关于古蜀乐章</h3>
           <div className="glass-panel p-6 rounded-xl space-y-4">
              <p className="text-sm opacity-60">Version 1.2.0 (Build 3000)</p>
              <div className="flex space-x-4">
                 <button className="text-xs text-ancient-gold underline">用户协议</button>
                 <button className="text-xs text-ancient-gold underline">隐私政策</button>
              </div>
           </div>
        </section>
     </div>
  </div>
);

const ThemePickerView = () => (
  <div className="flex-1 p-8 overflow-y-auto pb-48 touch-pan-y shadow-inner">
     <h2 className="text-3xl font-display text-white mb-8">视觉仪式 (Theme)</h2>
     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { name: '青铜时代', color: 'bg-bronze', active: true },
          { name: '如约而至', color: 'bg-jade', active: false },
          { name: '金辉满地', color: 'bg-ancient-gold', active: false },
        ].map((t, i) => (
          <div key={i} className={`sanxingdui-card p-6 cursor-pointer border-2 ${t.active ? 'border-ancient-gold' : 'border-transparent'}`}>
             <div className={`w-full aspect-video rounded-lg ${t.color} opacity-20 mb-4`} />
             <h4 className="font-bold text-white mb-2">{t.name}</h4>
             <p className="text-xs text-bronze/60">切换至该主题以获得全然不同的视觉体验。</p>
          </div>
        ))}
     </div>
  </div>
);

const ProfileView = ({ setView }: { setView: (v: ViewState) => void }) => {
  const { playSong } = usePlayer();
  const [activeTab, setActiveTab] = useState<'FAVES' | 'PLAYLISTS' | 'ACHIEVEMENTS'>('FAVES');

  return (
     <div className="flex-1 p-6 md:p-8 overflow-y-auto scrollbar-hide pb-48">
        <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-8 mb-12 space-y-6 md:space-y-0">
           <div className="relative">
              <div className="w-32 h-32 rounded-full border-4 border-ancient-gold/40 p-1 bg-ancient-black">
                 <div className="w-full h-full rounded-full bg-bronze/20 flex items-center justify-center overflow-hidden">
                    <User size={64} className="text-ancient-gold/60" />
                 </div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-ancient-gold rounded-lg flex items-center justify-center border-2 border-ancient-black shadow-lg">
                 <Sparkles size={20} className="text-ancient-black" />
              </div>
           </div>
           
           <div className="text-center md:text-left flex-1">
              <div className="flex items-center justify-center md:justify-start space-x-3 mb-1">
                 <h2 className="text-4xl font-display text-white">大祭司</h2>
                 <span className="px-2 py-0.5 bg-jade/20 text-jade text-[10px] rounded uppercase font-bold tracking-widest border border-jade/30">Lv.12</span>
              </div>
              <p className="text-ancient-gold italic text-sm">"聆听青铜的回响，寻找往日的荣光。"</p>
              
              <div className="mt-6 flex items-center justify-center md:justify-start space-x-8">
                 <div className="text-center">
                    <span className="block text-2xl font-display text-white">128</span>
                    <span className="text-[10px] text-bronze/40 uppercase tracking-widest">已听</span>
                 </div>
                 <div className="w-px h-8 bg-bronze/20" />
                 <div className="text-center">
                    <span className="block text-2xl font-display text-white">2.4k</span>
                    <span className="text-[10px] text-bronze/40 uppercase tracking-widest">经验</span>
                 </div>
                 <div className="w-px h-8 bg-bronze/20" />
                 <div className="text-center">
                    <span className="block text-2xl font-display text-white">12</span>
                    <span className="text-[10px] text-bronze/40 uppercase tracking-widest">勋章</span>
                 </div>
              </div>
           </div>

           <div className="flex space-x-3">
              <button onClick={() => setView('SETTINGS')} className="p-3 glass-panel rounded-xl text-ancient-gold hover:scale-105 transition-transform">
                 <Settings size={20} />
              </button>
           </div>
        </div>

        {/* Profile Tabs */}
        <div className="flex border-b border-bronze/10 mb-8 sticky top-0 bg-ancient-black/80 backdrop-blur-sm z-10 pt-2">
           {[
             { id: 'FAVES', label: '我的收藏', icon: Heart },
             { id: 'PLAYLISTS', label: '自理歌单', icon: ListMusic },
             { id: 'ACHIEVEMENTS', label: '古蜀成就', icon: Bird }
           ].map(tab => (
             <button
               key={tab.id}
               onClick={() => setActiveTab(tab.id as any)}
               className={`flex-1 flex items-center justify-center space-x-2 py-4 border-b-2 transition-all ${
                 activeTab === tab.id 
                  ? 'border-ancient-gold text-ancient-gold' 
                  : 'border-transparent text-bronze/40 hover:text-bronze/60'
               }`}
             >
               <tab.icon size={16} />
               <span className="text-sm font-medium">{tab.label}</span>
             </button>
           ))}
        </div>

        {activeTab === 'FAVES' && (
           <div className="space-y-1">
              {mockSongs.slice(0, 3).map(song => (
                <div key={song.id} onClick={() => playSong(song)} className="flex items-center space-x-4 p-4 hover:bg-white/5 rounded-xl transition-colors group cursor-pointer border border-transparent hover:border-bronze/10">
                   <div className="w-12 h-12 rounded-lg bg-bronze/20 flex-shrink-0 flex items-center justify-center overflow-hidden">
                      <img src={song.coverUrl} className="w-full h-full object-cover" />
                   </div>
                   <div className="flex-1">
                      <h4 className="font-bold text-bronze-light">{song.title}</h4>
                      <p className="text-xs text-bronze/60">{song.artist}</p>
                   </div>
                   <Heart size={16} className="text-ancient-gold fill-ancient-gold" />
                   <button className="p-2 opacity-0 group-hover:opacity-100"><MoreVertical size={18} /></button>
                </div>
              ))}
              {mockSongs.length === 0 && <p className="text-center py-12 text-bronze/40 italic">"尚未发现能够触动灵魂的声音。"</p>}
           </div>
        )}

        {activeTab === 'PLAYLISTS' && (
           <div className="grid grid-cols-2 gap-4">
              <button className="sanxingdui-card p-6 flex flex-col items-center justify-center space-y-2 border-dashed border-2 hover:bg-ancient-gold/5">
                 <div className="w-12 h-12 rounded-full bg-ancient-gold/10 flex items-center justify-center text-ancient-gold">
                    <ListMusic size={24} />
                 </div>
                 <span className="text-sm font-medium">创建新歌单</span>
              </button>
              {['青铜时代', '金沙幻梦'].map((name, i) => (
                <div key={i} className="sanxingdui-card p-4 group cursor-pointer" onClick={() => setView('PLAYLIST_DETAIL')}>
                   <div className="aspect-square rounded-lg bg-bronze/30 mb-3 flex items-center justify-center relative overflow-hidden">
                      <Disc className="text-white/10 w-2/3 h-2/3" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                         <Play size={24} />
                      </div>
                   </div>
                   <h4 className="font-bold text-sm truncate">{name}</h4>
                   <p className="text-[10px] text-bronze/40">12 首曲目</p>
                </div>
              ))}
           </div>
        )}

        {activeTab === 'ACHIEVEMENTS' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {[
               { icon: Bird, label: '三鸟绕日', desc: '发现金沙系列曲目', done: true },
               { icon: Sparkles, label: '神树之声', desc: '收听神树系列10次', done: true },
               { icon: ScrollText, label: '古蜀博学者', desc: '阅读歌词超过100行', done: false },
               { icon: ShieldAlert, label: '青铜盾牌', desc: '收藏5首远古祭祀乐', done: false },
               { icon: Heart, label: '祭祀之心', desc: '点赞超过50次', done: false },
               { icon: History, label: '岁月的见证', desc: '累计收听超过100小时', done: false },
             ].map((item, i) => (
               <div key={i} className={`sanxingdui-card p-4 flex flex-col items-center text-center ${!item.done ? 'opacity-40 grayscale' : ''}`}>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${item.done ? 'bg-ancient-gold/20 text-ancient-gold' : 'bg-bronze/10 text-bronze/40'}`}>
                     <item.icon size={24} />
                  </div>
                  <h4 className="font-bold text-xs text-bronze-light">{item.label}</h4>
                  <p className="text-[10px] text-bronze/40 mt-1 leading-tight">{item.desc}</p>
               </div>
             ))}
          </div>
        )}
     </div>
  );
};

// --- Main App Component ---

// --- Main App Component ---

const BottomNav = ({ currentView, setView }: { currentView: ViewState, setView: (v: ViewState) => void }) => {
  const navItems = [
    { id: 'HOME', icon: Home, label: '首页' },
    { id: 'DISCOVER', icon: Compass, label: '发现' },
    { id: 'LIBRARY', icon: Music2, label: '曲库' },
    { id: 'PROFILE', icon: User, label: '个人' },
  ];

  return (
    <nav className="md:hidden fixed bottom-24 left-4 right-4 h-16 glass-panel rounded-2xl flex items-center justify-around px-2 z-40">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setView(item.id as ViewState)}
          className={`relative group flex flex-col items-center justify-center space-y-1 transition-all ${
            currentView === item.id || (item.id === 'PROFILE' && ['FAVORITES', 'PLAYLISTS'].includes(currentView))
              ? 'text-ancient-gold active-glow scale-110' 
              : 'text-bronze-light/40'
          }`}
        >
          {currentView === item.id && (
            <div className="absolute -top-1 w-1 h-1 bg-ancient-gold rounded-full shadow-[0_0_8px_var(--color-ancient-gold)]" />
          )}
          <item.icon size={22} strokeWidth={currentView === item.id ? 2.5 : 1.5} />
          <span className="text-[10px] font-medium tracking-tighter">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

const SearchView = () => {
  const [query, setQuery] = useState('');
  const { playSong } = usePlayer();
  
  const filteredSongs = mockSongs.filter(s => 
    s.title.toLowerCase().includes(query.toLowerCase()) || 
    s.artist.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex-1 p-8 overflow-y-auto scrollbar-hide pb-32">
      <div className="relative mb-12">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-ancient-gold opacity-50" size={24} />
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="寻找沉睡的音律..."
          className="w-full h-16 glass-panel rounded-full pl-16 pr-8 text-xl font-display text-white placeholder:text-bronze/30 focus:border-ancient-gold/60 outline-none transition-all"
        />
      </div>

      {query === '' ? (
        <div>
          <h3 className="text-ancient-gold uppercase text-[10px] tracking-widest font-bold mb-6">热门探索</h3>
          <div className="flex flex-wrap gap-3">
            {['青铜', '金沙', '神树', '祭祀', '大祭司', '纵目'].map(tag => (
              <button 
                key={tag}
                onClick={() => setQuery(tag)}
                className="px-6 py-2 rounded-full border border-bronze/20 hover:border-ancient-gold/40 hover:bg-bronze/5 transition-all text-sm"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-1">
          {filteredSongs.length > 0 ? (
            filteredSongs.map(song => (
              <div 
                key={song.id} 
                onClick={() => playSong(song)}
                className="flex items-center space-x-4 p-4 hover:bg-white/5 rounded-xl transition-colors group cursor-pointer"
              >
                <img src={song.coverUrl} className="w-12 h-12 rounded-lg object-cover" />
                <div className="flex-1">
                  <h4 className="font-bold text-bronze-light">{song.title}</h4>
                  <p className="text-xs text-bronze/60">{song.artist}</p>
                </div>
                <Play size={20} className="text-ancient-gold opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))
          ) : (
            <div className="text-center py-20 text-bronze/40">
              <Bird size={48} className="mx-auto mb-4 opacity-10" />
              <p className="font-display italic">"在厚重的尘土中，没能找到一丝回响。"</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const AppContent = () => {
  const [view, setView] = useState<ViewState>('HOME');
  const [showPlayer, setShowPlayer] = useState(false);

  const renderView = () => {
    switch (view) {
      case 'HOME': return <HomeView setView={setView} />;
      case 'LIBRARY': return <SongListView title="古蜀全辑" songs={mockSongs} />;
      case 'DISCOVER': return <SongListView title="发现秘境" songs={mockSongs.slice(0, 3)} />;
      case 'PROFILE': return <ProfileView setView={setView} />;
      case 'PLAYLIST_DETAIL': return <DetailView type="歌单" title="青铜时代祭祀典礼" setView={setView} />;
      case 'ARTIST_DETAIL': return <DetailView type="艺术家" title="大祭司乐团" setView={setView} />;
      case 'ALBUM_DETAIL': return <DetailView type="专辑" title="金沙幻梦" setView={setView} />;
      case 'HISTORY': return <SongListView title="最近聆听" songs={mockSongs.slice(0, 2)} />;
      case 'LOCAL': return <SongListView title="本地音乐" songs={[]} />;
      case 'OFFLINE': return <SongListView title="离线曲目" songs={[]} />;
      case 'SETTINGS': return <SettingsView setView={setView} />;
      case 'THEME_PICKER': return <ThemePickerView />;
      default: return <HomeView setView={setView} />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-ancient-black text-bronze-light overflow-hidden relative">
      <div className="mask-bg opacity-30" />
      <Sidebar currentView={view} setView={setView} />
      
      <main className="flex-1 flex flex-col relative overflow-hidden">
         {/* Top Header (Mobile) */}
         <div className="md:hidden flex items-center justify-between p-6 glass-panel border-b border-ancient-gold/10">
            <div className="flex items-center space-x-3">
               <div className="w-8 h-8 eye-decoration flex items-center justify-center">
                  <div className="w-2.5 h-2.5 bg-black rounded-full" />
               </div>
               <h1 className="text-xl font-display text-ancient-gold tracking-widest uppercase">古蜀乐章</h1>
            </div>
            <User size={24} className="text-ancient-gold" onClick={() => setView('PROFILE')} />
         </div>

         <div className="flex-1 overflow-hidden relative">
            <AnimatePresence mode="wait">
               <motion.div
                  key={view}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="h-full w-full"
               >
                  {renderView()}
               </motion.div>
            </AnimatePresence>
         </div>

         <BottomNav currentView={view} setView={setView} />
         
         <PlayerControlBar setView={(v) => {
            if (v === 'PLAYER') setShowPlayer(true);
            else setView(v);
         }} />
      </main>

      <AnimatePresence>
        {showPlayer && <ImmersivePlayerView onClose={() => setShowPlayer(false)} />}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <PlayerProvider>
      <AppContent />
    </PlayerProvider>
  );
}
