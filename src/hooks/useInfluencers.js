import { useState, useEffect } from 'react'
import influencerData from '../mocks/influencer.json'
import { saveLocally, loadLocally } from '../lib/localStorage'

export default function useInfluencers() {
  const [influencers, setInfluencers] = useState(() => {
    const saved = loadLocally('influencers')
    if (!Array.isArray(saved)) return influencerData

    // Keep saved favourites and other profile data, but migrate old image URLs.
    const currentImages = new Map(influencerData.map(profile => [profile.id, profile.image]))
    return saved.map(profile => ({
      ...profile,
      image: currentImages.get(profile.id) || profile.image,
    }))
  })

  useEffect(() => {
    saveLocally('influencers', influencers)
  }, [influencers])

  return [influencers, setInfluencers]
}
