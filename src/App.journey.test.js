import React from 'react'
import { render, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App'

beforeEach(() => {
  localStorage.clear()
  window.scrollTo = jest.fn()
})
test('direct entry, favourites and returning to filtered results', () => {
  const { getByText, getByLabelText, getByRole } = render(<MemoryRouter><App /></MemoryRouter>)
  fireEvent.click(getByText('Find creators'))
  fireEvent.change(getByLabelText('Search creators'), {target:{value:'Lena'}})
  fireEvent.click(getByLabelText('Add @Lena to favourites'))
  fireEvent.click(getByRole('link',{name:'Favourites'}))
  expect(getByText('@Lena')).toBeInTheDocument()
  fireEvent.click(getByRole('link',{name:'Discover'}))
  expect(getByLabelText('Search creators')).toHaveValue('Lena')
  expect(getByText('1 creator found')).toBeInTheDocument()
})
test('existing profile can be edited and persisted', () => {
  const saved = {username:'@Demo',categories:'Travel',follower:'100',gender:'Female',birthday:'28',location:'Hamburg',languages:'German'}
  localStorage.setItem('userProfile', JSON.stringify(saved))
  const { getByText, getByLabelText } = render(<MemoryRouter initialEntries={['/profile']}><App /></MemoryRouter>)
  fireEvent.click(getByText('Edit profile'))
  fireEvent.change(getByLabelText('Location'), {target:{value:'Berlin'}})
  fireEvent.click(getByText('Save changes'))
  expect(getByText('Your profile has been saved.')).toBeInTheDocument()
  expect(getByText('Berlin')).toBeInTheDocument()
  expect(JSON.parse(localStorage.getItem('userProfile')).location).toBe('Berlin')
})
