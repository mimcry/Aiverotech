export type Solution = {
  slug: string;
  /** Short name for links and breadcrumbs. */
  name: string;
  /** Page title, without the brand suffix. */
  title: string;
  description: string;
  heading: string;
  intro: string;
  featuresHeading: string;
  features: { title: string; body: string }[];
  stepsHeading: string;
  steps: { title: string; body: string }[];
  example?: { heading: string; body: string; link: { href: string; label: string } };
  faqs: { q: string; a: string }[];
  related: string[];
};

const hiluxLink = { href: "https://www.nychiluxlimo.com", label: "Visit nychiluxlimo.com" };
const lifeScienceLink = {
  href: "https://www.lifescienceaiagents.com/",
  label: "Visit lifescienceaiagents.com",
};

export const solutions: Solution[] = [
  {
    slug: "ai-chatbots",
    name: "AI Chatbots & Agents",
    title: "AI Chatbots & AI Agents for Business",
    description:
      "AiveroTech builds AI chatbots and agents that answer customers, take bookings and capture leads on your website and messaging apps, day and night.",
    heading: "AI chatbots that answer, book and follow up",
    intro:
      "We build AI chatbots and agents trained on your own services, prices and policies. They answer customers in plain language, and they can also act: check a calendar, book a slot, save a lead or pass the conversation to your team.",
    featuresHeading: "What your chatbot can do",
    features: [
      { title: "Answer common questions", body: "Opening hours, services, prices and policies, answered from the information you approve." },
      { title: "Take bookings", body: "It finds a free slot in your calendar, books it and sends a confirmation." },
      { title: "Capture leads", body: "It asks for the details you need and saves each lead to your CRM or a sheet." },
      { title: "Hand over to a person", body: "When a question is sensitive or unusual, it passes the chat to your team." },
    ],
    stepsHeading: "How we build it",
    steps: [
      { title: "Pick one job", body: "We start with one clear task, such as booking appointments or answering product questions." },
      { title: "Teach it your business", body: "You share your FAQs, prices and policies. We turn them into the chatbot's knowledge." },
      { title: "Connect and test", body: "We link your calendar and CRM, then test it with real and awkward questions." },
      { title: "Launch and tune", body: "It goes live, and we review conversations and improve the answers." },
    ],
    faqs: [
      { q: "What is the difference between a chatbot and an AI agent?", a: "A chatbot answers questions. An AI agent can also take action, such as checking your calendar, making a booking or updating a record. Many projects start as a chatbot and grow into an agent." },
      { q: "Will it make up answers?", a: "Any AI can get something wrong, so we limit it to information you approve, test it before launch and tell it to hand over to a person when it isn't sure." },
      { q: "Where can the chatbot run?", a: "On your website and on messaging channels your customers already use, such as WhatsApp or Messenger, through your business account." },
      { q: "How much does an AI chatbot cost?", a: "It depends on the job. A question-and-answer bot is a small project, and one that books and updates your CRM is bigger. You get a clear scope and quote after a free call." },
    ],
    related: ["ai-phone-receptionist", "n8n-automation", "ai-receptionist-for-clinics"],
  },
  {
    slug: "ai-phone-receptionist",
    name: "AI Phone Receptionists",
    title: "AI Phone Receptionist for Small Business",
    description:
      "An AI phone receptionist from AiveroTech answers your calls day and night, replies to questions, books meetings and sends your team a summary.",
    heading: "An AI receptionist that picks up every call",
    intro:
      "When your team is busy or closed, calls go unanswered. We build AI phone receptionists that pick up in a natural voice, answer common questions, take details, book meetings and send your team a short summary of each call.",
    featuresHeading: "What happens on a call",
    features: [
      { title: "It answers day and night", body: "Evenings, weekends and busy hours are covered, without a caller waiting on hold." },
      { title: "It knows your business", body: "Services, hours, location and prices come from the information you give it." },
      { title: "It books the meeting", body: "It checks your calendar, offers free times and confirms the one the caller picks." },
      { title: "It reports back", body: "Your team gets a summary with the caller's name, number and what they need." },
    ],
    stepsHeading: "How we set it up",
    steps: [
      { title: "Listen to your calls", body: "We learn why people call and what a good answer sounds like." },
      { title: "Write the conversation", body: "You approve the greeting, the answers and when a call must go to a person." },
      { title: "Connect phone and calendar", body: "We link your phone line, calendar and the place where summaries should land." },
      { title: "Test, then go live", body: "We make test calls, fix weak spots and switch it on when you're happy." },
    ],
    example: {
      heading: "Built for Life Science AI",
      body: "We built an AI phone receptionist for Life Science AI. It answers callers in a friendly voice, explains how the service works, books a call with the team and sends a summary afterwards.",
      link: lifeScienceLink,
    },
    faqs: [
      { q: "Can I keep my current phone number?", a: "Usually, yes. Most phone providers let you forward calls to the AI, either all of them or only the ones you miss. We check this with you before building." },
      { q: "Will callers know they are talking to an AI?", a: "We recommend saying so in the greeting. Callers tend to accept it, and some places have rules about automated calls and recording." },
      { q: "What if the caller needs a real person?", a: "You decide the rules. The AI can transfer the call, or take a message and alert your team straight away." },
      { q: "Does it replace my receptionist?", a: "It doesn't have to. Many businesses use it only after hours or when the line is busy, so their team can focus on the people in front of them." },
    ],
    related: ["ai-receptionist-for-clinics", "ai-booking-for-limo-companies", "ai-chatbots"],
  },
  {
    slug: "n8n-automation",
    name: "n8n Automation",
    title: "n8n Automation Services",
    description:
      "AiveroTech builds n8n workflow automations that connect your CRM, email, sheets and payments, and adds AI where a step needs reading or judgement.",
    heading: "n8n automation for the work you repeat every day",
    intro:
      "We connect the apps you already use with n8n, so data moves between them without copy and paste. Where a step needs someone to read or decide, we add AI to do it.",
    featuresHeading: "Workflows we build",
    features: [
      { title: "Lead follow-up", body: "A form comes in, AI scores it, the contact is saved and a personal reply goes out." },
      { title: "Project tracking", body: "Each morning, AI reads your task list, spots delays and sends the team a status report." },
      { title: "Booking and reminders", body: "Requests are checked against your calendar, confirmed and followed by a reminder." },
      { title: "Data between apps", body: "Orders, payments and contacts stay in step across your CRM, sheets and email." },
    ],
    stepsHeading: "How a workflow gets built",
    steps: [
      { title: "Map the manual steps", body: "We write down what your team does today and which apps are involved." },
      { title: "Choose the trigger", body: "A new form, email, payment or time of day starts the workflow." },
      { title: "Build and test in n8n", body: "We connect the apps, add AI where needed and test on sample data." },
      { title: "Add alerts and hand over", body: "You get a warning if a run fails, plus access and a walkthrough." },
    ],
    faqs: [
      { q: "What is n8n?", a: "n8n is a workflow automation tool. It connects apps with simple rules: when one thing happens, do the next. It works with common business apps and with any service that has an API." },
      { q: "Why n8n instead of Zapier or Make?", a: "n8n can run on your own server, handles complex workflows well and lets us add custom code. If you already use Zapier or Make and it suits you, we'll say so." },
      { q: "Who owns the workflows?", a: "Your project agreement sets that out in writing before we start. You get full access either way, and we show your team how the workflows run and how to change them." },
      { q: "What happens if a workflow fails?", a: "Your team gets an alert, and each run is logged, so you can see what happened and run it again." },
    ],
    related: ["ai-chatbots", "web-mobile-apps", "ai-booking-for-limo-companies"],
  },
  {
    slug: "web-mobile-apps",
    name: "Web & Mobile Apps",
    title: "Website & Mobile App Development with AI",
    description:
      "AiveroTech builds Next.js websites and React Native mobile apps with bookings, payments, dashboards and AI built in from the start.",
    heading: "Websites and apps with AI built in",
    intro:
      "We build modern websites with Next.js and mobile apps with React Native. Bookings, payments, dashboards and AI are planned from the first day instead of being bolted on later.",
    featuresHeading: "What we build",
    features: [
      { title: "Business websites", body: "Fast pages that work on phones, explain what you do and turn visitors into enquiries." },
      { title: "Booking and payments", body: "Customers choose a time or service and pay online, for example with Stripe." },
      { title: "Mobile apps", body: "One React Native codebase for iPhone and Android, for customers or your own staff." },
      { title: "Admin dashboards", body: "One place to manage bookings, customers, staff and payments." },
    ],
    stepsHeading: "How a project runs",
    steps: [
      { title: "Agree the scope", body: "We list what the first version must do and send you a clear quote." },
      { title: "Design the screens", body: "You see and approve the main screens before we build them." },
      { title: "Build with demos", body: "We build in stages, and you try working versions along the way." },
      { title: "Launch and support", body: "We put it live, hand over access and stay on hand for changes." },
    ],
    example: {
      heading: "Built for HiLux Limo, New York City",
      body: "We built the booking and dispatch platform for a chauffeur service in New York City. Customers book and pay online, drivers get jobs in their own app, and the owner runs everything from one dashboard.",
      link: hiluxLink,
    },
    faqs: [
      { q: "Can you improve my existing website?", a: "Often, yes. We look at what you have first, then recommend fixing it or rebuilding it, whichever makes more sense for you." },
      { q: "Can you add AI to a website I already have?", a: "Yes. A chatbot, booking agent or lead automation can usually be added to an existing site without rebuilding it." },
      { q: "Do you work with clients outside Nepal?", a: "Yes. We work remotely with businesses in the US, Nepal and worldwide, with calls and demos online." },
      { q: "Do I own the code?", a: "You get full access to everything we build, and we agree ownership in writing before the work starts." },
    ],
    related: ["ai-booking-for-limo-companies", "ai-chatbots", "n8n-automation"],
  },
  {
    slug: "ai-booking-for-limo-companies",
    name: "Limo Companies",
    title: "Limo Booking Software & AI for Limo Companies",
    description:
      "Online booking, driver apps, dispatch dashboards and AI booking agents for limo and chauffeur companies, from the team behind HiLux Limo's platform.",
    heading: "Online booking and AI for limo companies",
    intro:
      "Ride requests arrive at all hours, and a slow reply sends the customer to the next company. We build booking platforms for limo and chauffeur services, and AI agents that can answer and book while you're driving or asleep.",
    featuresHeading: "What we can build for your fleet",
    features: [
      { title: "Online booking", body: "Customers enter pickup, drop-off, date and vehicle, then pay by card." },
      { title: "Driver app", body: "Drivers sign in, see their trips and update the status of each ride." },
      { title: "Dispatch dashboard", body: "Reservations, drivers, vehicles and payouts in one place for the owner." },
      { title: "AI booking agent", body: "It answers calls or messages, collects trip details and passes the booking to dispatch." },
    ],
    stepsHeading: "How we get you there",
    steps: [
      { title: "Map your rides", body: "Airport, hourly, point to point: we learn how you price and assign each type." },
      { title: "Start with the gap", body: "If you have no online booking, we begin there. If you do, we may only add the AI." },
      { title: "Test with real trips", body: "Your team tries it with sample rides, including late changes and cancellations." },
      { title: "Go live and improve", body: "We launch, watch how bookings flow and add what your drivers and dispatchers ask for." },
    ],
    example: {
      heading: "We built the platform for HiLux Limo",
      body: "HiLux Limo is a chauffeur service in New York City. We built its online booking, Stripe payments, a driver app with OTP sign-in and the admin dashboard that runs the whole operation.",
      link: hiluxLink,
    },
    faqs: [
      { q: "Can the AI quote a price for a ride?", a: "Yes, if you have clear rules such as flat airport rates or hourly prices. For unusual trips, it can collect the details and let you send the quote." },
      { q: "Can it handle airport transfers?", a: "Yes. The booking can ask for the airport, airline and flight number, so your dispatcher has what they need." },
      { q: "I already use dispatch software. Can you connect to it?", a: "If it has an API or can send and receive emails, usually yes. We check that before you commit to anything." },
      { q: "Do you only work with companies in New York?", a: "No. HiLux Limo is in New York City, but we work remotely with limo and car services anywhere." },
    ],
    related: ["ai-phone-receptionist", "web-mobile-apps", "n8n-automation"],
  },
  {
    slug: "ai-receptionist-for-clinics",
    name: "Clinics",
    title: "AI Receptionist for Clinics",
    description:
      "An AI receptionist for medical, dental and wellness clinics that answers calls, books appointments and passes medical questions to your staff.",
    heading: "An AI receptionist for busy clinics",
    intro:
      "Front desks juggle patients in the room and patients on the phone. An AI receptionist takes the routine calls: opening hours, directions, new appointments and changes. Your staff keep the conversations that need a person.",
    featuresHeading: "What it can take off your front desk",
    features: [
      { title: "Routine questions", body: "Hours, location, parking, services and how to prepare for a visit." },
      { title: "Appointments", body: "It offers free times, books the visit and handles changes and cancellations." },
      { title: "Reminders", body: "Patients get a message before the visit, which helps reduce missed appointments." },
      { title: "After-hours calls", body: "It answers when you're closed and leaves your team a summary for the morning." },
    ],
    stepsHeading: "How we set it up safely",
    steps: [
      { title: "Agree the limits", body: "It handles admin only. It doesn't give medical advice, and you approve every rule." },
      { title: "Plan the handover", body: "Urgent or medical calls go to your staff, or to the emergency instructions you choose." },
      { title: "Connect the calendar", body: "We link the booking system you use, if it allows outside connections." },
      { title: "Test before patients call", body: "Your team makes test calls first, and we start with after-hours if you prefer." },
    ],
    faqs: [
      { q: "Does the AI give medical advice?", a: "No. It's set up for admin tasks such as bookings and directions. Medical questions go to your staff." },
      { q: "Is it HIPAA compliant?", a: "That depends on the whole setup: the phone and AI providers, their agreements with you and what information is stored. If you're a US clinic, tell us on the first call so we can work out the requirements with you before anything is built." },
      { q: "Will it work with our booking system?", a: "If your system has an API or a calendar we can connect to, usually yes. If not, the AI can collect requests for your staff to confirm." },
      { q: "Can we use it only after hours?", a: "Yes. Many teams start with evenings and weekends, then extend it once they trust it." },
    ],
    related: ["ai-phone-receptionist", "ai-chatbots", "n8n-automation"],
  },
];

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}
