"use client";

import Link from "next/link";
import { waChatLink, WHATSAPP_DISPLAY } from "@/lib/contact";

const footerLinks: { label: string; href?: string }[] = [
  { label: "contact us", href: "/contact" },
  { label: "faqs", href: "/faq" },
  { label: "shipping policy", href: "/shipping" },
  { label: "return policy", href: "/returns" },
  { label: "refund policy", href: "/refund" },
  { label: "rewards", href: "/rewards" },
];

const legalLinks: { label: string; href?: string }[] = [
  { label: "privacy policy", href: "/privacy" },
  { label: "terms & conditions", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="bg-[#f1efef] border-t border-gray-200/60">
      {/* Brand statement */}
      <div className="text-center pt-14 pb-10 px-6">
        <img src="/logo.svg" alt="amneh." width={81} height={28} className="h-7 w-auto mx-auto mb-5 opacity-80" />
        <p className="text-[11px] uppercase tracking-[0.3em] text-gray-400 max-w-sm mx-auto leading-6">
          Crafted for every skin. Rooted in science. Made for you.
        </p>

        {/* Social */}
        <div className="flex justify-center gap-5 mt-8">
          <a
            href="https://instagram.com/amnehofficial"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-gray-400 hover:text-gray-800 transition duration-300"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Nav links */}
      <div className="border-t border-gray-200/60 py-6 px-6">
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
          {footerLinks.map(({ label, href }) =>
            href ? (
              // prefetch off — these are low-traffic policy/info pages, not the
              // buying path, and Next prefetches every visible Link's full page
              // by default. On slow mobile connections that's bandwidth better
              // spent loading the actual page the visitor is on.
              <Link key={label} href={href} prefetch={false} className="text-[12px] uppercase tracking-[0.15em] text-gray-500 hover:text-gray-900 transition duration-200">
                {label}
              </Link>
            ) : (
              <span key={label} className="text-[12px] uppercase tracking-[0.15em] text-gray-500 cursor-default">
                {label}
              </span>
            ),
          )}
        </div>
      </div>

      {/* Legal */}
      <div className="border-t border-gray-200/60 py-6 px-6">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-1.5 mb-4">
          {legalLinks.map(({ label, href }) =>
            href ? (
              <Link key={label} href={href} prefetch={false} className="text-[11px] text-gray-400 uppercase tracking-[0.1em] hover:text-gray-700 transition duration-200">
                {label}
              </Link>
            ) : (
              <span key={label} className="text-[11px] text-gray-400 uppercase tracking-[0.1em]">
                {label}
              </span>
            )
          )}
        </div>
        <p className="text-center text-[11px] text-gray-400 tracking-[0.1em] uppercase mb-2">
          customer service:{" "}
          <a href={waChatLink()} target="_blank" rel="noopener noreferrer" className="hover:text-gray-700">{WHATSAPP_DISPLAY}</a>
          {" · "}
          <a href="mailto:amnehofficial@gmail.com" className="normal-case hover:text-gray-700">amnehofficial@gmail.com</a>
        </p>
        <p className="text-center text-[11px] text-gray-400 tracking-[0.1em] uppercase mb-2">214 Block P, M A Johar Town, Lahore</p>
        <p className="text-center text-[11px] text-gray-400 tracking-widest uppercase">© 2026 amneh. all rights reserved.</p>
      </div>
    </footer>
  );
}
