"use client";

export default function MobileMenu({ children }: { children: React.ReactNode }) {
  return (
    <>
      <button
        type="button"
        popoverTarget="menu"
        aria-label="Menu"
        className="grid size-11 cursor-pointer place-items-center md:hidden"
      >
        <svg width="26" height="16" aria-hidden="true">
          <path stroke="currentColor" strokeWidth="2" d="M0 4h26M0 12h26" />
        </svg>
      </button>
      <nav
        id="menu"
        aria-label="Navegação móvel"
        popover="auto"
        onBlur={({ currentTarget, relatedTarget }) => {
          if (relatedTarget && !currentTarget.contains(relatedTarget)) currentTarget.hidePopover();
        }}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a"))
            event.currentTarget.hidePopover();
        }}
        className="fixed inset-x-5 top-20 w-auto max-h-[calc(100dvh-6rem)] rounded-md border border-white/25 bg-surface p-5 text-lg text-white shadow-2xl backdrop:bg-black/50 [&_a]:block [&_a+a]:border-t [&_a+a]:border-white/15"
      >
        {children}
      </nav>
    </>
  );
}
