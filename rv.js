import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter as DialogF, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Bike,
  Car,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Star,
  Menu,
} from "lucide-react";

/**
 * EazyRental-Style Single Page
 * - Tailwind + shadcn/ui + lucide-react
 * - SEO meta tags + JSON-LD
 * - Responsive, mobile-first, with booking modal
 *
 * Replace BRAND_*, CONTACT_*, CITY_LIST, and VEHICLES with your own data.
 */

const BRAND_NAME = "YourBrand Rentals";
const BRAND_TAGLINE = "Ride easy. Pay less. Explore more.";
const CONTACT_PHONE = "+91 90000 00000"; // ← replace
const CONTACT_EMAIL = "hello@yourbrand.example"; // ← replace
const PRIMARY_CITY = "Jaipur"; // ← replace

const CITY_LIST = [
  "Jaipur",
  "Udaipur",
  "Jodhpur",
  "Kota",
  "Delhi",
  "Chandigarh",
];

const VEHICLE_TYPES = ["Scooter", "Motorbike", "Car"];

const VEHICLES = [
  {
    id: "activa-6g",
    title: "Honda Activa 6G",
    type: "Scooter",
    price: 499,
    unit: "/day",
    rating: 4.8,
    tags: ["Best for city", "Mileage 50+ kmpl"],
  },
  {
    id: "access-125",
    title: "Suzuki Access 125",
    type: "Scooter",
    price: 549,
    unit: "/day",
    rating: 4.7,
    tags: ["Comfy seat", "USB charging"],
  },
  {
    id: "re-350",
    title: "Royal Enfield Classic 350",
    type: "Motorbike",
    price: 999,
    unit: "/day",
    rating: 4.9,
    tags: ["Tour-ready", "Torque rich"],
  },
  {
    id: "yamaha-fz",
    title: "Yamaha FZ-S V3",
    type: "Motorbike",
    price: 899,
    unit: "/day",
    rating: 4.6,
    tags: ["Street style", "ABS"],
  },
  {
    id: "swift",
    title: "Maruti Swift (Petrol)",
    type: "Car",
    price: 2199,
    unit: "/day",
    rating: 4.7,
    tags: ["5 seater", "Airbags"],
  },
  {
    id: "baleno",
    title: "Nexa Baleno (Auto)",
    type: "Car",
    price: 2599,
    unit: "/day",
    rating: 4.8,
    tags: ["Automatic", "Great boot"],
  },
];

