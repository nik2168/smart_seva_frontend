import { Outlet, Link, useLocation } from 'react-router-dom'
import { Shield, Home, FileText, Info, Menu, X } from 'lucide-react'
import { useState } from 'react'

const Layout = () => {
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const isActive = (path) => {
    return location.pathname === path
  }

  const navItems = [
    { path: '/', icon: Home, label: 'Dashboard', exact: true },
    { path: '/about', icon: Info, label: 'About', exact: true },
  ]

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50 flex">
      {/* Sidebar Navigation */}
      <aside
        className={`bg-linear-to-b from-blue-600 via-blue-400 to-blue-600 border-r border-blue-300 transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-20'
        } flex flex-col fixed h-screen z-40 shadow-lg`}
      >
        {/* Logo Section */}
        <div className="p-4 border-b border-blue-300/50">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                <div className="p-2 rounded-lg bg-white/20 backdrop-blur-sm">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-lg font-bold text-white">AP Seva</div>
                  <div className="text-xs text-blue-100">Portal</div>
                </div>
              </Link>
            )}
            {!sidebarOpen && (
              <Link to="/" className="flex items-center justify-center w-full">
                <div className="p-2 rounded-lg bg-white/20 backdrop-blur-sm">
                  <Shield className="w-6 h-6 text-white" />
                </div>
              </Link>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                  active
                    ? 'bg-white/20 text-white shadow-md backdrop-blur-sm'
                    : 'text-blue-50 hover:bg-white/10 hover:text-white'
                } ${!sidebarOpen ? 'justify-center' : ''}`}
                title={!sidebarOpen ? item.label : ''}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
              </Link>
            )
          })}
        </nav>

        {/* Footer Section */}
        <div className="p-4 border-t border-blue-300/50">
          {sidebarOpen ? (
            <div className="text-xs text-blue-100 text-center">
              <div className="mb-1">© 2024 AP Seva Portal</div>
              <div>Revenue Department</div>
            </div>
          ) : (
            <div className="flex justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'}`}>
        {/* Top Bar for Mobile */}
        <div className="bg-white border-b border-gray-200 lg:hidden sticky top-0 z-30">
          <div className="flex items-center justify-between p-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-blue-100">
                <Shield className="w-5 h-5 text-blue-600" />
              </div>
              <span className="font-semibold text-gray-900">AP Seva Portal</span>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <main className="min-h-screen">
          <Outlet />
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}

export default Layout