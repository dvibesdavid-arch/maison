import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'

// Replace this with the dealership WhatsApp number, using country code without + or spaces.
const WHATSAPP_NUMBER = '2347072859998'
const FALLBACK_CAR_IMAGE = 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=88'

const handleImageError = (event) => {
  if (event.currentTarget.src !== FALLBACK_CAR_IMAGE) {
    event.currentTarget.onerror = null
    event.currentTarget.src = FALLBACK_CAR_IMAGE
  }
}

const ArrowRight = () => <span aria-hidden="true">→</span>
const Heart = () => <span aria-hidden="true">♡</span>
const Menu = () => <span aria-hidden="true">☰</span>
const Search = () => <span aria-hidden="true">⌕</span>
const SlidersHorizontal = () => <span aria-hidden="true">≡</span>
const X = () => <span aria-hidden="true">×</span>
const Gauge = () => <span aria-hidden="true">◷</span>
const Fuel = () => <span aria-hidden="true">◆</span>
const Settings2 = () => <span aria-hidden="true">⚙</span>
const ShieldCheck = () => <span aria-hidden="true">✓</span>
const Phone = () => <span aria-hidden="true">☎</span>
const ChevronDown = () => <span aria-hidden="true">⌄</span>
const MessageCircle = () => <span className="chat-icon" aria-hidden="true">◯</span>

