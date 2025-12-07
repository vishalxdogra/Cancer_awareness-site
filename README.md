# Cancer Awareness & Support Website

A clean, modern React + TailwindCSS web page for Cancer Awareness & Support with a landing banner, contact form, and real-time inspirational quotes.

## Features

- **Landing Banner Section**: Soft green background with title, subtitle, and responsive banner image
- **Contact Form**: Fully validated contact form with name, email, and message fields
- **Real-Time Quotes**: Fetches inspirational quotes from Quotable API with auto-refresh every 11 seconds
- **Responsive Design**: Mobile-first design that works beautifully on all screen sizes
- **Modern UI**: Soft colors, rounded borders, smooth shadows, and elegant typography

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS 4** - Utility-first CSS framework
- **Quotable API** - For inspirational quotes

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## Build for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

To preview the production build:

```bash
npm run preview
```

## Project Structure

```
Cancer-Awareness-site/
├── src/
│   ├── components/
│   │   ├── LandingBanner.jsx    # Landing banner with title and image
│   │   ├── ContactForm.jsx      # Contact form with validation
│   │   └── QuotesSection.jsx    # Real-time quotes component
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # React entry point
│   └── index.css               # TailwindCSS imports
├── index.html                  # HTML template
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # TailwindCSS configuration
└── postcss.config.js           # PostCSS configuration
```

## Components

### LandingBanner
- Displays the main title and subtitle
- Features a responsive banner image with fallback
- Soft green background card

### ContactForm
- Form validation for all fields
- Email format validation
- Minimum message length validation
- Success feedback on submission
- Clean error messages

### QuotesSection
- Fetches quotes from Quotable API
- Auto-refreshes every 11 seconds
- Manual refresh button
- Loading and error states
- Fallback quote on API failure

## Customization

### Colors
The project uses a custom soft green color palette defined in `tailwind.config.js`. You can modify the colors in the `theme.extend.colors` section.

### Styling
All components use TailwindCSS utility classes. Modify the classes in each component file to customize the appearance.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and educational use.

