"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Ambulance,
  ArrowRight,
  BadgeCheck,
  Bone,
  CalendarDays,
  ChevronDown,
  Clock,
  HeartPulse,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Pill,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Stethoscope,
  Syringe,
  X,
} from "lucide-react";
import { useState } from "react";

const phone = "9606296742";
const whatsappUrl = `https://wa.me/91${phone}?text=Hi%20Pet%20Lover's%20Clinic%2C%20I%20want%20to%20book%20a%20pet%20consultation.`;
const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Pet+Lover%27s+Clinic+%26+Pet+Shop+CIT+Road+Beliaghata+Kolkata";

const navItems = [
  ["Services", "#services"],
  ["Clinic", "#about"],
  ["Pet Shop", "#shop"],
  ["Reviews", "#reviews"],
  ["Contact", "#contact"],
];

const services = [
  {
    icon: Stethoscope,
    title: "General Check-ups",
    copy: "Routine examinations, diagnostics guidance, and everyday health advice for dogs, cats, and small pets.",
  },
  {
    icon: HeartPulse,
    title: "Pet Wellness",
    copy: "Preventive care plans, diet support, vaccination reminders, and long-term health tracking.",
  },
  {
    icon: MessageCircle,
    title: "Online Care",
    copy: "Fast WhatsApp-led consultation flow for follow-ups, minor concerns, and appointment coordination.",
  },
  {
    icon: ShoppingBag,
    title: "Pet Shop",
    copy: "Curated food, treats, hygiene essentials, and accessories recommended around local pet needs.",
  },
  {
    icon: Syringe,
    title: "Vaccination Support",
    copy: "Clear schedules and gentle handling so families can stay on top of key preventive milestones.",
  },
  {
    icon: Ambulance,
    title: "Urgent Care Guidance",
    copy: "Prominent call-first pathways for sudden symptoms, injuries, and time-sensitive pet care questions.",
  },
];

const packages = [
  ["Puppy Start", "First check-up, deworming guidance, vaccine calendar, starter nutrition advice"],
  ["Adult Wellness", "Annual exam, lifestyle review, grooming hygiene checklist, preventive reminders"],
  ["Senior Comfort", "Mobility review, chronic care discussion, diet tune-up, follow-up planning"],
];

const products = [
  {
    name: "Vet-recommended nutrition",
    image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Grooming and hygiene care",
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Treats, toys, and essentials",
    image: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&w=900&q=80",
  },
];

const testimonials = [
  {
    quote:
      "The clinic feels dependable, practical, and caring. It is the kind of place you remember when your pet needs help quickly.",
    name: "Local pet parent",
    detail: "Beliaghata",
  },
  {
    quote:
      "Having clinic care and pet shop essentials together makes visits easier. The new booking flow would save a lot of calls.",
    name: "Dog owner",
    detail: "C I T Road area",
  },
  {
    quote:
      "Clear services, emergency contact, and WhatsApp support make the clinic feel much more accessible for families.",
    name: "Cat parent",
    detail: "Kolkata",
  },
];

const faqs = [
  ["Do I need to call before visiting?", "Calling first is recommended so the clinic can confirm timing and guide you if the case is urgent."],
  ["Can I ask for online pet consultation?", "Yes. The mockup highlights a WhatsApp consultation path for basic concerns, follow-ups, and booking support."],
  ["Does the clinic also sell pet products?", "Yes. The pet shop section showcases food, treats, grooming essentials, and daily care products."],
  ["Where is the clinic located?", "Pet Lover's Clinic & Pet Shop is positioned for C I T Road, Beliaghata, Kolkata - 700010."],
];

