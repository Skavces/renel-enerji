import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import Logo from './Logo'

const hizmetlerDropdown = [
  {
    category: 'GES Kurulum',
    items: [
      { label: 'Tarımsal Sulama GES', to: '/hizmetler/sulama' },
      { label: 'Arazi & Çatı Tipi GES', to: '/hizmetler/cati-arazi' },
      { label: 'Bağ Evi Depolamalı GES', to: '/hizmetler/bag-evi' },
      { label: 'EV Şarj İstasyonu', to: '/hizmetler/ev-sarj' },
    ],
  },
  {
    category: 'Isıtma & Soğutma',
    items: [
      { label: 'Isı Pompası', to: '/hizmetler/isi-pompasi' },
    ],
  },
  {
    category: 'Bakım & Onarım',
    items: [
      { label: 'GES Bakım & Onarım', to: '/hizmetler/ges-bakim-onarim' },
    ],
  },
  {
    category: 'Elektrik & YG',
    items: [
      { label: 'Elektrik Altyapı Bakımı', to: '/hizmetler/elektrik-altyapi-bakimi' },
      { label: 'Trafo İşletme Sorumluluğu', to: '/hizmetler/trafo-isletme-sorumlulugu' },
    ],
  },
  {
    category: 'Danışmanlık',
    items: [
      { label: 'Proje Danışmanlığı', to: '/hizmetler/proje-danismanlik' },
      { label: 'Enerji Danışmanlığı', to: '/hizmetler/enerji-danismanlik' },
    ],
  },
]

const hesaplamaDropdown = [
  {
    category: 'Güneş Enerjisi',
    items: [
      { label: 'Tasarruf Hesaplayıcı', to: '/tasarruf-hesaplayici' },
    ],
  },
  {
    category: 'Isıtma & Soğutma',
    items: [
      { label: 'Isı Pompası Kapasite Hesabı', to: '/isi-pompasi-hesaplayici' },
    ],
  },
]

const navLinks = [
  { label: 'Anasayfa', to: '/' },
  { label: 'Kurumsal', to: '/kurumsal' },
  { label: 'Hizmetler', to: '/hizmetler', dropdown: hizmetlerDropdown },
  { label: 'Hesaplama Araçları', dropdown: hesaplamaDropdown },
  { label: 'Projelerimiz', to: '/projelerimiz' },
  { label: 'Referanslar', to: '/referanslar' },
  { label: 'Blog', to: '/blog' },
  { label: 'S.S.S.', to: '/sss' },
  { label: 'İletişim', to: '/iletisim' },
]

function isDropdownActive(link, pathname) {
  return link.to
    ? pathname.startsWith(link.to)
    : link.dropdown.some(group => group.items.some(item => item.to === pathname))
}

