# Teacher Vision Constellation

An interactive visualization tool that helps visualize teacher response data about their personal and collective visions for science education, designed for Professional Learning environments.

## Features

- **Interactive Constellation Visualization**: Displays teacher aspirations as glowing nodes, sized by popularity
- **Teacher Connections**: Shows individual teachers as smaller nodes, positioned near their selected aspirations
- **Hover Interactions**: Highlights connections and displays detailed information on hover
- **Shareable Links**: Generate URLs with embedded sheet data for easy sharing
- **Google Sheets Integration**: Fetches data directly from public Google Sheets as CSV

## How to Use

1. Make your Google Sheet publicly accessible (Share > Anyone with the link can view)
2. Copy the sheet URL
3. Paste it into the app and click "Visualize"
4. Explore the constellation by hovering over nodes
5. Share your visualization using the "Copy Shareable Link" button

## Expected Sheet Format

Your Google Sheet should have the following columns:

- **Name**: Teacher name
- **Years**: Years of teaching experience
- **Selection1**: First aspiration choice
- **Selection2**: Second aspiration choice
- **Selection3**: Third aspiration choice
- **Hope**: Response to "What do you hope students carry with them?"
- **Moment**: Response to "Describe a moment when it felt right"

### Valid Aspiration Codes

- capable
- curiosity
- arguing
- voice
- messiness
- wonder
- questions

## Development

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Deploy to GitHub Pages

```bash
npm run deploy
```

## Technology Stack

- **React 18**: UI framework
- **Vite**: Build tool and dev server
- **PapaParse**: CSV parsing
- **Canvas API**: Constellation visualization
- **GitHub Pages**: Hosting

## Project Structure

```
src/
├── components/
│   ├── LandingPage.jsx      # URL input page
│   ├── Constellation.jsx    # Main visualization
│   └── InfoPanel.jsx        # Information display
├── utils/
│   └── dataFetcher.js       # Google Sheets data fetching
├── App.jsx                  # Main app component
└── main.jsx                 # Entry point
```

## License

MIT
