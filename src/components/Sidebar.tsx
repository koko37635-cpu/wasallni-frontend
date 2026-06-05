function Sidebar({ open }: { open: boolean }) {
  return (
    <aside
      className={`${
        open ? 'w-64' : 'w-20'
      } bg-gradient-to-b from-gray-900 to-gray-800 text-white transition-all duration-300 overflow-y-auto h-screen`}
    >
      <div className="p-6 text-xl font-bold border-b border-gray-700 flex items-center justify-center">
        {open ? '🍕 وصللي' : '🍕'}
      </div>
      <nav className="p-4 space-y-2">
        {[
          { path: '/', label: 'لوحة المراقبة', icon: '📊' },
          { path: '/orders', label: 'الطلبات', icon: '📦' },
          { path: '/inventory', label: 'المخزون', icon: '📦' },
          { path: '/analytics', label: 'التحليلات', icon: '📈' },
          { path: '/branches', label: 'الفروع', icon: '🏪' },
          { path: '/settings', label: 'الإعدادات', icon: '⚙️' },
        ].map((item) => (
          <a
            key={item.path}
            href={item.path}
            className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
          >
            <span className="text-xl">{item.icon}</span>
            {open && <span>{item.label}</span>}
          </a>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
