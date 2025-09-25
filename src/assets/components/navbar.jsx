
import { Search } from "lucide-react";

// Accept the props in the function signature
export default function Navbar({ search, setSearch }) {
  return (
    <header className="w-full bg-white shadow-sm px-8 py-3 flex items-center justify-between">
      {/* Left side: Breadcrumb & Title */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-blue-600 cursor-pointer hover:underline">Home</span>
        <span className="text-sm text-gray-500">{">"}</span>
        <span className="text-sm font-semibold text-blue-700">Dashboard V2</span>
      </div>

      {/* Center: Search bar */}
      <div className="flex items-center bg-gray-100 rounded-full px-3 py-1 w-96">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search anything..."
          className="bg-transparent outline-none ml-2 w-full text-sm"
          // Link the input value to the search prop
          value={search}
          // Update the search state using the setSearch prop
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Right side: placeholder icons */}
      <div className="flex items-center gap-4 text-gray-500">
        <div className="w-6 h-6 rounded-full bg-gray-200"></div>
        <div className="w-6 h-6 rounded-full bg-gray-200"></div>
        <div className="w-6 h-6 rounded-full bg-gray-200"></div>
      </div>
    </header>
  );
}