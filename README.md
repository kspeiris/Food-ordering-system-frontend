<p align="center">
  <img src="frontend/de2fb4a7-4449-4dc1-a28d-2ea2f3dcda48.png" alt="KaemaHub logo" width="260" />
</p>

<h1 align="center">කෑමHub🍽️🔥 Food Ordering Frontend</h1>

<p align="center">
  Modern food ordering frontend built with React, Vite, React Router, and Tailwind CSS.
</p>

## Overview
KaemaHub is a modern food ordering frontend built with React, Vite, React Router, and Tailwind CSS.
It includes a complete customer flow and an admin flow, designed around a bold restaurant marketplace experience.

This project currently focuses on the frontend side of the MERN app, with mock data and context-based state management already in place so the UI feels interactive and realistic.

## Features
- Customer home page with featured meals and category highlights
- Menu browsing and food detail pages
- Cart and checkout flow
- Order history screen
- Login and register page
- User profile page
- Admin dashboard
- Admin food management
- Admin order management
- Shared state using React Context for cart, auth, and admin data
- Tailwind CSS styling with a custom branded UI

## Tech Stack
- React 18
- Vite
- React Router DOM
- Tailwind CSS
- PostCSS
- JavaScript (ES Modules)

## Project Structure
```text
Food ordering stystem/
|-- README.md
|-- docs/
|   `-- screenshots/
`-- frontend/
    |-- public/
    |-- src/
    |   |-- components/
    |   |-- context/
    |   |-- data/
    |   |-- pages/
    |   |-- App.jsx
    |   |-- main.jsx
    |   `-- styles.css
    |-- index.html
    |-- package.json
    |-- postcss.config.js
    |-- tailwind.config.js
    `-- vite.config.js
```

## Pages Included
### Customer Pages
- `/` - Home
- `/menu` - Menu listing
- `/menu/:foodId` - Food details
- `/cart` - Shopping cart
- `/checkout` - Checkout
- `/orders` - Order history
- `/auth` - Login and Register
- `/profile` - User profile

### Admin Pages
- `/admin` - Dashboard
- `/admin/foods` - Manage foods
- `/admin/orders` - Manage orders

## Screenshots
Below are the current project screenshots from the app UI:


![Home](docs/screenshots/home.png)


![Menu](docs/screenshots/menu.png)


![Food Details](docs/screenshots/food-details.png)


![Cart](docs/screenshots/cart.png)


![Checkout](docs/screenshots/checkout.png)


![Admin Dashboard](docs/screenshots/admin-dashboard.png)

## Getting Started
### 1. Go to the frontend folder
```bash
cd frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

### 4. Open in browser
```text
http://localhost:5173
```

## Available Scripts
Inside `frontend/`, you can run:

```bash
npm run dev
npm run build
npm run preview
```

## State Management
This project uses React Context to keep the code organized and scalable:

- `CartContext.jsx` handles cart items and cart totals
- `AuthContext.jsx` handles current user and role switching
- `AdminContext.jsx` handles admin-side food and order data

## UI Notes
- Built with Tailwind CSS
- Uses a branded KaemaHub identity
- Designed with customer and admin experiences separated clearly
- Includes modern rounded cards, bold typography, and rich hero layouts

## Next Improvements
- Connect the frontend to a real Express and MongoDB backend
- Add JWT authentication
- Persist cart and user session data
- Add payment integration
- Upload real food images and screenshots
- Add responsive polish and animation enhancements

## Author
Built for the KaemaHub food ordering project.

