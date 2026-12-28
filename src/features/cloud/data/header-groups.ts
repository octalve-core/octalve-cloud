import {
  ArrowLeftRight, BookOpen, Building2, CircleHelp, Clock, FileText, Gauge,
  Globe2, HardDrive, Headphones, HeartPulse, LockKeyhole, Mail,
  Network, Search, Server, ShieldCheck, Sparkles, ListChecks,
  ArrowUpRight, Bug, Cookie, Scale, LayoutGrid,
  type LucideIcon,
} from "lucide-react";
import { cloudLinks } from "./cloud-links";
import type { NavigationBadge, NavigationBadgeTone } from "../types/navigation";

export type HeaderLink = Readonly<{
  label: string;
  href: string;
  description: string;
  icon: LucideIcon;
  tone: NavigationBadgeTone;
  badges?: readonly NavigationBadge[];
}>;
export type HeaderSection = Readonly<{ label: string; links: readonly HeaderLink[] }>;
export type HeaderGroup = Readonly<{
  id: string;
  label: string;
  badge: NavigationBadge;
  layout: "dropdown" | "mega" | "link";
  links: readonly HeaderLink[];
  sections?: readonly HeaderSection[];
  overview?: HeaderLink;
}>;

function menuLink(label: string, href: string, description: string, icon: LucideIcon, tone: NavigationBadgeTone, badges?: readonly NavigationBadge[]): HeaderLink {
  return { label, href, description, icon, tone, badges };
}

function mega(id: string, label: string, badge: NavigationBadge, sections: readonly HeaderSection[], overview?: HeaderLink): HeaderGroup {
  return { id, label, badge, layout: "mega", sections, overview, links: [...sections.flatMap(section => section.links), ...(overview ? [overview] : [])] };
}

// All destinations correspond to existing public routes or canonical account URLs.
export const headerGroups: readonly HeaderGroup[] = [
  { id: "hosting", label: "Hosting", badge: { label: "POPULAR", tone: "popular" }, layout: "dropdown", links: [
    menuLink("Web & WordPress Hosting", "/hosting", "Find hosting for your website.", HardDrive, "popular", [{ label: "POPULAR", tone: "popular" }]),
    menuLink("Website Migration", "/migration", "Move your existing website.", ArrowLeftRight, "support"),
    menuLink("SSL & Website Security", "/ssl-security", "Explore SSL and website protection.", ShieldCheck, "secure", [{ label: "SECURE", tone: "secure" }]),
  ] },
  { id: "domains", label: "Domain", badge: { label: "NEW", tone: "new" }, layout: "dropdown", links: [
    menuLink("Domain Registration & Transfer", "/domains", "Find a name or transfer a domain.", Globe2, "new", [{ label: "NEW", tone: "new" }]),
    menuLink("Domain Pricing", "/domains/pricing/", "Compare extension and renewal prices.", Scale, "support"),
  ] },
  { id: "servers", label: "Servers", badge: { label: "POWER", tone: "support" }, layout: "link", links: [
    menuLink("VPS & Cloud Servers", "/servers", "Explore cloud server plans.", Server, "support"),
  ] },
  { id: "email", label: "Emails", badge: { label: "NEW", tone: "new" }, layout: "link", links: [
    menuLink("Business Email", "/email", "Explore professional email.", Mail, "new"),
  ] },
  mega("resources", "Resources", { label: "HELP", tone: "support" }, [
    { label: "Learn & explore", links: [
      menuLink("Knowledge Base", "/knowledge-base", "Answers to common cloud questions.", BookOpen, "support"),
      menuLink("Cloud Guides", "/guides/", "Practical guides for your next step.", FileText, "support"),
      menuLink("Find a Cloud Solution", "/assistant/", "Explore options for your needs.", Sparkles, "support"),
    ] },
    { label: "Help & support", links: [
      menuLink("Help & Support", "/support", "Find the right support channel.", Headphones, "support", [{ label: "HELP", tone: "support" }]),
      menuLink("Contact Sales", "/contact", "Discuss your business requirements.", CircleHelp, "support"),
      menuLink("Hosting Panel", cloudLinks.opanel, "Access the hosting control panel.", ArrowUpRight, "secure", [{ label: "PANEL", tone: "secure" }]),
    ] },
    { label: "About Cloud", links: [
      menuLink("About Octalve Cloud", "/about/", "Get to know our cloud platform.", Building2, "support"),
      menuLink("Trust & Security", "/trust/", "Our approach to trust and security.", ShieldCheck, "secure"),
      menuLink("Service Status", "/status/", "Check service health and updates.", HeartPulse, "secure"),
    ] },
  ]),
  mega("tools", "Cloud Tools", { label: "FREE", tone: "free" }, [
    { label: "Domain intelligence", links: [
      menuLink("Domain Name Search", "/tools/domain-name-search", "Check domain availability.", Search, "support"),
      menuLink("Bulk Domain Search", "/tools/bulk-domain-search", "Search multiple domains.", ListChecks, "support"),
      menuLink("AI Domain Name Generator", "/tools/ai-domain-name-generator", "Discover domain name ideas.", Sparkles, "ai", [{ label: "AI", tone: "ai" }]),
      menuLink("WHOIS Lookup", "/tools/whois-lookup", "Review public registration records.", Globe2, "support"),
      menuLink("Domain Expiry Checker", "/tools/domain-expiry-checker", "Review a domain's expiry details.", Clock, "support"),
      menuLink("Compare Domain Sellers", "/tools/compare-domain-sellers", "Compare registration providers.", Scale, "support"),
    ] },
    { label: "Website & diagnostics", links: [
      menuLink("DNS Lookup", "/tools/dns-lookup", "Inspect domain DNS records.", Network, "secure"),
      menuLink("SSL Checker", "/tools/ssl-checker", "Review certificate information.", LockKeyhole, "secure"),
      menuLink("Email Health Check", "/tools/email-health-check", "Review email configuration.", Mail, "secure"),
      menuLink("Redirect Checker", "/tools/redirect-checker", "Inspect URL redirects.", ArrowLeftRight, "secure"),
      menuLink("Website Speed Test", "/tools/website-speed-test", "Explore website performance.", Gauge, "secure"),
      menuLink("Malware & Hack Checker", "/tools/malware-scan", "Explore website security checks.", Bug, "ai", [{ label: "NEW", tone: "new" }, { label: "AI", tone: "ai" }]),
    ] },
    { label: "Website documents", links: [
      menuLink("Privacy Policy Generator", "/tools/privacy-policy-generator", "Draft a privacy policy.", FileText, "free", [{ label: "FREE", tone: "free" }]),
      menuLink("Terms of Service Generator", "/tools/terms-of-service-generator", "Draft website terms.", Scale, "free", [{ label: "FREE", tone: "free" }]),
      menuLink("Cookie Policy Generator", "/tools/cookie-policy-generator", "Draft a cookie policy.", Cookie, "free", [{ label: "FREE", tone: "free" }]),
    ] },
  ], menuLink("All Cloud Tools", "/tools", "Browse the complete tools directory.", LayoutGrid, "free")),
];