const vehicles = [
  {
    id: 1,
    brand: 'Mercedes-Benz',
    name: 'G-Class G 63',
    type: 'Luxury SUV',
    year: 2025,
    price: 385000000,
    mileage: '1,200 km',
    fuel: 'Petrol',
    transmission: 'Automatic',
    image: 'https://images.unsplash.com/photo-1520050206274-a1ae44613e6d?auto=format&fit=crop&w=1200&q=88',
  },
  {
    id: 2,
    brand: 'Porsche',
    name: '911 Carrera 4 GTS',
    type: 'Sports',
    year: 2024,
    price: 312000000,
    mileage: '4,800 km',
    fuel: 'Petrol',
    transmission: 'PDK',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=88',
  },
  {
    id: 3,
    brand: 'Range Rover',
    name: 'Autobiography',
    type: 'Luxury SUV',
    year: 2025,
    price: 268000000,
    mileage: 'New',
    fuel: 'Hybrid',
    transmission: 'Automatic',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=88',
  },
  {
    id: 4,
    brand: 'Toyota',
    name: 'Land Cruiser Prado',
    type: 'SUV',
    year: 2024,
    price: 118000000,
    mileage: '12,400 km',
    fuel: 'Petrol',
    transmission: 'Automatic',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=88',
  },
  {
    id: 5,
    brand: 'BMW',
    name: 'X6 M Competition',
    type: 'SUV',
    year: 2024,
    price: 195000000,
    mileage: '8,100 km',
    fuel: 'Petrol',
    transmission: 'Automatic',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=88',
  },
  {
    id: 6,
    brand: 'Lexus',
    name: 'RX 350 F Sport',
    type: 'SUV',
    year: 2025,
    price: 142000000,
    mileage: 'New',
    fuel: 'Petrol',
    transmission: 'Automatic',
    image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?auto=format&fit=crop&w=1200&q=88',
  },
  { id: 7, brand: 'Rolls-Royce', name: 'Cullinan', type: 'Ultra Luxury', year: 2025, price: 680000000, mileage: '2,100 km', fuel: 'Petrol', transmission: 'Automatic', condition: 'New', image: 'https://images.unsplash.com/photo-1631288649196-f0d51c0a1dce?auto=format&fit=crop&w=1200&q=88' },
  { id: 8, brand: 'Bentley', name: 'Continental GT', type: 'Supercars', year: 2024, price: 420000000, mileage: '5,600 km', fuel: 'Petrol', transmission: 'Automatic', condition: 'Used', image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=88' },
  { id: 9, brand: 'Ferrari', name: '296 GTB', type: 'Supercars', year: 2025, price: 590000000, mileage: '900 km', fuel: 'Hybrid', transmission: 'Automatic', condition: 'New', image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1200&q=88' },
  { id: 10, brand: 'Lamborghini', name: 'Urus', type: 'Luxury SUV', year: 2024, price: 465000000, mileage: '3,800 km', fuel: 'Petrol', transmission: 'Automatic', condition: 'Used', image: 'https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&w=1200&q=88' },
  { id: 11, brand: 'Mercedes-Benz', name: 'S-Class 580', type: 'Executive Sedan', year: 2025, price: 235000000, mileage: '1,900 km', fuel: 'Petrol', transmission: 'Automatic', condition: 'New', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=88' },
  { id: 12, brand: 'Toyota', name: 'Camry XLE', type: 'Affordable', year: 2024, price: 62000000, mileage: '18,400 km', fuel: 'Petrol', transmission: 'Automatic', condition: 'Used', image: 'https://images.unsplash.com/photo-1623869675782-bcb39d410d4d?auto=format&fit=crop&w=1200&q=88' },
  { id: 13, brand: 'Rolls-Royce', name: 'Ghost', type: 'Ultra Luxury', year: 2025, price: 548000000, mileage: '1,400 km', fuel: 'Petrol', transmission: 'Automatic', condition: 'New', engine: '6.75L V12', image: 'https://images.unsplash.com/photo-1631288649196-f0d51c0a1dce?auto=format&fit=crop&w=1200&q=88' },
  { id: 14, brand: 'Rolls-Royce', name: 'Spectre', type: 'Ultra Luxury', year: 2025, price: 715000000, mileage: 'New', fuel: 'Electric', transmission: 'Automatic', condition: 'New', engine: 'Dual Motor Electric', image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=88' },
  { id: 15, brand: 'Mercedes-Benz', name: 'GLS 600 Maybach', type: 'Luxury SUV', year: 2025, price: 442000000, mileage: '2,200 km', fuel: 'Petrol', transmission: 'Automatic', condition: 'New', engine: '4.0L V8', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=88' },
  { id: 16, brand: 'Mercedes-Benz', name: 'GLE 450', type: 'Luxury SUV', year: 2024, price: 168000000, mileage: '7,600 km', fuel: 'Hybrid', transmission: 'Automatic', condition: 'Used', engine: '3.0L Turbo', image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=88' },
  { id: 17, brand: 'Bentley', name: 'Bentayga', type: 'Luxury SUV', year: 2025, price: 398000000, mileage: '3,100 km', fuel: 'Petrol', transmission: 'Automatic', condition: 'New', engine: '4.0L V8', image: 'https://images.unsplash.com/photo-1520050206274-a1ae44613e6d?auto=format&fit=crop&w=1200&q=88' },
  { id: 18, brand: 'Bentley', name: 'Flying Spur', type: 'Executive Sedan', year: 2024, price: 385000000, mileage: '6,900 km', fuel: 'Hybrid', transmission: 'Automatic', condition: 'Used', engine: '2.9L V6 Hybrid', image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=88' },
  { id: 19, brand: 'Ferrari', name: 'SF90 Stradale', type: 'Supercars', year: 2025, price: 728000000, mileage: '700 km', fuel: 'Hybrid', transmission: 'Automatic', condition: 'New', engine: '4.0L V8 Hybrid', image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1200&q=88' },
  { id: 20, brand: 'Ferrari', name: 'Purosangue', type: 'Luxury SUV', year: 2025, price: 665000000, mileage: '1,100 km', fuel: 'Petrol', transmission: 'Automatic', condition: 'New', engine: '6.5L V12', image: 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=1200&q=88' },
  { id: 21, brand: 'Lamborghini', name: 'Huracán EVO', type: 'Supercars', year: 2024, price: 498000000, mileage: '4,200 km', fuel: 'Petrol', transmission: 'Automatic', condition: 'Used', engine: '5.2L V10', image: 'https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&w=1200&q=88' },
  { id: 22, brand: 'Lamborghini', name: 'Revuelto', type: 'Supercars', year: 2025, price: 798000000, mileage: '450 km', fuel: 'Hybrid', transmission: 'Automatic', condition: 'New', engine: '6.5L V12 Hybrid', image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=88' },
  { id: 23, brand: 'Range Rover', name: 'Vogue', type: 'Luxury SUV', year: 2025, price: 315000000, mileage: '1,800 km', fuel: 'Hybrid', transmission: 'Automatic', condition: 'New', engine: '3.0L Turbo', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=88' },
  { id: 24, brand: 'Range Rover', name: 'Sport', type: 'Luxury SUV', year: 2024, price: 248000000, mileage: '8,300 km', fuel: 'Petrol', transmission: 'Automatic', condition: 'Used', engine: '3.0L V6', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=88' },
  { id: 25, brand: 'Porsche', name: 'Cayenne GTS', type: 'Luxury SUV', year: 2025, price: 228000000, mileage: '2,900 km', fuel: 'Petrol', transmission: 'PDK', condition: 'New', engine: '4.0L V8', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=88' },
  { id: 26, brand: 'Porsche', name: 'Panamera Turbo', type: 'Executive Sedan', year: 2024, price: 272000000, mileage: '5,700 km', fuel: 'Petrol', transmission: 'PDK', condition: 'Used', engine: '4.0L V8', image: 'https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1200&q=88' },
  { id: 27, brand: 'BMW', name: 'X7 M60i', type: 'Luxury SUV', year: 2025, price: 248000000, mileage: '1,600 km', fuel: 'Petrol', transmission: 'Automatic', condition: 'New', engine: '4.4L V8', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=88' },
  { id: 28, brand: 'BMW', name: '760i M Sport', type: 'Executive Sedan', year: 2025, price: 288000000, mileage: '2,100 km', fuel: 'Petrol', transmission: 'Automatic', condition: 'New', engine: '4.4L V8', image: 'https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1200&q=88' },
  { id: 29, brand: 'Lexus', name: 'LX 600', type: 'Luxury SUV', year: 2025, price: 278000000, mileage: '2,500 km', fuel: 'Petrol', transmission: 'Automatic', condition: 'New', engine: '3.5L Twin-Turbo V6', image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?auto=format&fit=crop&w=1200&q=88' },
  { id: 30, brand: 'Lexus', name: 'ES 350', type: 'Executive Sedan', year: 2024, price: 105000000, mileage: '11,200 km', fuel: 'Petrol', transmission: 'Automatic', condition: 'Used', engine: '3.5L V6', image: 'https://images.unsplash.com/photo-1625232778985-5fbb4ce7be3d?auto=format&fit=crop&w=1200&q=88' },
  { id: 31, brand: 'Toyota', name: 'Corolla Altis', type: 'Affordable', year: 2024, price: 48000000, mileage: '16,800 km', fuel: 'Petrol', transmission: 'Automatic', condition: 'Used', engine: '1.8L', image: 'https://images.unsplash.com/photo-1623869675782-bcb39d410d4d?auto=format&fit=crop&w=1200&q=88' },
  { id: 32, brand: 'Honda', name: 'Accord Hybrid', type: 'Affordable', year: 2025, price: 76000000, mileage: 'New', fuel: 'Hybrid', transmission: 'Automatic', condition: 'New', engine: '2.0L Hybrid', image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1200&q=88' },
]

const formatPrice = (price) => `₦${(price / 1000000).toFixed(price % 1000000 ? 1 : 0)}M`

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add('revealed')
        observer.disconnect()
      }
    }, { threshold: 0.14 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`} style={{ '--reveal-delay': `${delay}s` }}>{children}</div>
}

function CountUp({ value, prefix = '', suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      if (reduceMotion) {
        setCount(value)
      } else {
        const start = performance.now()
        const duration = 900
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1)
          setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
      observer.disconnect()
    }, { threshold: 0.4 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [value, reduceMotion])

  return <strong ref={ref}>{prefix}{count.toLocaleString('en-NG')}{suffix}</strong>
}

function App() {
  const [activeType, setActiveType] = useState('All')
  const [search, setSearch] = useState('')
  const [favorites, setFavorites] = useState(new Set())
  const [selected, setSelected] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [deposit, setDeposit] = useState(20)
  const [term, setTerm] = useState(36)
  const [brandFilter, setBrandFilter] = useState('All')
  const [conditionFilter, setConditionFilter] = useState('All')
  const [sortBy, setSortBy] = useState('featured')
  const [showFilters, setShowFilters] = useState(false)
  const [accountView, setAccountView] = useState(null)
  const [introVisible, setIntroVisible] = useState(() => sessionStorage.getItem('maison-intro-seen') !== 'yes')
  const [topbarScrolled, setTopbarScrolled] = useState(false)
  const estimatedPrice = 385000000
  const financedAmount = estimatedPrice * (1 - deposit / 100)
  const estimatedRepayment = Math.round(financedAmount / term)

  useEffect(() => {
    const introTimer = window.setTimeout(() => {
      sessionStorage.setItem('maison-intro-seen', 'yes')
      setIntroVisible(false)
    }, 2800)
    const handleScroll = () => setTopbarScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.clearTimeout(introTimer)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const filtered = useMemo(() => {
    const result = vehicles.filter((vehicle) => {
      const matchesType = activeType === 'All'
        || (activeType === 'Affordable' && vehicle.price < 150000000)
        || vehicle.type === activeType
      const matchesBrand = brandFilter === 'All' || vehicle.brand === brandFilter
      const matchesCondition = conditionFilter === 'All' || vehicle.condition === conditionFilter
      const haystack = `${vehicle.brand} ${vehicle.name} ${vehicle.type}`.toLowerCase()
      return matchesType && matchesBrand && matchesCondition && haystack.includes(search.toLowerCase())
    })
    if (sortBy === 'low') return [...result].sort((a, b) => a.price - b.price)
    if (sortBy === 'high') return [...result].sort((a, b) => b.price - a.price)
    if (sortBy === 'newest') return [...result].sort((a, b) => b.year - a.year)
    return result
  }, [activeType, search, brandFilter, conditionFilter, sortBy])

  const toggleFavorite = (id) => {
    setFavorites((current) => {
      const next = new Set(current)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <div className="site-shell">
      {introVisible && (
        <div className="intro-screen">
          <button className="intro-skip" onClick={() => { sessionStorage.setItem('maison-intro-seen', 'yes'); setIntroVisible(false) }}>Skip</button>
          <div className="intro-brand">
            <span className="intro-mark">MR</span>
            <h2>MAISON ROYALE</h2>
            <p>DRIVE BEYOND ORDINARY.</p>
          </div>
        </div>
      )}
      <header className={topbarScrolled ? 'topbar scrolled' : 'topbar'}>
        <a className="brand" href="#top" aria-label="Maison Royale home">
          <span className="brand-mark">MR</span>
          <span className="brand-name">MAISON <b>ROYALE</b></span>
        </a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#inventory" onClick={() => setMenuOpen(false)}>Inventory</a>
          <a href="#collections" onClick={() => setMenuOpen(false)}>Collections</a>
          <a href="#corporate" onClick={() => setMenuOpen(false)}>Corporate</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <div className="header-actions">
          <button className="account-button" onClick={() => setAccountView('login')}>Account</button>
          <button className="account-button admin-button" onClick={() => setAccountView('admin')}>Admin</button>
          <button className="icon-button" aria-label="Search" onClick={() => document.getElementById('inventory')?.scrollIntoView({ behavior: 'smooth' })}><Search size={19} /></button>
          <button className="icon-button favourites" aria-label="Saved vehicles" onClick={() => setAccountView('favorites')}>
            <Heart size={19} />
            {favorites.size > 0 && <span>{favorites.size}</span>}
          </button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=2200&q=90"
            alt="Luxury performance vehicle on a modern road"
            onError={handleImageError}
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow"><span /> Curated for exceptional journeys</p>
            <h1>Drive beyond<br /><em>ordinary.</em></h1>
            <p className="hero-copy">Exceptional cars. Uncompromising service.<br />A world of choice, personally curated.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#inventory">Explore our collection <ArrowRight size={17} /></a>
              <a className="text-button" href="#corporate">Corporate solutions</a>
              <a className="text-button" href="#contact">Contact our team</a>
            </div>
          </div>
          <div className="hero-index"><span>01</span><i /><span>03</span></div>
        </section>

        <section className="search-panel" aria-label="Vehicle search">
          <label>
            <span>Make or model</span>
            <div className="search-field">
              <Search size={18} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search our collection" />
            </div>
          </label>
          <label>
            <span>Vehicle type</span>
            <button className="select-button">All vehicles <ChevronDown size={17} /></button>
          </label>
          <label>
            <span>Price range</span>
            <button className="select-button">Any price <ChevronDown size={17} /></button>
          </label>
          <button className="search-button" onClick={() => document.getElementById('inventory')?.scrollIntoView({ behavior: 'smooth' })}>
            <Search size={18} /> Search vehicles
          </button>
        </section>

        <section className="inventory" id="inventory">
          <div className="section-heading">
            <div>
              <p className="eyebrow dark"><span /> Featured collection · Development data</p>
              <h2>Find your next <em>significant</em> drive</h2>
            </div>
            <button className="filter-button" onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={17} /> Filters</button>
          </div>

          {showFilters && (
            <div className="advanced-filters">
              <label>Brand<select value={brandFilter} onChange={(event) => setBrandFilter(event.target.value)}><option>All</option>{[...new Set(vehicles.map((vehicle) => vehicle.brand))].map((brand) => <option key={brand}>{brand}</option>)}</select></label>
              <label>Condition<select value={conditionFilter} onChange={(event) => setConditionFilter(event.target.value)}><option>All</option><option>New</option><option>Used</option></select></label>
              <label>Sort<select value={sortBy} onChange={(event) => setSortBy(event.target.value)}><option value="featured">Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option><option value="newest">Newest</option></select></label>
            </div>
          )}

          <div className="type-tabs" role="tablist">
            {['All', 'Luxury SUV', 'Affordable', 'SUV', 'Sports'].map((type) => (
              <button key={type} className={activeType === type ? 'active' : ''} onClick={() => setActiveType(type)}>{type}</button>
            ))}
          </div>

          <div className="vehicle-grid">
            {filtered.map((vehicle) => (
              <article className="vehicle-card" key={vehicle.id}>
                <div className="vehicle-image-wrap">
                  <img src={vehicle.image} alt={`${vehicle.brand} ${vehicle.name}`} onError={handleImageError} />
                  <span className="vehicle-year">{vehicle.year}</span>
                  <button
                    className={favorites.has(vehicle.id) ? 'heart-button saved' : 'heart-button'}
                    onClick={() => toggleFavorite(vehicle.id)}
                    aria-label="Save vehicle"
                  ><Heart size={18} fill={favorites.has(vehicle.id) ? 'currentColor' : 'none'} /></button>
                </div>
                <div className="vehicle-details">
                  <p className="vehicle-brand">{vehicle.brand}</p>
                  <h3>{vehicle.name}</h3>
                  <div className="vehicle-specs">
                    <span><Gauge size={14} /> {vehicle.mileage}</span>
                    <span><Fuel size={14} /> {vehicle.fuel}</span>
                    <span><Settings2 size={14} /> {vehicle.transmission}</span>
                  </div>
                  {vehicle.engine && <p className="vehicle-engine">{vehicle.engine}</p>}
                  <div className="vehicle-footer">
                    <strong>{formatPrice(vehicle.price)}</strong>
                    <button onClick={() => setSelected(vehicle)} aria-label={`View ${vehicle.name}`}><ArrowRight size={17} /></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="collections" id="collections">
          <div className="collection-copy">
            <p className="eyebrow dark"><span /> Maison selection</p>
            <h2>More than a car.<br /><em>A statement.</em></h2>
            <p>Every vehicle in our collection is selected for its character, condition and ability to elevate the everyday.</p>
            <a className="outline-button" href="#inventory">View all collections <ArrowRight size={16} /></a>
          </div>
          <div className="collection-image">
            <img src="https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1200&q=88" alt="Premium luxury vehicle interior" onError={handleImageError} />
          </div>
        </section>

        <section className="services" id="services">
          <div className="service"><ShieldCheck size={23} /><div><h3>Verified quality</h3><p>Comprehensive inspection on every vehicle.</p></div></div>
          <div className="service"><Settings2 size={23} /><div><h3>Tailored finance</h3><p>Flexible options built around your needs.</p></div></div>
          <div className="service"><Phone size={23} /><div><h3>Personal service</h3><p>Dedicated support from enquiry to delivery.</p></div></div>
        </section>

        <section className="finance" id="finance">
          <div className="finance-heading">
            <p className="eyebrow dark"><span /> Affordability planning</p>
            <h2>Plan your <em>next move.</em></h2>
          </div>
          <div className="finance-tool">
            <div className="finance-controls">
              <label>Vehicle price<strong>₦385,000,000</strong><input type="range" min="50000000" max="500000000" value={estimatedPrice} readOnly /></label>
              <label>Initial deposit <strong>{deposit}%</strong><input type="range" min="10" max="50" value={deposit} onChange={(event) => setDeposit(Number(event.target.value))} /></label>
              <label>Repayment period <strong>{term / 12} year{term === 12 ? '' : 's'}</strong><input type="range" min="12" max="60" step="12" value={term} onChange={(event) => setTerm(Number(event.target.value))} /></label>
            </div>
            <div className="finance-result">
              <span>Estimated monthly repayment</span>
              <strong>₦{estimatedRepayment.toLocaleString('en-NG')}</strong>
              <p>Illustrative estimate only. Financing is subject to provider approval and actual terms.</p>
              <button className="primary-button" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Request financing enquiry <ArrowRight size={17} /></button>
            </div>
          </div>
        </section>

        <section className="corporate" id="corporate">
          <div className="corporate-copy">
            <p className="eyebrow"><span /> Corporate mobility</p>
            <h2>Fleet solutions,<br /><em>built for business.</em></h2>
            <p>From executive vehicles to staff transportation, request tailored options for your organization. This development prototype does not submit to a live system.</p>
            <div className="corporate-stats">
              <div><strong>01</strong><span>Executive fleets</span></div>
              <div><strong>02</strong><span>Bulk procurement</span></div>
              <div><strong>03</strong><span>Dedicated sourcing</span></div>
            </div>
          </div>
          <form className="corporate-form" onSubmit={(event) => { event.preventDefault(); event.currentTarget.reset(); alert('Your corporate enquiry is ready for company review.'); }}>
            <h3>Request a fleet consultation</h3>
            <div className="form-grid">
              <label>Company name<input name="company" required placeholder="Registered company name" /></label>
              <label>Contact person<input name="contact" required placeholder="Full name" /></label>
              <label>Business email<input name="email" type="email" required placeholder="name@company.com" /></label>
              <label>Phone number<input name="phone" required placeholder="+234" /></label>
              <label>Vehicles required<select name="vehicleType"><option>Executive sedans</option><option>Corporate SUVs</option><option>Staff transport</option><option>Mixed fleet</option></select></label>
              <label>Estimated quantity<input name="quantity" type="number" min="1" placeholder="Number of vehicles" /></label>
              <label className="wide">Estimated budget<select name="budget"><option>₦50M - ₦100M</option><option>₦100M - ₦250M</option><option>₦250M - ₦500M</option><option>₦500M+</option></select></label>
              <label className="wide">Additional requirements<textarea name="requirements" rows="3" placeholder="Purchase timeline, locations, preferred specifications" /></label>
            </div>
            <button className="primary-button" type="submit">Submit corporate request <ArrowRight size={17} /></button>
          </form>
        </section>

        <section className="contact" id="contact">
          <p className="eyebrow"><span /> Begin your journey</p>
          <h2>Looking for something exceptional?</h2>
          <p>Our advisors will help you find the right vehicle, wherever you are.</p>
          <div className="contact-actions">
            <a href="tel:+2348000000000" className="primary-button">Speak to an advisor <ArrowRight size={17} /></a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="whatsapp-contact-button"><MessageCircle size={18} /> Chat on WhatsApp</a>
          </div>
        </section>
      </main>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="vehicle-modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close"><X size={20} /></button>
            <img src={selected.image} alt={`${selected.brand} ${selected.name}`} onError={handleImageError} />
            <div className="modal-content">
              <p className="vehicle-brand">{selected.brand}</p>
              <h2>{selected.name}</h2>
              <strong>{formatPrice(selected.price)}</strong>
              <div className="modal-specs">
                <span><b>{selected.year}</b>Year</span>
                <span><b>{selected.mileage}</b>Mileage</span>
                <span><b>{selected.fuel}</b>Fuel</span>
                {selected.engine && <span><b>{selected.engine}</b>Engine</span>}
              </div>
              <div className="modal-actions">
                <button className="primary-button" onClick={() => { setSelected(null); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>Make an enquiry <ArrowRight size={17} /></button>
                <a className="outline-button" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`I am interested in the ${selected.brand} ${selected.name} (sample listing).`)}`} target="_blank" rel="noopener noreferrer">WhatsApp enquiry</a>
              </div>
            </div>
          </div>
        </div>
      )}

      {accountView && (
        <div className="modal-backdrop" onClick={() => setAccountView(null)}>
          <div className={accountView === 'admin' ? 'account-modal admin-modal' : 'account-modal'} onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setAccountView(null)} aria-label="Close"><X size={20} /></button>
            {accountView === 'login' && (
              <div className="auth-layout">
                <div className="auth-brand"><p className="eyebrow"><span /> Client access</p><h2>Welcome back.</h2><p>Manage saved vehicles, enquiries and showroom appointments.</p></div>
                <form className="auth-form" onSubmit={(event) => { event.preventDefault(); setAccountView('dashboard') }}>
                  <h3>Sign in</h3><label>Email address<input type="email" required placeholder="name@example.com" /></label>
                  <label>Password<input type="password" required placeholder="••••••••" /></label>
                  <button className="primary-button" type="submit">Sign in <ArrowRight size={17} /></button>
                  <button className="link-button" type="button" onClick={() => setAccountView('register')}>Create an account</button>
                </form>
              </div>
            )}
            {accountView === 'register' && (
              <div className="auth-layout">
                <div className="auth-brand"><p className="eyebrow"><span /> Maison Royale</p><h2>Create your account.</h2><p>Save exceptional vehicles and keep every enquiry in one place.</p></div>
                <form className="auth-form" onSubmit={(event) => { event.preventDefault(); setAccountView('dashboard') }}>
                  <h3>Registration</h3><label>Full name<input required placeholder="Your name" /></label><label>Email address<input type="email" required placeholder="name@example.com" /></label><label>Password<input type="password" required minLength="8" placeholder="Minimum 8 characters" /></label>
                  <button className="primary-button" type="submit">Create account <ArrowRight size={17} /></button>
                  <button className="link-button" type="button" onClick={() => setAccountView('login')}>Already have an account?</button>
                </form>
              </div>
            )}
            {accountView === 'dashboard' && (
              <div className="account-dashboard"><p className="eyebrow dark"><span /> Client dashboard</p><h2>My Maison Royale</h2><div className="dashboard-grid"><div><strong>{favorites.size}</strong><span>Saved vehicles</span></div><div><strong>0</strong><span>Active enquiries</span></div><div><strong>0</strong><span>Appointments</span></div></div><button className="primary-button" onClick={() => setAccountView(null)}>Explore collection <ArrowRight size={17} /></button></div>
            )}
            {accountView === 'favorites' && (
              <div className="account-dashboard"><p className="eyebrow dark"><span /> Saved collection</p><h2>Favourite vehicles</h2>{favorites.size === 0 ? <p>You have not saved any vehicles yet.</p> : <div className="saved-list">{vehicles.filter((vehicle) => favorites.has(vehicle.id)).map((vehicle) => <button key={vehicle.id} onClick={() => { setAccountView(null); setSelected(vehicle) }}><img src={vehicle.image} alt="" onError={handleImageError} /><span><b>{vehicle.brand} {vehicle.name}</b><small>{formatPrice(vehicle.price)}</small></span></button>)}</div>} </div>
            )}
            {accountView === 'admin' && (
              <div className="admin-dashboard"><div className="admin-heading"><div><p className="eyebrow dark"><span /> Secure prototype</p><h2>Administration</h2></div><span>{vehicles.length} listings</span></div><div className="admin-metrics"><div><strong>{vehicles.length}</strong><span>Total vehicles</span></div><div><strong>{vehicles.filter((vehicle) => vehicle.condition === 'New').length}</strong><span>New arrivals</span></div><div><strong>0</strong><span>Open enquiries</span></div></div><form className="admin-form" onSubmit={(event) => { event.preventDefault(); alert('Prototype only: connect Supabase to add this vehicle.'); }}><h3>Add a vehicle</h3><div className="form-grid"><label>Brand<input required placeholder="Rolls-Royce" /></label><label>Model<input required placeholder="Ghost" /></label><label>Price (₦)<input type="number" required placeholder="350000000" /></label><label>Status<select><option>Available</option><option>Sold</option></select></label></div><button className="primary-button" type="submit">Add vehicle <ArrowRight size={17} /></button></form></div>
            )}
          </div>
        </div>
      )}

      <a
        className="whatsapp-float"
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Maison Royale, I would like to make an enquiry.')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Maison Royale on WhatsApp"
      >
        <MessageCircle size={21} />
        <span>WhatsApp</span>
      </a>

      <footer>
        <a className="brand footer-brand" href="#top"><span className="brand-mark">MR</span><span className="brand-name">MAISON <b>ROYALE</b></span></a>
        <p>© 2026 Maison Royale. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
