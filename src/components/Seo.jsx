import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import trips from '../data/trips'

const siteUrl = 'https://photos.yashkathe.dev'

function setMeta(name, content, property = false) {
  const attribute = property ? 'property' : 'name'
  let element = document.head.querySelector(`meta[${attribute}="${name}"]`)

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, name)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

function Seo() {
  const { pathname } = useLocation()
  const slug = pathname.startsWith('/trips/') ? pathname.split('/').pop() : null
  const trip = slug ? trips.find((item) => item.slug === slug) : null

  useEffect(() => {
    let title = 'Yash Kathe | Photography Portfolio'
    let description =
      "Yash Kathe is a photographer and visual storyteller. Explore Yash Kathe's travel, landscape, wildlife, and nature photography."
    let url = `${siteUrl}${pathname}`

    if (trip) {
      title = `${trip.title} by Yash Kathe | Photography Portfolio`
      description = `Explore ${trip.title} photography by Yash Kathe, photographed in ${trip.location}. Yash Kathe's travel and nature photography portfolio.`
      url = `${siteUrl}/trips/${trip.slug}`
    } else if (pathname === '/trips') {
      title = 'Yash Kathe Photography Trips'
      description = 'Browse Yash Kathe’s photography trips, including travel, landscape, wildlife, and nature photographs.'
    } else if (pathname === '/gallery') {
      title = 'Photography Gallery | Yash Kathe'
      description = 'View Yash Kathe’s full photography gallery.'
    } else if (pathname === '/featured') {
      title = 'Featured Photography | Yash Kathe'
      description = 'Featured landscape, wildlife, and travel photography by Yash Kathe.'
    } else if (pathname === '/contact') {
      title = 'Contact Yash Kathe'
      description = 'Contact Yash Kathe about photography, prints, and visual work.'
    }

    document.title = title
    setMeta('description', description)
    setMeta('robots', 'index, follow, max-image-preview:large')

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', url)

    setMeta('og:title', title, true)
    setMeta('og:description', description, true)
    setMeta('og:url', url, true)
    setMeta('twitter:title', title, true)
    setMeta('twitter:description', description, true)
  }, [pathname, trip])

  return null
}

export default Seo
