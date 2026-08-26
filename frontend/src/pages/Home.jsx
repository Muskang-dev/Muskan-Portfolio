import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { profile, skills } from "../data/profile";
import StatusBar from "../components/StatusBar";
import client from "../api/client";
import FeaturedProjectCard from "../components/FeaturedProjectCard";
import ActivityFeed from "../components/ActivityFeed";
import Loader from "../components/Loader";
import GithubStatsStrip from "../components/GithubStatsStrip";

const fallbackFeatured = [
  {
    slug: "spicehub",
    title: "SpiceHub",
    tagline: "MERN stack restaurant e-commerce platform",
    description:
      "A full-stack MERN restaurant ordering and reservation platform with a customer-facing menu, cart, and checkout, plus a full admin management panel with analytics.",
    stack: ["React 18", "React Router v6", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Multer", "PDFKit", "Recharts"],
    highlights: [
      "JWT-based authentication with a coupon engine, loyalty-points rewards, and scheduled delivery",
      "Admin analytics dashboard built with Recharts — revenue trends, top-selling items, order-status breakdown",
      "PDF invoices and thermal-printer kitchen tickets generated with PDFKit",
    ],
    caseStudy: {
      problem:
        "A restaurant ordering site needs more than a menu and a cart — it needs a working back office too: discounts, loyalty, delivery scheduling, and a way for staff to see what's actually selling.",
      approach:
        "Built the customer flow (menu, cart, checkout) and the admin panel as one MERN app sharing the same data models, with JWT-protected admin routes. Added a coupon engine, a loyalty-points system, and scheduled delivery slots. The admin dashboard uses Recharts to surface revenue trends, top-selling items, and order-status breakdowns.",
      tradeoffs:
        "Used PDFKit instead of a heavier headless-browser PDF tool for invoices and kitchen tickets, trading some layout flexibility for a much lighter server footprint.",
      result:
        "A working full-stack platform seeded with realistic data (29 menu items, 45 orders, 18 reservations across 8 users) covering the full loop from browsing to checkout to admin reporting.",
    },
    githubUrl: "https://github.com/Muskang-dev/SpiceHub",
    status: "live",
    order: 1,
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
      "End-to-end booking system: live price breakdown, date-overlap conflict detection, auto-generated booking IDs",
      "Interactive per-listing maps via Mapbox GL JS and Cloudinary-hosted images",
    ],
    caseStudy: {
      problem:
        "A booking platform is only as trustworthy as its conflict handling — double-booked dates or a booking with no confirmation trail quickly break user trust.",
      approach:
        "Built listings, reviews, and bookings on a Passport.js-authenticated stack with EJS server-rendered views. The booking flow computes a live price breakdown, checks for date-overlap conflicts before confirming, and generates a unique booking ID with an automatic confirmation email.",
      tradeoffs:
        "Chose PDFKit for boarding-pass-style tickets and confirmation letters to keep PDF generation fast and dependency-light rather than reaching for a full headless-browser renderer.",
      result:
        "A working end-to-end platform: browse and filter listings by category, book with conflict-checked dates, and receive an emailed confirmation with a generated PDF ticket.",
    },
    githubUrl: "https://github.com/Muskang-dev/WanderLust-Project",
    status: "live",
    order: 2,
  },
];

const techStrip = [...new Set(Object.values(skills).flat())];

export default function Home() {
  const [featured, setFeatured] = useState(null);
  const [projectCount, setProjectCount] = useState(null);

  useEffect(() => {
    client
      .get("/projects")
      .then((res) => {
        setFeatured(res.data.filter((p) => p.featured).slice(0, 2));
        setProjectCount(res.data.length);
      })
      .catch(() => {
        setFeatured(fallbackFeatured);
        setProjectCount(null);
      });
  }, []);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-line bg-grid bg-grid">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <p className="eyebrow animate-fade-in-up flex items-center gap-2">
            init --profile=muskan-kumari
            <span className="inline-block h-3 w-[7px] animate-pulse bg-signal" />
          </p>
          <h1 className="mt-4 max-w-3xl animate-fade-in-up font-display text-4xl font-semibold leading-tight tracking-tight text-ink [animation-delay:120ms] sm:text-6xl">
            Full-stack developer,
            <br />
            <span className="text-signal">building systems that work</span> — not just demos.
          </h1>
          <p className="mt-6 max-w-xl animate-fade-in-up text-lg text-muted [animation-delay:240ms]">
            {profile.summary}
          </p>
          <div className="mt-10 flex animate-fade-in-up flex-wrap gap-4 font-mono text-sm [animation-delay:360ms]">
            <Link
              to="/projects"
              className="rounded bg-signal px-5 py-3 font-semibold text-base transition-transform hover:-translate-y-0.5 hover:opacity-90"
            >
              View projects
            </Link>
            <Link
              to="/contact"
              className="rounded border border-line px-5 py-3 text-ink transition-colors hover:border-signal"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <StatusBar
          stats={[
            { label: "CGPA", value: "7.96", unit: "/10" },
            { label: "DSA SOLVED", value: "100+" },
            { label: "PROJECTS SHIPPED", value: projectCount ? `${projectCount}` : "2" },
            { label: "FULL-STACK APPS LIVE", value: "2" },
          ]}
        />
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-12">
        <ActivityFeed />
      </section>

      <div className="mt-6">
        <GithubStatsStrip />
      </div>

      <section className="border-y border-line bg-surface/60 py-4">
        <div className="group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <div className="flex shrink-0 animate-marquee items-center gap-8 pr-8 group-hover:[animation-play-state:paused]">
            {[...techStrip, ...techStrip].map((t, i) => (
              <span key={i} className="whitespace-nowrap font-mono text-xs uppercase tracking-wider text-muted">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="eyebrow">Featured builds</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink">Selected work</h2>
          </div>
          <Link to="/projects" className="font-mono text-xs uppercase tracking-wider text-signal hover:underline">
            All projects →
          </Link>
        </div>

        {!featured ? (
          <Loader label="Fetching projects" />
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {featured.map((p, i) => (
              <FeaturedProjectCard key={p.slug} project={p} rank={i + 1} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}