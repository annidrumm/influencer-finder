import React from 'react'
import PropTypes from 'prop-types'
import InfluencerList from '../InfluencerList/InfluencerList'

export default function FavouritePage({ influencerData, onFavouriteClick }) {
  return (
    <InfluencerList
      influencerData={influencerData}
      onFavouriteClick={onFavouriteClick}
      emptyMessage="Your favourites start here. Save creators you like and find them here whenever you need them."
    />
  )
}

FavouritePage.propTypes = {
  influencerData: PropTypes.array,
  onFavouriteClick: PropTypes.func,
}
