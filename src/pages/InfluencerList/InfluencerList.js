import React from 'react'
import styled from 'styled-components/macro'
import PropTypes from 'prop-types'
import InfluencerCard from '../../components/InfluencerCard/InfluencerCard'

export default function InfluencerList({
  influencerData = [],
  onFavouriteClick = () => {},
  emptyMessage = 'No profiles found.',
}) {
  return (
    <WrapperStyled className="profiles">
      {influencerData.map((profile, index) => (
        <InfluencerCard
          key={profile.id}
          profile={profile}
          onFavouriteClick={onFavouriteClick}
          eager={index === 0}
        />
      ))}
      {influencerData.length === 0 && <EmptyMessage>{emptyMessage}</EmptyMessage>}
    </WrapperStyled>
  )
}

const WrapperStyled = styled.section`
  display: grid;
  gap: 12px;
  margin: 0 auto;
  padding: 4px 14px 28px;
  max-width: 400px;
`

const EmptyMessage = styled.p`
  text-align: center;
  color: #c4badb;
  font-size: 14px;
  margin: 24px 12px;
`

InfluencerList.propTypes = {
  influencerData: PropTypes.array,
  onFavouriteClick: PropTypes.func,
  emptyMessage: PropTypes.string,
}
