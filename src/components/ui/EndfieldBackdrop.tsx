export function EndfieldBackdrop() {
  const ticks = ["00", "25", "50", "75", "100"]

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Architectural topographic elevation contours — top right */}
      <svg
        viewBox="0 0 640 640"
        fill="none"
        className="absolute -top-24 -right-24 h-[560px] w-[560px] text-ink opacity-[0.055] dark:opacity-[0.075]"
      >
        <path
          d="M70 10C140 135 270 155 375 240C480 325 510 435 610 500"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M140 -10C195 105 310 135 405 215C500 295 530 390 630 445"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M215 -20C260 85 360 115 445 185C530 255 560 340 640 385"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M295 -20C335 65 415 95 485 155C555 215 585 280 645 320"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M380 -20C415 45 480 75 535 125C590 175 615 225 650 260"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>

      {/* Architectural topographic elevation contours — bottom left */}
      <svg
        viewBox="0 0 640 640"
        fill="none"
        className="absolute -bottom-32 -left-24 h-[520px] w-[520px] text-ink opacity-[0.05] dark:opacity-[0.07]"
      >
        <path
          d="M-20 110C95 170 130 290 225 380C320 470 440 505 545 610"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M-20 185C75 235 105 340 190 420C275 500 385 535 480 620"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M-20 265C55 310 85 395 155 465C225 535 325 570 410 640"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>

      {/* Wide-viewport precision corner calibration brackets */}
      <span className="fixed top-24 left-5 hidden h-4 w-4 border-t border-l border-strong/30 xl:block" />
      <span className="fixed top-24 right-5 hidden h-4 w-4 border-t border-r border-strong/30 xl:block" />
      <span className="fixed bottom-5 left-5 hidden h-4 w-4 border-b border-l border-strong/30 xl:block" />
      <span className="fixed right-5 bottom-5 hidden h-4 w-4 border-r border-b border-strong/30 xl:block" />

      {/* Calibrated left-margin micro ruler (2xl screens only, well clear of content) */}
      <div className="fixed top-1/2 left-5 hidden -translate-y-1/2 flex-col gap-10 border-l border-hairline pl-2 font-mono text-[9px] text-ink-muted/65 2xl:flex">
        {ticks.map((tick) => (
          <span key={tick} className="relative flex items-center">
            <span className="absolute -left-2 h-px w-1.5 bg-strong/35" />
            {tick}
          </span>
        ))}
      </div>
    </div>
  )
}
