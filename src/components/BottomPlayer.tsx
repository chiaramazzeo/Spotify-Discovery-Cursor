import { Heart, Shuffle, SkipBack, Play, SkipForward, Repeat, Volume2, List, Monitor } from 'lucide-react';

export default function BottomPlayer() {
  return (
    <div className="h-24 bg-black border-t border-gray-800 px-4 flex items-center justify-between">
      {/* Current Track */}
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <div className="w-14 h-14 bg-gray-700 rounded flex-shrink-0"></div>
        <div className="min-w-0 flex-1">
          <p className="text-white text-sm font-medium truncate">Love The Way You Lie</p>
          <p className="text-gray-400 text-xs truncate">Eminem, Rihanna</p>
        </div>
        <button className="p-2 hover:text-green-500 transition text-gray-400">
          <Heart className="w-5 h-5" />
        </button>
      </div>
      
      {/* Player Controls */}
      <div className="flex flex-col items-center flex-1 max-w-2xl">
        <div className="flex items-center gap-4 mb-2">
          <button className="p-2 text-gray-400 hover:text-white transition">
            <Shuffle className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-400 hover:text-white transition">
            <SkipBack className="w-5 h-5" />
          </button>
          <button className="p-2 bg-white text-black rounded-full hover:scale-105 transition">
            <Play className="w-5 h-5 ml-0.5" />
          </button>
          <button className="p-2 text-gray-400 hover:text-white transition">
            <SkipForward className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-400 hover:text-white transition">
            <Repeat className="w-5 h-5" />
          </button>
        </div>
        <div className="flex items-center gap-2 w-full">
          <span className="text-xs text-gray-400">2:35</span>
          <div className="flex-1 h-1 bg-gray-700 rounded-full relative group cursor-pointer">
            <div className="h-full bg-white rounded-full" style={{ width: '60%' }}></div>
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition"></div>
          </div>
          <span className="text-xs text-gray-400">4:23</span>
        </div>
      </div>
      
      {/* Volume & Other Controls */}
      <div className="flex items-center gap-2 flex-1 justify-end">
        <button className="p-2 text-gray-400 hover:text-white transition">
          <List className="w-5 h-5" />
        </button>
        <button className="p-2 text-gray-400 hover:text-white transition">
          <Monitor className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <Volume2 className="w-5 h-5 text-gray-400" />
          <div className="w-24 h-1 bg-gray-700 rounded-full relative group cursor-pointer">
            <div className="h-full bg-white rounded-full" style={{ width: '70%' }}></div>
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
