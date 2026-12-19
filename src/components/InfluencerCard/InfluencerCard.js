import React from 'react'
import styled from 'styled-components/macro'
import PropTypes from 'prop-types'
import { ReactComponent as HeartIcon } from '../../icons/heart.svg'

export default function InfluencerCard({ profile, onFavouriteClick, eager, preview = false }) {
  const isFavourite = Boolean(profile.isFavourite)

  return (
    <Card>
      <CardHeader $preview={preview}>
        <Avatar
          src={profile.image}
          alt={profile.username}
          width="68"
          height="68"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
        <Identity>
          <Username>{profile.username}</Username>
          <Category>{profile.categories.join(', ')}</Category>
          <Followers>{profile.follower.toLocaleString('en-US')} <span>Followers</span></Followers>
        </Identity>
        {!preview && <LikeButton
          type="button"
          data-testid="like-button"
          aria-label={isFavourite ? `Remove ${profile.username} from favourites` : `Add ${profile.username} to favourites`}
          aria-pressed={isFavourite}
          onClick={() => onFavouriteClick(profile)}
        >
          <HeartIcon aria-hidden="true" focusable="false" fill={isFavourite ? 'var(--darkpink)' : 'none'} />
        </LikeButton>}
      </CardHeader>
      <Details>
        <div><dt>Location</dt><dd>{profile.location}</dd></div>
        <div><dt>Age</dt><dd>{profile.age}</dd></div>
        <div><dt>Gender</dt><dd>{profile.gender}</dd></div>
        <div><dt>Languages</dt><dd>{profile.languages.join(', ')}</dd></div>
      </Details>
      {!preview && <Contact href="mailto:influencer@gmail.com" aria-label={`Contact ${profile.username}`}>Contact creator</Contact>}
    </Card>
  )
}

InfluencerCard.propTypes = {
  profile: PropTypes.object.isRequired,
  onFavouriteClick: PropTypes.func,
  preview: PropTypes.bool,
  eager: PropTypes.bool,
}

const Card = styled.article`
  background: #ffffff08;
  border: 1px solid #ffffff35;
  border-radius: 16px;
  padding: 14px;
  min-width: 0;
`

const CardHeader = styled.div`
  display: grid;
  grid-template-columns: 68px minmax(0, 1fr) ${({ $preview }) => $preview ? '' : '44px'};
  align-items: center;
  gap: 10px;
`

const Avatar = styled.img`
  width: 68px;
  height: 68px;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  background: var(--transparent-blue);
`

const Identity = styled.div`
  min-width: 0;
`

const Username = styled.h3`
  margin: 0;
  font-size: 16px;
  font-weight: var(--font-weight-semibold);
  line-height: 1.3;
  overflow-wrap: anywhere;
`

const Category = styled.p`
  margin: 3px 0;
  color: var(--lightpurple);
  font-size: 12px;
  line-height: 1.4;
`

const Followers = styled.p`
  margin: 0;
  color: var(--darkgreen);
  font-size: 14px;
  font-weight: var(--font-weight-semibold);
  line-height: 1.4;
  span {
    font-weight: var(--font-weight-regular);
    font-size: 12px;
  }
`

const LikeButton = styled.button`
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  align-self: start;
  border: 0;
  border-radius: 50%;
  background: #f9d9da18;
  stroke: var(--darkpink);
  color: var(--darkpink);
  cursor: pointer;
  padding: 0;
  svg {
    width: 22px;
    height: 22px;
  }
  &[aria-pressed='true'] {
    background: var(--lightpink);
  }
  &:hover {
    background: var(--lightpink);
  }
`

const Details = styled.dl`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  column-gap: 12px;
  row-gap: 8px;
  margin: 12px 0;
  padding-top: 12px;
  border-top: 1px solid #ffffff24;
  line-height: 1.4;
  dt {
    color: #c4badb;
    font-size: 11px;
  }
  dd {
    font-size: 13px;
    margin: 2px 0 0;
    overflow-wrap: anywhere;
  }
  div:nth-child(3) dd {
    text-transform: capitalize;
  }
`

const Contact = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  border-radius: 24px;
  background: var(--darkgreen);
  color: var(--background-darkblue);
  font-size: 14px;
  font-weight: var(--font-weight-semibold);
  text-decoration: none;
  transition: background-color 150ms ease;
  &:hover {
    background: var(--lightgreen);
  }
`
