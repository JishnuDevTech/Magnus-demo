import { useMemo, useState } from 'react'
import {
  ArrowDown, ArrowRight, Baby, Bike, Car, Check, ChevronDown, Clock3,
  CreditCard, Leaf, MapPin, Menu as MenuIcon, ParkingCircle, Search, ShoppingBag,
  Sprout, Utensils, Wifi, Users, X,
} from 'lucide-react'
import { MENU } from './menu.js'
import { photos } from './photos.js'

const MAPS = 'https://www.google.com/maps/place/MAGNUS+by+Suved+Veg+Restaurant/@19.1912074,77.2845098,806m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bd1d70259e07127:0x50260cf49ae96a2a!8m2!3d19.1912024!4d77.2870847!16s%2Fg%2F11zchtnp8k'
const NAV = [['The experience', '#experience'], ['Menu', '#menu'], ...(photos.length ? [['Gallery', '#gallery']] : []), ['Good to know', '#comfort'], ['Find us', '#visit']]
const SERVICES = [
  [Utensils, 'Dine in', 'Settle in for a slow lunch, a family dinner or anything in between.'],
  [ShoppingBag, 'Take away', 'A little taste of Magnus, wherever the day takes you.'],
  [Bike, 'Delivery', 'Freshly made favourites, brought straight to your door.'],
  [Car, 'Pick up', 'Order ahead and collect when it suits you.'],
]
const COMFORT = [
  [Baby, 'High chairs, changing tables and a kids’ menu'],
  [Users, 'Family friendly, with space for groups'],
  [Wifi, 'Free Wi-Fi'],
  [CreditCard, 'NFC mobile payments'],
  [ParkingCircle, 'Free parking lot and street parking'],
  [Leaf, 'Entirely vegetarian, with vegan options'],
]
const total = MENU.reduce((sum, group) => sum + group.sections.reduce((count, section) => count + section.items.length, 0), 0)
const spotlights = ['Magnus Paneer Tikka', 'Veg Coconut Paneer Magnus Special', 'Magnus Special Pizza']
  .map(name => MENU.flatMap(group => group.sections).flatMap(section => section.items).find(item => item.name === name))
  .filter(Boolean)

function Dish({ dish }) {
  const prices = dish.price.split('/').map(price => price.trim())

  return (
    <li className="dish-row flex items-baseline gap-3 py-3">
      <span className="font-medium">
        {dish.name}
        {dish.special && <span className="ml-2 inline-flex items-center gap-1 align-middle rounded-full bg-sage/15 px-2.5 py-1 text-[.68rem] font-semibold tracking-wide text-sagedeep"><Sprout size={11} /> HOUSE SPECIAL</span>}
      </span>
      <span className="flex-1 border-b border-dotted border-clay/80 translate-y-[-4px]" aria-hidden="true" />
      <span className="font-display text-xl font-semibold whitespace-nowrap">{prices.map(price => `₹${price}`).join(' / ')}</span>
    </li>
  )
}

function SectionTitle({ eyebrow, children, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow"><span />{eyebrow}</p>
      <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">{children}</h2>
      {description && <p className="mt-4 max-w-xl text-base leading-relaxed text-bark/70 md:text-lg">{description}</p>}
    </div>
  )
}

