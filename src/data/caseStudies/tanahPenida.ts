import type { CaseStudy } from '@/types/portfolio';

const base = '/projects/tanah-penida';

export const tanahPenidaCase: CaseStudy = {
  slug: 'tanah-penida',
  title: 'Tanah Penida - Bungalow & Tour Website',
  context: 'Freelance',
  period: '2026',
  role: 'Design, build & launch',
  platform: 'Static website, live at tanahpenida.com',
  lede: 'A new website for a family of small businesses on Nusa Penida: wooden bungalows, island tours, fast boat tickets, tax services, and land listings, all answered by one WhatsApp number.',
  highlights: [
    { value: '5 pages', label: 'One site for bungalows, tours, tax, and land' },
    { value: '1 to 6', label: 'Group sizes, each with its own tour price' },
    { value: '2 rates', label: 'Indonesian and international prices' },
    { value: 'No login', label: 'Static files, so nothing to break into' },
  ],

  overview: [
    'Tanah Penida rents out timber bungalows around a pool on Nusa Penida, runs island tours with its own drivers, sells fast boat tickets from Sanur, and also helps people with their taxes. The old site was built on a page builder, its security certificate had expired, and browsers were warning visitors away from it.',
    'The owner asked for two things that pull in opposite directions: a site rich enough to sell a holiday, with photos, video, and full price lists, and a site with no comments or visitor input at all, because hacked pages full of gambling links were a real worry. The answer was a static site. Astro turns everything into plain files at build time, so there is no admin login, no database, and no form to abuse.',
    'Every action ends where the business already works. Rooms go to the booking engine the bungalows were using, and everything else opens a WhatsApp chat with the right questions already written in the message.',
  ],

  flow: [
    {
      title: 'Arrive at the pool',
      detail:
        'The home page opens on the pool and the curved bungalow roofs, with two buttons: check room dates, or chat on WhatsApp.',
    },
    {
      title: 'Look around',
      detail:
        'A photo gallery, a short film cut into five scenes, and photos that open full size show the rooms and the garden before anyone asks.',
    },
    {
      title: 'Choose how long to stay',
      detail:
        'Four tour packages, from one day to two days and two nights, each with its route written out stop by stop.',
    },
    {
      title: 'Say how many are coming',
      detail:
        'Pick a group size once and every package updates: the price per person, the price with snorkeling, and the total for the group.',
    },
    {
      title: 'Open WhatsApp',
      detail:
        'The button writes the message for the visitor: which tour, how many people, and blanks for the date and nationality.',
    },
    {
      title: 'Book a room',
      detail:
        'Room bookings go straight to the booking engine the bungalows already use, so availability lives in one place.',
    },
  ],

  chapters: [
    {
      id: 'first-screen',
      heading: 'Leading with the place',
      body: [
        'Guests decide with their eyes, so each page opens on one large photo of the place it sells and a short headline that says what it is. The menu bar sits transparent over the photo and turns into a solid bar once you scroll.',
        'The colours come from the logo. The green on the buttons is the logo green, and the soft tint behind the menu keeps the mark readable. Several versions of that green went to the owner as side-by-side samples before one was picked.',
      ],
      shots: ['home', 'bungalows', 'rooms'],
    },
    {
      id: 'prices',
      heading: 'A price list that answers the real question',
      body: [
        'Tour prices depend on how many people are coming, whether they add snorkeling, and whether they are Indonesian citizens. On paper that is a table with dozens of numbers. On the page it is one question, "How many of you?", and the answer stays the same across all four packages.',
        'The picker is plain radio buttons and CSS, so prices show even before any script has loaded. Groups of seven or more get a button that asks for a price instead of a number that would be wrong.',
        'All prices live in a single file, so a change in one row reaches every page that mentions it.',
      ],
      shots: ['tour-price', 'boat'],
    },
    {
      id: 'tours',
      heading: 'Showing the island',
      body: [
        'The tour page walks through the route first and the photos second. The main stops each get a photo with the name on it, and every photo opens in a viewer for a closer look.',
        'Fast boat times, one-way and round-trip fares, car hire, snorkeling, and diving sit on the same page, because guests plan them together.',
      ],
      shots: ['tours', 'places'],
    },
    {
      id: 'other-services',
      heading: 'Two more businesses, one identity',
      body: [
        'The tax page had to feel different without looking like another company. It keeps the same type and green, but swaps the beach photo for two calendar pages with the filing deadlines and a drawn coconut, in line with the slogan "Taxes made chill & done right". Services are grouped by who is asking: one person, a small business, a local company, or a foreign-owned one.',
        'The investment page lists land plots with size, price, access, and utilities. A hanging tag marks each listing for sale, and it turns to sold once every plot in it is gone.',
      ],
      shots: ['tax', 'tax-services', 'investment'],
    },
    {
      id: 'launch',
      heading: 'Moving in without breaking the old address',
      body: [
        'The new site replaced the old one on the same hosting. The old files were moved aside rather than deleted, the certificate was renewed, and http and www now lead to one secure address. Links to the old pages redirect to their new versions, so results already in Google keep working.',
        'The server also sends a strict set of security headers: scripts can only come from the site itself, forms cannot be submitted anywhere, and PHP files refuse to run. For a site whose owner worried about being hacked, that was part of the brief.',
      ],
    },
    {
      id: 'mobile',
      heading: 'Made for a phone on the island',
      body: [
        'On a phone, booking and WhatsApp stay in a bar at the bottom of the screen, always one tap away. Photos and video come in smaller versions, and photos fade in as you scroll unless the visitor has asked for reduced motion.',
      ],
      shots: ['mobile-home', 'mobile-tour-price'],
    },
  ],

  gallery: [
    {
      id: 'home',
      src: `${base}/home.webp`,
      title: 'Home',
      caption: 'The pool and the bungalow roofs, with room dates and WhatsApp as the two ways in.',
      shape: 'wide',
    },
    {
      id: 'rooms',
      src: `${base}/rooms.webp`,
      title: 'The room',
      caption: 'A timber room with a king bed, described in one sentence.',
      shape: 'wide',
    },
    {
      id: 'bungalows',
      src: `${base}/bungalows.webp`,
      title: 'Bungalows',
      caption: 'The bungalow page opens under the curved roofs.',
      shape: 'wide',
    },
    {
      id: 'tours',
      src: `${base}/tours.webp`,
      title: 'Tours',
      caption: 'Tours and fast boat tickets share one page, because guests plan them together.',
      shape: 'wide',
    },
    {
      id: 'tour-price',
      src: `${base}/tour-price.webp`,
      title: 'Tour price',
      caption: 'The route stop by stop, then one question about group size that sets every price.',
      shape: 'wide',
    },
    {
      id: 'places',
      src: `${base}/places.webp`,
      title: 'Where we take you',
      caption: 'The places on the route, each labelled and ready to open full size.',
      shape: 'wide',
    },
    {
      id: 'boat',
      src: `${base}/boat.webp`,
      title: 'Fast boat',
      caption: 'Fares for Indonesian and international guests, with the first and last boat of the day.',
      shape: 'wide',
    },
    {
      id: 'tax',
      src: `${base}/tax.webp`,
      title: 'Tax services',
      caption: 'The two filing deadlines as calendar pages, and a coconut to keep it light.',
      shape: 'wide',
    },
    {
      id: 'tax-services',
      src: `${base}/tax-services.webp`,
      title: 'Services by situation',
      caption: 'Grouped by who is asking instead of by tax form.',
      shape: 'wide',
    },
    {
      id: 'investment',
      src: `${base}/investment.webp`,
      title: 'Investment',
      caption: 'Land plots with size, price, access, and utilities, under a hanging price tag.',
      shape: 'wide',
    },
    {
      id: 'mobile-home',
      src: `${base}/mobile-home.webp`,
      title: 'Mobile - home',
      caption: 'Booking and WhatsApp stay within thumb reach on every page.',
    },
    {
      id: 'mobile-tour-price',
      src: `${base}/mobile-tour-price.webp`,
      title: 'Mobile - tour price',
      caption: 'The same route and price picker at phone width.',
    },
    {
      id: 'mobile-tax',
      src: `${base}/mobile-tax.webp`,
      title: 'Mobile - tax services',
      caption: 'The calendar pages stack under the headline.',
    },
  ],

  outcomes: [
    'Live at tanahpenida.com since December 2026, on the domain and hosting the business already had.',
    'The browser security warning is gone: one https address, with a certificate that renews itself.',
    'Tour enquiries start with the tour and the group size already in the message.',
  ],
};