export default function App() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [filters, setFilters] = useState({ city: PRIMARY_CITY, type: "All" });
  const [query, setQuery] = useState({ pickup: "", dropoff: "" });
  const [booking, setBooking] = useState({ open: false, vehicle: null });

  const filtered = useMemo(() => {
    return VEHICLES.filter((v) => (filters.type === "All" ? true : v.type === filters.type));
  }, [filters]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white text-slate-900">
      <SEO />
      <Header onMenu={() => setMobileNavOpen(true)} />

      {/* Mobile nav */}
      <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
        <SheetContent side="left" className="w-72">
          <Nav className="mt-8 flex flex-col gap-4" onLink={() => setMobileNavOpen(false)} />
        </SheetContent>
      </Sheet>

      <Hero query={query} setQuery={setQuery} />

      <main className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Filters */}
        <section id="fleet" className="py-10 sm:py-14">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Choose your ride</h2>
              <p className="text-slate-600">Top-rated scooters, bikes, and cars for every plan.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Select
                value={filters.city}
                onValueChange={(val) => setFilters((f) => ({ ...f, city: val }))}
              >
                <SelectTrigger className="w-56">
                  <SelectValue placeholder="Select city" />
                </SelectTrigger>
                <SelectContent>
                  {CITY_LIST.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Tabs
                value={filters.type}
                onValueChange={(val) => setFilters((f) => ({ ...f, type: val }))}
                className="w-full sm:w-auto"
              >
                <TabsList className="grid w-full grid-cols-4 sm:w-[420px]">
                  <TabsTrigger value="All">All</TabsTrigger>
                  <TabsTrigger value="Scooter">Scooters</TabsTrigger>
                  <TabsTrigger value="Motorbike">Bikes</TabsTrigger>
                  <TabsTrigger value="Car">Cars</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((v) => (
              <Card key={v.id} className="group overflow-hidden">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{v.type}</Badge>
                    <div className="flex items-center gap-1 text-yellow-600">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm font-medium">{v.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="mt-2 flex items-center gap-2 text-xl">
                    {v.type === "Car" ? (
                      <Car className="h-5 w-5" />
                    ) : v.type === "Motorbike" ? (
                      <Bike className="h-5 w-5" />
                    ) : (
                      <Bike className="h-5 w-5" />
                    )}
                    {v.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="aspect-[16/9] rounded-xl bg-gradient-to-br from-slate-200 to-slate-100 transition group-hover:scale-[1.02]"></div>
                  <div className="flex flex-wrap gap-2">
                    {v.tags.map((t) => (
                      <Badge key={t} variant="outline" className="font-normal">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex items-center justify-between">
                  <div>
                    <div className="text-lg font-semibold">₹{v.price}</div>
                    <div className="text-xs text-slate-600">{v.unit} · Unlimited km*</div>
                  </div>
                  <Button onClick={() => setBooking({ open: true, vehicle: v })}>Book now</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        <HowItWorks />
        <WhyUs />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>

      <Footer />

      {/* Booking Dialog */}
      <Dialog open={booking.open} onOpenChange={(o) => setBooking((b) => ({ ...b, open: o }))}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Finish your booking</DialogTitle>
            <DialogDescription>
              We’ll confirm availability over phone or WhatsApp within minutes.
            </DialogDescription>
          </DialogHeader>
          <form
            className="grid gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Demo only. Plug into your CRM, Google Sheet, or backend API.");
              setBooking({ open: false, vehicle: null });
            }}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Input required placeholder="Full name" />
              <Input required placeholder="Phone (WhatsApp)" />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Input type="date" required placeholder="Pickup date" />
              <Input type="date" required placeholder="Dropoff date" />
            </div>
            <Input placeholder="Pickup location (landmark)" />
            <div className="flex items-center justify-between">
              <div className="text-sm text-slate-600">
                Vehicle: <span className="font-medium">{booking.vehicle?.title}</span>
              </div>
              <Button type="submit">Request confirmation</Button>
            </div>
          </form>
          <DialogF>
            <p className="text-xs text-slate-500">
              *Rates may vary by day & season. A valid DL and refundable security deposit apply.
            </p>
          </DialogF>
        </DialogContent>
      </Dialog>

      {/* Sticky Mobile CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60 sm:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="text-sm">
            <div className="font-semibold">Ready to ride?</div>
            <div className="text-slate-600">Instant confirmation · Easy refunds</div>
          </div>
          <Button onClick={() => setBooking({ open: true, vehicle: VEHICLES[0] })}>Book now</Button>
        </div>
      </div>
    </div>
  );
}

function SEO() {
  const orgJson = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND_NAME,
    url: 'https://yourbrand.example',
    contactPoint: [{ '@type': 'ContactPoint', telephone: CONTACT_PHONE, contactType: 'customer service' }],
    areaServed: CITY_LIST,
  };

  const faqJson = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What do I need to rent?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A valid driving license, original ID, and a refundable security deposit at pickup. Helmets provided for two-wheelers.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do payments work?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Pay online to confirm your booking. Daily pricing varies by weekday/weekend and season. Flexible cancellations available.',
        },
      },
    ],
  };

  return (
    <>
      <head>
        <title>{`${BRAND_NAME} — ${BRAND_TAGLINE}`}</title>
        <meta
          name="description"
          content={`${BRAND_NAME} offers scooters, motorbikes, and cars on rent in ${PRIMARY_CITY}. Hourly, daily & monthly plans. Doorstep delivery available.`}
        />
        <link rel="canonical" href="https://yourbrand.example" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJson) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      </head>
    </>
  );
}

function Header({ onMenu }) {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:py-4">
        <div className="flex items-center gap-3">
          <button className="sm:hidden" onClick={onMenu} aria-label="Open menu">
            <Menu className="h-6 w-6" />
          </button>
          <a href="#home" className="flex items-center gap-2 font-semibold">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900 text-white">YR</span>
            <span>{BRAND_NAME}</span>
          </a>
        </div>
        <Nav className="hidden sm:flex sm:items-center sm:gap-6" />
        <div className="hidden items-center gap-3 sm:flex">
          <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 text-sm font-medium">
            <Phone className="h-4 w-4" /> {CONTACT_PHONE}
          </a>
          <Button asChild>
            <a href="#fleet">Check availability</a>
          </Button>
        </div>
      </div>
    </header>
  );
}

function Nav({ className = "", onLink = () => {} }) {
  const items = [
    { href: "#fleet", label: "Fleet" },
    { href: "#how", label: "How it works" },
    { href: "#why", label: "Why us" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <nav className={className}>
      {items.map((i) => (
        <a key={i.href} href={i.href} className="text-sm font-medium text-slate-700 hover:text-slate-900" onClick={onLink}>
          {i.label}
        </a>
      ))}
    </nav>
  );
}

function Hero({ query, setQuery }) {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_600px_at_50%_-10%,rgba(59,130,246,0.15),transparent)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-12 pt-10 sm:grid-cols-2 sm:pb-16 sm:pt-16">
        <div>
          <Badge className="mb-3" variant="secondary">
            New: same-day doorstep delivery in select areas
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            {BRAND_TAGLINE}
          </h1>
          <p className="mt-3 max-w-xl text-base text-slate-700 sm:text-lg">
            Rent scooters, motorbikes, and cars in {PRIMARY_CITY} & beyond. Zero paperwork, instant confirmation, and full support.
          </p>
          <ul className="mt-4 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
            <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Verified vehicles & helmets</li>
            <li className="flex items-center gap-2"><Calendar className="h-4 w-4" /> Hourly · Daily · Monthly plans</li>
            <li className="flex items-center gap-2"><Clock className="h-4 w-4" /> 24×7 roadside assistance</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Pickup near metro/railway</li>
          </ul>
        </div>
        <div>
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Search availability</CardTitle>
              
            </CardHeader>
            <CardContent className="grid gap-3">
              <Select onValueChange={(v) => setQuery((q) => ({ ...q, city: v }))}>
                <SelectTrigger>
                  <SelectValue placeholder={`Select city (e.g., ${PRIMARY_CITY})`} />
                </SelectTrigger>
                <SelectContent>
                  {CITY_LIST.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Input type="date" value={query.pickup} onChange={(e) => setQuery((q) => ({ ...q, pickup: e.target.value }))} />
                <Input type="date" value={query.dropoff} onChange={(e) => setQuery((q) => ({ ...q, dropoff: e.target.value }))} />
              </div>
              <Select onValueChange={(v) => setQuery((q) => ({ ...q, type: v }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Vehicle type" />
                </SelectTrigger>
                <SelectContent>
                  {VEHICLE_TYPES.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
            <CardFooter className="flex items-center justify-between">
              <div className="text-xs text-slate-600">Free cancellations · No hidden fees</div>
              <Button onClick={() => {
                const details = JSON.stringify(query, null, 2);
                alert(`Demo search sent to backend:\n${details}`);
              }}>Find vehicles</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { icon: <MapPin className="h-5 w-5" />, title: "Browse & pick", desc: "Choose a scooter, bike or car that fits your plan." },
    { icon: <Calendar className="h-5 w-5" />, title: "Schedule", desc: "Select dates/times. We verify availability instantly." },
    { icon: <ShieldCheck className="h-5 w-5" />, title: "Verify", desc: "Share DL & ID. Pay online to confirm reservation." },
    { icon: <Clock className="h-5 w-5" />, title: "Ride", desc: "Pickup on time or opt for doorstep delivery." },
  ];
  return (
    <section id="how" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">How it works</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <Card key={s.title}>
              <CardHeader className="pb-2">
                <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
                  {s.icon}
                </div>
                <CardTitle className="text-lg">{s.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-600">{s.desc}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const points = [
    { title: "Transparent pricing", desc: "All-inclusive rates with clear taxes and deposits." },
    { title: "Top condition fleet", desc: "Regularly serviced vehicles with safety checks." },
    { title: "Flexible plans", desc: "Hourly, daily and monthly packages to suit trips." },
    { title: "Support that cares", desc: "On-trip assistance and easy swaps if needed." },
  ];
  return (
    <section id="why" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-2">
          <div>
            <h2 className="mb-3 text-2xl font-bold tracking-tight sm:text-3xl">Why riders choose {BRAND_NAME}</h2>
            <p className="mb-6 text-slate-700">
              We keep it simple: clean vehicles, honest pricing, and help when you need it. That’s the promise.
            </p>
            <ul className="grid gap-3">
              {points.map((p) => (
                <li key={p.title} className="flex items-start gap-3 text-sm">
                  <ShieldCheck className="mt-0.5 h-5 w-5 text-slate-900" />
                  <div>
                    <div className="font-medium">{p.title}</div>
                    <div className="text-slate-600">{p.desc}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-slate-200 to-slate-100"></div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    { name: "Aarav S.", text: "Super quick pickup near the station. Bike was spotless and peppy!", rating: 5 },
    { name: "Neha G.", text: "Transparent pricing and helpful staff. Door delivery saved my time.", rating: 5 },
    { name: "Rohit K.", text: "Booked Swift for a weekend trip—zero hassles, great mileage.", rating: 5 },
  ];
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">Riders love us</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {items.map((t) => (
            <Card key={t.name}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    5.0
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">“{t.text}”</CardContent>
              <CardFooter className="text-xs text-slate-500">— {t.name}</CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    {
      q: "What documents are required?",
      a: "Valid driving license, original ID proof, and a refundable security deposit at pickup.",
    },
    {
      q: "Is fuel included?",
      a: "Fuel is on actuals. Return with a similar level to avoid charges.",
    },
    {
      q: "How are prices calculated?",
      a: "Pricing is based on vehicle type and duration. Weekday, weekend and peak-season rates may differ.",
    },
    {
      q: "What is the cancellation policy?",
      a: "Full refund if cancelled 24h before start time. Within 24h, partial refund applies.",
    },
  ];
  return (
    <section id="faq" className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">Frequently asked questions</h2>
        <Accordion type="single" collapsible className="w-full">
          {items.map((it, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`}>
              <AccordionTrigger>{it.q}</AccordionTrigger>
              <AccordionContent className="text-sm text-slate-700">{it.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contact" className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl rounded-2xl bg-slate-900 px-6 py-10 text-white sm:px-10">
        <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <h3 className="text-2xl font-semibold">Got questions? Talk to us.</h3>
            <p className="mt-2 text-slate-200">We’ll help you choose the perfect ride for your plan.</p>
            <div className="mt-4 flex flex-col gap-2 text-sm">
              <a className="inline-flex items-center gap-2" href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}>
                <Phone className="h-4 w-4" /> {CONTACT_PHONE}
              </a>
              <a className="inline-flex items-center gap-2" href={`mailto:${CONTACT_EMAIL}`}>
                <Mail className="h-4 w-4" /> {CONTACT_EMAIL}
              </a>
            </div>
          </div>
          <div className="flex items-center justify-end">
            <Button size="lg">WhatsApp us</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-10 sm:grid-cols-4">
        <div>
          <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">YR</div>
          <div className="text-sm text-slate-600">
            © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
          </div>
        </div>
        <div>
          <div className="mb-2 font-semibold">Company</div>
          <ul className="space-y-2 text-sm">
            <li><a href="#how" className="hover:underline">How it works</a></li>
            <li><a href="#why" className="hover:underline">Why us</a></li>
            <li><a href="#fleet" className="hover:underline">Fleet</a></li>
          </ul>
        </div>
        <div>
          <div className="mb-2 font-semibold">Support</div>
          <ul className="space-y-2 text-sm">
            <li><a href="#faq" className="hover:underline">FAQ</a></li>
            <li><a href="#" className="hover:underline">Rental Agreement</a></li>
            <li><a href="#" className="hover:underline">Terms & Privacy</a></li>
          </ul>
        </div>
        <div>
          <div className="mb-2 font-semibold">Contact</div>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {PRIMARY_CITY}, India</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> {CONTACT_PHONE}</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> {CONTACT_EMAIL}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
