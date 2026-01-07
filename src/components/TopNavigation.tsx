import { Globe } from 'lucide-react';

export default function TopNavigation() {
  return (
    <nav className="w-full px-4 md:px-6 py-4 flex justify-between items-center bg-dark-bg border-b border-gray-800">
      <div className="hidden md:flex items-center gap-6">
        <a href="#" className="text-gray-400 hover:text-white transition">Home</a>
        <a href="#" className="text-white font-medium">Discover</a>
        <a href="#" className="text-gray-400 hover:text-white transition">Your Library</a>
      </div>
      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark-card hover:bg-dark-hover transition text-sm">
          <Globe className="w-4 h-4" />
          <span>EN</span>
        </button>
        <div className="hidden md:flex items-center gap-3">
          <button className="px-4 py-2 rounded-full bg-transparent hover:bg-dark-hover transition text-sm">
            Sign up
          </button>
          <button className="px-4 py-2 rounded-full bg-white text-black hover:bg-gray-200 transition text-sm font-medium">
            Log in
          </button>
        </div>
      </div>
    </nav>
  );
}
