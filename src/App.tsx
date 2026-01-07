import { useState, useMemo } from 'react';
import LeftSidebar from './components/LeftSidebar';
import TopBar from './components/TopBar';
import BottomPlayer from './components/BottomPlayer';
import FilterPanel from './components/FilterPanel';
import FeaturedContent from './components/FeaturedContent';
import MusicCard from './components/MusicCard';
import BubblePopup from './components/BubblePopup';
import { sampleMusicCards, bubbleRecommendations } from './data';
import { FilterState } from './types';

function App() {
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [showDesktopFilters, setShowDesktopFilters] = useState(true);
  const [showBubblePopup, setShowBubblePopup] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    genres: ['Pop'],
    contexts: ['Party'],
    yearRange: [1000, 1512],
    yearFilter: 'all',
    origins: ['Asia']
  });

  // Filter music cards based on selected filters
  const filteredCards = useMemo(() => {
    return sampleMusicCards.filter(card => {
      // Filter by genre - if genres array is empty, show all
      if (filters.genres.length > 0 && !filters.genres.includes(card.genre)) {
        return false;
      }
      
      // Filter by context - if contexts array is empty, show all
      if (filters.contexts.length > 0) {
        const cardContext = card.context.replace(/-/g, ' ').toLowerCase();
        const matchesContext = filters.contexts.some(context => {
          const filterContext = context.toLowerCase();
          return cardContext.includes(filterContext) || filterContext.includes(cardContext);
        });
        if (!matchesContext) {
          return false;
        }
      }
      
      // Filter by year range
      if (filters.yearFilter === 'custom' || filters.yearFilter === 'all') {
        if (card.year < filters.yearRange[0] || card.year > filters.yearRange[1]) {
          return false;
        }
      } else if (filters.yearFilter === 'classic') {
        if (card.year >= 2000) {
          return false;
        }
      } else if (filters.yearFilter === 'contemporary') {
        if (card.year < 2000) {
          return false;
        }
      }
      
      // Filter by origin - if origins array is empty, show all
      if (filters.origins.length > 0) {
        const cardOrigin = card.origin.toLowerCase().replace(/-/g, ' ');
        const matchesOrigin = filters.origins.some(origin => {
          const originLower = origin.toLowerCase();
          // Check if it's a region match
          if (originLower === 'north america' && (cardOrigin.includes('north') || cardOrigin.includes('america'))) return true;
          if (originLower === 'south america' && (cardOrigin.includes('south') || cardOrigin.includes('america'))) return true;
          if (originLower === 'asia' && cardOrigin.includes('asia')) return true;
          if (originLower === 'europe' && cardOrigin.includes('europe')) return true;
          if (originLower === 'africa' && cardOrigin.includes('africa')) return true;
          // For country names, check if they match
          if (cardOrigin.includes(originLower) || originLower.includes(cardOrigin)) return true;
          return false;
        });
        if (!matchesOrigin) {
          return false;
        }
      }
      
      return true;
    });
  }, [filters]);

  return (
    <div className="h-screen bg-black flex flex-col overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Spotify style */}
        <div className="hidden md:block w-64 flex-shrink-0">
          <LeftSidebar />
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <TopBar />
          
          <div className="flex-1 overflow-y-auto bg-gradient-to-b from-gray-900 via-gray-900 to-black">
            <div className="p-6 md:p-8">
              {/* Filter Panel - Now as a section in main content */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">Discover</h2>
                  <button
                    onClick={() => setShowMobileFilters(!showMobileFilters)}
                    className="md:hidden px-4 py-2 rounded-full bg-gray-800 text-white text-sm hover:bg-gray-700 transition"
                  >
                    {showMobileFilters ? 'Hide Filters' : 'Show Filters'}
                  </button>
                  <button
                    onClick={() => setShowDesktopFilters(!showDesktopFilters)}
                    className="hidden md:flex px-4 py-2 rounded-full bg-gray-800 text-white text-sm hover:bg-gray-700 transition"
                  >
                    {showDesktopFilters ? 'Hide Filters' : 'Show Filters'}
                  </button>
                </div>
                
                {/* Filters - Horizontal layout on desktop, collapsible on mobile */}
                <div className={`${showMobileFilters ? 'block' : 'hidden'} ${showDesktopFilters ? 'md:block' : 'md:hidden'} mb-8`}>
                  <FilterPanel filters={filters} onFiltersChange={setFilters} />
                </div>
              </div>
              
              <FeaturedContent onBubbleClick={() => setShowBubblePopup(true)} resultCount={filteredCards.length} />
              
              {/* Results Section */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">Results</h3>
                  <span className="text-gray-400 text-sm">{filteredCards.length} result{filteredCards.length !== 1 ? 's' : ''}</span>
                </div>
                
                {/* Music Cards Grid - Vertical flippable cards */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {filteredCards.map(card => (
                    <MusicCard key={card.id} card={card} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Player Bar */}
      <BottomPlayer />
      
      {/* Bubble Popup */}
      {showBubblePopup && (
        <BubblePopup 
          recommendations={bubbleRecommendations} 
          onClose={() => setShowBubblePopup(false)} 
        />
      )}
    </div>
  );
}

export default App;