function WaveDivider({ from, to }) {
  return (
    <div className="wave-divider" style={{ '--wave-from': from, '--wave-to': to }} aria-hidden="true">
      <svg viewBox="0 0 1600 80" preserveAspectRatio="none">
        <path d="M0 34C180 8 360 10 540 34S900 58 1080 34 1420 10 1600 34V80H0Z" />
      </svg>
    </div>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState(0)
  const [query, setQuery] = useState('')
  const [sent, setSent] = useState(false)
  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return null
    return MENU.flatMap(group => group.sections)
      .map(section => ({ ...section, items: section.items.filter(item => item.name.toLowerCase().includes(term)) }))
      .filter(section => section.items.length)
  }, [query])
  const sections = results ?? MENU[tab].sections

  return (
    <>
      <div className="demo-banner">
        <span className="demo-dot" /> A concept website for MAGNUS by Suved <span className="demo-divider">·</span> Demo only, not the official restaurant website
      </div>
      <header className="site-header sticky top-0 z-30 border-b border-clay/40 bg-cream/90 backdrop-blur-xl">
        <nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 lg:px-10" aria-label="Main navigation">
          <a href="#top" className="brand-lockup" aria-label="Magnus by Suved home">
            <span className="brand-mark"><img className="brand-mark-image" src="/photos/magnus-horse.png" alt="" /></span>
            <span className="brand-name">Magnus<span>by Suved</span></span>
          </a>
          <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
            {NAV.map(([label, href]) => <li key={href}><a className="nav-link" href={href}>{label}</a></li>)}
          </ul>
          <a href="#menu" className="button-dark hidden items-center gap-2 md:inline-flex">Explore the menu <ArrowRight size={15} /></a>
          <button className="mobile-menu-button md:hidden" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <MenuIcon />}</button>
        </nav>
        {open && <ul className="mobile-menu md:hidden">{NAV.map(([label, href]) => <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}<ArrowRight size={16} /></a></li>)}</ul>}
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-layout mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:py-20 lg:grid-cols-[1.02fr_.98fr] lg:gap-16 lg:px-10 lg:py-24">
            <div className="hero-copy rise">
              <p className="eyebrow"><span /> Welcome to Magnus by Suved</p>
              <h1 className="hero-brand-headline font-display font-medium">You are<br /><em>exactly</em><br />where you<br />need to be.</h1>
              <p className="hero-intro">A warm welcome, a table full of flavour, and a place to feel at home. Step inside MAGNUS and make yourself comfortable.</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#menu" className="button-dark">Explore our menu <ArrowRight size={16} /></a>
                <a href="#visit" className="button-outline">Come visit</a>
              </div>
              <div className="hero-note"><span className="hero-note-icon"><Leaf size={17} /></span><span><strong>MAGNUS by Suved</strong><br />Good food. A place to belong.</span></div>
            </div>
            <div className="hero-visual rise rise-2">
              <figure className="hero-image-frame hero-organic-frame">
                <img
                  src="/photos/image.png"
                  alt="A table and dining space inside MAGNUS by Suved"
                  fetchPriority="high"
                />
                <figcaption className="hero-photo-caption"><span className="hero-photo-horse"><img src="/photos/magnus-horse.png" alt="" /></span><span><strong>MAGNUS <i>by Suved</i></strong><br />A place to feel at home.</span></figcaption>
              </figure>
              <span className="hero-orbit hero-orbit-one" aria-hidden="true" />
              <span className="hero-orbit hero-orbit-two" aria-hidden="true" />
              <span className="hero-visual-note">THE PLACE. THE PEOPLE. THE MAGNUS FEELING.</span>
            </div>
          </div>
          <a href="#experience" className="scroll-cue" aria-label="Scroll to discover"><ArrowDown size={16} /></a>
        </section>
        <WaveDivider from="#eee4d3" to="#fffdf8" />

        <section className="intro-strip" aria-label="Restaurant highlights">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-7 sm:grid-cols-4 lg:px-10">
            {[[`${total}+`, 'vegetarian dishes'], ['Made with care', 'for every kind of day'], ['Good things', 'for the whole table'], ['Magnus', 'by Suved']].map(([title, detail]) => (
              <div className="intro-stat" key={detail}><strong>{title}</strong><span>{detail}</span></div>
            ))}
          </div>
        </section>

        <section className="restaurant-story">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:py-24 md:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:px-10">
            <figure className="restaurant-photo rise">
              <img src="/photos/magnus-sign.png" alt="The Magnus by Suved horse emblem and signature wall" loading="lazy" />
              <figcaption><span className="restaurant-photo-dot" /> You are exactly where you need to be</figcaption>
            </figure>
            <div className="restaurant-story-copy">
              <p className="eyebrow"><span /> More than a meal</p>
              <h2 className="mt-4 font-display text-5xl font-semibold leading-[.98] tracking-tight sm:text-6xl">A place to<br /><em>feel at home.</em></h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-bark/75">That familiar welcome starts the moment you walk in. Settle into the space, gather your favourite people, and find something delicious to share.</p>
              <a href="#experience" className="text-link mt-7">Get to know Magnus <ArrowRight size={16} /></a>
              <div className="story-signoff"><span className="story-signoff-mark"><img src="/photos/magnus-horse.png" alt="" /></span><span>MAGNUS <i>by Suved</i></span></div>
            </div>
          </div>
        </section>

        <WaveDivider from="#fffdf8" to="#fbf8f1" />
        <section id="experience" className="content-section mx-auto max-w-7xl px-5 py-20 sm:py-28 lg:px-10">
          <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr] md:items-end">
            <SectionTitle eyebrow="Make yourself at home">Good food,<br /><em>your way.</em></SectionTitle>
            <p className="max-w-lg pb-1 text-base leading-relaxed text-bark/70 md:justify-self-end md:text-lg">A catch-up over lunch, something cosy to take home, or dinner with the whole crew. Pull up a chair—or take the good stuff with you.</p>
          </div>
          <div className="service-grid mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map(([Icon, title, description], index) => (
              <article className="service-card" key={title}>
                <span className="service-icon"><Icon size={21} strokeWidth={1.7} /></span>
                <span className="service-number">0{index + 1}</span>
                <h3 className="font-display text-3xl font-semibold">{title}</h3>
                <p>{description}</p>
                <ArrowRight className="service-arrow" size={18} />
              </article>
            ))}
          </div>
        </section>

        <WaveDivider from="#fbf8f1" to="#eee5d6" />
        <section className="spotlight-section">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:py-24 lg:px-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionTitle eyebrow="On the menu">A few things<br /><em>to fall for.</em></SectionTitle>
              <a href="#menu" className="text-link">See the full menu <ArrowRight size={16} /></a>
            </div>
            <div className="spotlight-grid mt-10 grid gap-4 md:grid-cols-3">
              {spotlights.map((dish, index) => (
                <a className={`spotlight-card spotlight-${index + 1}`} href="#menu" onClick={() => setQuery(dish.name)} key={dish.name}>
                  <span className="spotlight-index">0{index + 1} <span>MENU SPOTLIGHT</span></span>
                  <span className="spotlight-dish font-display">{dish.name}</span>
                  <span className="spotlight-bottom"><span>₹{dish.price}</span><span className="spotlight-arrow"><ArrowRight size={17} /></span></span>
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-bark/55">Menu details and prices are for concept demonstration; please confirm with the restaurant.</p>
          </div>
        </section>

        <WaveDivider from="#eee5d6" to="#fbf8f1" />
        <section id="menu" className="menu-section scroll-mt-24">
          <div className="mx-auto max-w-5xl px-5 py-20 sm:py-28">
            <div className="menu-heading text-center">
              <p className="eyebrow justify-center"><span /> Something for every craving <span /></p>
              <h2 className="mt-3 font-display text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">The <em>menu.</em></h2>
              <p className="mx-auto mt-4 max-w-xl text-bark/70">A whole lot of good things, all vegetarian. Find a new favourite or come back to an old one.</p>
            </div>
            <label className="menu-search relative mx-auto mt-9 block max-w-2xl">
              <span className="sr-only">Search the menu</span>
              <Search size={19} className="absolute left-5 top-1/2 -translate-y-1/2 text-bark/45" />
              <input value={query} onChange={event => setQuery(event.target.value)} placeholder="What are you craving?" className="w-full rounded-full border border-clay/70 bg-white/80 py-4 pl-14 pr-14 shadow-sm outline-none transition focus:border-sagedeep focus:ring-4 focus:ring-sagedeep/10" />
              {query && <button type="button" className="search-clear" aria-label="Clear menu search" onClick={() => setQuery('')}><X size={17} /></button>}
            </label>
            {!results && <div role="tablist" aria-label="Menu categories" className="menu-tabs mt-7 flex flex-wrap justify-center gap-2">
              {MENU.map((group, index) => <button key={group.tab} role="tab" aria-selected={tab === index} onClick={() => setTab(index)} className={`menu-tab ${tab === index ? 'menu-tab-active' : ''}`}>{group.tab}</button>)}
            </div>}
            <div className="menu-paper mt-8 rounded-[1.75rem] p-6 sm:p-10 md:p-12">
              {results && <p className="mb-7 text-sm text-bark/65" role="status">{results.reduce((count, section) => count + section.items.length, 0)} {results.reduce((count, section) => count + section.items.length, 0) === 1 ? 'dish' : 'dishes'} found for “{query}”</p>}
              {sections.length ? sections.map(section => (
                <div className="menu-category mb-10 last:mb-0" key={section.title}>
                  <h3 className="mb-2 border-b border-clay/55 pb-3 font-display text-3xl font-semibold text-sagedeep">{section.title}</h3>
                  <ul>{section.items.map(dish => <Dish key={`${section.title}-${dish.name}`} dish={dish} />)}</ul>
                </div>
              )) : <p className="py-8 text-center text-bark/70" role="status">No dishes match “{query}”. Try paneer, pizza or pasta.</p>}
              <p className="mt-8 border-t border-clay/40 pt-5 text-xs leading-relaxed text-bark/55">All menu dishes are vegetarian. Prices are shown as supplied for this demo and should be confirmed with the restaurant.</p>
            </div>
          </div>
        </section>

        <WaveDivider from="#fbf8f1" to="#f0e8da" />
        {photos.length > 0 && <section id="gallery" className="mx-auto max-w-7xl px-5 py-20 lg:px-10">
          <SectionTitle eyebrow="A peek inside">A place to<br /><em>linger.</em></SectionTitle>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{photos.map(photo => <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" className="h-72 w-full rounded-2xl object-cover" />)}</div>
        </section>}

        <section id="comfort" className="comfort-section">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:py-28 md:grid-cols-[.85fr_1.15fr] lg:px-10">
            <div><SectionTitle eyebrow="The little things">Everyone's<br /><em>welcome.</em></SectionTitle><p className="mt-5 max-w-sm leading-relaxed text-bark/70">The best meals happen when everybody feels at home. Here are a few thoughtful comforts for the whole table.</p></div>
            <ul className="comfort-list grid gap-3 sm:grid-cols-2">
              {COMFORT.map(([Icon, label]) => <li key={label}><span><Icon size={20} strokeWidth={1.7} /></span>{label}</li>)}
            </ul>
          </div>
        </section>

        <WaveDivider from="#f0e8da" to="#f7f2e8" />
        <section id="visit" className="visit-section">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:py-28 md:grid-cols-[1fr_.85fr] lg:px-10">
            <div className="visit-copy">
              <SectionTitle eyebrow="There's a seat for you">Come by.<br /><em>Stay awhile.</em></SectionTitle>
              <p className="mt-5 max-w-md leading-relaxed text-bark/70">Find the restaurant on the map for the latest address, opening hours and directions. We can't wait to welcome you.</p>
              <a href={MAPS} target="_blank" rel="noreferrer" className="button-dark mt-7"><MapPin size={16} /> Find us on Google Maps <ArrowRight size={16} /></a>
              <div className="visit-note mt-10"><Clock3 size={18} /><span>Hours and contact details<br /><strong>Check the restaurant's map listing for the latest.</strong></span></div>
              <div className="future-note mt-8">
                <p className="eyebrow"><span /> Just a concept for now</p>
                <p>Online ordering, table reservations and QR menus could make this experience even smoother.</p>
              </div>
            </div>
            <form onSubmit={event => { event.preventDefault(); setSent(true) }} className="inquiry-card self-start">
              <span className="form-kicker">DEMO INTERACTION</span>
              <h3 className="mt-3 font-display text-4xl font-semibold">Drop us a note.</h3>
              <p className="mt-2 text-sm leading-relaxed text-bark/65">Try the form—it's a demo, so your message won't be sent anywhere.</p>
              {sent ? (
                <div className="form-success mt-7" role="status"><span><Check size={18} /></span><div><strong>Looks good!</strong><p>This is a demo. Nothing was sent.</p></div><button type="button" className="reset-button" onClick={() => setSent(false)}>Send another</button></div>
              ) : <>
                <label className="form-label mt-7">Your name<input required autoComplete="name" placeholder="How should we call you?" /></label>
                <label className="form-label mt-4">Your message<textarea required rows="4" placeholder="Tell us what’s on your mind..." /></label>
                <button className="button-dark mt-5 w-full justify-center">Send a demo message <ArrowRight size={16} /></button>
              </>}
              <p className="form-disclaimer">No data is stored or sent. This interaction is for demonstration only.</p>
            </form>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <a href="#top" className="brand-lockup" aria-label="Back to top"><span className="brand-mark"><img className="brand-mark-image" src="/photos/magnus-horse.png" alt="" /></span><span className="brand-name">Magnus<span>by Suved</span></span></a>
        <p>Made with care, for good food and good company.</p>
        <a href="#top" className="footer-top">Back to top <ChevronDown size={15} /></a>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} MAGNUS by Suved</span><span>Concept demo · Not the official website</span></div>
      </footer>
    </>
  )
}
