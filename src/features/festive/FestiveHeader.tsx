"use client";

import { usePathname } from "next/navigation";
import { Garland } from "./Garland";
import { festiveOnPage } from "./season";
import { useFestive } from "./useFestive";
import "./festive.css";

/** The garland under the header (not on the editor / print pages). Needs <Suspense> (reads the address). */
export function HeaderGarland() {
  const state = useFestive();
  const pathname = usePathname();
  if (state !== "on" || !festiveOnPage(pathname).garland) return null;
  return <Garland />;
}

/** A small Santa hat sitting on the corner of the logo. Put it inside a `relative` box with the logo. */
export function SantaHat() {
  const state = useFestive();
  if (state !== "on") return null;
  return (
    <svg
      viewBox="0 0 40 34"
      aria-hidden="true"
      data-festive-hat=""
      className="festive-hat pointer-events-none absolute -top-[13px] -left-[9px] w-[26px] print:hidden"
    >
      <path d="M7 26C8.5 15 15 5.5 25 4.5c5.5-.5 9.5 3 11 9.5l-3.4 1.2c-1.2-3.6-3.3-5.4-6-5.2 1.4 4.8 2.6 10.2 3 16Z" fill="#dc2626" />
      <path d="M25 4.5c5.5-.5 9.5 3 11 9.5l-1.8.6C33 9.8 30 7 25.6 7.2Z" fill="#b91c1c" />
      <rect x="3" y="23.5" width="29" height="8" rx="4" fill="#fff" stroke="#e5e7eb" strokeWidth="0.8" />
      <circle cx="35.2" cy="16" r="4.3" fill="#fff" stroke="#e5e7eb" strokeWidth="0.8" />
    </svg>
  );
}
