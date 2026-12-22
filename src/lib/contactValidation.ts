export type ContactInput = { name: string; email: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$/;

// Well-known mail providers, used to catch typos like "gmail.con" or "gmail.comxyz".
const PROVIDERS = [
  "gmail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "icloud.com",
  "live.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
];

function editDistance(a: string, b: string) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
  return dp[a.length][b.length];
}

// Real providers that look close to the ones above, so they are never "corrected".
const KNOWN_OK = ["mail.com", "email.com", "ymail.com", "gmx.com", "zoho.com", "inbox.com", "yandex.com"];

const TLD_TYPOS = ["con", "cm", "om", "co", "comm", "cmo", "cpm", "vom", "xom", "coom", "ocm"];

/** Returns a suggested provider domain when the given one looks like a typo of it. */
export function suggestDomain(domain: string): string | null {
  const d = domain.toLowerCase();
  if (PROVIDERS.includes(d) || KNOWN_OK.includes(d)) return null;
  const [name, ...rest] = d.split(".");
  const tld = rest.join(".");
  for (const p of PROVIDERS) {
    const [pName, pTld] = p.split(".");
    // "gmail.comxyz", "gmail.com.np" stays allowed only if it has a dot after .com
    if (d.startsWith(p) && !d.startsWith(p + ".")) return p;
    // "gmail.con", "gmail.cm"
    if (name === pName && pTld === "com" && TLD_TYPOS.includes(tld)) return p;
    // "gmial.com", "hotmial.com"
    if (tld === pTld && name !== pName && pName.length >= 5 && editDistance(name, pName) <= 2) {
      return p;
    }
  }
  return null;
}

export function normalize(input: Partial<ContactInput>): ContactInput {
  return {
    name: String(input.name ?? "").trim().replace(/\s+/g, " "),
    email: String(input.email ?? "").trim().toLowerCase(),
    message: String(input.message ?? "").trim(),
  };
}

export function validateName(name: string): string | undefined {
  if (!name) return "Please enter your name.";
  if (name.length < 2) return "Your name looks too short.";
  if (name.length > 80) return "Please keep your name under 80 characters.";
  if (!/\p{L}/u.test(name)) return "Please enter a real name.";
  if (/[<>{}[\]\\/@]|https?:/i.test(name)) return "Your name can't contain links or symbols.";
  return undefined;
}

export function validateEmail(email: string): string | undefined {
  if (!email) return "Please enter your email.";
  if (email.length > 254 || !EMAIL_RE.test(email) || email.includes(".."))
    return "Please enter a valid email, like you@company.com.";
  const domain = email.split("@")[1];
  const suggestion = suggestDomain(domain);
  if (suggestion) return `Did you mean ${email.split("@")[0]}@${suggestion}?`;
  return undefined;
}

export function validateMessage(message: string): string | undefined {
  if (!message) return "Please tell us about your project.";
  if (message.length < 20) return "Please add a little more detail (at least 20 characters).";
  if (message.length > 5000) return "Please keep your message under 5,000 characters.";
  const words = message.split(/\s+/).filter((w) => /\p{L}{2,}/u.test(w));
  if (words.length < 3) return "Please describe your project in a few words.";
  const links = message.match(/https?:\/\//gi)?.length ?? 0;
  if (links > 3) return "Please include no more than 3 links.";
  return undefined;
}

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const n = validateName(input.name);
  const e = validateEmail(input.email);
  const m = validateMessage(input.message);
  if (n) errors.name = n;
  if (e) errors.email = e;
  if (m) errors.message = m;
  return errors;
}
