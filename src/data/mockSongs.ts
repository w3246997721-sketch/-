export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  audioUrl: string;
  lyrics: string;
  duration: number; // in seconds
  genre: string;
  description?: string;
}

export const mockSongs: Song[] = [
  {
    id: "1",
    title: "青铜之鸣 (Bronze Resonance)",
    artist: "古蜀乐团 (Old Shu Ensemble)",
    album: "三星堆幻想 (Sanxingdui Fantasy)",
    coverUrl: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&q=80&w=800",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: 372,
    genre: "Ambient / Traditional",
    lyrics: "[00:00.00] (Bronze bells ringing in the distance)\n[00:15.00] 沉睡三千年 (Sleeping for three thousand years)\n[00:22.00] 一梦醒金沙 (One dream awakens at Jinsha)\n[00:30.00] 纵目望千古 (Eyes looking through eternity)\n[00:38.00] 神鸟绕金塔 (Sacred birds circling the gold tower)\n[00:46.00] \n[00:50.00] (The sound of ancient flutes begins)\n[01:10.00] 青铜映月光 (Bronze reflecting moonlight)\n[01:18.00] 祭坛烟火长 (Altar fires burning long)\n[01:26.00] 蜀地多奇宝 (Shu land full of wonders)\n[01:34.00] 乐章永流芳 (The melody flows forever)",
    description: "Inspired by the resonance of bronze bells found in the pits."
  },
  {
    id: "2",
    title: "金沙流韵 (Jinsha Silk)",
    artist: "锦绣山河 (Jinxiu Mountains)",
    album: "锦城旧事 (Old Tales of Jin City)",
    coverUrl: "https://images.unsplash.com/photo-1599708139504-f4211163ed8d?auto=format&fit=crop&q=80&w=800",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: 425,
    genre: "Classical / Cinematic",
    lyrics: "[00:00.00] (Ocean waves blending with Guzheng)\n[00:20.00] 金轮转动 (The sun wheel turns)\n[00:28.00] 四鸟齐飞 (Four birds fly together)\n[00:36.00] 穿越迷雾 (Through the mist)\n[00:44.00] 寻找故归 (Searching for home)\n[01:00.00] 辉煌的余晖 (Glorious afterglow)\n[01:08.00] 刻在金叶上 (Carved on golden leaves)",
    description: "A piece celebrating the Sun and Immortal Birds gold foil."
  },
  {
    id: "3",
    title: "神树通天 (Sacred Tree)",
    artist: "图腾 (Totem)",
    album: "秘境 (Hidden Realm)",
    coverUrl: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: 312,
    genre: "New Age",
    lyrics: "[00:00.00] (Wind blowing through leaves)\n[00:10.00] 九枝九鸟 (Nine branches, nine birds)\n[00:18.00] 连地通天 (Connecting earth and sky)\n[00:26.00] 龙游其根 (Dragons roam at the roots)\n[00:34.00] 灵守其巅 (Spirits guard the peak)\n[00:45.00] 岁月无声 (Years are silent)\n[00:53.00] 铜影千年 (Bronze shadows for a millennium)",
    description: "Atmospheric textures representing the magnificent Bronze Sacred Tree."
  },
  {
    id: "4",
    title: "纵目神面 (Mask of Eternity)",
    artist: "神秘人 (The Mysterious One)",
    album: "三星之魂 (Soul of Sanxing)",
    coverUrl: "https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=800",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    duration: 284,
    genre: "Techno / Ethnic",
    lyrics: "[00:00.00] (Deep bass pulse like a heartbeat)\n[00:12.00] 纵目 (Eyes protruding)\n[00:18.00] 宽耳 (Ears wide)\n[00:24.00] 听风 (Listening to the wind)\n[00:30.00] 看海 (Watching the sea)\n[00:36.00] 我们是谁? (Who are we?)\n[00:42.00] 我们来自何方? (Where do we come from?)\n[00:50.00] (Drums intensify)",
    description: "Electronic beats mixed with ancient percussion."
  }
];
