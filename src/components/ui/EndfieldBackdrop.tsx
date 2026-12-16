export function EndfieldBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Subtle topographic elevation contours — top right */}
      <svg
        viewBox="0 0 600 600"
        fill="none"
        className="absolute -top-24 -right-24 h-[520px] w-[520px] text-ink opacity-[0.04] dark:opacity-[0.06]"
      >
        <path
          d="M90 10C150 130 270 150 370 230C470 310 500 420 590 480"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M150 -10C200 100 310 130 400 205C490 280 520 375 610 425"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M220 -20C260 80 355 110 435 175C515 240 545 320 620 365"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M295 -20C330 60 405 90 470 145C535 200 565 260 620 300"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>

      {/* Subtle topographic elevation contours — bottom left */}
      <svg
        viewBox="0 0 600 600"
        fill="none"
        className="absolute -bottom-32 -left-24 h-[480px] w-[480px] text-ink opacity-[0.035] dark:opacity-[0.055]"
      >
        <path
          d="M-20 120C90 175 125 290 215 375C305 460 420 495 520 590"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M-20 190C70 240 100 340 180 415C260 490 365 525 455 605"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M-20 265C50 310 80 390 145 455C210 520 305 555 385 620"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>

      {/* Delicate viewport corner registration hairlines (wide screens only) */}
      <span className="fixed top-20 left-5 hidden h-3 w-3 border-t border-l border-hairline xl:block" />
      <span className="fixed top-20 right-5 hidden h-3 w-3 border-t border-r border-hairline xl:block" />
      <span className="fixed bottom-5 left-5 hidden h-3 w-3 border-b border-l border-hairline xl:block" />
      <span className="fixed right-5 bottom-5 hidden h-3 w-3 border-r border-b border-hairline xl:block" />
    </div>
  )
}
