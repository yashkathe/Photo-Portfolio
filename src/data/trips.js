import lassenPhotos from './photos/lassen-volcanic-national-park-may-2026.json'
import greatBasinPhotos from './photos/great-basin-national-park-august-2026.json'
import hw50Photos from './photos/hw-50-august-2026.json'
import redwoodPhotos from './photos/redwood-national-park-july-2026.json'
import pinnaclesPhotos from './photos/pinnacles-national-park-may-2026.json'
import sequoiaPhotos from './photos/sequoia-national-park-july-2026.json'
import pointReyesPhotos from './photos/point-reyes-january-2026.json'
import sanFranciscoPhotos from './photos/san-francisco-august-2025.json'
import sanFranciscoAprilPhotos from './photos/san-francisco-april-2026.json'
import sanFranciscoFebruaryPhotos from './photos/san-francisco-february-2026.json'
import redwoodAprilPhotos from './photos/redwood-national-park-april-2026.json'
import pointReyes092026 from './photos/point-reyes-september-2026.json'
import anoNuevoPhotos from './photos/ano-nuevo-state-park-september-2026.json'
import goldenGateBridgePhotos from './photos/golden-gate-bridge-september-2026.json'
import shorelineLakePhotos from './photos/shoreline-lake-june-2026.json'
import rainyDayPhotos from './photos/a-rainy-day-october-2026.json'
import octoberFallPhotos from './photos/october-fall-new-hampshire-october-2026.json'
import craterLakePhotos from './photos/crater-lake-national-park-october-2026.json'
import acadiaPhotos from './photos/acadia-national-park-october-2026.json'
import pointLobosPhotos from './photos/point-lobos-state-reserve-december-2026.json'
import hooverDamPhotos from './photos/az-hoover-dam-december-2026.json'
import bryceCanyonPhotos from './photos/bryce-canyon-national-park-march-2026.json'

const tripData = [
  {
    series: 'Arizona Series',
    episodes: [
      {
        title: 'Hoover Dam',
        location: 'Mohave County, Arizona and Clark County, Nevada, USA',
        date: 'December 2026',
        photos: hooverDamPhotos,
      },
      {
        title: 'US Highway 89',
        location: 'Coconino County, Arizona, USA',
        date: 'Coming soon',
        photos: [],
      },
      {
        title: 'Grand Canyon National Park',
        location: 'Coconino and Mohave Counties, Arizona, USA',
        date: 'Coming soon',
        photos: [],
      },
      {
        title: 'Petrified Forest National Park',
        location: 'Apache and Navajo Counties, Arizona, USA',
        date: 'Coming soon',
        photos: [],
      },
      {
        title: 'Route 66',
        location: 'Mohave, Yavapai, Coconino and Navajo Counties, Arizona, USA',
        date: 'Coming soon',
        photos: [],
      },
    ],
  },
  {
    title: 'Point Lobos State Reserve',
    location: 'Monterey County, California, USA',
    date: 'December 2026',
    photos: pointLobosPhotos,
  },
  {
    title: 'Crater Lake National Park',
    location: 'Klamath County, Oregon, USA',
    date: 'October 2026',
    photos: craterLakePhotos,
  },
  {
    title: 'Acadia National Park',
    location: 'Hancock and Knox Counties, Maine, USA',
    date: 'October 2026',
    photos: acadiaPhotos,
  },
  {
    title: "'Experiencing the Peak Fall Season' in New Hampshire",
    location: 'New Hampshire, USA',
    date: 'October 2026',
    photos: octoberFallPhotos,
  },
  {
    title: "'A Rainy Day' in New York City",
    location: 'New York, New York, USA',
    date: 'October 2026',
    photos: rainyDayPhotos,
  },
  {
    title: 'Golden Gate Park',
    location: 'San Francisco, California, USA',
    date: 'September 19, 2026',
    photos: goldenGateBridgePhotos,
  },
  {
    title: 'Ano Nuevo State Park',
    location: 'Santa Cruz County, California, USA',
    date: 'September 06, 2026',
    photos: anoNuevoPhotos,
  },
  {
    title: 'Abbotts Lagoon & Muddy Hollow',
    location: 'Point Reyes, Marin County, California, USA',
    date: 'September 05, 2026',
    photos: pointReyes092026,
  },
  {
    title: 'Great Basin National Park',
    location: 'White Pine County, Nevada, USA',
    date: 'August 15 - August 16, 2026',
    photos: greatBasinPhotos,
  },
  {
    title: 'US Route 50 - The loneliest road in America',
    location: 'Lyon, Churchill, Lander, Eureka and White Pine County, Nevada, USA',
    date: 'August 14, 2026',
    photos: hw50Photos,
  },
  {
    title: 'Redwood National Park',
    location: 'Del Norte and Humboldt Counties, California, USA',
    date: 'July 18, 2026',
    photos: redwoodPhotos,
  },
  {
    title: 'Shoreline Lake',
    location: 'Mountain View, California, USA',
    date: 'June 2026',
    photos: shorelineLakePhotos,
  },
  {
    title: 'Sequoia National Park',
    location: 'Tulare County, California, USA',
    date: 'July 3, 2026',
    photos: sequoiaPhotos,
  },
  {
    title: 'Pinnacles National Park',
    location: 'San Benito and Monterey County, California, USA',
    date: 'May 31, 2026',
    photos: pinnaclesPhotos,
  },
  {
    title: 'Lassen Volcanic National Park',
    location: 'Lassen County, California, USA',
    date: 'May 21 - May 22, 2026',
    photos: lassenPhotos,
  },
  {
    title: 'San Francisco',
    location: 'San Francisco, California, USA',
    date: 'April 4, 2026',
    photos: sanFranciscoAprilPhotos,
  },
  {
    title: 'Redwood National Park',
    location: 'Del Norte and Humboldt Counties, California, USA',
    date: 'April 2026',
    photos: redwoodAprilPhotos,
  },
  {
    title: 'Bryce Canyon National Park',
    location: 'Garfield and Kane Counties, Utah, USA',
    date: 'March 2026',
    photos: bryceCanyonPhotos,
  },
  {
    title: 'San Francisco',
    location: 'San Francisco, California, USA',
    date: 'February 12, 2026',
    photos: sanFranciscoFebruaryPhotos,
  },
  {
    title: 'Point Reyes National Seashore',
    location: 'Marin County, California, USA',
    date: 'January 22, 2026',
    photos: pointReyesPhotos,
  },
  {
    title: 'San Francisco',
    location: 'San Francisco, California, USA',
    date: 'August 2, 2025',
    photos: sanFranciscoPhotos,
  },
]

// Generate a unique URL slug from each trip title and date.
function createTripSlug(trip) {
  return `${trip.title} ${trip.date}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

const trips = tripData.flatMap((item) => {
  if (item.episodes) {
    return item.episodes.map((episode, index) => ({
      ...episode,
      series: item.series,
      episode: index + 1,
      slug: createTripSlug(episode),
    }))
  }

  return [{
    ...item,
    slug: createTripSlug(item),
  }]
})

export default trips