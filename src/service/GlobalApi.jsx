import axios from 'axios'

const FSQ_KEY = import.meta.env.VITE_FOURSQUARE_API_KEY

// ── Foursquare: get lat/lng for a city name ──────────────────────────────────
export const geocodeCity = async (cityName) => {
  try {
    // Use Nominatim (free, no key) to get coordinates
    const resp = await axios.get('https://nominatim.openstreetmap.org/search', {
      params: { q: cityName, format: 'json', limit: 1 },
      headers: { 'Accept-Language': 'en' },
    })
    if (resp.data?.length > 0) {
      return { lat: parseFloat(resp.data[0].lat), lng: parseFloat(resp.data[0].lon) }
    }
    return null
  } catch (err) {
    console.error('Geocoding failed:', err)
    return null
  }
}

// ── Foursquare: search places by category near coordinates ───────────────────
export const searchPlaces = async (lat, lng, query, limit = 6) => {
  try {
    const resp = await axios.get('https://api.foursquare.com/v3/places/search', {
      params: {
        ll: `${lat},${lng}`,
        query,
        limit,
        sort: 'RATING',
        fields: 'name,location,rating,price,photos,description,tel,website,hours,categories',
      },
      headers: {
        Authorization: FSQ_KEY,
        Accept: 'application/json',
      },
    })
    return resp.data?.results || []
  } catch (err) {
    console.error('Foursquare search failed:', err)
    return []
  }
}

// ── Foursquare: get photo URL for a place ────────────────────────────────────
export const getFoursquarePhoto = (place) => {
  try {
    const photos = place?.photos
    if (photos && photos.length > 0) {
      return `${photos[0].prefix}800x500${photos[0].suffix}`
    }
    return null
  } catch {
    return null
  }
}

// ── Wikimedia fallback: real photo from Wikipedia ───────────────────────────
export const getWikimediaPhoto = async (placeName) => {
  try {
    const resp = await axios.get('https://en.wikipedia.org/w/api.php', {
      params: {
        action: 'query',
        titles: placeName,
        prop: 'pageimages',
        format: 'json',
        pithumbsize: 800,
        origin: '*',
      },
    })
    const pages = resp.data?.query?.pages
    if (!pages) return null
    const page = pages[Object.keys(pages)[0]]
    return page?.thumbnail?.source || null
  } catch {
    return null
  }
}

// ── Pexels: real stock photos by search query ────────────────────────────────
const PEXELS_KEY = import.meta.env.VITE_PEXELS_API_KEY

export const getPexelsPhoto = async (query) => {
  if (!PEXELS_KEY) {
    console.warn('Pexels API key missing! Check .env file')
    return null
  }
  try {
    const resp = await axios.get('https://api.pexels.com/v1/search', {
      params: { query, per_page: 1, orientation: 'landscape' },
      headers: { Authorization: PEXELS_KEY },
    })
    const photo = resp.data?.photos?.[0]
    if (!photo) {
      console.warn('Pexels returned no results for:', query)
      return null
    }
    return photo?.src?.large || null
  } catch (err) {
    console.error('Pexels fetch failed for query:', query, err.response?.status, err.response?.data)
    return null
  }
}

// ── Main photo fetcher: Wikipedia first (exact place), Pexels fallback ──────
// ── Unsplash Source: guaranteed fallback, no key needed ──────────────────────
export const getUnsplashPhoto = (query) => {
  const encoded = encodeURIComponent(query)
  // Random seed prevents the exact same image for every query of same word
  const seed = Math.floor(Math.random() * 1000)
  return `https://source.unsplash.com/800x600/?${encoded}&sig=${seed}`
}

// ── Main photo fetcher ────────────────────────────────────────────────────
// For LANDMARKS/CITIES: try Wikipedia first (it has real photos of famous places)
// For HOTELS/RESTAURANTS: skip Wikipedia (rarely indexed), go straight to Pexels/Unsplash
export const getPhotoForPlace = async (placeName, fallbackQuery = null, skipWikipedia = false) => {
  if (!skipWikipedia) {
    const wikiPhoto = await getWikimediaPhoto(placeName)
    if (wikiPhoto) return wikiPhoto
  }

  const pexelsPhoto = await getPexelsPhoto(fallbackQuery || placeName)
  if (pexelsPhoto) return pexelsPhoto

  // Guaranteed fallback — always returns something
  return getUnsplashPhoto(fallbackQuery || placeName)
}

// Keep old exports so nothing breaks
export const GetPlaceDetails = () => Promise.resolve({ data: { places: [] } })
export const PHOTO_REF_URL = ''
export const getSafePhotoUrl = () => null