import React from 'react'
import renderer from 'react-test-renderer'
import { render } from '@testing-library/react'
import Profile from './Profile'
import { MemoryRouter } from 'react-router-dom'

const userProfile = {
  username: '@fitness4life', categories: 'Fitness', follower: '10000', gender: 'female',
  birthday: '25', location: 'Hamburg', languages: 'German, English'
}
test('shows the saved profile and a link to edit, without contact controls', () => {
  const { getByText, getByRole, queryByText } = render(<MemoryRouter><Profile {...userProfile}/></MemoryRouter>)
  expect(getByText('@fitness4life')).toBeInTheDocument()
  expect(getByText('25 years')).toBeInTheDocument()
  expect(getByRole('link', {name:'Edit profile'})).toHaveAttribute('href','/create')
  expect(queryByText('Contact creator')).not.toBeInTheDocument()
})
test('Profile display your profile', () => {
  const tree = renderer.create(<MemoryRouter><Profile {...userProfile}/></MemoryRouter>)
  expect(tree).toMatchSnapshot()
})
