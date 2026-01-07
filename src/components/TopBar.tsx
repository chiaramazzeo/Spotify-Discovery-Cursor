import { ChevronLeft, ChevronRight, Search, User } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="h-16 bg-gradient-to-b from-gray-900 to-black px-6 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full bg-black hover:bg-gray-800 transition">
          <ChevronLeft className="w-5 h-5 text-gray-400" />
        </button>
        <button className="p-2 rounded-full bg-black hover:bg-gray-800 transition">
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
      </div>
      
      <div className="flex-1 max-w-xl mx-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="What do you want to listen to?"
            className="w-full pl-12 pr-4 py-3 rounded-full bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white text-sm"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="px-4 py-2 rounded-full bg-white text-black text-sm font-bold hover:scale-105 transition">
          Sign up
        </button>
        <button className="px-4 py-2 rounded-full bg-transparent text-white text-sm font-bold hover:bg-gray-800 transition border border-gray-600">
          Log in
        </button>
        <button className="p-2 rounded-full bg-black hover:bg-gray-800 transition">
          <User className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
}
