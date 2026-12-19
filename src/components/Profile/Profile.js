import React from 'react'
import styled from 'styled-components/macro'
import { Link, useLocation } from 'react-router-dom'
import defaultPicture from '../../icons/default-image.svg'
import InfluencerCard from '../InfluencerCard/InfluencerCard'

const list = value => Array.isArray(value) ? value : String(value || '').split(',').map(item => item.trim()).filter(Boolean)

export default function Profile({ username, categories, follower, gender, birthday, location, languages }) {
  const route = useLocation()
  const profile = {
    username, categories: list(categories), follower: Number(follower) || 0,
    gender: gender || 'Not specified', age: birthday ? birthday + ' years' : '', location, languages: list(languages), image: defaultPicture,
  }
  return (
    <Wrapper>
      <Heading>My profile</Heading>
      {route.state?.saved && <Feedback role="status">Your profile has been saved.</Feedback>}
      <Description>Preview how your profile appears to brands. This demo profile is stored only on this device.</Description>
      <InfluencerCard profile={profile} eager preview />
      <Edit to="/create">Edit profile</Edit>
    </Wrapper>
  )
}
const Wrapper = styled.section`padding: 22px 14px 24px;`
const Heading = styled.h1`font-size: 24px; margin: 0 0 12px; font-weight: 600;`
const Feedback = styled.p`font-size: 13px; color: var(--darkgreen); margin: 0 0 12px;`
const Description = styled.p`font-size: 13px; line-height: 1.5; color: #c4badb; margin: 0 0 18px;`
const Edit = styled(Link)`
  display: flex; justify-content: center; align-items: center; min-height: 48px; margin-top: 16px;
  border-radius: 25px; color: var(--background-darkblue); background: var(--darkgreen); font-size: 15px; font-weight: 600; text-decoration: none;
`
