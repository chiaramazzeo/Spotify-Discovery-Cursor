import { Home, Compass, Library, Plus, ArrowRight, Search } from 'lucide-react';

export default function LeftSidebar() {
  return (
    <div className="w-64 bg-black flex flex-col h-full">
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-8">Spotify</h1>
          <nav className="space-y-2">
            <a href="#" className="flex items-center gap-4 text-gray-400 hover:text-white transition px-4 py-2 rounded-md hover:bg-gray-900">
              <Home className="w-6 h-6" />
              <span className="font-medium">Home</span>
            </a>
            <a href="#" className="flex items-center gap-4 text-white px-4 py-2 rounded-md bg-gray-900">
              <Compass className="w-6 h-6" />
              <span className="font-medium">Discover</span>
            </a>
            <a href="#" className="flex items-center gap-4 text-gray-400 hover:text-white transition px-4 py-2 rounded-md hover:bg-gray-900">
              <Library className="w-6 h-6" />
              <span className="font-medium">Your Library</span>
            </a>
          </nav>
        </div>
        
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-4">
            <button className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition">
              <Plus className="w-5 h-5 text-white" />
            </button>
            <button className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition">
              <ArrowRight className="w-5 h-5 text-white" />
            </button>
          </div>
          
          <div className="flex gap-2 mb-4">
            <button className="px-4 py-1.5 rounded-full bg-gray-800 text-white text-sm font-medium hover:bg-gray-700 transition">
              Playlists
            </button>
            <button className="px-4 py-1.5 rounded-full bg-transparent text-gray-400 text-sm hover:text-white transition">
              Artists
            </button>
            <button className="px-4 py-1.5 rounded-full bg-transparent text-gray-400 text-sm hover:text-white transition">
              Albums
            </button>
          </div>
          
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search in Your Library"
              className="w-full pl-10 pr-4 py-2 rounded-md bg-gray-800 text-white text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>
          
          <div className="space-y-1 text-sm">
            <a href="#" className="block px-4 py-2 text-gray-400 hover:text-white transition rounded-md hover:bg-gray-900">
              Recently Played
            </a>
            <a href="#" className="block px-4 py-2 text-gray-400 hover:text-white transition rounded-md hover:bg-gray-900">
              Liked Songs
            </a>
            <a href="#" className="block px-4 py-2 text-gray-400 hover:text-white transition rounded-md hover:bg-gray-900">
              Local Files
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
