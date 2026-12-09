import type { FeatureModule, Project } from "@/data/projects";
import type { Language } from "@/context/LanguageContext";

type ProjectTranslation = {
  title?: string;
  desc: string;
  longDesc: string;
  featureModules?: FeatureModule[];
};

export const projectsEn: Record<string, ProjectTranslation> = {
  "ouners-ai-platform": {
    title: "OUNERS AI — Multi-Tenant AI Agent, Omnichannel CRM & Mini ERP",
    desc: "Multi-tenant SaaS AI Agent platform for 24/7 Sales & Support: Omnichannel One Inbox (WhatsApp, IG, TikTok, Web), pgvector RAG Knowledge Base, OpenAI Realtime WebRTC Voice, automated CRM Pipeline, and Mini ERP.",
    longDesc:
      "Enterprise multi-tenant SaaS platform designed for B2B leasing with strict tenant isolation powered by Supabase PostgreSQL Row Level Security (RLS) and pgvector RAG document search. Features a Multi-Model AI Brain Router (Google Gemini 2.5 Flash/Pro, GPT-4o, DeepSeek V3, and Kimi via BYOK/OpenRouter), OpenAI Realtime WebRTC Voice Agent, Omnichannel One Inbox (WhatsApp, Instagram, TikTok, Web, Shopee, Telegram) with instant AI ACTIVE ↔ HUMAN TAKEOVER toggle and automatic chat summarization, Agentic CRM Pipeline (lead capture, Google Calendar/iCal scheduling, split DP), Meta Conversions API (CAPI), and built-in Mini ERP (real-time inventory deduction & automated invoice generation directly from conversations).",
    featureModules: [
      {
        icon: "🏢",
        module: "Multi-Tenant Workspace & Multi-Model AI Brain",
        features: [
          { name: "Multi-Tenant Isolation & Plan Quotas", desc: "Strict per-company data isolation via Supabase RLS with AI Credit quotas, Human Agent seats, and tiered plans from Core to Enterprise" },
          { name: "Multi-Model Brain Router + BYOK", desc: "Supports Google Gemini, GPT-4o, DeepSeek V3, and Kimi (Moonshot AI) with Guardrails and SOP Accuracy Control" },
          { name: "OpenAI Realtime WebRTC Voice", desc: "Low-latency real-time voice conversations built on OpenAI Realtime WebRTC ephemeral tokens and GA SDP endpoints" },
        ],
      },
      {
        icon: "💬",
        module: "Omnichannel One Inbox, RAG & Agentic CRM/ERP",
        features: [
          { name: "PDF & pgvector Knowledge Base (RAG)", desc: "Upload sales SOPs, product catalogs, and FAQs per tenant for grounded, high-accuracy AI responses" },
          { name: "AI Active ↔ Human Takeover", desc: "Unified inbox across WhatsApp, IG, TikTok, Web, and Telegram with one-click AI chat summaries during human escalation" },
          { name: "Built-in CRM Pipeline & Mini ERP", desc: "AI automatically captures leads, schedules demos (Google Calendar/iCal), handles split deposits, deducts stock, and issues invoices" },
        ],
      },
    ],
  },
  "karsatigo-ecommerce": {
    title: "Karsatigo Official — Streetwear E-Commerce & Biteship Logistics",
    desc: "Production commercial e-commerce platform for streetwear brand Karsatigo (Laravel 13 & PHP 8.3): Limited drops & preorders, dual payment gateways (Midtrans & Xendit), Biteship shipping rates & webhook tracking, Google OAuth, and Cloudflare Turnstile.",
    longDesc:
      "Full production e-commerce storefront and back-office platform for Indonesian streetwear brand Karsatigo Official (#banggahidupdidesa) by Tigo Kreatip, engineered with Laravel 13 and PHP 8.3. Supports size/variant catalogs, account-synced wishlists, coupons & promotions, Cloudflare Turnstile anti-bot protection with granular rate limiting, multi-gateway checkout (Midtrans, Xendit, and manual bank transfer verification), automated regional shipping calculation plus courier pickup creation & live tracking via verified Biteship webhooks, verified post-purchase reviews, and an executive admin dashboard covering finance, orders, notifications, banners, and talent management.",
    featureModules: [
      {
        icon: "🛍️",
        module: "Storefront, Variant Catalog & Hardened Checkout",
        features: [
          { name: "Limited Drops & Preorder Storefront", desc: "Collection pages, size/stock variants, account-synced wishlists, verified customer reviews, and dynamic discount coupons" },
          { name: "Multi-Gateway Checkout (Midtrans & Xendit)", desc: "Automated payment webhooks for Midtrans & Xendit, safe payment cancellation, and manual transfer confirmation flow" },
          { name: "Cloudflare Turnstile & Rate Limiting", desc: "Anti-bot Cloudflare Turnstile verification and tailored throttling across checkout, order tracking, and webhook endpoints" },
        ],
      },
      {
        icon: "🚚",
        module: "Biteship Logistics Automation & Finance Admin",
        features: [
          { name: "Biteship Shipping & Verified Webhooks", desc: "Dynamic regional shipping rate lookup, courier pickup scheduling directly from admin, and real-time tracking updates" },
          { name: "Comprehensive Operations Dashboard", desc: "Sales analytics, product/category/banner/promo management, live order alerts, financial ledgers, and talent module" },
        ],
      },
    ],
  },
  "alvin-swalayan": {
    title: "Alvin Swalayan — Grocery Delivery E-Commerce & Admin POS",
    desc: "Integrated local supermarket e-commerce platform in Banda Aceh: 109 products & 14 categories, multi-method checkout (Midtrans QRIS/VA, Bank Transfer, COD), smart cashier panel with Text-to-Speech voice alerts, 0ms optimistic UI, and Excel accounting export.",
    longDesc:
      "Full-stack local grocery delivery e-commerce application for Alvin Swalayan (Banda Aceh) built with Next.js 15.5 App Router, React 19, TypeScript 5, and Tailwind CSS v4. Features a dynamic 14-category catalog of 109 products with multi-keyword fuzzy search, automated subtotal & voucher discounts, and live stock-cap protection. Supports 3 flexible payment methods (Midtrans Snap QRIS & Virtual Accounts, manual bank transfer with receipt verification, and Cash on Delivery), automated WhatsApp customer notifications via Fonnte API, Indonesian Text-to-Speech cashier order announcements (Web Audio API & SpeechSynthesis), 0ms Optimistic UI synced with Supabase PostgreSQL, banner/voucher management, and one-click Excel (.xlsx) sales ledger export.",
    featureModules: [
      {
        icon: "🛒",
        module: "Customer Storefront: Catalog, Smart Search & Product Detail",
        features: [
          { name: "14-Category & 109-Product Grid", desc: "Fast browsing across staples, beverages, instant noodles, cooking spices, personal care, baby essentials, fresh produce, frozen food, and pet care" },
          { name: "Multi-Keyword & Fuzzy Search", desc: "Intelligent query tokenization with popular search suggestions and instant live filtering" },
          { name: "Dynamic Filters & Sorting", desc: "Filter by category, in-stock brands, and active promos; sort by best-sellers, lowest/highest price, and newest arrivals" },
          { name: "Comprehensive Product View", desc: "Resilient product imagery with fallback protection, unique SKU, brand, unit packaging, live shelf stock, and related items" },
        ],
      },
      {
        icon: "🛍️",
        module: "Cart, Promo Vouchers & Multi-Method Checkout",
        features: [
          { name: "Persistent Shopping Cart", desc: "Instant quantity controls, automatic subtotal & discount savings calculation, live stock limits, and quick reorder" },
          { name: "Flexible Delivery & Store Pickup", desc: "Local supermarket courier delivery across Banda Aceh with automatic delivery fee calculation or self-pickup" },
          { name: "Voucher & Promo Engine", desc: "Validates fixed-amount (Rp) and percentage (%) discount codes with minimum-spend enforcement" },
          { name: "3 Payment Channels", desc: "Midtrans Snap (QRIS & Virtual Accounts), manual bank transfer (BCA, BRI, BSI, Bank Aceh Syariah), and Cash on Delivery" },
        ],
      },
      {
        icon: "📦",
        module: "Order Tracking, Transfer Proof & Google SSO",
        features: [
          { name: "5-Stage Live Order Stepper", desc: "Interactive order timeline from Awaiting Payment → Receipt Verification → Preparing → Out for Delivery → Completed" },
          { name: "Interactive Receipt Upload & Verification", desc: "Upload transfer slips directly from mobile/desktop with clear approval or rejection feedback from cashiers" },
          { name: "WhatsApp Order Tracker", desc: "Direct cashier chat link pre-populated with order number and itemized summary" },
          { name: "Google OAuth & Saved Address Book", desc: "Official Gmail SSO login, 1-tap quick demo login, and multi-address management with primary address selection" },
        ],
      },
      {
        icon: "🏪",
        module: "Admin & Cashier POS: Voice Alerts (TTS) & Verification",
        features: [
          { name: "Cashier Voice Announcements (TTS)", desc: "Web Audio & SpeechSynthesis engine that automatically announces incoming orders and uploaded payment proofs aloud" },
          { name: "Revenue Analytics Dashboard", desc: "Daily/weekly/monthly revenue cards, transaction volume, pending order queue, and low-stock warnings (≤ 5 units)" },
          { name: "1-Click Payment Proof Verification", desc: "High-resolution receipt preview modal with zoom, 1-click approval, and custom rejection notes" },
          { name: "Automated WhatsApp Updates (Fonnte)", desc: "Automatically notifies customers via WhatsApp when payment is verified, rejected, or dispatched by courier" },
        ],
      },
      {
        icon: "📊",
        module: "Store Management: 0ms Optimistic UI, CSV Import & Excel Export",
        features: [
          { name: "Instant 0ms Product Management", desc: "Optimistic writes with zero UI lag, file/Google Drive/URL image uploads, unique SKU checks, and deduplication utility" },
          { name: "Bulk CSV Product Import", desc: "Upload hundreds of products via CSV template with row validation preview and duplicate detection" },
          { name: "Category, Banner & Voucher Control", desc: "Self-service management of 14 store categories, homepage promo sliders, and discount vouchers" },
          { name: "Sales Reports & Excel (.xlsx) Export", desc: "Best-seller analytics and one-click export of cashier accounting ledgers into official Excel spreadsheets" },
        ],
      },
    ],
  },
  "grand-tamansari-wimala-land": {
    title: "Grand Tamansari (Wimala-Land) — Kumala Cluster",
    desc: "Unified residential estate governance platform: Interactive SVG siteplan, resident portal, IPL & water meter billing, Midtrans gateway, Fonnte/Nodemailer automation, native-feel PWA, and anti-conflict dual-session isolation.",
    longDesc:
      "Enterprise full-stack residential estate management system for Kumala Cluster (Grand Tamansari / Wimala-Land) built with Next.js 15.5 App Router, React 19, TypeScript 5, and Tailwind CSS v4. Delivers 100% parity between resident records and an interactive SVG vector siteplan with drag-and-drop lot marker positioning (X%/Y% coordinates). Includes a resident self-service portal for consolidated billing (IPL, water m³, flexible penalties), Midtrans Snap online payments (QRIS & Virtual Accounts) + manual receipt verification, 1-click monthly bulk invoice generator, targeted WhatsApp (Fonnte API) & Email (Nodemailer SMTP) broadcasts, transparent complaint ticketing, Progressive Web App (PWA) with custom Service Worker & Double Back to Exit, independent dual-session isolation (gt_admin_session & gt_warga_session), 5-minute inactivity auto-logout, Elderly-Friendly UI, and dual real-time databases (Firebase Cloud Firestore & Supabase PostgreSQL).",
    featureModules: [
      {
        icon: "🏢",
        module: "Super Admin: Interactive SVG Siteplan & Resident Directory",
        features: [
          { name: "Multi-Cluster Interactive SVG Map", desc: "High-resolution vector estate map (Kamala, Lily, Bougenvile) with live payment color coding (Green = Paid, Red = Unpaid, Blue = Pending, Gray = Vacant)" },
          { name: "Drag-and-Drop Lot Positioning", desc: "Edit mode allowing admins to reposition house markers directly on the SVG siteplan with real-time X%/Y% coordinate persistence" },
          { name: "100% Resident & Siteplan Parity", desc: "Unified resident forms synced directly to map pins: owner name, block/lot, cluster, WhatsApp, email, house type, occupancy, and payment status" },
          { name: "Bulk Excel (.xlsx) Import & Export", desc: "Batch resident onboarding via SheetJS spreadsheets and one-click estate summary downloads" },
          { name: "Instant Search & Multi-Filters", desc: "Search by owner name or lot code and filter across residential clusters and occupancy statuses" },
        ],
      },
      {
        icon: "💵",
        module: "Super Admin: Billing, Water Metering & Flexible Penalties",
        features: [
          { name: "Unified Routine Billing", desc: "Manages monthly IPL community fees, metered water consumption (m³), and security/waste dues" },
          { name: "Custom & Incidental Charges", desc: "Issue ad-hoc invoices for community events, renovation deposits, or facility repairs" },
          { name: "1-Click Monthly Bulk Invoice Generator", desc: "Generate monthly statements for all occupied lots across the estate in a single action" },
          { name: "Flexible Penalty Engine (% & Fixed Rp)", desc: "Configure late penalties as percentage or fixed Rupiah amounts with live calculation preview" },
          { name: "Metered Water Recording", desc: "Record previous/current meter stands with automatic volume (m³) and tariff computation" },
        ],
      },
      {
        icon: "💳",
        module: "Super Admin: Payment Verification & Cashflow Analytics",
        features: [
          { name: "Automated Midtrans Webhook Sync", desc: "Instant real-time settlement for QRIS (GoPay, OVO, Dana, ShopeePay) and Bank Virtual Accounts" },
          { name: "Manual Transfer & Cash Verification", desc: "Verification queue with high-res receipt preview and Approve/Reject actions with remarks" },
          { name: "Recharts Cashflow & Collectibility Reports", desc: "Interactive revenue charts, operational expense ledgers, P&L summaries, and collection rate tracking" },
        ],
      },
      {
        icon: "📢",
        module: "Super Admin: Selective Broadcasts & Resident Complaints",
        features: [
          { name: "Cluster-Wide & Targeted Messaging", desc: "Broadcast announcements to all residents or select specific lots/owners via interactive cards" },
          { name: "WhatsApp Fonnte & Nodemailer SMTP", desc: "Automated WhatsApp billing reminders plus digital receipts, due notices, and password resets via email" },
          { name: "Complaint & Aspiration Ticketing", desc: "Track facility/security reports through clear stages (New → In Progress → Resolved) with official replies" },
          { name: "Account Management & Audit Trail", desc: "Automated resident account creation, password reset controls, and timestamped activity logs" },
        ],
      },
      {
        icon: "🏡",
        module: "Resident Portal: Self-Service Dashboard (/warga/*)",
        features: [
          { name: "Unit Identity & Live Billing Summary", desc: "Displays lot details, current month payment status, due reminders, and estate announcements" },
          { name: "Multi-Method Online & Manual Payments", desc: "Pay instantly via Midtrans Snap (QRIS & VA Banks) or upload manual bank transfer proofs" },
          { name: "Digital Paid Receipt Archive", desc: "Access and download verified digital payment receipts anytime" },
          { name: "Photo-Backed Complaint Submission", desc: "Submit maintenance issues with photo evidence and track resolution transparently" },
          { name: "Resident Siteplan & Self-Service Profile", desc: "Interactive neighborhood map view plus contact updates and personal password management" },
        ],
      },
      {
        icon: "📱",
        module: "PWA & Native Mobile Experience",
        features: [
          { name: "Standardized Web App Manifest", desc: "Multi-resolution icons (192px, 512px, Apple Touch), portrait lock, and branded theme color" },
          { name: "Custom Service Worker (public/sw.js)", desc: "Network-First caching for pages and Network-Only for transactional API routes" },
          { name: "Zero-APK Auto-Update Engine", desc: "Detects new production releases automatically with a friendly 'Update Now' prompt" },
          { name: "Double Back to Exit", desc: "Native Android feel: first press shows confirmation toast, second press within 2s exits cleanly" },
        ],
      },
      {
        icon: "🛡️",
        module: "Enterprise Security, Session Isolation & Elderly-Friendly UI",
        features: [
          { name: "Dual-Session Isolation (Anti-Conflict)", desc: "Admin and Resident sessions are strictly isolated via independent HTTP-only cookies so both can run side-by-side" },
          { name: "5-Minute Inactivity Auto-Logout", desc: "Automatically locks idle sessions with a 60-second warning modal, cross-tab localStorage sync, and device sleep protection" },
          { name: "Elderly-Friendly Accessibility UI", desc: "Generous input sizing, high-contrast typography, prominent Exit button, and clear single-line confirmation dialogs" },
          { name: "Instant Dark & Light Mode", desc: "Calibrated high-contrast themes across every screen for comfortable reading in any lighting" },
        ],
      },
      {
        icon: "⚡",
        module: "Backend Architecture, Dual-Database & Cloud Infra",
        features: [
          { name: "Dual-Database Real-Time Engine", desc: "Combines Firebase Cloud Firestore for real-time operations with Supabase PostgreSQL & file storage" },
          { name: "Next.js 15.5 Route Handlers & REST API", desc: "Modular internal API endpoints (/api/admin/*, /api/warga/*, /api/auth/*, /api/cron/*) with strict TypeScript 5" },
          { name: "Vercel Global Edge Deployment", desc: "Zero-downtime GitHub CI/CD deployment with Vercel Analytics and encrypted environment credentials" },
        ],
      },
    ],
  },
  "bylumenia-booking": {
    title: "Bylumenia — Cinematic Wedding & Prewedding Booking System",
    desc: "Dark Luxury cinematic booking platform for wedding photography studio (Semarang, Solo, Yogyakarta): 30-minute anti double-booking hold engine, automated 30% DP + unique 3-digit code, QRIS, Fonnte WhatsApp automation, Google Calendar/iCal, and Post-Production Tracker.",
    longDesc:
      "Bylumenia Booking System transforms traditional inquiry forms into an emotional, Obsidian Black & Warm Champagne Gold cinematic experience featuring autoplay wedding teasers and the curated 'Kisah Kamu' lightbox gallery. Built with Next.js 14 App Router, TypeScript, Prisma ORM, and Neon Serverless PostgreSQL. Includes an interactive 3-stage booking drawer with a 30-minute anti double-booking slot hold & countdown timer, automated 30% deposit calculation with unique 3-digit transfer codes, QRIS & bank transfer integration, receipt uploads, real-time WhatsApp automation (Fonnte API), 1-click Google Calendar & Apple/Outlook (.ics) sync, and a PIN-protected curator dashboard with photo/video post-production tracking, interactive add-on margin simulator, SVG charts, and Excel/PDF export.",
    featureModules: [
      {
        icon: "🎬",
        module: "Cinematic Experience & 3-Stage Booking Flow",
        features: [
          { name: "Dark Luxury Glassmorphism & Video Hero", desc: "Obsidian Black (#0A0A0A) backdrop, Champagne Gold (#D4AF37) accents, silent autoplay teasers, and curated lightbox gallery" },
          { name: "Anti Double-Booking Engine (30-Min Hold)", desc: "Real-time availability calendar that locks selected dates for 30 minutes with automated 30% DP + 3 unique digits" },
          { name: "QRIS, Bank Transfer & Calendar Sync", desc: "Integrated QRIS, 1-click bank copy, DP proof upload, golden confetti celebration, and 1-click Google Calendar / .ics export" },
        ],
      },
      {
        icon: "📊",
        module: "PIN-Protected Curator Dashboard & Automation",
        features: [
          { name: "Schedule Verification & Post-Production Tracker", desc: "Zoomable receipt viewer, photo/video editing stage tracker, add-on margin simulator, and SVG donut/bar analytics" },
          { name: "Fonnte WhatsApp & Audit Logs", desc: "Automated WhatsApp notifications for slot holds, DP approval, and rundown dispatch alongside Excel/PDF reports and audit logs" },
        ],
      },
    ],
  },
  "rekap-meteran-air-pdam-wimala-land": {
    title: "PDAM Water Meter AI Scanner • Wimala Land",
    desc: "Smart PDAM water meter recording app: Dual Google Gemini AI Vision detection (black m³ digits & physical lot stickers), real-time Cloud Firestore sync, 4-tier progressive tariff engine & live simulator, A4 sticker sheet printing, and Excel export.",
    longDesc:
      "Mobile-first PWA and Web Admin Dashboard for recording and managing residential PDAM water consumption at Wimala Land, built with React 18, TypeScript, Vite 6, and Tailwind CSS 3. Features Photo-First Dual Detection powered by Google Gemini Multimodal Vision API (reading black cubic-meter m³ digits while ignoring red liter dials, simultaneously recognizing physical meter box stickers for Cluster, Block, and Resident in a single photo). Includes zero-polling real-time Firestore WebSocket sync (onSnapshot), auto-creation of unregistered lots in the field, smart block normalization, anomaly detection (backward readings & extreme usage spikes), Base64 dual-storage failover, Super Admin monitoring & correction panel, 4-tier progressive water tariff editor with live calculator simulator, print-ready A4 3-column sticker sheets, 2-worker quota account management, SheetJS Excel import/export, and Vercel Serverless API key protection.",
    featureModules: [
      {
        icon: "📷",
        module: "Field Worker: Photo-First AI Vision & Dual Detection",
        features: [
          { name: "Photo-First Dual Detection (1 Photo for All)", desc: "Workers capture one photo containing both the water dial and box sticker; AI extracts lot ID and meter reading simultaneously" },
          { name: "PDAM Standard Digit Rules", desc: "Prompt-engineered to read only black cubic-meter digits (m³) while accurately ignoring red liter digits and dials" },
          { name: "Auto-Register Unlisted Lots in the Field", desc: "When a sticker is recognized for an unregistered unit, a pre-filled form lets workers add and record immediately" },
          { name: "Smart Block Search & Normalization", desc: "Tolerates input variations (D-15, D15, Unit D-15, 15) with automatic string normalization and mobile Enter support" },
          { name: "1-Tap Quick Confirmation", desc: "One-click verification button for blurry photos that immediately clears low-OCR anomaly flags" },
        ],
      },
      {
        icon: "🚨",
        module: "Field Worker: Smart Anomaly Detection & Failover Storage",
        features: [
          { name: "Backward Reading Prevention", desc: "Instantly flags readings lower than the previous month's recorded stand to prevent billing errors" },
          { name: "Extreme Consumption Spike Alert", desc: "Early warning when monthly water usage surges abnormally beyond historical household averages" },
          { name: "Dual Storage Failover (Zero Data Loss)", desc: "Automatically falls back to Base64 photo persistence on poor connections so field saves never fail" },
          { name: "Daily Field Worker History", desc: "Dedicated tab listing all units recorded today with timestamps and validation statuses" },
        ],
      },
      {
        icon: "💻",
        module: "Super Admin: Real-Time Monitoring & Billing Corrections",
        features: [
          { name: "Zero-Refresh Real-Time Sync (onSnapshot)", desc: "Firestore WebSocket streaming updates the Admin table instantaneously without browser reload, with live connection badge" },
          { name: "Comprehensive Consumption Table", desc: "Displays Block, Owner, Previous Stand, Current Stand, Usage Delta (m³), and auto-calculated Total Bill (Rp)" },
          { name: "Physical Photo Preview & Reading Correction", desc: "Inspect field proof photos and adjust readings with automatic tariff recalculation" },
          { name: "Multi-Criteria Filtering", desc: "Filter records by block code, field worker, and validation status (Normal, Needs Review, Valid)" },
        ],
      },
      {
        icon: "🏘️",
        module: "Super Admin: Resident Master Data & A4 Sticker Printing",
        features: [
          { name: "Full Lot & Customer CRUD", desc: "Create, edit, and delete residential lots with Cluster, Block, Owner, Meter Number, Initial Stand, and Occupancy Status" },
          { name: "Quick Verification of Field-Added Lots", desc: "Dedicated 'Needs Review' filter with status badges and one-click 'Mark Verified' confirmation" },
          { name: "Print-Ready A4 Sticker Sheets", desc: "Clean 3-column text sticker grid (Cluster, bold Block ID, Resident Name) calibrated for direct A4 printing (Ctrl+P)" },
        ],
      },
      {
        icon: "💵",
        module: "Super Admin: 4-Tier Progressive Tariff & Excel Engine",
        features: [
          { name: "Configurable 4-Tier Water Tariff", desc: "Adjust and save progressive pricing tiers (0–10, 10–20, 20–30, >30 m³) directly from the Admin UI" },
          { name: "Interactive Usage Simulator", desc: "Live volume calculator showing exact tier-by-tier cost breakdowns before saving tariff changes" },
          { name: "Bulk Excel Import & Export (SheetJS)", desc: "Download official templates, bulk-import customer rosters (.xlsx/.xls/.csv), and export monthly billing reports" },
        ],
      },
      {
        icon: "🛡️",
        module: "Super Admin: Worker Quota & Enterprise Security",
        features: [
          { name: "Controlled 2-Worker Account Management", desc: "Edit worker names, toggle login access instantly, delete/create accounts, and trigger password reset emails" },
          { name: "Serverless AI Credential Protection", desc: "Vercel Serverless Function (/api/baca-meteran.ts) runs Gemini Vision server-side so API keys never leak to browsers" },
          { name: "Multi-Role Route Guards & Firestore Rules", desc: "Strict ProtectedRoute enforcement and UID-scoped Firestore security rules" },
        ],
      },
    ],
  },
  "semarang-survival-guide": {
    title: "Semarang Survival Guide — Language & Culture MALL PWA",
    desc: "100% Offline-First PWA digital pocketbook for UNNES Doctoral (PhD) research: Full ID/EN bilingual system, 5 Semarang cultural modules, Local Emotional Prosody Speech Engine (6 pragmatic intonation profiles + dual speed), scenario quiz, PIN Expert Validator Mode, and Admin CMS.",
    longDesc:
      "Interactive Mobile-Assisted Language Learning (MALL) & 100% Offline-First Progressive Web App (Workbox) developed for Doctoral (PhD) Language Education research at Universitas Negeri Semarang (UNNES) to help international students navigate everyday social-linguistic life in Semarang. Features a custom Local Emotional Prosody Speech Engine with 6 authentic pragmatic intonation profiles (Public Transit Callout, Polite Javanese, Medical Emergency, Street Food Ordering, Polite Inquiry, Casual Speech), robotic TTS artifact cleanup, dual playback speed (1.0x/0.8x), instant smart search & bookmarks, cultural scenario quizzes, PIN-protected Expert Evaluator Mode, and an interactive researcher Admin CMS.",
    featureModules: [
      {
        icon: "🔊",
        module: "Local Emotional Prosody Speech Engine & 5 Cultural Modules",
        features: [
          { name: "6 Authentic Local Intonation Profiles", desc: "Custom emotional speech synthesis (Transit Callout, Polite Javanese, Emergency, Warung Order, Polite Question, Casual) with 1.0x & 0.8x learning speeds" },
          { name: "5 Semarang Thematic Modules & Bilingual ID/EN", desc: "Trans Semarang transit, local cuisine & halal alerts, Javanese etiquette, emergency 112/RSUP Kariadi contacts, and culture shock tips with phonetic guides" },
        ],
      },
      {
        icon: "🎓",
        module: "Offline-First PWA, Research Quiz & Expert CMS",
        features: [
          { name: "100% Offline-First PWA", desc: "1-tap homescreen install on Android/iOS with Workbox caching so every module works without mobile data" },
          { name: "PIN Expert Validator Mode & Admin CMS", desc: "4-digit PIN-protected 5-star expert validation rubric, cultural scenario quizzes, and live CMS for phrases, validators, and respondents" },
        ],
      },
    ],
  },
  "ouners-v2-enterprise": {
    title: "OUNERS v2 Enterprise — 3D Interactive Agency & AI Suite",
    desc: "Next-generation interactive agency SPA for OUNERS featuring 3D GLB Sculpture Viewers (Three.js), live AI Trainer & Pulse Inbox simulators, P&L ROI calculator, and Google Gemini 3.8 Flash serverless assistant.",
    longDesc:
      "Enterprise multi-page SPA for OUNERS System Development and Digital Solution combining interactive Three.js 3D GLB models (Crescent, Star, Realistic Hourglass, Precision Clock Dial), Live Workspace Mockups (OUNERS Pulse Inbox & Revenue KPI Dashboard), an Interactive Custom AI Trainer Simulator (persona, tone, and SOP knowledge base), 8 interactive CRM/ERP modules, a tiered plan configurator (Core to Enterprise), and a floating OUNERS Digital Assistant powered by Google Gemini 3.8 Flash via Vercel Serverless Functions.",
    featureModules: [
      {
        icon: "🧊",
        module: "Spatial 3D GLB Viewers & Live AI Simulators",
        features: [
          { name: "Interactive 3D GLB Models (Three.js)", desc: "Four drag-to-rotate 3D spatial sculptures (Crescent, Star, Hourglass, Clock Dial) woven smoothly across solution pages" },
          { name: "Custom AI Trainer & Pulse Inbox Simulator", desc: "Visitors interactively test configuring AI agent personas, SOP knowledge bases, and live human takeover workflows" },
          { name: "Gemini 3.8 Flash Assistant & WA Estimator", desc: "Serverless AI chatbot with automated budget estimation that compiles structured requirement summaries directly to WhatsApp" },
        ],
      },
    ],
  },
  "simpul-academy": {
    title: "Simpul Academy — Academic Publication & AI Title Generator",
    desc: "Official production platform for CV Simpul Project Academy (.pro domain): Thesis-to-journal conversion (SINTA/Scopus), Google Genkit & Gemini AI Journal Title Generator, WhatsApp ordering, and full technical SEO.",
    longDesc:
      "Official web application for CV Simpul Project Academy (registered academic publishing institution in Banda Aceh) engineered with Next.js 15 App Router, TypeScript, Tailwind CSS, Shadcn/Radix UI, Framer Motion, and Google Genkit AI (@genkit-ai/googleai). Showcases academic services (thesis-to-journal conversion, bilingual academic proofreading, SINTA 1–6 & Scopus Q1–Q4 publication mentoring), an interactive AI Journal Title Idea Generator, strategic academic partner showcase, educational article portal, WhatsApp-integrated order forms, and production SEO (Google Search Console verification, JSON-LD schema, dynamic sitemap & robots.txt).",
    featureModules: [
      {
        icon: "✨",
        module: "Google Genkit AI Tools & Academic Publication Services",
        features: [
          { name: "AI Journal Title Idea Generator", desc: "Powered by Google Genkit & Gemini API to help researchers craft publication-ready academic titles" },
          { name: "Academic Services & Direct WhatsApp Ordering", desc: "Structured catalog for thesis conversion, proofreading, SINTA/Scopus mentoring, and instant draft submission via WhatsApp" },
          { name: "Technical SEO & Partner Ecosystem", desc: "Google Search Console verification, structured JSON-LD metadata, dynamic sitemaps, and 5 strategic partner integrations" },
        ],
      },
    ],
  },
  "roti-manis-bahagia": {
    title: "Roti Manis Bahagia — Artisan Bakery & Custom Cake Builder",
    desc: "Modern artisan bakery e-commerce website featuring 1-click WhatsApp ordering and an interactive Custom Cake Builder with live preview.",
    longDesc:
      "Modern artisan bakery & pastry storefront for 'Roti Manis Bahagia' built with Svelte 5 (Runes) and SvelteKit 2. Features 1-click WhatsApp direct ordering with formatted messages, an interactive Custom Cake Builder with live WhatsApp summary preview and H+1 date validation, reactive category filters & instant search, Google Maps embed, live open/closed status indicator, gallery lightbox, and zero-error strict TypeScript performance.",
    featureModules: [
      {
        icon: "🍞",
        module: "1-Click WhatsApp Ordering",
        features: [
          { name: "Instant Product Ordering", desc: "Every menu item includes a direct WhatsApp checkout button with pre-formatted product name, category, price, and quantity" },
          { name: "Standard Rupiah Formatting", desc: "Consistent Indonesian currency formatting via Intl.NumberFormat" },
        ],
      },
      {
        icon: "🎂",
        module: "Interactive Custom Cake Builder",
        features: [
          { name: "Validated Custom Order Form", desc: "Captures customer details, min H+1 pickup date, 6 flavor options, and cake sizes up to 2 tiers" },
          { name: "Live Order Preview Panel", desc: "Real-time side panel previewing the exact formatted WhatsApp message before submission" },
          { name: "Custom Inscription Notes & Instant Reset", desc: "Dedicated fields for cake lettering/candles plus one-click form reset" },
        ],
      },
      {
        icon: "🔍",
        module: "Reactive Catalog, Filters & Quick-View Modal",
        features: [
          { name: "Dynamic Category Pills", desc: "Instant category filters (All, Sweet Bread, Loaf, Pastry, Birthday Cakes, Snack Box) with live counters" },
          { name: "Real-Time Search & Quick View", desc: "Zero-reload search plus high-res quick-view modals detailing shelf life and 100% halal assurance" },
        ],
      },
      {
        icon: "📍",
        module: "Brand Story, Maps & Svelte 5 Performance",
        features: [
          { name: "Bakery Story, Lightbox Gallery & Testimonials", desc: "Interactive kitchen/product gallery lightbox and customer review slider" },
          { name: "Google Maps Embed & Floating WhatsApp", desc: "Embedded store location map with a pulsing floating WhatsApp customer service button" },
          { name: "Svelte 5 Runes & Vite 8 Architecture", desc: "Ultra-small bundle footprint with 100% strict TypeScript (0 errors, 0 warnings)" },
        ],
      },
    ],
  },
  "ouners-brand-web": {
    title: "OUNERS Brand Web (v1) — Digital Partner Showcase",
    desc: "Corporate software house & service catalog website for OUNERS featuring Deep Nebula Dark/Light themes, Three.js visuals, Bento UI, AI comparison matrix, and 2026 pricing.",
    longDesc:
      "First-generation official corporate storefront for OUNERS — Your Integrated Digital Partner (System Development and Digital Solution). Built with React, TypeScript, Vite, Three.js, Framer Motion, and Tailwind CSS featuring SoftSync/Nova Glass/Bento UI, Dark & Light modes, AI Sales CRM feature comparison matrix, monthly/annual pricing toggle, 6-stage ERP & WhatsApp mockups, and 8 integrated live portfolio demos.",
  },
  "playcourt-telkom": {
    title: "PlayCourt — Telkom Indonesia PaaS Landing Page",
    desc: "Official Platform-as-a-Service (PaaS) landing page for PlayCourt (PT Telkom Indonesia Digital Infrastructure & Security) built during Kampus Merdeka internship using Vue.js 3, Docker & Kubernetes.",
    longDesc:
      "Front-end architecture and product landing page for PlayCourt PaaS under PT Telekomunikasi Indonesia's Digital Service Division, developed during the Kampus Merdeka Batch 5 Full Stack Engineer Internship. Built with Vue.js 3, BootstrapVue 3, Vue Router, Docker & Kubernetes manifests (k8s), and Jest unit tests.",
  },
  "kawaii-animal-sticker-studio": {
    title: "Kawaii Animal Sticker Studio",
    desc: "AI-powered kawaii animal sticker generator studio driven by Google Gemini with automatic SVG vector fallback and ZIP batch export.",
    longDesc:
      "Full-stack AI sticker creation studio powered by Google Gemini multi-model image generation. Includes automatic SVG vector fallback when API quotas are reached, curated aesthetic color palettes, custom theme prompts, local collection history, and single PNG or batch ZIP exports via a secure Node.js API proxy.",
    featureModules: [
      {
        icon: "🎨",
        module: "Multi-Model Gemini AI & Vector Fallback",
        features: [
          { name: "Gemini Multi-Model Generation", desc: "Generates 1:1 die-cut kawaii sticker art using Gemini image models" },
          { name: "Automatic SVG Vector Fallback", desc: "Gracefully synthesizes vector kawaii stickers whenever AI API quotas are exhausted" },
        ],
      },
      {
        icon: "🐾",
        module: "Animal Roster, Palettes & Export Engine",
        features: [
          { name: "Curated Animals & Custom Themes", desc: "Supports Panda, Cat, Bunny, Fox, Frog, Axolotl, Owl, Hamster, Meerkat across preset or custom themes and 5 pastel palettes" },
          { name: "PNG, Batch ZIP & Secure API Proxy", desc: "Download transparent PNGs, batch .ZIP packs, or copy to clipboard with server-side API key protection" },
        ],
      },
    ],
  },
  "kokorof-reviewer-cv-v2": {
    title: "Kokorof Reviewer CV v2",
    desc: "AI-powered ATS Resume Scanner & Career Co-Pilot evaluating CV match scores, keyword gaps, formatting audits, and interview readiness.",
    longDesc:
      "Full-stack ATS Resume Scanner & AI Career Co-Pilot powered by Gemini 2.5 Flash. Evaluates PDF/DOCX resumes against target job descriptions with dual ATS readability & role-match scoring, automated ID ↔ EN CV translation, layout auditing, ATS raw-text parsing sandbox, cover letter & STAR interview simulation, LinkedIn bio optimization, and JSON workspace backup/restore.",
    featureModules: [
      {
        icon: "🔐",
        module: "Auth, Isolated Workspaces & Bilingual Mode",
        features: [
          { name: "Multi-User Auth & Google OAuth 2.0", desc: "Local and Google OAuth authentication with isolated user workspaces" },
          { name: "JSON Workspace Backup & ID/EN Toggle", desc: "Import/export full CV scan histories and switch UI & AI output seamlessly between ID and EN" },
        ],
      },
      {
        icon: "🤖",
        module: "Multimodal ATS Scanner & Career Co-Pilot",
        features: [
          { name: "Gemini 2.5 Flash PDF/DOCX Scanner", desc: "Dual 0–100% ATS readability & qualification match scores with layout auditing and ID ↔ EN CV translation" },
          { name: "Cover Letter, STAR Prep & Application Tracker", desc: "Generates tailored cover letters, STAR mock interviews, LinkedIn headlines, and tracks job offers" },
        ],
      },
    ],
  },
  "essensia-koffie-app": {
    title: "Essensia Koffie App",
    desc: "QR Code table ordering, Cashier POS & cafe operations platform for Essensia Koffie built with Laravel, PHP 8.3, Midtrans QRIS & Docker.",
    longDesc:
      "Full-stack cafe management and ordering platform built with Laravel (PHP 8.3) and Docker for Essensia Koffie. Combines unique per-table QR code self-ordering, dedicated Cashier POS terminal, Midtrans QRIS & cash checkout, Indonesian voice order notifications (Web Audio chimes + TTS), thermal receipt printing, shift/closing timers, sales analytics, and CSV/Excel accounting export.",
    featureModules: [
      {
        icon: "🛒",
        module: "QR Table Ordering & Cashier POS",
        features: [
          { name: "Unique QR Code Table Self-Order", desc: "Guests scan table-specific QR tokens (/order/{token}) with live menu filtering, stock protection, Midtrans QRIS, and live order tracking" },
          { name: "Cashier POS & Thermal Receipts", desc: "Fast takeaway POS screen (/cashier) with cash/QRIS settlement and thermal receipt printing" },
        ],
      },
      {
        icon: "🔔",
        module: "Voice Alerts, Operations & Analytics",
        features: [
          { name: "Indonesian Voice & Chime Alerts", desc: "Plays ding-dong Web Audio chime followed by spoken table order announcements with topbar audio toggle" },
          { name: "Shift Timers, Analytics & Docker Ready", desc: "Real-time closing countdown, table occupancy auto-reset, revenue charts, CSV/Excel export, and production PHP 8.3 Apache Dockerfile" },
        ],
      },
    ],
  },
  "kasir-cafe-pos-system": {
    title: "Kasir Cafe POS System",
    desc: "Interactive web-based Cafe Point of Sale (POS) with drag-and-drop floor plan, Kitchen Display System (KDS), shift cash reconciliation, and Gemini AI business consultant.",
    longDesc:
      "Interactive Point of Sale (POS) suite for cafes and restaurants featuring fast cashier checkout (discounts, tax, QRIS/cash, receipts), visual drag-and-drop table floor plan, Kitchen Display System (KDS) with live order timers, recipe COGS & automatic ingredient stock deduction, shift cash reconciliation, audit trail with offline sync, and an integrated Gemini AI business consultant.",
    featureModules: [
      {
        icon: "🖥️",
        module: "POS Terminal, Floor Plan & Shift Reconciliation",
        features: [
          { name: "Cashier POS & Interactive Table Map", desc: "Fast checkout with tax/discounts, receipt printing, and drag-and-drop table status management" },
          { name: "Cashier Shift Reconciliation", desc: "Opening/closing cash count tracking with automatic variance reporting" },
        ],
      },
      {
        icon: "🍳",
        module: "Kitchen Display (KDS), Inventory & Gemini AI",
        features: [
          { name: "Real-Time Kitchen Display System", desc: "Live kitchen queue (Preparing, Ready, Served) with order timers and auto ingredient stock deduction" },
          { name: "Gemini AI Business Consultant & Audit", desc: "Revenue analytics, low-stock alerts, bundle promo suggestions, offline sync, and user audit trail" },
        ],
      },
    ],
  },
  "monitoring-terpadu-dapil-jatim-vii": {
    title: "Integrated Monitoring Dashboard — East Java VII & Senayan",
    desc: "Unified executive analytics & geo-mapping dashboard tracking regional programs, constituent beneficiaries, and national parliamentary activities.",
    longDesc:
      "Comprehensive analytics and geo-monitoring dashboard for East Java Electoral District VII and national Senayan activities. Combines interactive Leaflet 5-regency polygon maps, executive KPI summaries, budget distribution charts, EBY Connect monitoring for 7,293 beneficiaries, real-time Firestore digital attendance (1,895+ events), QR attendance generators, Google Sheets auto-sync, multi-role access (Admin/Leadership/Public), and Excel/official PDF report exports.",
    featureModules: [
      {
        icon: "🗺️",
        module: "Regional Program Monitoring & Geo-Analytics",
        features: [
          { name: "5-Regency Interactive Leaflet Map", desc: "Executive KPI overview, polygon regional distribution maps, commission/year filters, and budget analytics" },
          { name: "EBY Connect & Real-Time Attendance", desc: "Tracks 7,293 program beneficiaries and 1,895+ digital event attendance logs synced to Firebase Firestore" },
        ],
      },
      {
        icon: "🛡️",
        module: "RBAC, QR Presensi Generator & Reporting",
        features: [
          { name: "3-Tier Role Access & Session Timeout", desc: "Admin, Leadership, and Public views protected with 30-minute automatic session timeout" },
          { name: "QR Generator, Google Sheets Sync & PDF/Excel", desc: "Generates instant event attendance QR links, syncs Google Sheets, and exports Excel (.xlsx) & official letterhead PDFs" },
        ],
      },
    ],
  },
  "portal-monitoring-dapil-jatim": {
    title: "East Java Geo-Intelligence Monitoring Portal",
    desc: "Geo-intelligence portal aggregating public aspiration data, digital event attendance, and automated 15-minute Google Sheets cron sync.",
    longDesc:
      "Geo-intelligence web portal designed for aggregating constituent aspirations, managing digital attendance for Senayan events, automated 15-minute Google Sheets API synchronization, QR attendance link generation, and demographic map overlays across East Java.",
  },
  "sistem-informasi-program-aspirasi": {
    title: "Constituent Assistance & Program Information System",
    desc: "Web information system tracking regional assistance programs across Pacitan, Ponorogo, Trenggalek, Magetan, and Ngawi with Leaflet coordinate mapping.",
    longDesc:
      "Multi-role (Admin/Leadership) program monitoring system for tracking constituent assistance initiatives across five East Java regencies. Includes interactive Leaflet coordinate markers, statistical distribution breakdowns, and commission-level filters.",
  },
  "monitoring-giat-nasional-senayan": {
    title: "National Parliamentary Activity Monitoring Dashboard",
    desc: "Large-scale national activity dashboard featuring automated QR attendance generation synced to Firebase Firestore and Google Sheets.",
    longDesc:
      "National-scale monitoring platform tracking parliamentary activity reports and constituent digital attendance. Integrates automated QR/link attendance generation into Cloud Firestore & Google Sheets with attendance audits and category filtering.",
  },
  "ns3-csma-ca-simulation": {
    title: "NS-3 CSMA/CA Network Performance Analysis (B.Sc. Thesis)",
    desc: "Wireless/wired CSMA/CA protocol simulations (1-Persistent, p-Persistent, n-Persistent) in NS-3 (C++) paired with a Python QoS analytics pipeline (Throughput, Delay, Jitter, PDR, Packet Loss).",
    longDesc:
      "Undergraduate Informatics thesis project at Universitas Syiah Kuala modeling configurable grid topologies for CSMA/CA access variants (1-persistent, p-persistent, n-persistent, wired/wireless) in Network Simulator 3 (NS-3 / C++). Includes an automated Python analytics pipeline parsing FlowMonitor XML and Wireshark PCAP traces into comparative QoS charts (Throughput, End-to-End Delay, Jitter, Packet Delivery Ratio, Packet Loss) alongside NetAnim packet visualizations.",
  },
  "sgu-multi-campus-soc-dashboard": {
    title: "SGU Multi-Campus SOC Alert Dashboard",
    desc: "Multi-institution Security Operations Center (SOC) incident tracking dashboard engineered with Next.js, Prisma ORM, PostgreSQL, and ClickHouse log analytics.",
    longDesc:
      "Security Operations Center (SOC) web platform built to monitor and triage high-volume cybersecurity alerts across partner university campuses. Pairs ClickHouse for high-speed analytical queries on raw security logs with PostgreSQL & Prisma ORM for multi-campus analyst accounts and incident resolution tracking inside Docker Compose.",
  },
  "esthetico-derma-institute-security": {
    title: "Esthetico Derma Institute Security Audit",
    desc: "Web Penetration Testing, vulnerability assessment, and security hardening for an accredited medical aesthetics training platform.",
    longDesc:
      "End-to-end Web Penetration Testing, OWASP vulnerability assessment, and remediation for Esthetico Derma Institute — a Kemenkes RI & CIBTAC UK accredited medical aesthetics training institution. Secured alumni data, masterclass registration flows, and medical course catalogs.",
  },
  "bmlp-machine-learning-pipeline": {
    title: "Dicoding BMLP — Clustering & Classification ML Pipeline",
    desc: "End-to-end Machine Learning pipeline combining PCA Unsupervised Clustering with tuned Decision Tree & Random Forest Supervised Classification models.",
    longDesc:
      "Capstone Machine Learning pipeline developed in Python and Jupyter Notebook: data preprocessing, PCA dimensionality reduction, clustering segmentation with inverse transform verification, followed by supervised classification (Decision Tree & Random Forest) with hyperparameter tuning and serialized .h5 model exports.",
  },
  "teman-tumbuh-web": {
    title: "Teman Tumbuh Web Platform",
    desc: "Community & personal growth web platform built with Next.js App Router, TypeScript, Framer Motion, and Tailwind CSS with interactive member profiles.",
    longDesc:
      "Modern front-end architecture and interactive web interface for the Teman Tumbuh community platform, engineered with Next.js App Router, React Compiler, TypeScript, Tailwind CSS, and Framer Motion — featuring authentication pages, custom member profile showcases, and a paired Laravel + React Query backend prototype.",
  },
  "bpma-online-exam-platform": {
    title: "BPMA Online Examination Platform",
    desc: "Single-page online examination & content management platform built with Laravel, Sanctum Auth, Inertia.js, Vue 3 (TypeScript), and Tailwind CSS.",
    longDesc:
      "Online examination SPA for BPMA combining a Laravel + Sanctum API backend with a reactive Inertia.js, Vue 3, TypeScript, Vuex, SweetAlert2, and Tailwind CSS frontend, complete with dynamic admin controls for exam categories, announcements, and examinee management.",
  },
  "kokorof-reviewer-cv-v1": {
    title: "Kokorof Reviewer CV v1",
    desc: "First-generation ATS Resume Scanner & AI Career Co-Pilot helping job seekers optimize resume readability and keyword alignment.",
    longDesc:
      "First-generation web release of Kokorof Reviewer CV enabling candidates to scan resumes against target roles, audit ATS formatting issues, identify missing skills, edit resumes live with ATS PDF export, and track job applications.",
    featureModules: [
      {
        icon: "📋",
        module: "ATS Scanner & Layout Auditor",
        features: [
          { name: "Multi-Format ATS Scanner", desc: "Scans PDF, DOCX, or raw text against target Job Descriptions with dual readability & match scores" },
          { name: "Layout Auditor & Skill Gap Roadmap", desc: "Detects complex tables/headers and recommends missing keywords and learning paths" },
        ],
      },
      {
        icon: "✍️",
        module: "Live Editor & AI Career Toolkit",
        features: [
          { name: "Live CV Editor, Cover Letter & STAR Mock", desc: "Real-time ATS-safe PDF editor, custom cover letter builder, and 5–7 STAR interview practice questions" },
          { name: "LinkedIn Optimizer & Job Tracker", desc: "Generates LinkedIn headlines/summaries and tracks applications from Applied to Offered" },
        ],
      },
    ],
  },
  "tes-modul-ui-component-showcase": {
    title: "Modular UI & Component Showcase Lab",
    desc: "Interactive front-end sandbox for experimenting with modular React components, animations, and reusable UI widgets.",
    longDesc:
      "Dedicated front-end laboratory environment for prototyping modular UI components, testing interactive Radix/Shadcn widget patterns, and validating animation choreography before production rollout.",
  },
  "zaitun-ludni-creative-portfolio": {
    title: "Zaitun Ludni — Creative Portfolio",
    desc: "Lightweight multi-page personal creative portfolio built with React, Vite, and React Router.",
    longDesc:
      "Fast, responsive personal portfolio web application built for Zaitun Ludni using React, Vite, and React Router DOM to showcase creative profile, works, and services.",
  },
  "ecoliteration-hydrological-cycle-app": {
    title: "Ecoliteration — Hydrological Cycle App",
    desc: "Interactive e-module web application integrating hydrological cycle science with environmental stewardship and Qur'anic eco-literacy.",
    longDesc:
      "Full-stack educational e-module web application (2024) uniting hydrological cycle science with water conservation awareness and spiritual literacy. Engineered with Vue.js, RESTful APIs, MongoDB unstructured content storage, and an educator admin portal tracking student pretest/posttest progress across MAN 1, high schools, and USK.",
    featureModules: [
      {
        icon: "💧",
        module: "Eco-Literacy & Hydrological E-Modules",
        features: [
          { name: "Interactive Hydrological E-Modules", desc: "Blends scientific water cycle material with spiritual reflection and water conservation habits" },
        ],
      },
      {
        icon: "⚙️",
        module: "REST API & Educator Evaluation Portal",
        features: [
          { name: "Vue.js REST API & MongoDB Content", desc: "Asynchronous data pipeline managing multimedia lessons, videos, and interactive quizzes" },
          { name: "Admin Directory & Pretest/Posttest Tracking", desc: "Searchable student roster across partner schools with real-time assessment completion tracking" },
        ],
      },
    ],
  },
  "soc-lab-server-configuration": {
    title: "SOC Lab Server Configuration",
    desc: "End-to-end VM deployment, network segmentation, and open-source SIEM/threat-intel stack for the Swiss German University SOC Lab.",
    longDesc:
      "Complete Linux server and Virtual Machine infrastructure setup for the Security Operations Center (SOC) Lab at Swiss German University. Integrated Wazuh SIEM for threat detection, Zabbix for infrastructure monitoring, Splunk for log analytics, Iris for incident response, Redis caching, and Honeypots for live threat intelligence.",
  },
  "vulnerability-scanner-tool": {
    title: "Vulnerability Scanner Tool",
    desc: "Custom Python web security scanner designed to detect SQL Injection, XSS, and misconfigurations aligned with OWASP Top 10.",
    longDesc:
      "Custom Python-based vulnerability assessment CLI utility built to audit web applications for common OWASP Top 10 flaws including SQL Injection, Cross-Site Scripting (XSS), and insecure HTTP security headers.",
  },
  "web-absensi-sekolah": {
    title: "Full-Stack School Attendance System (3 Roles)",
    desc: "3-role school attendance web application (Admin, Teacher, Student) built with Express.js + bcryptjs and React + Vite for coding classes.",
    longDesc:
      "Full-stack attendance management application built as a hands-on classroom engineering project at MAN 1 Banda Aceh. Separates an Express.js + bcryptjs REST API backend from a React + Vite SPA frontend supporting Admin, Teacher, and Student portals.",
  },
  "naufal-angkasah-portfolio": {
    title: "Naufal Angkasah — Deep Ocean Portfolio",
    desc: "Immersive deep-ocean personal portfolio featuring a 60-frame scroll-driven image sequence, Live Ocean Depth HUD, bioluminescent particles, and custom octopus cursor.",
    longDesc:
      "Next-generation personal portfolio engineered with Next.js 16 & TypeScript showcasing 35+ projects and 40+ verified credentials across AI & Data, Full Stack Enterprise, Web Development, Network Security, and Education. Features a 60-frame WebP Deep Ocean Scroll Image Sequence (0m Sunlight Surface to 6,500m Hadal Trench), Live Depth Telemetry HUD, bioluminescent plankton canvas, habitat-synced sea creatures, custom octopus cursor, glassmorphism/claymorphism UI, full ID/EN bilingual support, and 60 FPS scroll performance.",
  },
  "coding-education-module": {
    title: "Coding Education Curriculum Module",
    desc: "Hands-on web development and deployment curriculum designed and taught to 280+ high school students at MAN 1 Banda Aceh.",
    longDesc:
      "Structured project-based coding curriculum authored and delivered to 280+ students at MAN 1 Banda Aceh. Covers software development workflows, Git/GitHub repositories, HTML/CSS/JavaScript front-end engineering, back-end APIs, database fundamentals, and live cloud deployment.",
  },
};

export function getLocalizedProject(
  project: Project,
  language: Language
): Project {
  if (language === "id") return project;
  const tr = projectsEn[project.slug];
  if (!tr) return project;
  return {
    ...project,
    title: tr.title ?? project.title,
    desc: tr.desc,
    longDesc: tr.longDesc,
    featureModules: tr.featureModules ?? project.featureModules,
  };
}
