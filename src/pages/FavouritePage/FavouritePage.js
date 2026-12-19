import React from 'react'
import PropTypes from 'prop-types'
import InfluencerList from '../InfluencerList/InfluencerList'

export default function FavouritePage({ influencerData, onFavouriteClick }) {
  return (
    <InfluencerList
      influencerData={influencerData}
      onFavouriteClick={onFavouriteClick}
      emptyMessage="No favourites yet. Save profiles you like while browsing."
    />
  )
}

FavouritePage.propTypes = {
  influencerData: PropTypes.array,
  onFavouriteClick: PropTypes.func,
}
