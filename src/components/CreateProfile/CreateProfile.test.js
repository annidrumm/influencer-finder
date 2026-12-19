import React from 'react'
import { render, fireEvent } from '@testing-library/react'
import CreateProfile from './CreateProfile'
import { MemoryRouter } from 'react-router-dom'

const profile = {
  username: '@fitness4life', categories: 'Fitness', follower: '1200', gender: 'Woman',
  birthday: '28', location: 'Hamburg', languages: 'German, English',
}
function fillFields(getByLabelText) {
  const names = {username:'Creator handle', follower:'Follower count', birthday:'Age', location:'Location'}
  Object.keys(names).forEach(key => fireEvent.change(getByLabelText(names[key]), {target: {value: profile[key]}}))
}
test('creates a new profile with selected categories, languages and optional gender', () => {
  const save = jest.fn()
  const { getByLabelText, getByText, getByRole } = render(<MemoryRouter><CreateProfile onCreateProfile={save} /></MemoryRouter>)
  fillFields(getByLabelText)
  fireEvent.click(getByRole('button', {name:'Fitness'}))
  fireEvent.click(getByRole('button', {name:'German'}))
  fireEvent.click(getByRole('button', {name:'English'}))
  fireEvent.change(getByLabelText(/Gender/), {target:{value:'Woman'}})
  fireEvent.click(getByText('Create profile'))
  expect(save).toHaveBeenCalledWith(profile)
})
test('allows additional languages and skipping gender', () => {
  const save = jest.fn()
  const { getByLabelText, getByText, getByRole } = render(<MemoryRouter><CreateProfile onCreateProfile={save} /></MemoryRouter>)
  fillFields(getByLabelText)
  fireEvent.click(getByRole('button', {name:'Fitness'}))
  fireEvent.click(getByRole('button', {name:'English'}))
  fireEvent.change(getByLabelText('Additional language'), {target:{value:'Japanese, english'}})
  fireEvent.click(getByRole('button', {name:'Add', exact:true}))
  expect(getByRole('button', {name:'Japanese'})).toHaveAttribute('aria-pressed','true')
  fireEvent.click(getByText('Create profile'))
  expect(save).toHaveBeenCalledWith({...profile, gender:'', languages:'English, Japanese'})
})
test('preserves older free-text categories, languages and gender when editing', () => {
  const save = jest.fn()
  const legacy = {...profile, categories:'Fitness, Lifestyle', languages:'German, Danish', gender:'Female'}
  const { getByLabelText, getByText, getByRole } = render(<MemoryRouter><CreateProfile initialProfile={legacy} onCreateProfile={save} /></MemoryRouter>)
  expect(getByRole('button', {name:'Lifestyle'})).toHaveAttribute('aria-pressed','true')
  expect(getByRole('button', {name:'Danish'})).toHaveAttribute('aria-pressed','true')
  expect(getByLabelText('Your description')).toHaveValue('Female')
  fireEvent.change(getByLabelText('Location'), {target:{value:'München'}})
  fireEvent.click(getByText('Save changes'))
  expect(save).toHaveBeenCalledWith({...legacy, location:'München'})
})
test('requires a content category and language', () => {
  const save = jest.fn()
  const { getByLabelText, getByText, getByRole } = render(<MemoryRouter><CreateProfile onCreateProfile={save} /></MemoryRouter>)
  fillFields(getByLabelText)
  fireEvent.click(getByText('Create profile'))
  expect(getByRole('alert')).toHaveTextContent('Select at least one content category and one language.')
  expect(save).not.toHaveBeenCalled()
})
