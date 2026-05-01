# Punjab da Dhaba

A responsive multi-page restaurant website for a fictional Punjabi dining brand in Chennai. The project combines a strong visual identity with interactive front-end features such as dynamic content rendering, menu filtering, live reservation preview, and client-side validation.

## Overview

Punjab da Dhaba is a front-end web project built as a restaurant experience site. It presents the brand through four connected pages:

- `Home` introduces the restaurant with hero content, featured dishes, spotlight content, and testimonials.
- `About` tells the restaurant story, milestone journey, and team background.
- `Menu` lets users explore dishes with search, category filters, dietary filters, sorting, and a quick-view modal.
- `Book` provides restaurant details, location, and a reservation form with live preview and validation.

## Features

- Responsive layout for phones, tablets, and desktops
- Custom restaurant-themed UI with warm colors, layered backgrounds, and food imagery
- Active navigation highlighting based on the current page
- Dynamic home page sections rendered from JavaScript data
- Real-time menu search, category filtering, type filtering, and sorting
- Dish quick-view modal using Bootstrap
- Live service-status messaging based on time
- Reservation form with:
  - live booking preview
  - custom client-side validation
  - temporary on-screen success message
- Shared styling and shared JavaScript across all pages

## Tech Stack

- HTML5
- CSS3
- Bootstrap 5
- JavaScript (DOM manipulation and event handling)

## Pages

### `index.html`

The landing page of the website. It includes:

- hero banner and call-to-action buttons
- service status badge
- kitchen showcase carousel
- spotlight dish section
- featured dishes
- testimonial carousel

### `about.html`

The brand story page. It includes:

- restaurant origin and culinary philosophy
- milestone timeline
- team introduction section

### `menu.html`

The interactive menu page. It includes:

- menu search bar
- dietary type filter
- sort controls
- category filter buttons
- dynamically rendered dish cards
- Bootstrap modal for dish details

### `contact.html`

The reservation and contact page. It includes:

- service status summary
- phone, email, and address details
- embedded Google Map
- reservation form
- live booking preview
- success message after valid submission

## Project Structure

```text
Assignment 2/
├── index.html
├── about.html
├── menu.html
├── contact.html
├── README.md
└── assets/
    ├── css/
    │   └── styles.css
    ├── js/
    │   └── app.js
    ├── vendor/
    │   ├── bootstrap.min.css
    │   └── bootstrap.bundle.min.js
    └── images/
        └── restaurant and dish images
```

## How It Works

The site uses one shared script, `assets/js/app.js`, for all pages. On page load, JavaScript checks the current page using a `data-page` attribute and runs only the relevant logic for that page.

Examples:

- the Home page renders stats, spotlight content, featured dishes, and testimonials
- the Menu page listens for search, filter, and sort events and re-renders the visible dishes
- the Contact page updates the reservation preview while the user types and validates the form on submit

## Running the Project

This is a static front-end project, so no build step is required.

1. Download or clone the project.
2. Open `index.html` in a browser.

For the best experience, open the project through a local static server if your editor provides one.

## Notes

- The reservation form is front-end only and does not send data to a backend.
- Menu content, testimonials, team data, and milestone data are stored in JavaScript arrays inside `assets/js/app.js`.
- The website was refined to behave responsively across different device sizes.

## Author

Created as a front-end assignment project for a responsive restaurant website.
