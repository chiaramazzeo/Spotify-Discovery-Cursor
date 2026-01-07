import { Search, Library, Plus } from 'lucide-react';

export default function BottomNavigation() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-dark-bg border-t border-gray-800 md:hidden">
      <div className="flex justify-around items-center py-3">
        <button className="flex flex-col items-center gap-1 text-white">
          <Search className="w-6 h-6" />
          <span className="text-xs">Discover</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <Library className="w-6 h-6" />
          <span className="text-xs">Library</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <Plus className="w-6 h-6" />
          <span className="text-xs">Create</span>
        </button>
      </div>
    </nav>
  );
}
