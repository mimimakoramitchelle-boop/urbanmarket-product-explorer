function Navbar({ searchQuery, onSearchChange, productCount }) {
  return (
    <header className="sticky top-0 z-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
            Urban<span className="text-blue-600">Market</span>
          </h1>
          <span className="sm:hidden text-xs font-semibold text-slate-500">
            {productCount} items
          </span>
        </div>

        <div className="flex items-center gap-4 flex-1 sm:max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search products..."
            className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
          />
          <span className="hidden sm:inline-block text-xs font-semibold text-slate-500 shrink-0">
            {productCount} items
          </span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;