function FadeIn({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionIntro({ eyebrow, title, copy }) {
  return (
    <FadeIn className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-8 text-slate-600">{copy}</p>
    </FadeIn>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/60 bg-white/85 shadow-sm backdrop-blur-xl">
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <a href="#top" className="flex items-center gap-3" aria-label="Pet Lover's Clinic home">
          <span className="grid size-11 place-items-center rounded-lg bg-teal-600 text-white shadow-md shadow-teal-900/15">
            <HeartPulse className="size-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-bold leading-5 text-slate-950">Pet Lover&apos;s Clinic</span>
            <span className="block text-xs font-medium text-slate-500">& Pet Shop, Kolkata</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} className="text-sm font-semibold text-slate-700 transition hover:text-teal-700">
              {label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <a href={`tel:${phone}`} className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-200 px-4 text-sm font-semibold text-slate-800 transition hover:border-orange-300 hover:bg-orange-50">
            <Phone className="size-4" aria-hidden="true" />
            Call
          </a>
          <a href={whatsappUrl} className="inline-flex h-11 items-center gap-2 rounded-full bg-orange-500 px-5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600">
            <CalendarDays className="size-4" aria-hidden="true" />
            Book Appointment
          </a>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-lg border border-slate-200 bg-white text-slate-800 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 shadow-xl lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-sky-50"
              >
                {label}
              </a>
            ))}
            <a href={whatsappUrl} className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-orange-500 px-5 text-sm font-bold text-white">
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[92vh] overflow-hidden pt-18">
      <Image
        src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1800&q=85"
        alt="Veterinarian giving gentle care to a dog during a clinic visit"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-slate-950/55" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,23,42,0.9),rgba(15,23,42,0.55),rgba(15,23,42,0.12))]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(92vh-72px)] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl text-white"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/12 px-4 py-2 text-sm font-semibold backdrop-blur-md">
            <Star className="size-4 fill-orange-300 text-orange-300" aria-hidden="true" />
            4.2 rated local clinic with 596 public reviews
          </div>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            Trusted pet care in Beliaghata, now ready for online bookings.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-sky-50 sm:text-xl">
            A premium digital front door for Pet Lover&apos;s Clinic & Pet Shop, built to help Kolkata pet families call faster, book easier, and find the right care with confidence.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappUrl} className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-orange-500 px-6 text-sm font-bold text-white shadow-xl shadow-orange-950/20 transition hover:bg-orange-600">
              <MessageCircle className="size-5" aria-hidden="true" />
              Book on WhatsApp
            </a>
            <a href={`tel:${phone}`} className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-white/35 bg-white/12 px-6 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20">
              <Phone className="size-5" aria-hidden="true" />
              Emergency Call
            </a>
          </div>
          <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-4">
            {[
              ["10 AM", "Opens"],
              ["CIT Road", "Beliaghata"],
              ["Pet care", "Clinic + shop"],
            ].map(([value, label]) => (
              <div key={label} className="border-l border-white/30 pl-4">
                <dt className="text-xl font-bold">{value}</dt>
                <dd className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-sky-100">{label}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}

function EmergencyCta() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <FadeIn className="-mt-20 relative z-20 grid gap-5 rounded-lg border border-orange-100 bg-white p-5 shadow-2xl shadow-slate-900/10 md:grid-cols-[1fr_auto] md:items-center">
          <div className="flex gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-orange-100 text-orange-700">
              <Ambulance className="size-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-xl font-bold text-slate-950">Need urgent pet care guidance?</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Place emergency calling at the top of the funnel so worried pet parents do not have to hunt for the next step.
              </p>
            </div>
          </div>
          <a href={`tel:${phone}`} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-slate-950 px-6 text-sm font-bold text-white transition hover:bg-teal-800">
            <Phone className="size-4" aria-hidden="true" />
            Call {phone}
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Care pathways"
          title="Everything a pet parent needs, presented clearly"
          copy="The mockup turns the clinic's strongest services into high-trust cards, with appointment and consultation routes always close by."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <FadeIn key={service.title} delay={index * 0.04} className="group rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/10">
                <span className="grid size-12 place-items-center rounded-lg bg-sky-50 text-teal-700 transition group-hover:bg-teal-600 group-hover:text-white">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-slate-950">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{service.copy}</p>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-sky-50 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8">
        <FadeIn className="relative min-h-[520px] overflow-hidden rounded-lg">
          <Image
            src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1200&q=85"
            alt="Happy dog with a caring clinic atmosphere"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
          <div className="absolute bottom-5 left-5 right-5 rounded-lg bg-white/92 p-5 shadow-lg backdrop-blur-md">
            <div className="flex items-center gap-3">
              <BadgeCheck className="size-6 text-teal-700" aria-hidden="true" />
              <p className="text-sm font-bold text-slate-950">Established local clinic with high review volume and strong trust potential.</p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">About the clinic</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            A warmer, clearer online presence for a trusted Kolkata pet clinic.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            Pet Lover&apos;s Clinic & Pet Shop already has the signals owners care about: location familiarity, visible public reviews, daily care services, and a convenient shop. This mockup packages those signals into a polished digital experience built for mobile searchers.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ["Local SEO ready", "Beliaghata, CIT Road, Kolkata keywords placed naturally across the page."],
              ["Lead focused", "WhatsApp, call, and appointment CTAs repeated at high-intent moments."],
              ["Trust building", "Review count, service clarity, team visibility, and wellness packages."],
              ["Mobile first", "Compact navigation, fast contact routes, and responsive section layouts."],
            ].map(([title, copy]) => (
              <div key={title} className="rounded-lg border border-white bg-white p-5 shadow-sm">
                <h3 className="font-bold text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">Why choose us</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Designed around the moments when owners need reassurance.
            </h2>
          </FadeIn>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              [ShieldCheck, "Clear care promise", "Professional copy sets expectations before the first call."],
              [Clock, "Fast decision paths", "Sticky nav, call CTA, and WhatsApp remove contact friction."],
              [Sparkles, "Premium local identity", "A polished visual system makes the clinic feel more established."],
              [Bone, "Pet shop uplift", "Products are framed as helpful care add-ons, not an afterthought."],
            ].map(([Icon, title, copy], index) => (
              <FadeIn key={title} delay={index * 0.05} className="rounded-lg border border-slate-200 p-6">
                <Icon className="size-7 text-orange-500" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{copy}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="bg-slate-950 py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-200">Clinic team</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Put the doctor and care team at the center of trust.</h2>
            <p className="mt-5 text-base leading-8 text-slate-300">
              Public listings point to Dr. N K Basu for the clinic. The website mockup gives the practice a human face while keeping the final content easy to update after client confirmation.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["596", "Public reviews"],
                ["4.2", "Rating signal"],
                ["10 AM", "Opens"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/5 p-5">
                  <p className="text-3xl font-bold text-orange-300">{value}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">{label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.1} className="grid gap-5 sm:grid-cols-2">
            {[
              ["Dr. N K Basu", "Veterinary Doctor", "General consultation, wellness guidance, and local pet care support."],
              ["Clinic Care Team", "Assistants & shop support", "Appointment help, product guidance, follow-up coordination, and front desk care."],
            ].map(([name, role, copy]) => (
              <article key={name} className="rounded-lg border border-white/10 bg-white/5 p-6">
                <div className="grid size-16 place-items-center rounded-lg bg-teal-500/20 text-teal-100">
                  <Stethoscope className="size-8" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-bold">{name}</h3>
                <p className="mt-1 text-sm font-semibold text-orange-200">{role}</p>
                <p className="mt-4 text-sm leading-7 text-slate-300">{copy}</p>
              </article>
            ))}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function ShopAndPackages() {
  return (
    <section id="shop" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Pet shop and wellness"
          title="Turn routine visits into ongoing care relationships"
          copy="The clinic can promote trusted pet products and simple wellness packages without making the page feel crowded."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {products.map((product, index) => (
            <FadeIn key={product.name} delay={index * 0.05} className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  loading="eager"
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-slate-950">{product.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Merchandised as clinic-backed essentials for everyday pet health.</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {packages.map(([title, copy], index) => (
            <FadeIn key={title} delay={index * 0.05} className="rounded-lg border border-teal-100 bg-teal-50 p-6">
              <Pill className="size-7 text-teal-700" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-bold text-slate-950">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{copy}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function RecoveryShowcase() {
  return (
    <section className="bg-sky-50 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">Recovery stories</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Before and after care that feels hopeful, not clinical.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            A gentle recovery section gives the clinic a place to show treatment journeys, grooming improvements, and wellness follow-ups after owner permission.
          </p>
        </FadeIn>
        <FadeIn delay={0.1} className="grid gap-4 sm:grid-cols-2">
          {[
            ["Before", "https://images.unsplash.com/photo-1583511655826-05700d52f4d9?auto=format&fit=crop&w=900&q=80", "Initial care visit"],
            ["After", "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?auto=format&fit=crop&w=900&q=80", "Follow-up wellness"],
          ].map(([label, image, alt]) => (
            <div key={label} className="overflow-hidden rounded-lg border border-white bg-white shadow-sm">
              <div className="relative aspect-[4/5]">
                <Image src={image} alt={alt} fill loading="eager" sizes="(min-width: 768px) 25vw, 100vw" className="object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-900 shadow-sm">
                  {label}
                </span>
              </div>
            </div>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}

function Reviews() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  return (
    <section id="reviews" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Testimonials"
          title="Review-led trust for local search visitors"
          copy="The mockup uses the existing review volume as the proof point, then frames testimonials around real owner concerns."
        />
        <FadeIn className="mt-12 rounded-lg border border-slate-200 bg-slate-950 p-8 text-white shadow-xl shadow-slate-900/15">
          <div className="mx-auto flex w-fit gap-1 text-orange-300" aria-label="Five star testimonial design">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="size-5 fill-current" aria-hidden="true" />
            ))}
          </div>
          <blockquote className="mx-auto mt-6 max-w-3xl text-2xl font-semibold leading-10">&quot;{current.quote}&quot;</blockquote>
          <p className="mt-6 text-sm font-bold text-orange-200">{current.name}</p>
          <p className="mt-1 text-sm text-slate-300">{current.detail}</p>
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setActive(index)}
                className={`h-2.5 rounded-full transition-all ${active === index ? "w-9 bg-orange-300" : "w-2.5 bg-white/30"}`}
                aria-label={`Show testimonial ${index + 1}`}
              />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-sky-50 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Answer the questions that usually delay a call.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            Short, practical answers make the clinic feel easier to approach and improve local search relevance.
          </p>
        </FadeIn>
        <FadeIn delay={0.1} className="space-y-3">
          {faqs.map(([question, answer], index) => (
            <div key={question} className="rounded-lg border border-white bg-white shadow-sm">
              <button
                type="button"
                onClick={() => setOpen(open === index ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                aria-expanded={open === index}
              >
                <span className="font-bold text-slate-950">{question}</span>
                <ChevronDown className={`size-5 shrink-0 text-teal-700 transition ${open === index ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {open === index && <p className="px-5 pb-5 text-sm leading-7 text-slate-600">{answer}</p>}
            </div>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}

function AppointmentCta() {
  return (
    <section className="bg-teal-700 py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-100">Appointment flow</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Make every search visit one tap away from care.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-teal-50">
            WhatsApp booking, direct call, and map directions keep the next action obvious on mobile and desktop.
          </p>
        </FadeIn>
        <FadeIn delay={0.1} className="flex flex-col gap-3 sm:flex-row">
          <a href={whatsappUrl} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-teal-800 transition hover:bg-orange-100">
            <MessageCircle className="size-4" aria-hidden="true" />
            Book Now
          </a>
          <a href={mapsUrl} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-6 text-sm font-bold text-white transition hover:bg-white/10">
            <MapPin className="size-4" aria-hidden="true" />
            Get Directions
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">Visit the clinic</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Pet Lover&apos;s Clinic & Pet Shop</h2>
          <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600">
            <p className="flex gap-3"><MapPin className="mt-1 size-5 shrink-0 text-orange-500" aria-hidden="true" /> C I T Road, Beliaghata, Kolkata - 700010, West Bengal</p>
            <p className="flex gap-3"><Phone className="mt-1 size-5 shrink-0 text-orange-500" aria-hidden="true" /> {phone}</p>
            <p className="flex gap-3"><Clock className="mt-1 size-5 shrink-0 text-orange-500" aria-hidden="true" /> Opens 10:00 AM</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`tel:${phone}`} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-slate-950 px-6 text-sm font-bold text-white transition hover:bg-teal-800">
              <Phone className="size-4" aria-hidden="true" />
              Call Clinic
            </a>
            <a href={whatsappUrl} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-slate-200 px-6 text-sm font-bold text-slate-800 transition hover:border-orange-300 hover:bg-orange-50">
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </FadeIn>
        <FadeIn delay={0.1} className="min-h-[420px] overflow-hidden rounded-lg border border-slate-200 bg-sky-50 shadow-sm">
          <a href={mapsUrl} target="_blank" rel="noreferrer" className="relative block h-full min-h-[420px]">
            <Image
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80"
              alt="Map inspired city grid placeholder for the clinic location in Kolkata"
              fill
              loading="eager"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover opacity-75"
            />
            <div className="absolute inset-0 bg-teal-950/30" />
            <div className="absolute inset-x-5 bottom-5 rounded-lg bg-white p-5 shadow-lg">
              <p className="text-sm font-bold text-slate-950">Google Maps placeholder</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Tap to open the clinic search on Google Maps.</p>
            </div>
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.1fr_0.9fr_0.9fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-lg bg-teal-600">
              <HeartPulse className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-bold">Pet Lover&apos;s Clinic & Pet Shop</p>
              <p className="text-sm text-slate-400">Premium client pitch mockup</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
            A modern veterinary clinic website concept built for trust, local SEO, appointment generation, and WhatsApp-first lead flow.
          </p>
        </div>
        <div>
          <p className="font-bold">Quick links</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            {navItems.map(([label, href]) => (
              <a key={label} href={href} className="hover:text-white">{label}</a>
            ))}
          </div>
        </div>
        <div>
          <p className="font-bold">Contact</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            <a href={`tel:${phone}`} className="hover:text-white">{phone}</a>
            <a href={mapsUrl} target="_blank" rel="noreferrer" className="hover:text-white">C I T Road, Beliaghata</a>
            <a href={whatsappUrl} className="hover:text-white">WhatsApp consultation</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-400">
        Website mockup by Pantechsoft. No backend connected.
      </div>
    </footer>
  );
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VeterinaryCare",
    name: "Pet Lover's Clinic & Pet Shop",
    telephone: `+91${phone}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "C I T Road, Beliaghata",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      postalCode: "700010",
      addressCountry: "IN",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.2",
      reviewCount: "596",
    },
    areaServed: "Beliaghata, Kolkata",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main>
        <Hero />
        <EmergencyCta />
        <Services />
        <About />
        <WhyChoose />
        <Team />
        <ShopAndPackages />
        <RecoveryShowcase />
        <Reviews />
        <FAQ />
        <AppointmentCta />
        <Contact />
      </main>
      <Footer />
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
        <a href={whatsappUrl} aria-label="Open WhatsApp consultation" className="grid size-14 place-items-center rounded-full bg-green-500 text-white shadow-xl shadow-green-900/25 transition hover:scale-105">
          <MessageCircle className="size-6" aria-hidden="true" />
        </a>
        <a href={`tel:${phone}`} aria-label="Call clinic" className="grid size-14 place-items-center rounded-full bg-orange-500 text-white shadow-xl shadow-orange-900/25 transition hover:scale-105">
          <Phone className="size-6" aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
