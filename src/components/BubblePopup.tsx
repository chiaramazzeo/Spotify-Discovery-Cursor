import { X } from 'lucide-react';
import { MusicCard } from '../types';
import MusicCardComponent from './MusicCard';

interface BubblePopupProps {
  recommendations: MusicCard[];
  onClose: () => void;
}

export default function BubblePopup({ recommendations, onClose }: BubblePopupProps) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Get out of your bubble</h2>
            <p className="text-gray-400 text-sm">Discover music beyond your usual taste</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-800 transition text-gray-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendations.map(card => (
            <MusicCardComponent key={card.id} card={card} />
          ))}
        </div>
      </div>
    </div>
  );
}
