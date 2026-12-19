import React, { useEffect, useRef } from 'react'
import { Switch, Route, Redirect, useLocation, Link } from 'react-router-dom'
import styled from 'styled-components/macro'
import StartPage from './pages/StartPage/StartPage'
import DiscoverPage, { categories } from './pages/DiscoverPage/DiscoverPage'
import CreateProfile from './components/CreateProfile/CreateProfile'
import Profile from './components/Profile/Profile'
import useInfluencers from './hooks/useInfluencers'
import useProfile from './hooks/useProfile'
import FavouritePage from './pages/FavouritePage/FavouritePage'
import BottomNavigation from './components/BottomNavigation/BottomNavigation'

export default function App() {
  const [influencers, setInfluencers] = useInfluencers()
  const [userProfile, setUserProfile] = useProfile()
  const location = useLocation()
  const discoverUrl = useRef('/discover')
  if (location.pathname === '/discover') discoverUrl.current = '/discover' + location.search

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  function toggleFavourite(influencer) {
    setInfluencers(previous => previous.map(profile => profile.id === influencer.id ? { ...profile, isFavourite: !profile.isFavourite } : profile))
  }

  return (
    <Main $withNav={location.pathname !== '/'}>
      <Switch>
        <Route exact path="/"><StartPage hasProfile={Boolean(userProfile)} /></Route>
        <Route exact path="/discover"><DiscoverPage profiles={influencers} onFavouriteClick={toggleFavourite} /></Route>
        <Route exact path="/create"><CreateProfile initialProfile={userProfile} onCreateProfile={setUserProfile} /></Route>
        <Route exact path="/profile">
          {userProfile ? <Profile {...userProfile} /> : (
            <Empty>
              <Heading>My profile</Heading>
              <p>Create a profile to see how you would appear to brands.</p>
              <Action to="/create">Create your profile</Action>
            </Empty>
          )}
        </Route>
        <Route exact path="/favourites">
          <Heading>Favourites</Heading>
          <FavouritePage influencerData={influencers.filter(profile => profile.isFavourite)} onFavouriteClick={toggleFavourite} />
          {!influencers.some(profile => profile.isFavourite) && <Empty><Action to={discoverUrl.current}>Discover creators</Action></Empty>}
        </Route>
        <Route exact path={['/navigate', '/categories', '/influencerList']}><Redirect to="/discover" /></Route>
        {categories.slice(1).map(category => (
          <Route exact key={category} path={'/' + category.toLowerCase()}>
            <Redirect to={'/discover?category=' + category.toLowerCase()} />
          </Route>
        ))}
        <Redirect to="/" />
      </Switch>
      {location.pathname !== '/' && <BottomNavigation discoverUrl={discoverUrl.current} />}
    </Main>
  )
}
const Main = styled.main`
  min-height: 100vh;
  padding-bottom: ${({ $withNav }) => $withNav ? 'calc(76px + env(safe-area-inset-bottom, 0px))' : '0'};
`
const Heading = styled.h1`
  margin: 0;
  padding: 22px 14px 16px;
  font-size: 24px;
  font-weight: 600;
`
const Empty = styled.section`
  padding: 0 14px 24px;
  color: #c4badb;
  font-size: 14px;
  p { line-height: 1.6; margin-bottom: 22px; }
  h1 { padding-left: 0; color: white; }
`
const Action = styled(Link)`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 48px;
  border-radius: 24px;
  background: var(--darkgreen);
  color: var(--background-darkblue);
  text-decoration: none;
  font-weight: 600;
`
