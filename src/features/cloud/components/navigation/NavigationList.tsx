"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { HeaderBadge } from "./HeaderBadge";
import { navigationIconClasses } from "@/features/cloud/data/navigation-palette";
import { headerGroups, type HeaderGroup, type HeaderLink } from "@/features/cloud/data/header-groups";
import { cn } from "./cn";

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cloud-blue";
const normalize = (path: string) => path.replace(/\/$/, "") || "/";
const isCurrent = (pathname: string, href: string) => href.startsWith("/") && normalize(pathname) === normalize(href);

function MenuEntry({ link, pathname, onNavigate }: { link: HeaderLink; pathname: string; onNavigate: () => void }) {
  const selected = isCurrent(pathname, link.href);
  const external = !link.href.startsWith("/");
  const Icon = link.icon;
  const classes = cn(
    "group flex min-h-[58px] items-start gap-2.5 rounded-lg border border-transparent px-2 py-2 transition-colors hover:border-slate-200 hover:bg-slate-50",
    focus, selected && "border-blue-200 bg-cloud-mist",
  );
  const content = <>
    <span data-icon-tone={link.tone} className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors", navigationIconClasses[link.tone])} aria-hidden="true">
      <Icon size={17} strokeWidth={1.75} />
    </span>
    <span className="min-w-0 flex-1">
      <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        <span className={cn("text-[13px] font-semibold leading-[1.35] text-cloud-navy group-hover:text-cloud-blue", selected && "text-cloud-blue")}>{link.label}</span>
        {link.badges?.map(badge => <HeaderBadge key={badge.label} badge={badge} compact />)}
      </span>
      <span className="mt-0.5 block text-xs leading-[1.4] text-slate-600">{link.description}</span>
    </span>
    {external && <ArrowUpRight size={13} className="mt-1 shrink-0 text-slate-500" aria-hidden="true" />}
  </>;
  return external
    ? <a href={link.href} onClick={onNavigate} className={classes}>{content}</a>
    : <Link href={link.href} onClick={onNavigate} aria-current={selected ? "page" : undefined} className={classes}>{content}</Link>;
}

function GroupLabel({ group, desktop, chevron }: { group: HeaderGroup; desktop: boolean; chevron?: ReactNode }) {
  return desktop ? (
    <span className="flex flex-col items-start justify-center gap-0.5">
      <HeaderBadge badge={group.badge} compact />
      <span className="flex items-center gap-1">{group.label}{chevron}</span>
    </span>
  ) : (
    <>
      <span className="flex min-w-0 flex-wrap items-center gap-2">{group.label}<HeaderBadge badge={group.badge} compact /></span>
      {chevron}
    </>
  );
}

export function NavigationList({ mode, section, pathname, active, onToggle, onNavigate }: {
  mode: "desktop" | "mobile";
  section?: "primary" | "secondary";
  pathname: string;
  active: string | null;
  onToggle: (id: string | null) => void;
  onNavigate: () => void;
}) {
  const desktop = mode === "desktop";
  const triggerStyle = cn(
    "flex min-h-11 items-center gap-1 rounded-lg font-medium text-cloud-navy hover:bg-cloud-mist hover:text-cloud-blue transition-colors",
    focus,
    desktop ? "whitespace-nowrap px-2 py-1 text-sm 2xl:px-3" : "w-full justify-between px-3 py-3 text-sm",
  );
  return (
    <ul className={desktop ? "flex items-center justify-center gap-2 xl:gap-3 2xl:gap-6" : "space-y-1 rounded-xl border border-slate-200 p-1.5"}>
      {headerGroups.filter(group => !section || (section === "primary" ? ["hosting", "domains", "servers"].includes(group.id) : ["email", "resources", "tools"].includes(group.id))).map(group => {
        const open = active === group.id;
        const current = group.links.some(link => isCurrent(pathname, link.href));
        const id = `cloud-${mode}-${group.id}`;
        if (group.layout === "link") {
          const link = group.links[0];
          return <li key={group.id} data-nav-group={group.id}>
            <Link href={link.href} onClick={onNavigate} aria-current={current ? "page" : undefined}
              className={cn(triggerStyle, current && "bg-cloud-mist text-cloud-blue")}>
              <GroupLabel group={group} desktop={desktop} chevron={!desktop && <ChevronRight size={16} aria-hidden="true" />} />
            </Link>
          </li>;
        }
        const mega = group.layout === "mega";
        return (
          <li key={group.id} data-nav-group={group.id} className={desktop && !mega ? "relative" : undefined}
            onBlur={(event) => {
              if (desktop && open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) onToggle(null);
            }}>
            <button id={id + "-trigger"} type="button" aria-expanded={open} aria-controls={id + "-links"}
              onClick={() => onToggle(open ? null : group.id)}
              className={cn(triggerStyle, (open || current) && "bg-cloud-mist text-cloud-blue")}>
              <GroupLabel group={group} desktop={desktop} chevron={<ChevronDown size={15} aria-hidden="true" className={cn("shrink-0 transition-transform motion-reduce:transition-none", open && "rotate-180")} />} />
            </button>
            <div id={id + "-links"} hidden={!open} aria-labelledby={id + "-trigger"}
              className={cn(
                desktop
                  ? "absolute z-50 max-h-[calc(100dvh-130px)] overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.14)]"
                  : "mt-1 mb-2 rounded-xl bg-slate-50 p-1.5",
                desktop && (mega ? "inset-x-0 top-full p-4" : "left-0 top-full w-[300px] p-2"),
              )}>
              {mega && group.sections ? <>
                <div className={desktop ? "grid grid-cols-3 gap-3" : "space-y-3"}>
                  {group.sections.map((category, index) => (
                    <section key={category.label} aria-labelledby={id + "-section-" + index}
                      className={cn("min-w-0", desktop && index > 0 && "border-l border-slate-100 pl-3")}>
                      <h2 id={id + "-section-" + index} className="mb-1 px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">{category.label}</h2>
                      <ul className="space-y-0.5">
                        {category.links.map(link => <li key={link.href}><MenuEntry link={link} pathname={pathname} onNavigate={onNavigate} /></li>)}
                      </ul>
                    </section>
                  ))}
                </div>
                {group.overview && <Link href={group.overview.href} onClick={onNavigate} aria-current={isCurrent(pathname, group.overview.href) ? "page" : undefined}
                  className={cn("mt-3 flex min-h-11 items-center justify-between gap-3 rounded-lg bg-cloud-mist px-3 py-2 text-sm font-semibold text-cloud-blue hover:bg-blue-100", focus)}>
                  {group.overview.label}<ArrowRight size={16} aria-hidden="true" />
                </Link>}
              </> : <ul className="space-y-0.5">
                {group.links.map(link => <li key={link.href}><MenuEntry link={link} pathname={pathname} onNavigate={onNavigate} /></li>)}
              </ul>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
