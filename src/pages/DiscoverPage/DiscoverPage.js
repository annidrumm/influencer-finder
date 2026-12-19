import React from 'react'
import styled from 'styled-components/macro'
import { useHistory, useLocation } from 'react-router-dom'
import InfluencerList from '../InfluencerList/InfluencerList'

import { creatorCategories } from '../../lib/creatorOptions'

export const categories = ['All', ...creatorCategories]

export function findCreators(profiles, { query = '', category = 'All', sort = 'default', reach = 'all' } = {}) {
  const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  const result = profiles.filter(profile => {
    const searchable = [profile.username, profile.location, ...profile.categories, ...profile.languages].join(' ').toLowerCase()
    const followers = Number(profile.follower)
    const matchesReach = reach === 'all' ||
      (reach === 'small' && followers < 10000) ||
      (reach === 'medium' && followers >= 10000 && followers < 100000) ||
      (reach === 'large' && followers >= 100000)
    return (category === 'All' || profile.categories.includes(category)) &&
      matchesReach && tokens.every(token => searchable.includes(token))
  })
  if (sort === 'high') result.sort((a, b) => b.follower - a.follower)
  if (sort === 'low') result.sort((a, b) => a.follower - b.follower)
  if (sort === 'name') result.sort((a, b) => a.username.localeCompare(b.username))
  return result
}

export default function DiscoverPage({ profiles, onFavouriteClick }) {
  const history = useHistory()
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const query = params.get('q') || ''
  const category = categories.find(item => item.toLowerCase() === params.get('category')) || 'All'
  const sort = ['high', 'low', 'name'].includes(params.get('sort')) ? params.get('sort') : 'default'
  const reach = ['small', 'medium', 'large'].includes(params.get('reach')) ? params.get('reach') : 'all'
  const results = findCreators(profiles, { query, category, sort, reach })

  function update(key, value, defaultValue = '') {
    if (value === defaultValue) params.delete(key)
    else params.set(key, value)
    const next = params.toString()
    history.replace({ pathname: '/discover', search: next ? '?' + next : '' })
  }

  return (
    <>
      <Controls>
        <Heading>Discover creators</Heading>
        <SearchBox>
          <SearchIcon aria-hidden="true" />
          <Search type="search" aria-label="Search creators" placeholder="Search name or location" value={query} onChange={event => update('q', event.target.value)} />
        </SearchBox>
        <Categories aria-label="Categories">
          {categories.map(item => (
            <Chip key={item} type="button" aria-pressed={category === item} onClick={() => update('category', item.toLowerCase(), 'all')}>{item}</Chip>
          ))}
        </Categories>
        <FilterRow>
          <FilterLabel>Followers
            <Select value={reach} onChange={event => update('reach', event.target.value, 'all')}>
              <option value="all">All sizes</option>
              <option value="small">Under 10k</option>
              <option value="medium">10k–99k</option>
              <option value="large">100k+</option>
            </Select>
          </FilterLabel>
          <FilterLabel>Sort by
            <Select value={sort} onChange={event => update('sort', event.target.value, 'default')}>
              <option value="default">Default</option>
              <option value="high">Most followers</option>
              <option value="low">Fewest followers</option>
              <option value="name">Name A–Z</option>
            </Select>
          </FilterLabel>
        </FilterRow>
        <Summary>
          <span role="status">{results.length} {results.length === 1 ? 'creator' : 'creators'} found</span>
          {location.search && <Reset type="button" onClick={() => history.replace('/discover')}>Reset filters</Reset>}
        </Summary>
      </Controls>
      <InfluencerList influencerData={results} onFavouriteClick={onFavouriteClick} emptyMessage="No creators found. Try a different search or reset your filters." />
    </>
  )
}

const Controls = styled.section`
  padding: 22px 14px 8px;
`
const Heading = styled.h1`
  margin: 0 0 16px;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.3;
`
const SearchBox = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  border: 1px solid #ffffff42;
  border-radius: 12px;
  padding: 0 13px;
  background: #ffffff0a;
  &:focus-within { border-color: var(--lightpurple); }
`
const SearchIcon = styled.span`
  width: 15px;
  height: 15px;
  flex: 0 0 15px;
  border: 2px solid var(--lightpurple);
  border-radius: 50%;
  position: relative;
  &::after { content: ''; width: 7px; height: 2px; background: var(--lightpurple); position: absolute; right: -5px; bottom: -3px; transform: rotate(45deg); }
`
const Search = styled.input`
  font-family: inherit;
  color: white;
  font-size: 16px;
  flex: 1;
  min-width: 0;
  background: transparent;
  border: 0;
  min-height: 46px;
  &::placeholder { color: #c4badb; font-size: 13px; }
`
const Categories = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 12px 0;
`
const Chip = styled.button`
  min-height: 38px;
  font-family: inherit;
  font-size: 12px;
  border: 1px solid #ffffff25;
  border-radius: 24px;
  padding: 5px 12px;
  color: white;
  background: #ffffff12;
  cursor: pointer;
  &[aria-pressed='true'] { background: var(--darkgreen); color: var(--background-darkblue); font-weight: 600; border-color: var(--darkgreen); }
`
const FilterRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
`
const FilterLabel = styled.label`
  font-size: 11px;
  color: #c4badb;
  display: grid;
  gap: 3px;
`
const Select = styled.select`
  width: 100%;
  min-width: 0;
  min-height: 40px;
  border-radius: 8px;
  background: #30245b;
  color: white;
  border: 1px solid #ffffff35;
  padding: 5px 7px;
  font: inherit;
  font-size: 13px;
`
const Summary = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #c4badb;
  font-size: 12px;
  margin-top: 12px;
  min-height: 28px;
`
const Reset = styled.button`
  font: inherit;
  background: none;
  border: 0;
  color: var(--darkgreen);
  cursor: pointer;
  padding: 8px 0 8px 8px;
`
