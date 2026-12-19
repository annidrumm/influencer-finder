import React from 'react'
import styled from 'styled-components'
import { Link } from 'react-router-dom'

const portrait = name => `${process.env.PUBLIC_URL}/images/${name}-min.webp`

export default function StartPage({ hasProfile = false }) {
  return (
    <Wrapper>
      <Mosaic aria-hidden="true">
        <Tile color="var(--darkgreen)" />
        <Photo src={portrait('nico-marks')} alt="" decoding="async" />
        <Tile color="var(--lightpurple)" round />
        <Photo src={portrait('wesley-tingey')} alt="" decoding="async" />
        <Tile color="var(--lightpink)" />
        <Photo src={portrait('gisela-carolina')} alt="" decoding="async" />
      </Mosaic>
      <Brand>Influencer Finder</Brand>
      <Headline>Find your perfect creator match.</Headline>
      <Description>Discover creators who align with your brand.</Description>
      <Actions>
        <Primary to="/discover">Find creators <span aria-hidden="true">→</span></Primary>
        <Secondary to={hasProfile ? '/profile' : '/create'}>{hasProfile ? 'My profile' : 'Create your profile'}</Secondary>
      </Actions>
    </Wrapper>
  )
}
const Wrapper = styled.section`
  padding: 28px 20px 32px;
`
const Mosaic = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 30px;
`
const Tile = styled.div`
  aspect-ratio: 1;
  border-radius: ${({ round }) => round ? '50%' : '18px'};
  background: ${({ color }) => color};
`
const Photo = styled.img`
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 18px;
  display: block;
`
const Brand = styled.p`
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.13em;
  color: var(--lightpurple);
  margin: 0 0 10px;
`
const Headline = styled.h1`
  font-size: clamp(29px, 8vw, 35px);
  font-weight: 600;
  line-height: 1.18;
  margin: 0;
`
const Description = styled.p`
  color: #c4badb;
  margin: 14px 0 28px;
  font-size: 16px;
  line-height: 1.6;
`
const Actions = styled.div`
  display: grid;
  gap: 12px;
`
const Primary = styled(Link)`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  border-radius: 28px;
  background: var(--darkgreen);
  color: var(--background-darkblue);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
`
const Secondary = styled(Primary)`
  background: transparent;
  border: 1px solid var(--lightpurple);
  color: var(--lightpurple);
`
