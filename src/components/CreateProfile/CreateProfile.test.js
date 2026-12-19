import React from 'react'
import { render, fireEvent } from '@testing-library/react'
import CreateProfile from './CreateProfile'
import { MemoryRouter } from 'react-router-dom'

const profile = {
  username: '@fitness4life', categories: 'Fitness', follower: '1200', gender: 'Female',
  birthday: '28', location: 'Hamburg', languages: 'German, English',
}
test('creates a new profile with normalized text', () => {
  const save = jest.fn()
  const { getByLabelText, getByText } = render(<MemoryRouter><CreateProfile onCreateProfile={save} /></MemoryRouter>)
  const names = {username:'Username',categories:'Categories',follower:'Followers',gender:'Gender',birthday:'Age',location:'Location',languages:'Languages'}
  Object.keys(names).forEach(key => fireEvent.change(getByLabelText(new RegExp('^'+names[key])), {target: {value: profile[key]}}))
  fireEvent.click(getByText('Create profile'))
  expect(save).toHaveBeenCalledWith(profile)
})
test('prefills saved profile and saves edits', () => {
  const save = jest.fn()
  const { getByLabelText, getByText } = render(<MemoryRouter><CreateProfile initialProfile={profile} onCreateProfile={save} /></MemoryRouter>)
  expect(getByLabelText('Location')).toHaveValue('Hamburg')
  fireEvent.change(getByLabelText('Location'), {target:{value:'München'}})
  fireEvent.click(getByText('Save changes'))
  expect(save).toHaveBeenCalledWith({...profile, location:'München'})
})
