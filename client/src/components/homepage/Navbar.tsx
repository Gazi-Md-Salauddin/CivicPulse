
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  MapPinned,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { usePathname } from "next/navigation";
import ProfieDropdown from "./ProfileDropdown";
import Image from "next/image";
import ThemeToggle from "../shared/ThemeToggle";

const navLinks = [
  { name: "Platform Overview", href: "/" },
  { name: "Citizen Reporting", href: "/citizen-all-issue" },
  { name: "City Workflows", href: "/city-workflow" },
  { name: "FAQ", href: "/faq" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { data: session, isPending } = useSession();

  const user = session?.user;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Active navigation
  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Close mobile menu
  const handleNavigation = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full relative transition-all duration-500 ${scrolled
        ? "px-4 pt-3"
        : "px-0 pt-0"
        }`}
    >
      <nav className={`container mx-auto flex min-h-[76px] items-center justify-between gap-4 transition-all duration-500 ${scrolled
        ? "max-w-6xl rounded-2xl border border-white/40 bg-white/30 px-5 shadow-xl shadow-slate-900/10 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/75"
        : "w-full border-b border-slate-200/50 bg-white/85 px-4 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/80 lg:px-6"
        }`}>

        {/* Logo */}
        <Link
          href="/"
          onClick={handleNavigation}
          className="group flex shrink-0 items-center gap-2.5"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 transition duration-300 group-hover:scale-105 dark:bg-teal-900/30">
            <Image
              src="/logoImg.png"
              alt="CivicPulse Logo"
              width={42}
              height={42}
              priority
              className="object-contain"
            />
          </div>

          <div className="leading-tight">
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Civic<span className="text-teal-700 dark:text-teal-400">Pulse</span>
            </h1>

            <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[1.5px] text-slate-500 dark:text-slate-400">
              Municipal Core
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden flex-1 items-center justify-center gap-1 xl:flex">
          {navLinks.map((link) => {
            const isActive = isLinkActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition-all duration-300 ${isActive
                  ? "bg-teal-700 text-white shadow-md shadow-teal-700/20"
                  : "text-slate-600 hover:bg-teal-50 hover:text-teal-700 dark:text-slate-300 dark:hover:bg-teal-900/30 dark:hover:text-teal-400"
                  }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 xl:flex">

          {/* Live Incident */}
          <Link
            href="/live-incident"
            className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-[13px] font-semibold transition-all duration-300 ${isLinkActive("/live-incident")
              ? "border-teal-700 bg-teal-700 text-white"
              : "border-teal-700/10 bg-teal-50/70 text-teal-800 hover:border-teal-700/30 hover:bg-teal-100 dark:border-teal-400/20 dark:bg-teal-900/30 dark:text-teal-300"
              }`}
          >
            <MapPinned size={16} />
            Live Incident
          </Link>

          {/* Authentication */}
          {!isPending && (
            user ? (
              <div className="ml-1">
                <ProfieDropdown />
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/auth/login"
                  className="rounded-xl px-4 py-2.5 text-[13px] font-semibold text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
                >
                  Sign In
                </Link>

                <Link
                  href="/auth/register"
                  className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-800 to-teal-600 px-4 py-2.5 text-[13px] font-bold text-white shadow-lg shadow-teal-700/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-teal-700/30"
                >
                  Get Started
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            )
          )}

        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/60 text-slate-700 backdrop-blur-xl transition hover:border-teal-600/30 hover:bg-teal-50 dark:border-white/10 dark:bg-white/5 dark:text-white xl:hidden"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="civicpulse-mobile-navigation"
        >
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {/* Mobile Glass Dropdown */}
      <div
        id="civicpulse-mobile-navigation"
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
        className={`absolute left-0 right-0 top-full z-50 px-4 pt-3 transition-all duration-300 ease-out xl:hidden ${mobileMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0 pointer-events-none"
          }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto max-w-lg overflow-hidden rounded-2xl border border-white/50 bg-white/30 p-3 shadow-2xl shadow-slate-900/10 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/80"
        >
          {/* Navigation Links */}
          <div className="space-y-1">
            {navLinks.map((link) => {
              const isActive = isLinkActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={handleNavigation}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${isActive
                      ? "bg-teal-700 text-white shadow-md shadow-teal-700/20"
                      : "text-slate-700 hover:bg-teal-50 hover:text-teal-700 dark:text-slate-200 dark:hover:bg-teal-900/30"
                    }`}
                >
                  {link.name}

                  {isActive && <ChevronDown size={16} />}
                </Link>
              );
            })}
          </div>

          {/* Live Incident */}
          <Link
            href="/live-incident"
            onClick={handleNavigation}
            className={`mt-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${isLinkActive("/live-incident")
                ? "bg-teal-700 text-white"
                : "border border-teal-700/10 bg-teal-50/70 text-teal-800 hover:bg-teal-100 dark:border-teal-400/20 dark:bg-teal-900/30 dark:text-teal-300"
              }`}
          >
            <MapPinned size={18} />
            Live Incident
          </Link>

          {/* Authentication */}
          {!isPending && (
            <div className="mt-3 border-t border-slate-200/70 pt-3 dark:border-white/10">
              {user ? (
                <ProfieDropdown onNavigate={handleNavigation} />
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/auth/login"
                    onClick={handleNavigation}
                    className="flex items-center justify-center rounded-xl border border-teal-700/20 px-3 py-3 text-sm font-semibold text-teal-700 transition hover:bg-teal-50 dark:text-teal-300 dark:hover:bg-teal-900/30"
                  >
                    Sign In
                  </Link>

                  <Link
                    href="/auth/register"
                    onClick={handleNavigation}
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-800 to-teal-600 px-3 py-3 text-sm font-bold text-white shadow-md shadow-teal-700/20 transition hover:from-teal-900 hover:to-teal-700"
                  >
                    Get Started
                    <ArrowRight size={15} />
                  </Link>
                </div>
              )}
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
