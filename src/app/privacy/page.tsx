import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How AiveroTech collects, uses and protects the information you share through aiverotech.com.",
  alternates: { canonical: "/privacy" },
};

const sections: LegalSection[] = [
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>We only collect what you choose to send us:</p>
        <ul>
          <li>
            <strong>Contact form.</strong> Your name, your email address and the message you write.
          </li>
          <li>
            <strong>Call booking.</strong> Your name, your email address, the time you pick, your
            time zone and any notes you add.
          </li>
          <li>
            <strong>Emails and calls.</strong> Anything you share with us when we talk about a
            project.
          </li>
        </ul>
        <p>
          We do not ask for payment details on this website, and we do not use advertising or
          tracking cookies.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    body: (
      <>
        <p>We use your information to:</p>
        <ul>
          <li>Reply to your message and talk about your project.</li>
          <li>Send you a proposal or follow up on one you asked for.</li>
          <li>Keep a record of our conversation so we don&apos;t ask you the same thing twice.</li>
        </ul>
        <p>
          We don&apos;t sell your information, and we don&apos;t add you to a mailing list without
          asking.
        </p>
      </>
    ),
  },
  {
    id: "services-we-use",
    title: "Services that help us run the site",
    body: (
      <>
        <p>A few trusted providers handle data for us, only to make the site work:</p>
        <ul>
          <li>
            <strong>Vercel</strong> hosts this website. Like any web host, it keeps standard
            server logs, such as your IP address and browser type, for security and reliability.
          </li>
          <li>
            <strong>Resend</strong> delivers contact form messages to our inbox.
          </li>
          <li>
            <strong>Cal.com</strong> runs the calendar on our booking page. It stores your booking
            details, sends the confirmation email and adds the call to our calendar. It may set
            its own cookies to make booking work.
          </li>
          <li>
            <strong>Google</strong> stores those messages in Gmail and booked calls in our calendar.
          </li>
        </ul>
        <p>
          These providers may process data outside your country, including in the United States.
          Each one has its own privacy policy.
        </p>
      </>
    ),
  },
  {
    id: "client-data",
    title: "Data in client projects",
    body: (
      <p>
        When we build an AI agent or automation for you, we may need access to tools like your CRM,
        calendar or inbox. We use that access only to build, test and support the work you asked
        for, we give it back or remove it when the project ends, and we agree any extra terms with
        you in writing before we start.
      </p>
    ),
  },
  {
    id: "keeping-it",
    title: "How long we keep it",
    body: (
      <p>
        We keep contact messages for as long as we need them to talk with you, and for a reasonable
        time after for our records. If you ask us to delete your information, we will, unless we
        have to keep something by law.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your choices and rights",
    body: (
      <>
        <p>You can ask us at any time to:</p>
        <ul>
          <li>Tell you what information we hold about you.</li>
          <li>Correct it.</li>
          <li>Delete it.</li>
        </ul>
        <p>Just send the request through our contact form and we&apos;ll handle it promptly.</p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        This site uses HTTPS, and we limit who can see your messages. No method of sending or
        storing data online is perfectly secure, but we take reasonable steps to protect it.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        Our services are for businesses. We don&apos;t knowingly collect information from anyone
        under 16.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        If we change how we handle your information, we&apos;ll update this page and the date at
        the top.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 22, 2026"
      intro={
        <p>
          AiveroTech is a software and AI studio. This page explains, in plain words, what
          information we collect when you use aiverotech.com or contact us, and what we do with it.
        </p>
      }
      sections={sections}
    />
  );
}
