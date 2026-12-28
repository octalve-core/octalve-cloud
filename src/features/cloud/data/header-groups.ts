import {
  ArrowLeftRight, BookOpen, Building2, CircleHelp, Clock, FileText, Gauge,
  Globe2, HardDrive, Headphones, HeartPulse, LockKeyhole, Mail,
  Network, Search, Server, ShieldCheck, Sparkles, ListChecks,
  ArrowUpRight, Bug, Cookie, Scale, LayoutGrid,
  type LucideIcon,
} from "lucide-react";
import { cloudLinks } from "./cloud-links";

export type HeaderLink = Readonly<{
  label: string;
  href: string;
  description: string;
  icon: LucideIcon;
}>;
export type HeaderSection = Readonly<{ label: string; links: readonly HeaderLink[] }>;
export type HeaderGroup = Readonly<{
  id: string;
  label: string;
  layout: "dropdown" | "mega" | "link";
  links: readonly HeaderLink[];
  sections?: readonly HeaderSection[];
  overview?: HeaderLink;
}>;

function menuLink(label: string, href: string, description: string, icon: LucideIcon): HeaderLink {
  return { label, href, description, icon };
}

function mega(id: string, label: string, sections: readonly HeaderSection[], overview?: HeaderLink): HeaderGroup {
  return { id, label, layout: "mega", sections, overview, links: [...sections.flatMap(section => section.links), ...(overview ? [overview] : [])] };
}

// All destinations correspond to existing public routes or canonical account URLs.
export const headerGroups: readonly HeaderGroup[] = [
  { id: "hosting", label: "Hosting", layout: "dropdown", links: [
    menuLink("Web & WordPress Hosting", "/hosting", "Find hosting for your website.", HardDrive),
    menuLink("Website Migration", "/migration", "Move your existing website.", ArrowLeftRight),
    menuLink("SSL & Website Security", "/ssl-security", "Explore SSL and website protection.", ShieldCheck),
  ] },
  { id: "domains", label: "Domain", layout: "dropdown", links: [
    menuLink("Domain Registration & Transfer", "/domains", "Find a name or transfer a domain.", Globe2),
    menuLink("Domain Pricing", "/domains/pricing/", "Compare extension and renewal prices.", Scale),
  ] },
  { id: "servers", label: "Servers", layout: "link", links: [
    menuLink("VPS & Cloud Servers", "/servers", "Explore cloud server plans.", Server),
  ] },
  { id: "email", label: "Emails", layout: "link", links: [
    menuLink("Business Email", "/email", "Explore professional email.", Mail),
  ] },
  mega("resources", "Resources", [
    { label: "Learn & explore", links: [
      menuLink("Knowledge Base", "/knowledge-base", "Answers to common cloud questions.", BookOpen),
      menuLink("Cloud Guides", "/guides/", "Practical guides for your next step.", FileText),
      menuLink("Find a Cloud Solution", "/assistant/", "Explore options for your needs.", Sparkles),
    ] },
    { label: "Help & support", links: [
      menuLink("Help & Support", "/support", "Find the right support channel.", Headphones),
      menuLink("Contact Sales", "/contact", "Discuss your business requirements.", CircleHelp),
      menuLink("Hosting Panel", cloudLinks.opanel, "Access the hosting control panel.", ArrowUpRight),
    ] },
    { label: "About Cloud", links: [
      menuLink("About Octalve Cloud", "/about/", "Get to know our cloud platform.", Building2),
      menuLink("Trust & Security", "/trust/", "Our approach to trust and security.", ShieldCheck),
      menuLink("Service Status", "/status/", "Check service health and updates.", HeartPulse),
    ] },
  ]),
  mega("tools", "Cloud Tools", [
    { label: "Domain intelligence", links: [
      menuLink("Domain Name Search", "/tools/domain-name-search", "Check domain availability.", Search),
      menuLink("Bulk Domain Search", "/tools/bulk-domain-search", "Search multiple domains.", ListChecks),
      menuLink("AI Domain Name Generator", "/tools/ai-domain-name-generator", "Discover domain name ideas.", Sparkles),
      menuLink("WHOIS Lookup", "/tools/whois-lookup", "Review public registration records.", Globe2),
      menuLink("Domain Expiry Checker", "/tools/domain-expiry-checker", "Review a domain's expiry details.", Clock),
      menuLink("Compare Domain Sellers", "/tools/compare-domain-sellers", "Compare registration providers.", Scale),
    ] },
    { label: "Website & diagnostics", links: [
      menuLink("DNS Lookup", "/tools/dns-lookup", "Inspect domain DNS records.", Network),
      menuLink("SSL Checker", "/tools/ssl-checker", "Review certificate information.", LockKeyhole),
      menuLink("Email Health Check", "/tools/email-health-check", "Review email configuration.", Mail),
      menuLink("Redirect Checker", "/tools/redirect-checker", "Inspect URL redirects.", ArrowLeftRight),
      menuLink("Website Speed Test", "/tools/website-speed-test", "Explore website performance.", Gauge),
      menuLink("Malware & Hack Checker", "/tools/malware-scan", "Explore website security checks.", Bug),
    ] },
    { label: "Website documents", links: [
      menuLink("Privacy Policy Generator", "/tools/privacy-policy-generator", "Draft a privacy policy.", FileText),
      menuLink("Terms of Service Generator", "/tools/terms-of-service-generator", "Draft website terms.", Scale),
      menuLink("Cookie Policy Generator", "/tools/cookie-policy-generator", "Draft a cookie policy.", Cookie),
    ] },
  ], menuLink("All Cloud Tools", "/tools", "Browse the complete tools directory.", LayoutGrid)),
];
