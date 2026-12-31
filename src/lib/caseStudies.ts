type Shot = { src: string; width: number; height: number; alt: string; caption: string };

export type CaseStudy = {
  slug: string;
  name: string;
  /** Page title, without the brand suffix. */
  title: string;
  tag: string;
  description: string;
  heading: string;
  intro: string;
  link: { href: string; label: string };
  facts: { label: string; value: string }[];
  problem: string[];
  built: { title: string; body: string }[];
  shots: Shot[];
  today: string[];
  reuse: { heading: string; body: string };
  related: { href: string; label: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "hilux-limo",
    name: "HiLux Limo",
    title: "HiLux Limo Case Study: Limo Booking Platform",
    tag: "Web platform · New York City",
    description:
      "How AiveroTech built online booking, Stripe payments, a driver app and an admin dashboard for HiLux Limo, a chauffeur service in New York City.",
    heading: "One platform to book, drive and run a NYC limo service",
    intro:
      "HiLux Limo is a chauffeur service in New York City. We built the platform behind it, for its customers, its drivers and the people running it.",
    link: { href: "https://www.nychiluxlimo.com", label: "Visit nychiluxlimo.com" },
    facts: [
      { label: "Client", value: "HiLux Limo, by Trupasko Services LLC" },
      { label: "What we built", value: "Booking site, driver app, admin dashboard" },
      { label: "Built with", value: "Next.js and Stripe" },
    ],
    problem: [
      "A single limo ride has a lot of moving parts: the addresses, any stops, passengers, luggage, child seats, a return trip, the payment and the driver.",
      "The platform had to collect all of that in one go, then give the customer, the driver and the office their own view of the same ride.",
    ],
    built: [
      { title: "Online booking", body: "Customers choose a service, enter addresses, add up to six stops, and set passengers, luggage and car seats. A return ride goes on the same bill." },
      { title: "Route preview", body: "As soon as both addresses are in, the page draws the route and shows the distance and estimated time." },
      { title: "Online payment", body: "Customers pay by card through Stripe and can use promo codes." },
      { title: "Driver app", body: "Drivers sign up with a one-time code, see the trips assigned to them, update each trip's status and check their earnings." },
      { title: "Admin dashboard", body: "The office manages reservations, vehicles, promo codes and driver payouts in one place." },
    ],
    shots: [
      { src: "/case-studies/hilux-limo-home.jpg", width: 1280, height: 800, alt: "HiLux Limo homepage with a Quick Book form beside the headline", caption: "The homepage puts the booking form first." },
      { src: "/case-studies/hilux-limo-booking.jpg", width: 1264, height: 790, alt: "HiLux Limo booking page with a map route from Times Square to JFK Airport", caption: "The booking page, with a sample trip from Times Square to JFK." },
      { src: "/case-studies/hilux-limo-route.jpg", width: 1145, height: 379, alt: "Booking options for car seats and round trip beside the route's distance and estimated time", caption: "Car seats, round trip, distance and time, before the customer picks a vehicle." },
    ],
    today: [
      "The booking site is live at nychiluxlimo.com.",
      "It handles point-to-point, airport and hourly rides, plus special requests.",
      "Customers, drivers and the office each have their own side of the platform.",
    ],
    reuse: {
      heading: "Need something like this?",
      body: "We can build the same kind of system for another limo, taxi, rental or delivery business. The booking steps, payments, driver view and dashboard follow the same pattern, and we fit them to your prices, vehicles and rules.",
    },
    related: { href: "/ai-booking-for-limo-companies", label: "Booking and AI for limo companies" },
  },
  {
    slug: "dentelo",
    name: "Dentelo",
    title: "Dentelo Case Study: AI Receptionist for Dentists",
    tag: "Our own product · AI voice",
    description:
      "How we built Dentelo, an AI receptionist that answers dental clinics' calls in English and Spanish, books appointments and passes on messages.",
    heading: "An AI receptionist that answers the phone for dental clinics",
    intro:
      "Dentelo is our own product. It answers patient calls day and night, books appointments and hands anything sensitive to the clinic's team.",
    link: { href: "https://dentelo.ai", label: "Visit dentelo.ai" },
    facts: [
      { label: "Project", value: "Our own product" },
      { label: "What we built", value: "AI for calls, texts and web chat" },
      { label: "Works with", value: "Open Dental, or its own schedule" },
    ],
    problem: [
      "A dental front desk can't always pick up. The team is with a patient, on another call or closed for the day, and the caller may simply try the next clinic.",
      "Voicemail takes a message but can't book. We wanted something that could finish the job while the patient is still on the line.",
    ],
    built: [
      { title: "A voice that holds a conversation", body: "It speaks English and Spanish, and can switch language in the middle of a call. It tells callers that it is an AI." },
      { title: "Booking during the call", body: "With Open Dental, it checks live availability and writes the appointment into the clinic's schedule." },
      { title: "An option for every clinic", body: "Clinics with no software get a built-in schedule. With any other system, Dentelo sends the team the caller's details so they can book." },
      { title: "Texts and web chat", body: "It sends confirmations and reminders, texts back missed calls and answers questions on the clinic's website." },
      { title: "Handover to people", body: "Patient care, upset callers and disputes about cost stay with the clinic's staff." },
    ],
    shots: [
      { src: "/case-studies/dentelo-home.jpg", width: 1280, height: 800, alt: "Dentelo homepage showing an example appointment booked by the AI receptionist", caption: "The Dentelo homepage. The names and appointments are examples, not real patients." },
      { src: "/case-studies/dentelo-call.jpg", width: 1264, height: 790, alt: "Dentelo audio player with English and Spanish sample calls", caption: "Sample calls you can play on dentelo.ai. The AI is real; the caller is a test voice." },
    ],
    today: [
      "Dentelo is online at dentelo.ai, with sample calls in English and Spanish.",
      "Direct booking works with Open Dental and with Dentelo's own schedule.",
      "Direct booking for Dentrix and Eaglesoft is still to come. Until then, those clinics get messages to book from.",
    ],
    reuse: {
      heading: "Want calls answered in your business?",
      body: "We can build the same kind of AI receptionist for other businesses that live on phone calls. It learns your services and rules, and connects to your calendar if your software allows it.",
    },
    related: { href: "/ai-phone-receptionist", label: "AI phone receptionists" },
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
