import { useState } from 'react';
import { Compass, Users, Map, ChevronDown, ChevronUp } from 'lucide-react';
import { genres, contexts, origins, regions, countriesByRegion } from '../data';
import { FilterState } from '../types';

interface FilterPanelProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export default function FilterPanel({ filters, onFiltersChange }: FilterPanelProps) {
  const [expandedRegions, setExpandedRegions] = useState<Record<string, boolean>>({});

  const toggleRegion = (region: string) => {
    setExpandedRegions(prev => ({
      ...prev,
      [region]: !prev[region]
    }));
  };

  const toggleGenre = (genre: string) => {
    const newGenres = filters.genres.includes(genre)
      ? filters.genres.filter(g => g !== genre)
      : [...filters.genres, genre];
    onFiltersChange({ ...filters, genres: newGenres });
  };

  const toggleContext = (context: string) => {
    const newContexts = filters.contexts.includes(context)
      ? filters.contexts.filter(c => c !== context)
      : [...filters.contexts, context];
    onFiltersChange({ ...filters, contexts: newContexts });
  };

  const toggleOrigin = (origin: string) => {
    const newOrigins = filters.origins.includes(origin)
      ? filters.origins.filter(o => o !== origin)
      : [...filters.origins, origin];
    onFiltersChange({ ...filters, origins: newOrigins });
  };

  const setYearFilter = (filter: 'all' | 'classic' | 'contemporary' | 'custom') => {
    onFiltersChange({ ...filters, yearFilter: filter });
  };

  const setYearRange = (range: [number, number]) => {
    onFiltersChange({ ...filters, yearRange: range });
  };

