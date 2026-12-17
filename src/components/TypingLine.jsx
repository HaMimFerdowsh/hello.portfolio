import React, { useEffect, useState } from 'react';

export default function TypingLine({ lines }) {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setCharIdx(lines[0].length);
      return undefined;
    }

    const currentLine = lines[lineIdx];
    let timeoutId;

    if (!isDeleting && charIdx < currentLine.length) {
      timeoutId = setTimeout(() => setCharIdx((c) => c + 1), 52);
    } else if (!isDeleting && charIdx === currentLine.length) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && charIdx > 2) {
      // Keep "# " prefix visible while replacing the phrase
      timeoutId = setTimeout(() => setCharIdx((c) => c - 1), 26);
    } else if (isDeleting && charIdx <= 2) {
      setIsDeleting(false);
      setLineIdx((idx) => (idx + 1) % lines.length);
    }

    return () => clearTimeout(timeoutId);
  }, [charIdx, isDeleting, lineIdx, lines]);

  const displayed = lines[lineIdx].slice(0, charIdx);

  return (
    <div className="inline-flex min-h-[1.75rem] items-center font-mono text-sm text-emerald-400 sm:text-base">
      <span>{displayed}</span>
      <span
        className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-[#F5B83D]"
        aria-hidden="true"
      />
    </div>
  );
}
