# The Chosen Ones - Band Website

A modern, responsive website for The Chosen Ones band built with Next.js and Tailwind CSS.

## Features

- **Home Page**
  - Auto-sliding photo carousel
  - Video section with YouTube integration (1 large + 3 small videos)
  - Testimonials/user comments section
  - Upcoming events section
  - About section
  - Donation/support section with payment gateway
  - Contact form

- **Band Details Page**
  - Individual member profiles with photos
  - Band story section

- **Events Page**
  - All upcoming and past events
  - Event details and information

- **Design**
  - Modern, sober aesthetic
  - Dark color scheme with primary accent colors
  - Fully responsive
  - Social media links in header and footer

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Add your images to the `public/images/` directory:
   - `band1.jpg`, `band2.jpg`, `band3.jpg` for carousel
   - `member1.jpg`, `member2.jpg`, `member3.jpg`, `member4.jpg` for band members

3. Update the data in:
   - `app/page.tsx` - Home page content (videos, testimonials, events)
   - `app/band/page.tsx` - Band member information
   - `app/events/page.tsx` - Events data
   - `components/Header.tsx` and `components/Footer.tsx` - Social media links and contact information

4. Replace YouTube video IDs in `app/page.tsx` with your actual video IDs

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Payment Gateway Integration

The donation section currently has a placeholder implementation. To integrate a real payment gateway:

1. For PayPal: Use PayPal SDK or PayPal buttons
2. For Stripe: Install Stripe SDK and set up payment intents
3. Update the `handleDonate` function in `components/DonationSection.tsx`

## Customization

- Update colors in `tailwind.config.ts`
- Modify components in the `components/` directory
- Update page content in the `app/` directory

## Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- Swiper (for carousels)
- React Icons

