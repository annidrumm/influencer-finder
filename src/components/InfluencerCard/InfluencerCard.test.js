import React from 'react'
import { render, fireEvent } from '@testing-library/react'
import InfluencerCard from './InfluencerCard'
import profiles from '../../mocks/influencer.json'

test('shows profile details and supports saving and removing favourites', () => {
  const profile = profiles[0]
  const toggle = jest.fn()
  const { getByText, getByLabelText, getByAltText, rerender } = render(
    <InfluencerCard profile={profile} onFavouriteClick={toggle} eager />
  )
  expect(getByText(profile.username)).toBeInTheDocument()
  expect(getByText(profile.location)).toBeInTheDocument()
  expect(getByText('Followers')).toBeInTheDocument()
  expect(getByAltText(profile.username)).toHaveAttribute('loading', 'eager')
  expect(getByLabelText(`Contact ${profile.username}`)).toHaveAttribute('href', 'mailto:influencer@gmail.com')
  const add = getByLabelText(`Add ${profile.username} to favourites`)
  expect(add).toHaveAttribute('aria-pressed', 'false')
  fireEvent.click(add)
  expect(toggle).toHaveBeenCalledWith(profile)
  rerender(<InfluencerCard profile={{ ...profile, isFavourite: true }} onFavouriteClick={toggle} />)
  const remove = getByLabelText(`Remove ${profile.username} from favourites`)
  expect(remove).toHaveAttribute('aria-pressed', 'true')
  expect(getByAltText(profile.username)).toHaveAttribute('loading', 'lazy')
  fireEvent.click(remove)
  expect(toggle).toHaveBeenCalledTimes(2)
})
