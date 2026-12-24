# All You Can Eat Tiraspol

A **multilingual** (English, Romanian, Russian) web prototype of a buffet restaurant with instant table reservation.

## Multilingual Support
The interface, dish descriptions, form messages and pop-ups are available in **EN, RO and RU**. Users can switch languages instantly without reloading the page. Dish names stay the same in all languages.

## Features
- Table booking with date and lunch or dinner shift selection
- Live price calculator: adults, children (50% off) and optional drinks package
- Name and Moldovan phone number (+373) validation
- Group package request form for more than 10 guests
- Booking confirmation, modification and cancellation
- Buffet menu with category and dietary filters (vegetarian, gluten-free, nut-free)
- Responsive layout

## Tech Stack
- **HTML5** with ARIA attributes
- **CSS3**: custom properties, Flexbox, Grid, media queries
- **Vanilla JavaScript**, no frameworks or external APIs
- **Custom i18n** based on a translation object and `data-i18n` attributes
- **SVG** logo and hero illustration

## Note
This is a front-end prototype with no backend. Bookings and group requests are not sent or saved, and "Add to calendar" only shows a confirmation message.