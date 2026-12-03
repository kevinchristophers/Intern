const navItems = ['Dashboard', 'Users', 'Tasks', 'Reports', 'Settings']

export default function Sidebar({ activeItem = 'Dashboard', onSelect }) {
  return (
    <aside className="w-60 bg-gray-900 text-gray-100 min-h-screen flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-gray-800">
        <span className="text-xl font-bold tracking-wide">MyAdmin</span>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = item === activeItem
          return (
            <button
              key={item}
              onClick={() => onSelect?.(item)}
              className={`w-full text-left px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              {item}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
