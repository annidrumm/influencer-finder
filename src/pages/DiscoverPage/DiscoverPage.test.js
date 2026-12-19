import React from 'react'
import { render, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import DiscoverPage, { findCreators } from './DiscoverPage'
import profiles from '../../mocks/influencer.json'

test('search combines name, location and category without mutating profiles', () => {
  const before = profiles.map(p => p.id)
  expect(findCreators(profiles, {query:'lena hamburg'}).map(p=>p.username)).toEqual(['@Lena'])
  expect(findCreators(profiles, {query:'Hamburg', category:'Fitness'}).every(p=>p.location==='Hamburg'&&p.categories.includes('Fitness'))).toBe(true)
  const sorted = findCreators(profiles, {sort:'high',reach:'large'})
  expect(sorted.every(p=>p.follower>=100000)).toBe(true)
  expect(sorted[0].follower).toBeGreaterThanOrEqual(sorted[sorted.length-1].follower)
  expect(profiles.map(p=>p.id)).toEqual(before)
})
test('filters and resets through the UI', () => {
  const { getByLabelText, getByText, getAllByRole, queryByText } = render(
    <MemoryRouter initialEntries={['/discover']}><DiscoverPage profiles={profiles} onFavouriteClick={() => {}} /></MemoryRouter>
  )
  expect(getByText('21 creators found')).toBeInTheDocument()
  fireEvent.change(getByLabelText('Search creators'), {target:{value:'Hamburg'}})
  fireEvent.click(getAllByRole('button', {name:'Fitness'})[0])
  expect(getByText('@Lena')).toBeInTheDocument()
  expect(queryByText('@CarlaVaz')).not.toBeInTheDocument()
  fireEvent.change(getByLabelText('Search creators'), {target:{value:'nonexistent'}})
  expect(getByText('0 creators found')).toBeInTheDocument()
  fireEvent.click(getByText('Reset filters'))
  expect(getAllByRole('article')).toHaveLength(21)
})
