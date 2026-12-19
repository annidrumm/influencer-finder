import React from 'react'
import { render, fireEvent } from '@testing-library/react'
import useInfluencers from './useInfluencers'

function TestProfiles() {
  const [profiles, setProfiles] = useInfluencers()
  const profile = profiles[0]
  return (
    <div>
      <img src={profile.image} alt={profile.username} />
      <button onClick={() => setProfiles([{ ...profile, isFavourite: !profile.isFavourite }, ...profiles.slice(1)])}>
        {profile.isFavourite ? 'Saved' : 'Not saved'}
      </button>
    </div>
  )
}

beforeEach(() => localStorage.clear())

test('uses local optimized images for new visitors', () => {
  const { getByAltText } = render(<TestProfiles />)
  expect(getByAltText('@Lena')).toHaveAttribute('src', '/images/wesley-tingey-min.webp')
})

test('migrates existing image URLs and preserves saved favourites', () => {
  localStorage.setItem('influencers', JSON.stringify([{
    id: 1,
    username: '@Lena',
    isFavourite: true,
    image: 'https://raw.githubusercontent.com/annidrumm/influencer-finder/master/src/images/wesley-tingey-min.jpg',
  }]))
  const { getByAltText, getByText } = render(<TestProfiles />)
  expect(getByAltText('@Lena')).toHaveAttribute('src', '/images/wesley-tingey-min.webp')
  expect(getByText('Saved')).toBeInTheDocument()
  fireEvent.click(getByText('Saved'))
  expect(getByText('Not saved')).toBeInTheDocument()
  expect(JSON.parse(localStorage.getItem('influencers'))[0].isFavourite).toBe(false)
})
