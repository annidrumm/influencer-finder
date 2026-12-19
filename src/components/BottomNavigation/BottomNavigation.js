import React from 'react'
import styled from 'styled-components/macro'
import { NavLink } from 'react-router-dom'
import { ReactComponent as Heart } from '../../icons/heart.svg'
import { ReactComponent as Person } from '../../icons/default-image.svg'

export default function BottomNavigation({ discoverUrl = '/discover' }) {
  return (
    <Navigation aria-label="Main navigation">
      <Tab to={discoverUrl} isActive={(_, location) => location.pathname === '/discover'}>
        <SearchIcon aria-hidden="true" />
        Discover
      </Tab>
      <Tab to="/favourites"><Heart aria-hidden="true" focusable="false" />Favourites</Tab>
      <Tab to="/profile" isActive={(_, location) => ['/profile', '/create'].includes(location.pathname)}>
        <Person aria-hidden="true" focusable="false" />My profile
      </Tab>
    </Navigation>
  )
}
const Navigation = styled.nav`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  position: fixed;
  bottom: 0;
  width: 100%;
  max-width: 375px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 20;
  padding: 7px 10px calc(7px + env(safe-area-inset-bottom, 0px));
  background: #241955;
  border-top: 1px solid #ffffff32;
`
const Tab = styled(NavLink)`
  min-height: 52px;
  color: #c4badb;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 11px;
  line-height: 1.3;
  border-radius: 10px;
  svg { width: 21px; height: 21px; fill: currentColor; }
  &.active { color: var(--darkgreen); background: #ffffff08; font-weight: 600; }
`
const SearchIcon = styled.span`
  display: block;
  width: 17px;
  height: 17px;
  margin: 0 3px 4px 0;
  border: 2px solid currentColor;
  border-radius: 50%;
  position: relative;
  &::after { content: ''; display: block; position: absolute; right: -5px; bottom: -3px; width: 7px; height: 2px; background: currentColor; transform: rotate(45deg); }
`
