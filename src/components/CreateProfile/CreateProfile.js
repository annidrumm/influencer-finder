import React, { useState } from 'react'
import styled from 'styled-components/macro'
import { Link, useHistory } from 'react-router-dom'
import { creatorCategories } from '../../lib/creatorOptions'

const commonLanguages = ['English', 'German', 'French', 'Spanish', 'Italian', 'Portuguese']
const genderOptions = ['Woman', 'Man', 'Non-binary', 'Self-describe', 'Prefer not to say']
const asList = value => (Array.isArray(value) ? value : String(value || '').split(',')).map(item => item.trim()).filter(Boolean)
const unique = items => items.filter((item, index) => items.findIndex(other => other.toLowerCase() === item.toLowerCase()) === index)
const canonicalLanguage = item => commonLanguages.find(language => language.toLowerCase() === item.toLowerCase()) || item

export default function CreateProfile({ onCreateProfile = () => {}, initialProfile }) {
  const history = useHistory()
  const [error, setError] = useState('')
  const profile = initialProfile || {}
  const editing = Boolean(initialProfile)
  const field = name => profile[name] == null ? '' : profile[name]
  const [selectedCategories, setSelectedCategories] = useState(() => unique(asList(profile.categories).map(item =>
    creatorCategories.find(category => category.toLowerCase() === item.toLowerCase()) || item
  )))
  const [selectedLanguages, setSelectedLanguages] = useState(() => unique(asList(profile.languages).map(canonicalLanguage)))
  const [customLanguage, setCustomLanguage] = useState('')
  const savedGender = String(profile.gender || '')
  const [gender, setGender] = useState(savedGender && !genderOptions.includes(savedGender) ? 'Self-describe' : savedGender)
  const [genderDescription, setGenderDescription] = useState(savedGender && !genderOptions.includes(savedGender) ? savedGender : '')

  function toggle(value, setValues) {
    setValues(previous => previous.includes(value) ? previous.filter(item => item !== value) : [...previous, value])
  }

  function addLanguage() {
    const additions = asList(customLanguage).map(canonicalLanguage)
    if (!additions.length) return
    setSelectedLanguages(previous => unique([...previous, ...additions]))
    setCustomLanguage('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    Object.keys(data).forEach(key => { data[key] = data[key].trim() })
    if (['username', 'follower', 'birthday', 'location'].some(key => !data[key])) {
      setError('Please complete the required fields.')
      return
    }
    const languages = unique([...selectedLanguages, ...asList(customLanguage).map(canonicalLanguage)])
    if (!selectedCategories.length || !languages.length) {
      setError('Select at least one content category and one language.')
      return
    }
    if (gender === 'Self-describe' && !genderDescription.trim()) {
      setError('Please enter your description or choose another option.')
      return
    }
    onCreateProfile({
      username: data.username,
      categories: selectedCategories.join(', '),
      follower: data.follower,
      gender: gender === 'Self-describe' ? genderDescription.trim() : gender,
      birthday: data.birthday,
      location: data.location,
      languages: languages.join(', '),
    })
    history.push('/profile', { saved: true })
  }

  const categoryChoices = unique([...creatorCategories, ...selectedCategories])
  const languageChoices = unique([...commonLanguages, ...selectedLanguages])

  return (
    <Wrapper>
      <Heading>{editing ? 'Edit your profile' : 'Create your profile'}</Heading>
      <Description>{editing ? 'Keep your creator details up to date.' : 'Introduce yourself to brands and showcase what makes you unique.'}</Description>
      <Form onSubmit={handleSubmit}>
        <Label htmlFor="username">Creator handle<Input name="username" id="username" placeholder="Enter your @username" defaultValue={field('username')} maxLength={50} required /></Label>
        <Fieldset>
          <Legend>Content categories</Legend>
          <Hint>Select at least one category.</Hint>
          <Choices>{categoryChoices.map(category => <Choice key={category} type="button" aria-pressed={selectedCategories.includes(category)} onClick={() => toggle(category, setSelectedCategories)}>{category}</Choice>)}</Choices>
        </Fieldset>
        <Label htmlFor="follower">Follower count<Input type="number" name="follower" id="follower" placeholder="Enter your follower count" defaultValue={field('follower')} min="0" max="10000000000" step="1" required /></Label>
        <Label htmlFor="gender"><span>Gender <Optional>(optional)</Optional></span>
          <Select id="gender" value={gender} onChange={event => setGender(event.target.value)}>
            <option value="">Select your gender</option>
            {genderOptions.map(option => <option key={option} value={option}>{option}</option>)}
          </Select>
        </Label>
        {gender === 'Self-describe' && (
          <Label htmlFor="gender-description">Your description<Input id="gender-description" placeholder="How do you identify?" value={genderDescription} onChange={event => setGenderDescription(event.target.value)} maxLength={50} required /></Label>
        )}
        <Label htmlFor="birthday">Age<Input type="number" name="birthday" id="birthday" placeholder="Enter your age" defaultValue={field('birthday')} min="18" max="100" step="1" required /></Label>
        <Label htmlFor="location">Location<Input name="location" id="location" placeholder="City or region" defaultValue={field('location')} maxLength={100} required /></Label>
        <Fieldset>
          <Legend>Languages</Legend>
          <Hint>Choose the languages you create content in.</Hint>
          <Choices>{languageChoices.map(language => <Choice key={language} type="button" aria-pressed={selectedLanguages.includes(language)} onClick={() => toggle(language, setSelectedLanguages)}>{language}</Choice>)}</Choices>
          <AddRow>
            <Input aria-label="Additional language" placeholder="Add another language" maxLength={100} value={customLanguage} onChange={event => setCustomLanguage(event.target.value)} onKeyDown={event => {
              if (event.key === 'Enter') { event.preventDefault(); addLanguage() }
            }} />
            <Add type="button" onClick={addLanguage} disabled={!customLanguage.trim()}>Add</Add>
          </AddRow>
        </Fieldset>
        {error && <Error role="alert">{error}</Error>}
        <Submit type="submit">{editing ? 'Save changes' : 'Create profile'}</Submit>
        <Privacy>Your profile is stored locally on this device.</Privacy>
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
const Select = styled(Input).attrs({ as: 'select' })`
  background: #30245b;
  color: ${({ value }) => value ? 'white' : '#c4badb'};
  option { color: white; background: #30245b; }
`
const Fieldset = styled.fieldset`margin: 0; padding: 0; border: 0; min-width: 0;`
const Legend = styled.legend`font-size: 13px; color: white; padding: 0; margin-bottom: 5px;`
const Hint = styled.span`display: block; color: #c4badb; font-size: 11px; line-height: 1.5; margin-bottom: 7px;`
const Optional = styled.span`color: #c4badb; font-size: 11px;`
const Choices = styled.div`display: flex; flex-wrap: wrap; gap: 6px;`
const Choice = styled.button`
  min-height: 38px; border-radius: 22px; background: #ffffff12; border: 1px solid #ffffff35;
  padding: 6px 12px; color: white; font-family: inherit; font-size: 12px; cursor: pointer; max-width: 100%; overflow-wrap: anywhere;
  &[aria-pressed='true'] { background: var(--darkgreen); color: var(--background-darkblue); font-weight: 600; border-color: var(--darkgreen); }
`
const AddRow = styled.div`display: flex; gap: 8px; align-items: center; margin-top: 10px;`
const Add = styled.button`
  flex: 0 0 auto; min-height: 44px; border: 1px solid var(--lightpurple); color: var(--lightpurple);
  background: transparent; border-radius: 10px; padding: 0 15px; font: inherit; font-size: 13px; cursor: pointer;
  &:disabled { opacity: 0.6; cursor: default; }
`
const Error = styled.p`color: var(--lightpink); margin: 0; font-size: 13px;`
const Submit = styled.button`
  min-height: 48px; border: 0; border-radius: 25px; background: var(--darkgreen); color: var(--background-darkblue);
  font-family: inherit; font-weight: 600; font-size: 15px; cursor: pointer; margin-top: 6px;
`
const Privacy = styled.p`color: #c4badb; font-size: 11px; text-align: center; margin: -4px 0 0;`
const Cancel = styled(Link)`text-align: center; padding: 10px; color: var(--lightpurple); font-size: 14px;`
