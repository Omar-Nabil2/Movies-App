# Noxe Movie App

Noxe is an Angular movie browsing app that uses [The Movie Database API](https://www.themoviedb.org/) to show movies, TV shows, people, and streaming providers. It also includes a simple localStorage-based register and login flow for practicing Angular routing, guards, forms, services, and API integration.

## Features

- Register and login with data saved in `localStorage`
- Hide `Login` and `Register` buttons after the user logs in
- Logout and profile navigation from the navbar
- Browse popular movies and TV shows
- Browse now playing, upcoming, and top rated movies
- Browse popular people from TMDB
- Browse movie providers and networks
- Search movies, TV shows, people, and providers
- View movie and TV show details
- Pagination for listing pages
- Loading spinner with HTTP interceptor
- Lazy-loaded settings module

## Pages

| Route | Description |
| --- | --- |
| `/home` | Home page with trending movies, TV shows, and people |
| `/movies` | Popular movies with search and pagination |
| `/now-playing` | Movies currently playing in theaters |
| `/upcoming` | Upcoming movies |
| `/top-rated` | Top rated movies |
| `/tvShow` | Popular TV shows |
| `/people` | Popular people from TMDB |
| `/network` | Movie providers and networks |
| `/details/:id/:type` | Details page for a movie or TV show |
| `/register` | Create a local account |
| `/login` | Login with a local account |
| `/settings/profile` | User profile page |

## Tech Stack

- Angular 16
- TypeScript
- Bootstrap 5
- Font Awesome
- RxJS
- ngx-spinner
- ngx-owl-carousel-o
- TMDB API

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm start
```

Open the app in your browser:

```text
http://localhost:4200/
```

Build the project:

```bash
npm run build
```

On Windows PowerShell, if `npm` is blocked by the execution policy, use:

```bash
npm.cmd run build
```

## Authentication

This project uses mock authentication with `localStorage`.

- Registered users are saved under `mock_registered_users`
- The active logged-in user is saved under `userToken`
- The navbar reads the auth state from `AuthService.userData`
- Logging out removes `userToken` and redirects to `/login`

This is useful for learning and local demos, but it is not production authentication.

## TMDB API

The movie data comes from TMDB endpoints inside:

```text
src/app/core/services/movies.service.ts
```

The service currently handles:

- Movie and TV lists
- Movie and TV details
- Movie search
- TV search
- Popular people
- Movie providers

## Project Structure

```text
src/app
├── components
│   ├── home
│   ├── movies
│   ├── now-playing
│   ├── upcoming
│   ├── top-rated
│   ├── tv-show
│   ├── people
│   ├── networks
│   ├── movie-details
│   ├── login
│   ├── register
│   └── navbar
├── core
│   ├── guards
│   ├── interfaces
│   ├── pipes
│   └── services
└── setting
```

## Notes

- The TMDB API key is currently written directly in `MoviesService`.
- For a real app, move the API key into Angular environment files.
- The app uses localStorage auth only for learning purposes.
- The initial bundle may show an Angular budget warning during build because of the current dependency and style size.
