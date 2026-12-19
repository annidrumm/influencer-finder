import React, { useState } from 'react'
import styled from 'styled-components/macro'
import { Link, useHistory } from 'react-router-dom'

export default function CreateProfile({ onCreateProfile = () => {}, initialProfile }) {
  const history = useHistory()
  const [error, setError] = useState('')
  const profile = initialProfile || {}
  const editing = Boolean(initialProfile)
  const field = name => profile[name] == null ? '' : profile[name]

  function handleSubmit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget).entries())
    Object.keys(data).forEach(key => { data[key] = data[key].trim() })
    if (Object.values(data).some(value => !value)) {
      setError('Please complete every field.')
      return
    }
    const cleanList = value => value.split(',').map(item => item.trim()).filter(Boolean).join(', ')
    if (!cleanList(data.categories) || !cleanList(data.languages)) {
      setError('Enter at least one category and one language.')
      return
    }
    onCreateProfile({ ...data, categories: cleanList(data.categories), languages: cleanList(data.languages) })
    history.push('/profile', { saved: true })
  }

  return (
    <Wrapper>
      <Heading>{editing ? 'Edit your profile' : 'Create your profile'}</Heading>
      <Description>Your profile is stored on this device for this demo.</Description>
      <Form onSubmit={handleSubmit}>
        <Label htmlFor="username">Username<Input name="username" id="username" placeholder="@fitness4life" defaultValue={field('username')} maxLength={50} required /></Label>
        <Label htmlFor="categories">Categories<Input name="categories" id="categories" placeholder="Fitness, Travel" defaultValue={field('categories')} maxLength={120} required /><Hint>Separate categories with a comma.</Hint></Label>
        <Label htmlFor="follower">Followers<Input type="number" name="follower" id="follower" placeholder="1200" defaultValue={field('follower')} min="0" max="10000000000" step="1" required /></Label>
        <Label htmlFor="gender">Gender<Input name="gender" id="gender" placeholder="Female, male, diverse" defaultValue={field('gender')} maxLength={50} required /></Label>
        <Label htmlFor="birthday">Age<Input type="number" name="birthday" id="birthday" placeholder="28" defaultValue={field('birthday')} min="18" max="100" step="1" required /></Label>
        <Label htmlFor="location">Location<Input name="location" id="location" placeholder="Berlin" defaultValue={field('location')} maxLength={100} required /></Label>
        <Label htmlFor="languages">Languages<Input name="languages" id="languages" placeholder="German, English" defaultValue={field('languages')} maxLength={120} required /><Hint>Separate languages with a comma.</Hint></Label>
        {error && <Error role="alert">{error}</Error>}
        <Submit type="submit">{editing ? 'Save changes' : 'Create profile'}</Submit>
        <Cancel to={editing ? '/profile' : '/'}>Cancel</Cancel>
      </Form>
    </Wrapper>
  )
}
const Wrapper = styled.section`padding: 22px 14px 24px;`
const Heading = styled.h1`font-size: 24px; line-height: 1.3; margin: 0 0 10px; font-weight: 600;`
const Description = styled.p`font-size: 13px; line-height: 1.5; color: #c4badb; margin: 0 0 22px;`
const Form = styled.form`display: grid; gap: 16px;`
const Label = styled.label`display: grid; gap: 5px; font-size: 13px; color: white;`
const Input = styled.input`
  width: 100%; min-width: 0; min-height: 46px; border: 1px solid #ffffff45; border-radius: 10px;
  background: #ffffff08; color: white; font-family: inherit; font-size: 16px; padding: 10px 12px;
  &::placeholder { color: #c4badb; font-size: 13px; }
`
const Hint = styled.span`color: #c4badb; font-size: 11px;`
const Error = styled.p`color: var(--lightpink); margin: 0; font-size: 13px;`
const Submit = styled.button`
  min-height: 48px; border: 0; border-radius: 25px; background: var(--darkgreen); color: var(--background-darkblue);
  font-family: inherit; font-weight: 600; font-size: 15px; cursor: pointer; margin-top: 6px;
`
const Cancel = styled(Link)`text-align: center; padding: 10px; color: var(--lightpurple); font-size: 14px;`
