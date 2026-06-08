# Apex Data Systems - Landing Page

A professional, modern landing page for a B2B data automation consultancy built with Node.js, Express, Tailwind CSS, and Chart.js.

## Features

- **Responsive Design**: Mobile-first design that works perfectly on all devices
- **Interactive Dashboard Demo**: Live Chart.js visualizations showcasing data automation capabilities
- **Professional Sections**:
  - Hero section with compelling headline
  - Problem/solution sections
  - Demo dashboard with sample data
  - Industries served
  - Contact/survey form (integrated with Formspree)
  - Footer
- **Vercel Ready**: Pre-configured for seamless deployment to Vercel

## Tech Stack

- **Backend**: Node.js + Express
- **Styling**: Tailwind CSS (CDN)
- **Charts**: Chart.js (CDN)
- **Deployment**: Vercel

## Project Structure

```
apex/
├── index.js              # Express server
├── vercel.json           # Vercel deployment config
├── package.json          # Dependencies
├── views/
│   └── index.html        # Main landing page
├── public/               # Static assets (if needed)
└── README.md             # This file
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3000`

## Deployment to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Configure your Formspree URL:
   - Sign up at [formspree.io](https://formspree.io)
   - Create a new form
   - Copy the form action URL
   - Replace `YOUR_FORMSPREE_URL_HERE` in `views/index.html` with your Formspree URL

## Customization

### Form Submissions
The contact form is configured to submit to Formspree. To receive form submissions:
1. Go to [formspree.io](https://formspree.io)
2. Create a new form and get your form action URL
3. Replace `YOUR_FORMSPREE_URL_HERE` in the HTML with your URL

### Charts
The demo dashboard includes three sample charts:
- **Weekly Retail Inventory**: Bar chart comparing weeks
- **Fleet Fuel Costs**: Line chart showing cost trends
- **Order Processing Efficiency**: Doughnut chart showing on-time delivery rates

Edit the data in the `<script>` section of `views/index.html` to customize the charts.

### Colors & Branding
The site uses a purple-to-pink gradient theme. Customize by editing the Tailwind classes in `views/index.html`.

## License

ISC
