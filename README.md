# Multi-Site Monorepo

This monorepo contains multiple Next.js applications for various websites, each configured for static export and deployment to GoDaddy hosting.

## Sites

### 🎉 Royal Dream Events (`royaldreamevents.com/`)
- **Description**: Event planning website specializing in princess parties, baby showers, and corporate events
- **Framework**: Next.js 15 with App Router
- **Styling**: Bootstrap 5 + React Bootstrap + Custom SCSS
- **Fonts**: Raleway (headings) + Roboto (body)
- **Status**: ✅ Active Development

### 🌟 Hailey Kat (`haileykat.com/`)
- **Description**: Personal/portfolio website
- **Status**: 📋 Planned

## Monorepo Structure

```
Development/
├── royaldreamevents.com/     # Royal Dream Events Next.js app
├── haileykat.com/            # Hailey Kat Next.js app (planned)
├── public_html/              # Static build outputs for deployment
│   ├── royaldreamevents.com/ # Static files for Royal Dream Events
│   └── haileykat.com/        # Static files for Hailey Kat
└── README.md                 # This file
```

## Development Workflow

### Starting Development
```bash
cd royaldreamevents.com
npm run dev
```

### Building for Production
```bash
cd royaldreamevents.com
npm run build:prod
```

This will:
1. Build the Next.js app with static export
2. Copy the output to `../public_html/royaldreamevents.com/`

### Deployment
1. Run the production build
2. Upload the contents of `public_html/[site-name]/` to the corresponding GoDaddy hosting directory

## Technology Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Bootstrap 5 + React Bootstrap + Sass
- **Fonts**: Google Fonts (Raleway, Roboto)
- **Icons**: FontAwesome 6
- **Deployment**: Static export for GoDaddy hosting

## Getting Started

1. Clone this repository
2. Navigate to the desired site directory
3. Install dependencies: `npm install`
4. Start development server: `npm run dev`
5. Build for production: `npm run build:prod`

## Notes

- Each site is a standalone Next.js application
- All sites are configured for static export (no server required)
- Build outputs are automatically placed in the `public_html/` directory for easy deployment
- Shared components and utilities can be added to a common directory if needed in the future
