const drawings = {
  earbuds: <><rect x="5" y="11" width="30" height="23" rx="9" /><path d="M5 20h30M18 25h4" /></>,
  bottle: <><rect x="14" y="3" width="12" height="6" rx="1" /><path d="M15 9c0 6-5 5-5 11v13q0 4 4 4h12q4 0 4-4V20c0-6-5-5-5-11M10 21h20m-20 9h20" /></>,
  book: <><rect x="7" y="5" width="26" height="31" rx="3" /><path d="M13 5v31m4-23h11M17 18h7" /></>,
};

export function ItemIcon({ subject }: { subject: keyof typeof drawings }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" width="35" height="35" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      {drawings[subject]}
    </svg>
  );
}
