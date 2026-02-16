import { useState, useEffect } from 'react'

const menuItems: { label: string; submenu?: string[] }[] = [
  {
    label: 'About Us',
    submenu: ['Our Vision', 'Our Mission', 'Board Members', 'From the Desk of Directors', 'Partners', 'Transparency'],
  },
  { label: 'Our Work', submenu: ['Programs', 'Impact', 'Partnerships'] },
  { label: 'Success Stories', submenu: ['Stories', 'Videos'] },
  { label: 'Help Us', submenu: ['Donate', 'Volunteer', 'Fundraise'] },
  { label: 'Get Involved', submenu: ['Events', 'Membership'] },
  { label: 'Blogs', submenu: ['Latest Posts', 'Categories'] },
  { label: 'Contact Us', submenu: ['Contact Form', 'Locations'] },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({})

  useEffect(() => {
    console.log('Header mounted')
  }, [])

  function toggleMenu(label: string) {
    setOpenMenus((s) => ({ ...s, [label]: !s[label] }))
  }

  return (
    <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white">
      <div id="debug-header" style={{ border: '2px solid lime', padding: '6px', textAlign: 'center', fontWeight: 600 }}>
        HEADER COMPONENT LOADED
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 flex items-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-md flex items-center justify-center overflow-hidden">
                <img src="/vite.svg" alt="logo" className="object-cover w-full h-full" />
              </div>
            </div>
            <span className="font-semibold text-lg tracking-wide hidden sm:inline">Organization Name</span>
          </div>

          {/* Desktop nav */}
          <nav className="flex items-center space-x-4">
            {menuItems.map((m) => (
              <div key={m.label} className="relative group">
                <button className="px-3 py-2 hover:bg-white hover:bg-opacity-10 rounded-md flex items-center gap-2">
                  <span>{m.label}</span>
                </button>

                {m.submenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white text-gray-900 rounded-md shadow-lg hidden group-hover:block z-20">
                    <ul className="p-2">
                      {m.submenu.map((s) => (
                        <li key={s} className="py-2 px-3 rounded hover:bg-gray-100 cursor-pointer">{s}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}

            <button className="ml-4 bg-yellow-400 text-black px-4 py-2 rounded-md font-semibold hover:brightness-95">Donate Now</button>
            <button className="ml-2 border border-white/30 px-4 py-2 rounded-md hover:bg-white hover:bg-opacity-10">Login In</button>
          </nav>

          {/* Mobile button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md focus:outline-none bg-white bg-opacity-10"
              aria-expanded={mobileOpen}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile panel */}
      <div className={`md:hidden ${mobileOpen ? 'block' : 'hidden'} bg-white bg-opacity-5`}>
        <div className="px-4 pt-4 pb-6 space-y-1">
          {menuItems.map((m) => (
            <div key={m.label}>
              <div className="flex items-center justify-between">
                <button
                  onClick={() => (m.submenu ? toggleMenu(m.label) : undefined)}
                  className="w-full text-left px-2 py-2 rounded-md hover:bg-white hover:bg-opacity-10 flex items-center justify-between"
                >
                  <span>{m.label}</span>
                  {m.submenu && (
                    <svg className={`h-5 w-5 ml-3 transform ${openMenus[m.label] ? 'rotate-180' : 'rotate-0'} transition-transform`} viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              </div>

              {m.submenu && (
                <div className={`${openMenus[m.label] ? 'block' : 'hidden'} mt-1 pl-4`}>
                  <ul className="space-y-1">
                    {m.submenu.map((s) => (
                      <li key={s} className="py-2 px-2 rounded-md hover:bg-white hover:bg-opacity-10">{s}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}

          <div className="pt-2 flex gap-2">
            <button className="flex-1 bg-yellow-400 text-black px-4 py-2 rounded-md font-semibold">Donate Now</button>
            <button className="flex-1 border border-white/30 px-4 py-2 rounded-md">Login In</button>
          </div>
        </div>
      </div>
    </header>
  )
}
