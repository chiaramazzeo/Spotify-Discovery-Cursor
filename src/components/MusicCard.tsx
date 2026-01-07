import { useState } from 'react';
import { Play, Heart, Share2, Plus, MapPin, Calendar, Music } from 'lucide-react';
import { MusicCard as MusicCardType } from '../types';

interface MusicCardProps {
  card: MusicCardType;
}

export default function MusicCard({ card }: MusicCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="group cursor-pointer"
      style={{ perspective: '1000px' }}
      onClick={() => setIsFlipped(!isFlipped)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div 
        className="relative w-full h-80 transition-transform duration-700"
        style={{ 
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
        }}
      >
        {/* Front Side */}
        <div 
          className="absolute inset-0 bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition-all duration-200 flex flex-col"
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
        >
          <div className="relative flex-1 mb-4">
            <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <div className="text-white text-6xl font-bold opacity-20">
                {card.title.charAt(0)}
              </div>
            </div>
            <button 
              className="absolute bottom-2 right-2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg hover:scale-110 z-10"
              onClick={(e) => {
                e.stopPropagation();
                // Play functionality
              }}
            >
              <Play className="w-6 h-6 text-black ml-0.5" />
            </button>
          </div>
          
          <h3 className="text-white font-semibold mb-1 truncate text-lg">{card.title}</h3>
          <p className="text-gray-400 text-sm mb-3 truncate">{card.artist}</p>
          
          <div className="flex flex-wrap gap-1.5 mb-3">
            <span className="px-2 py-0.5 bg-gray-700 text-gray-300 text-xs rounded-full">{card.genre}</span>
            <span className="px-2 py-0.5 bg-gray-700 text-gray-300 text-xs rounded-full">{card.context}</span>
          </div>
          
          <div className="flex items-center justify-between text-xs text-gray-400 mt-auto">
            <span>{card.year}</span>
            <button 
              className="p-1.5 hover:text-green-500 transition"
              onClick={(e) => {
                e.stopPropagation();
                // Like functionality
              }}
            >
              <Heart className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Back Side */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-6 flex flex-col"
          style={{ 
            backfaceVisibility: 'hidden', 
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <div className="flex-1">
            <h3 className="text-white font-bold text-xl mb-2">{card.title}</h3>
            <p className="text-gray-300 text-base mb-4">{card.artist}</p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <Music className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-gray-400 text-xs uppercase">Genre</p>
                  <p className="text-white text-sm font-medium">{card.genre}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-gray-400 text-xs uppercase">Year</p>
                  <p className="text-white text-sm font-medium">{card.year}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-gray-400 text-xs uppercase">Origin</p>
                  <p className="text-white text-sm font-medium capitalize">{card.origin.replace('-', ' ')}</p>
                </div>
              </div>
              
              <div className="pt-2">
                <p className="text-gray-400 text-xs uppercase mb-1">Context</p>
                <span className="inline-block px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">
                  {card.context}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-gray-700">
            <button 
              className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-full text-white text-sm transition"
              onClick={(e) => {
                e.stopPropagation();
                // Share functionality
              }}
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
            <button 
              className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-full text-white text-sm transition"
              onClick={(e) => {
                e.stopPropagation();
                // Add functionality
              }}
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
            <button 
              className="p-2 bg-gray-700 hover:bg-gray-600 rounded-full text-white transition"
              onClick={(e) => {
                e.stopPropagation();
                // Like functionality
              }}
            >
              <Heart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
