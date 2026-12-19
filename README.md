# Influencer Finder

> Final project for the neuefische web development bootcamp

Find your perfect creator match. Influencer Finder is a mobile-first frontend demo for discovering creators who align with a brand.

[Open the live demo](https://influencer-finder.vercel.app/)

## Features

- Discover 21 sample creator profiles through name, location and category search.
- Filter by category and follower range; sort by follower count or name.
- Save and revisit favourite profiles, with the current discovery filters preserved while navigating.
- Create, preview and edit a personal demo profile.
- Responsive compact profile cards, consistent navigation and optimized local WebP images.

This is a portfolio demo rather than a live creator marketplace. Profiles are sample data; favourites and your own profile are stored on your device. The contact links use a sample email address, and there is no account system or backend.

## Product experience

![Influencer Finder user journey: welcome screen, discovering creators, favourites and profile management](docs/influencer-finder-user-journey.png)

The current interface retains the original palette and Poppins typography with a streamlined user journey.

[View the original Adobe XD design](src/images/influencer.png).

## Tech stack

- React, React Hooks, React Router
- Local Storage, PropTypes, Styled Components
- Storybook, Cypress, React Testing Library
- Git, npm, Vercel

## Project setup

1. Clone the repository and use Node.js 24.
2. Install dependencies: `npm ci --legacy-peer-deps`
3. Start the development server: `npm start` (http://localhost:3000).
4. Run unit and component tests: `npm test`.
5. Create a production build: `npm run build`.
6. Run Storybook: `npm run storybook`.
7. To run Cypress tests, start the development server and run `npm run cypress`.
