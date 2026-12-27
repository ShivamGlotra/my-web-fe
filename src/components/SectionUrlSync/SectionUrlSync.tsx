"use client";
import { useEffect } from "react";

// Wait for a component to be visible for atleast this long before updating the URL.
// This prevents the URL from changing when the user scrolls quickly through a section.
const WAIT_MS = 150;

const getCurrentSection = (): Element | undefined => {
  // Next.js keeps the previous page hidden in the background, so skip anything with no height
  const sections = Array.from(document.querySelectorAll("main section[id]")).filter(
    (section) => section.clientHeight > 0,
  );

  // The last section can be too short to reach the reading line
  const pageHeight = document.documentElement.scrollHeight;
  const isAtBottom = window.innerHeight + window.scrollY >= pageHeight - 2;
  if (isAtBottom) return sections.at(-1);

  const readingLine = window.innerHeight * 0.4;
  return sections.findLast((section) => section.getBoundingClientRect().top <= readingLine);
};

/** Keeps the URL in step with the section on screen, e.g. "/#about". Renders nothing. */
export const SectionUrlSync = () => {
  useEffect(() => {
    let timer: number | undefined;

    const updateUrl = () => {
      const section = getCurrentSection();
      const hash = section ? `#${section.id}` : "";
      if (hash === window.location.hash) return;

      const { pathname, search } = window.location;
      window.history.replaceState(null, "", `${pathname}${search}${hash}`);
    };

    const handleScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(updateUrl, WAIT_MS);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return null;
};
