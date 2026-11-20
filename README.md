# Portfolio Card & Movie Explorer

A React mini-project that combines a portfolio-style profile card with a movie explorer interface.

## Features

- Switch between the portfolio card and movie explorer views.
- Search the provided movie collection by title.
- Add and remove movies from a favourites list.
- Display the number of saved favourites.
- Show a helpful empty state when a search has no matches or no favourites have been selected.
- Render movie cards from a local JavaScript data array.

## Tech Stack

- React
- JavaScript (ES modules)
- React component composition and props
- React state with `useState`
- Vite

## Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/rolwin-crasta-dev/Portfolio_Movie_Explorer.git
   cd Portfolio_Movie_Explorer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite in your terminal.

## Production Build

```bash
npm run build
npm run preview
```

## Data Note

The current movie collection is stored locally in the project. A live movie database API is not integrated.

## Repository

[View source code](https://github.com/rolwin-crasta-dev/Portfolio_Movie_Explorer)
