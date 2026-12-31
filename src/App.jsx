import './index.css'
import { useEffect, useRef } from 'react'
import { motion as Motion, useScroll } from 'framer-motion'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Trip from './components/Trip'
import Header from './components/ui/Header'
import Footer from './components/ui/Footer'
import Featured from './pages/Featured'
import Gallery from './pages/Gallery'
import Home from './pages/Home'
import Contact from './pages/Contact'
import TripPage from './pages/TripPage'
import trips from './data/trips'
import Seo from './components/Seo'

const dateHidden = { opacity: 0, y: 12 }
const dateVisible = { opacity: 1, y: 0 }
const dateViewport = { once: true, amount: 0.3 }
const dateTransition = { duration: 0.5, ease: 'easeOut', delay: 0.15 }
const comingSoonPhoto =
  'https://i.pinimg.com/1200x/4c/32/b0/4c32b04c123a774992fe91eed1b209ba.jpg'

function Timeline() {
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 20%'],
  })
  const progressStyle = {
    scaleY: scrollYProgress,
    transformOrigin: 'top',
  }
  const groupedTrips = trips.reduce((groups, trip) => {
    if (!trip.series) {
      groups.push({ trip })
      return groups
    }

    const series = groups.find((group) => group.series === trip.series)
    if (series) {
      series.episodes.push(trip)
    } else {
      groups.push({ series: trip.series, episodes: [trip] })
    }
    return groups
  }, [])

  return (
    <section ref={timelineRef} className="timeline" aria-label="Travel timeline">
      <Motion.div className="timeline-progress" style={progressStyle} aria-hidden="true" />
      {groupedTrips.map((group) => group.series ? (
        <section
          className="trip-series trip-series-right"
          aria-label={group.series}
          key={group.series}
        >
          <header className="trip-series-header">
            <h2>{group.series}</h2>
            <p>{group.episodes.length} {group.episodes.length === 1 ? 'episode' : 'episodes'}</p>
          </header>
          {group.episodes.map((episode) => (
            <div className="trip-series-entry timeline-entry" key={episode.slug}>
              <span
                className="timeline-marker trip-series-entry-marker"
                aria-hidden="true"
              />
              <Trip
                {...episode}
                photo={episode.photos[0]?.link}
                isSeriesEpisode
                placeholderPhoto={episode.photos.length === 0 ? comingSoonPhoto : undefined}
              />
              <div className="timeline-date">
                <span className="timeline-location">{episode.location}</span>
                <span>{episode.date}</span>
                <span className="timeline-photo-count">
                  {episode.photos.length} photos
                </span>
              </div>
              <span className="trip-series-end-label">End of {group.series}</span>
            </div>
          ))}
        </section>
      ) : (
        <div className="timeline-entry" key={group.trip.slug}>
          <span className="timeline-marker" aria-hidden="true" />
          <Trip {...group.trip} photo={group.trip.photos[0]?.link} />
          <Motion.time
            className="timeline-date"
            initial={dateHidden}
            whileInView={dateVisible}
            viewport={dateViewport}
            transition={dateTransition}
          >
            <span className="timeline-location">{group.trip.location}</span>
            <span>{group.trip.date}</span>
            <span className="timeline-photo-count">
              {group.trip.photos.length} {group.trip.photos.length === 1 ? 'photo' : 'photos'}
            </span>
          </Motion.time>
        </div>
      ))}
    </section>
  )
}

function App() {
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const isHome = pathname === '/'
  const isContact = pathname === '/contact'

  useEffect(() => {
    const fallbackPath = new URLSearchParams(search).get('p')

    if (fallbackPath?.startsWith('/')) {
      navigate(fallbackPath, { replace: true })
    }
  }, [navigate, search])

  return (
    <main className={`shell ${isHome ? 'home-shell' : ''}`}>
      <Seo />
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/trips" element={<Timeline />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/featured" element={<Featured />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/trips/:slug" element={<TripPage />} />
      </Routes>

      {!isHome && !isContact && <Footer />}
    </main>
  )
}

export default App