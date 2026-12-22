import Link from "next/link";
import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms for using aiverotech.com and working with AiveroTech.",
  alternates: { canonical: "/terms" },
};

const sections: LegalSection[] = [
  {
    id: "using-the-site",
    title: "Using this website",
    body: (
      <p>
        You&apos;re welcome to browse aiverotech.com and contact us. Please don&apos;t misuse it,
        for example by sending spam through the contact form, trying to break the site or copying
        it to pass off as your own.
      </p>
    ),
  },
  {
    id: "information",
    title: "Information on the site",
    body: (
      <p>
        We describe our services and past work as accurately as we can. The examples and demos on
        this site show what is possible. They are not a promise of specific results for your
        business, because every project is different.
      </p>
    ),
  },
  {
    id: "projects",
    title: "Working with us",
    body: (
      <>
        <p>
          A free call or a message through the site doesn&apos;t create a contract. When we work
          together, we agree the scope, price, timeline and payment terms in a written proposal or
          agreement first.
        </p>
        <p>If that agreement says something different from this page, the agreement wins.</p>
      </>
    ),
  },
  {
    id: "ownership",
    title: "Who owns what",
    body: (
      <>
        <ul>
          <li>
            <strong>This website.</strong> Its design, text, logo and code belong to AiveroTech.
          </li>
          <li>
            <strong>Your project.</strong> Ownership of the work we build for you is set out in your
            project agreement.
          </li>
          <li>
            <strong>Your content and data.</strong> Anything you give us stays yours.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "third-party",
    title: "Other services",
    body: (
      <p>
        Our work often connects tools from other companies, such as AI models, n8n, CRMs or phone
        providers. Those services have their own terms, prices and limits, which we don&apos;t
        control.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limits of responsibility",
    body: (
      <p>
        This website is provided as it is. To the extent the law allows, AiveroTech isn&apos;t
        responsible for losses that come from using the site or relying on its content.
      </p>
    ),
  },
  {
    id: "privacy",
    title: "Privacy",
    body: (
      <p>
        How we handle your information is explained in our{" "}
        <Link href="/privacy" className="font-medium text-primary-light underline underline-offset-4">
          Privacy Policy
        </Link>
        .
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms from time to time. The date at the top shows when they last
        changed.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="December 22, 2026"
      intro={
        <p>
          These terms cover your use of aiverotech.com. By using the site, you agree to them.
        </p>
      }
      sections={sections}
    />
  );
}