  return (
    <div className="w-full bg-transparent">
      <div className="flex gap-2 mb-6">
        <button className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white text-black font-medium text-sm hover:scale-105 transition">
          <Compass className="w-4 h-4" />
          <span>Explore</span>
        </button>
        <button className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-gray-800 text-gray-400 hover:bg-gray-700 transition text-sm">
          <Users className="w-4 h-4" />
          <span>Friends</span>
        </button>
      </div>

      <h2 className="text-xl font-semibold mb-6 text-white">Filters</h2>

      {/* GENRE Section */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-400 mb-3 uppercase">Genre</h3>
        <div className="flex flex-wrap gap-2 mb-3">
          {genres.map(genre => (
            <button
              key={genre}
              onClick={() => toggleGenre(genre)}
              className={`px-4 py-2 rounded-full text-sm transition ${
                filters.genres.includes(genre)
                  ? 'bg-white text-black font-medium hover:scale-105'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Type genre"
          className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-gray-600 text-sm"
        />
      </div>

      {/* CONTEXT Section */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-400 mb-3 uppercase">Context</h3>
        <div className="flex flex-wrap gap-2 mb-3">
          {contexts.map(context => (
            <button
              key={context}
              onClick={() => toggleContext(context)}
              className={`px-4 py-2 rounded-full text-sm transition ${
                filters.contexts.includes(context)
                  ? 'bg-white text-black font-medium hover:scale-105'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {context}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Type context"
          className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-gray-600 text-sm"
        />
      </div>

      {/* YEAR Section */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-400 mb-3 uppercase">Year</h3>
        <div className="flex flex-wrap gap-2 mb-3">
          {(['All Time', 'Classic', 'Contemporary'] as const).map(option => {
            const value = option === 'All Time' ? 'all' : option.toLowerCase() as 'classic' | 'contemporary';
            return (
              <button
                key={option}
                onClick={() => setYearFilter(value)}
                className={`px-4 py-2 rounded-full text-sm transition ${
                  filters.yearFilter === value
                    ? 'bg-white text-black font-medium hover:scale-105'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
        <input
          type="text"
          placeholder="Type year"
          className="w-full px-4 py-2 rounded-lg bg-dark-card border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-gray-600 text-sm mb-3"
        />
        <div className="relative py-4">
          <div className="relative h-2 bg-gray-700 rounded-lg">
            {/* Active range indicator */}
            <div 
              className="absolute h-2 bg-green-500 rounded-lg top-0"
              style={{
                left: `${((filters.yearRange[0] - 1000) / (2025 - 1000)) * 100}%`,
                width: `${((filters.yearRange[1] - filters.yearRange[0]) / (2025 - 1000)) * 100}%`
              }}
            />
            {/* Min range slider - positioned to handle left side */}
            <input
              type="range"
              min="1000"
              max="2025"
              value={filters.yearRange[0]}
              onChange={(e) => {
                const newMin = parseInt(e.target.value);
                if (newMin <= filters.yearRange[1]) {
                  setYearRange([newMin, filters.yearRange[1]]);
                }
              }}
              className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer"
              style={{ 
                zIndex: filters.yearRange[0] > filters.yearRange[1] - 50 ? 3 : 2,
                pointerEvents: 'auto'
              }}
            />
            {/* Max range slider - positioned to handle right side */}
            <input
              type="range"
              min="1000"
              max="2025"
              value={filters.yearRange[1]}
              onChange={(e) => {
                const newMax = parseInt(e.target.value);
                if (newMax >= filters.yearRange[0]) {
                  setYearRange([filters.yearRange[0], newMax]);
                }
              }}
              className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer"
              style={{ 
                zIndex: filters.yearRange[1] < filters.yearRange[0] + 50 ? 3 : 2,
                pointerEvents: 'auto'
              }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>1000</span>
            <span className="text-white font-medium">{filters.yearRange[0]} - {filters.yearRange[1]}</span>
            <span>2025</span>
          </div>
        </div>
      </div>

      {/* ORIGIN Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-gray-400 uppercase">Origin</h3>
          <button className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition">
            <Map className="w-4 h-4 text-gray-400" />
          </button>
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          {origins.map(origin => (
            <button
              key={origin}
              onClick={() => toggleOrigin(origin)}
              className={`px-4 py-2 rounded-full text-sm transition flex items-center gap-2 ${
                filters.origins.includes(origin)
                  ? 'bg-white text-black font-medium hover:scale-105'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              <span className="text-lg">🏳️</span>
              {origin}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {regions.map(region => {
            const isExpanded = expandedRegions[region];
            const countries = countriesByRegion[region] || [];
            const popularCountries = origins.filter(country => 
              countries.some(c => c.toLowerCase() === country.toLowerCase())
            );
            
            return (
              <div key={region} className="bg-gray-800 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleRegion(region)}
                  className={`w-full flex items-center justify-between px-4 py-2 text-sm transition ${
                    filters.origins.includes(region)
                      ? 'bg-white text-black font-medium'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  <span>{region}</span>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  )}
                </button>
                
                {isExpanded && (
                  <div className="p-3 space-y-2 border-t border-gray-700">
                    {/* Popular countries (clickable) */}
                    {popularCountries.length > 0 && (
                      <div>
                        <p className="text-xs text-gray-500 mb-2 uppercase">Popular</p>
                        <div className="flex flex-wrap gap-2">
                          {popularCountries.map(country => (
                            <button
                              key={country}
                              onClick={() => toggleOrigin(country)}
                              className={`px-3 py-1.5 rounded-full text-xs transition flex items-center gap-1.5 ${
                                filters.origins.includes(country)
                                  ? 'bg-white text-black font-medium hover:scale-105'
                                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                              }`}
                            >
                              <span>🏳️</span>
                              {country}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* All countries in region */}
                    <div>
                      <p className="text-xs text-gray-500 mb-2 uppercase">All Countries</p>
                      <div className="flex flex-wrap gap-2">
                        {countries.map(country => (
                          <button
                            key={country}
                            onClick={() => toggleOrigin(country)}
                            className={`px-3 py-1.5 rounded-full text-xs transition ${
                              filters.origins.includes(country)
                                ? 'bg-white text-black font-medium hover:scale-105'
                                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                            }`}
                          >
                            {country}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
