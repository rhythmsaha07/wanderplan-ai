import { geocodeCity, searchPlaces, getFoursquarePhoto, getPhotoForPlace } from './GlobalApi'

// ── Fetch real hotels for a destination ─────────────────────────────────────
export const getRealHotels = async (destination) => {
  try {
    const coords = await geocodeCity(destination)
    if (!coords) return []

    const places = await searchPlaces(coords.lat, coords.lng, 'hotel', 6)

    return await Promise.all(
      places.map(async (place) => {
        let photo = getFoursquarePhoto(place)
        console.log(`  → ${place.name}: Foursquare photo =`, photo)

        if (!photo) {
          // Hotels rarely have Wikipedia pages — skip straight to Pexels/Unsplash
          photo = await getPhotoForPlace(
            place.name,
            `${place.name} hotel building exterior`,
            true // skipWikipedia
          )
          console.log(`  → ${place.name}: fallback photo =`, photo)
        }

        return {
          name: place.name,
          address: [
            place.location?.address,
            place.location?.locality,
            place.location?.country,
          ]
            .filter(Boolean)
            .join(', '),
          rating: place.rating ? `${place.rating}/10` : 'N/A',
          price: place.price
            ? ['$', '$$', '$$$', '$$$$'][place.price - 1] || 'N/A'
            : 'N/A',
          photo: photo || '/placeholder.jpg',
          mapsUrl:
            'https://www.google.com/maps/search/?api=1&query=' +
            encodeURIComponent(place.name + ' ' + (place.location?.locality || destination)),
          source: 'foursquare',
        }
      })
    )
  } catch (err) {
    console.error('getRealHotels failed:', err)
    return []
  }
}

// ── Fetch real tourist attractions for a destination ────────────────────────
export const getRealAttractions = async (destination) => {
  try {
    const coords = await geocodeCity(destination)
    if (!coords) return []

    const [attractions, museums, landmarks] = await Promise.all([
      searchPlaces(coords.lat, coords.lng, 'tourist attraction', 4),
      searchPlaces(coords.lat, coords.lng, 'museum', 3),
      searchPlaces(coords.lat, coords.lng, 'landmark', 3),
    ])

    const allPlaces = [...attractions, ...museums, ...landmarks]
    const seen = new Set()
    const unique = allPlaces.filter((p) => {
      if (seen.has(p.name)) return false
      seen.add(p.name)
      return true
    })

    return await Promise.all(
      unique.slice(0, 9).map(async (place) => {
        let photo = getFoursquarePhoto(place)
        if (!photo) {
          // Try exact place name on Wikipedia, fallback to category-based Pexels photo
          const category = place.categories?.[0]?.name || 'tourist attraction'
          photo = await getPhotoForPlace(place.name, category + ' ' + destination)
        }

        return {
          name: place.name,
          address: [place.location?.address, place.location?.locality]
            .filter(Boolean)
            .join(', '),
          rating: place.rating ? `${place.rating}/10` : 'N/A',
          category: place.categories?.[0]?.name || 'Attraction',
          photo: photo || '/placeholder.jpg',
          mapsUrl:
            'https://www.google.com/maps/search/?api=1&query=' +
            encodeURIComponent(place.name + ' ' + destination),
          source: 'foursquare',
        }
      })
    )
  } catch (err) {
    console.error('getRealAttractions failed:', err)
    return []
  }
}