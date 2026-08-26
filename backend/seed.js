// Seeds the database with Muskan's real projects so the site works
// out of the box. Run with: npm run seed
import dotenv from "dotenv";
import mongoose from "mongoose";
import Project from "./models/Project.js";
import BlogPost from "./models/BlogPost.js";

dotenv.config();

const projects = [
  {
    slug: "spicehub",
    title: "SpiceHub",
    tagline: "MERN stack restaurant e-commerce platform",
    description:
      "A full-stack MERN restaurant ordering and reservation platform with a customer-facing menu, cart, and checkout, plus a full admin management panel with analytics.",
    stack: ["React 18", "React Router v6", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Multer", "PDFKit", "Recharts"],
    highlights: [
      "JWT-based authentication with a coupon engine (flat/percentage discounts), loyalty-points rewards, and scheduled delivery",
      "Admin analytics dashboard built with Recharts — revenue trends, top-selling items, order-status breakdown",
      "Full CRUD for menu items, orders, coupons, reservations, and reviews",
      "PDF invoices and thermal-printer kitchen tickets generated with PDFKit; seeded with 29 menu items, 45 orders, and 18 reservations across 8 users",
    ],
    caseStudy: {
      problem:
        "A restaurant ordering site needs more than a menu and a cart — it needs a working back office too: discounts, loyalty, delivery scheduling, and a way for staff to see what's actually selling.",
      approach:
        "Built the customer flow (menu, cart, checkout) and the admin panel as one MERN app sharing the same data models, with JWT-protected admin routes. Added a coupon engine supporting both flat and percentage discounts, a loyalty-points system, and scheduled delivery slots. The admin dashboard uses Recharts to surface revenue trends, top-selling items, and order-status breakdowns from the same order data customers generate.",
      tradeoffs:
        "Used PDFKit instead of a heavier headless-browser PDF tool for invoices and kitchen tickets, since the layouts are simple enough not to need full CSS rendering — trading some layout flexibility for a much lighter server footprint.",
      result:
        "A working full-stack platform seeded with realistic data (29 menu items, 45 orders, 18 reservations across 8 users) covering the full loop from browsing to checkout to admin reporting.",
    },
    liveUrl: "https://spice-hub-ten.vercel.app/",
    githubUrl: "https://github.com/Muskang-dev/SpiceHub",
    repoName: "SpiceHub",
    image: "",
    featured: true,
    order: 1,
    status: "live",
  },
  {
    slug: "wanderlust",
    title: "WanderLust",
    tagline: "Full-stack Airbnb-inspired travel listing & booking platform",
    description:
      "A full-stack platform for exploring, creating, reviewing, and booking travel listings, with authentication, interactive maps, and a complete booking flow with PDF ticket generation.",
    stack: ["Node.js", "Express.js", "MongoDB Atlas", "Mongoose", "Passport.js", "Cloudinary", "Mapbox GL JS", "EJS", "Bootstrap 5", "Nodemailer", "PDFKit"],
    highlights: [
      "Passport.js authentication with owner-only edit/delete authorization",
      "End-to-end booking system: live price breakdown, date-overlap conflict detection, auto-generated booking IDs, and automatic confirmation emails via Nodemailer",
      "Boarding-pass-style PDF tickets and check-in confirmation letters generated with PDFKit",
      "Interactive per-listing maps via Mapbox GL JS, Cloudinary-hosted images, and category-based listing filters (mountains, beaches, cities)",
    ],
    caseStudy: {
      problem:
        "A booking platform is only as trustworthy as its conflict handling — double-booked dates or a booking with no confirmation trail quickly break user trust.",
      approach:
        "Built listings, reviews, and bookings on a Passport.js-authenticated stack with EJS server-rendered views. The booking flow computes a live price breakdown, checks for date-overlap conflicts before confirming, and generates a unique booking ID with an automatic confirmation email. Cloudinary handles image uploads and Mapbox GL JS renders an interactive map per listing.",
      tradeoffs:
        "Chose PDFKit for boarding-pass-style tickets and confirmation letters to keep PDF generation fast and dependency-light rather than reaching for a full headless-browser renderer.",
      result:
        "A working end-to-end platform: browse and filter listings by category, book with conflict-checked dates, and receive an emailed confirmation with a generated PDF ticket.",
    },
    liveUrl: "https://wanderlust-project-dr7b.onrender.com",
    githubUrl: "https://github.com/Muskang-dev/WanderLust-Project",
    repoName: "WanderLust-Project",
    image: "",
    featured: true,
    order: 2,
    status: "live",
  },
];

const posts = [];

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected. Seeding...");

  const allProjects = [...projects];
  for (const p of allProjects) {
    await Project.findOneAndUpdate({ slug: p.slug }, p, { upsert: true, new: true });
  }
  for (const b of posts) {
    await BlogPost.findOneAndUpdate({ slug: b.slug }, b, { upsert: true, new: true });
  }

  console.log(`Seeded ${allProjects.length} projects and ${posts.length} blog posts.`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
