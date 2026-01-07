import { Shuffle } from 'lucide-react';

interface FeaturedContentProps {
  onBubbleClick: () => void;
  resultCount: number;
}

export default function FeaturedContent({ onBubbleClick, resultCount }: FeaturedContentProps) {
  return (
    <div className="mb-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <p className="text-gray-400 text-sm">{resultCount} results</p>
        <button 
          onClick={onBubbleClick}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black hover:scale-105 transition text-sm font-bold w-fit"
        >
          <Shuffle className="w-4 h-4" />
          <span>Get out of your bubble</span>
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg p-6 hover:scale-105 transition cursor-pointer group relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-1 text-white">Some nights</h3>
            <p className="text-gray-200 mb-4">The Echoes</p>
            <div className="flex items-center gap-2 text-sm text-white/90">
              <span>Pop</span>
              <span className="mx-2">•</span>
              <span>Study</span>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg p-6 hover:scale-105 transition cursor-pointer group relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-1 text-white">Electric Dreams</h3>
            <p className="text-gray-200 mb-4">DJ Nova</p>
            <div className="flex items-center gap-2 text-sm text-white/90">
              <span>Electronic</span>
              <span className="mx-2">•</span>
              <span>Travel</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