export default function Navbar() {
  const { pathname, key: locationKey } = useLocation()
  const [previousLocationKey, setPreviousLocationKey] = useState(locationKey)
  const [open, setOpen] = useState(false)
  const [mobileOpenKey, setMobileOpenKey] = useState({})
  const [openKey, setOpenKey] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const isHome = pathname === '/'
  const transparent = isHome && !scrolled && !open
  const closeTimer = useRef(null)

  if (locationKey !== previousLocationKey) {
    setPreviousLocationKey(locationKey)
    setOpen(false)
    setMobileOpenKey({})
    setOpenKey(null)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => () => clearTimeout(closeTimer.current), [locationKey])

  function openDropdown(key) {
    clearTimeout(closeTimer.current)
    setOpenKey(key)
  }

  function scheduleClose(key) {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpenKey(current => current === key ? null : current), 120)
  }

  return (
    <>
      <nav className={`sticky top-0 z-50 transition-all duration-500 ${transparent ? 'bg-transparent' : 'bg-white shadow-lg'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-24 gap-6">
          {/* Logo */}
          <Link to="/" className="flex items-center select-none" aria-label="RenEl Enerji Ana Sayfa">
            <Logo textWhite={transparent} className="h-16 lg:h-14 xl:h-16 w-auto" />
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-2.5 xl:gap-5">
            {navLinks.map(l => {
              if (!l.dropdown) {
                return (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.to === '/'}
                    className={({ isActive }) =>
                      `font-medium text-sm xl:text-base whitespace-nowrap transition-colors relative group ${
                        transparent
                          ? isActive ? 'text-[#448834] drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]' : 'text-white hover:text-[#448834] drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]'
                          : isActive ? 'text-[#448834]' : 'text-gray-700 hover:text-[#448834]'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {l.label}
                        <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#448834] transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                      </>
                    )}
                  </NavLink>
                )
              }

              const isActive = isDropdownActive(l, pathname)
              const dropdownOpen = openKey === l.label
              const triggerClass = `font-medium text-sm xl:text-base whitespace-nowrap transition-colors relative group inline-flex items-center gap-1 ${
                transparent
                  ? isActive ? 'text-[#448834] drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]' : 'text-white hover:text-[#448834] drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]'
                  : isActive ? 'text-[#448834]' : 'text-gray-700 hover:text-[#448834]'
              }`
              const triggerContent = (
                <>
                  {l.label}
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                  />
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#448834] transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </>
              )
              return (
                <div
                  key={l.label}
                  className="h-24 flex items-center"
                  onMouseEnter={() => openDropdown(l.label)}
                  onMouseLeave={() => scheduleClose(l.label)}
                  onBlur={event => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setOpenKey(current => current === l.label ? null : current)
                    }
                  }}
                  onKeyDown={event => {
                    if (event.key === 'Escape' && dropdownOpen) {
                      event.currentTarget.firstElementChild.focus()
                      setOpenKey(null)
                    }
                  }}
                >
                  {l.to ? (
                    <NavLink to={l.to} aria-expanded={dropdownOpen} className={triggerClass} onFocus={() => openDropdown(l.label)}>
                      {triggerContent}
                    </NavLink>
                  ) : (
                    <button
                      type="button"
                      aria-expanded={dropdownOpen}
                      className={triggerClass}
                      onClick={() => {
                        clearTimeout(closeTimer.current)
                        // Hover zaten açar; tıklama kapatırsa fareyle üstüne gelip tıklayan menüyü kaybeder. Kapatma: Esc / dışarı çıkma.
                        setOpenKey(l.label)
                      }}
                    >
                      {triggerContent}
                    </button>
                  )}

                  {/* Dropdown panel */}
                  {dropdownOpen && (
                    <div
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-max max-w-[calc(100vw-3rem)] z-50"
                      onMouseEnter={() => openDropdown(l.label)}
                    >
                      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4">
                      <div className="flex flex-wrap gap-x-6 gap-y-4">
                        {l.dropdown.map((group) => (
                          <div key={group.category}>
                            <p className="text-[10px] font-bold text-[#448834] uppercase tracking-widest mb-2 px-1">
                              {group.category}
                            </p>
                            <ul className="space-y-0.5">
                              {group.items.map((item) => (
                                <li key={item.to}>
                                  <Link
                                    to={item.to}
                                    onClick={() => setOpenKey(null)}
                                    className={`block px-2 py-1.5 rounded-lg text-sm transition-colors whitespace-nowrap ${
                                      pathname === item.to
                                        ? 'bg-[#448834]/10 text-[#448834] font-semibold'
                                        : 'text-gray-700 hover:bg-gray-50 hover:text-[#448834]'
                                    }`}
                                  >
                                    {item.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-4 lg:hidden">
            <button
              className={`lg:hidden p-2 transition-colors ${transparent ? 'text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]' : 'text-gray-700'}`}
              onClick={() => { setOpen(o => !o); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
              aria-label="Menü"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-1 shadow-lg">
            {navLinks.map(l => {
              if (!l.dropdown) {
                return (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.to === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `font-medium py-2 border-b border-gray-100 transition-colors ${isActive ? 'text-[#448834]' : 'text-gray-700 hover:text-[#448834]'}`
                    }
                  >
                    {l.label}
                  </NavLink>
                )
              }

              const isActive = isDropdownActive(l, pathname)
              const mobileDropdownOpen = Boolean(mobileOpenKey[l.label])
              return (
                <div key={l.label} className="border-b border-gray-100">
                  <button
                    type="button"
                    aria-expanded={mobileDropdownOpen}
                    onClick={() => setMobileOpenKey(current => ({ ...current, [l.label]: !current[l.label] }))}
                    className={`w-full flex items-center justify-between font-medium py-2 transition-colors ${isActive ? 'text-[#448834]' : 'text-gray-700'}`}
                  >
                    {l.label}
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${mobileDropdownOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {mobileDropdownOpen && (
                    <div className="pb-2 pl-3 flex flex-col gap-3">
                      {l.to && (
                        <Link
                          to={l.to}
                          onClick={() => setOpen(false)}
                          className="text-sm text-gray-500 hover:text-[#448834] transition-colors"
                        >
                          Tüm Hizmetler →
                        </Link>
                      )}
                      {l.dropdown.map((group) => (
                        <div key={group.category}>
                          <p className="text-[10px] font-bold text-[#448834] uppercase tracking-widest mb-1.5">
                            {group.category}
                          </p>
                          <ul className="space-y-1">
                            {group.items.map((item) => (
                              <li key={item.to}>
                                <Link
                                  to={item.to}
                                  onClick={() => setOpen(false)}
                                  className={`block text-sm py-0.5 transition-colors ${
                                    pathname === item.to ? 'text-[#448834] font-semibold' : 'text-gray-600 hover:text-[#448834]'
                                  }`}
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </nav>
    </>
  )
}
