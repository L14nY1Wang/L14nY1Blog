const TOP_RIGHT_CONTOURS = [
  "M 50 410 C 70 300, 150 250, 220 260 C 290 240, 340 170, 430 175 C 510 180, 565 260, 540 340 C 520 420, 440 470, 350 455 C 270 445, 220 520, 140 490 C 80 470, 40 455, 50 410 Z",
  "M 115 395 C 130 320, 190 289, 240 295 C 300 280, 350 220, 420 225 C 480 230, 515 290, 495 350 C 480 405, 420 437, 352 425 C 288 414, 245 475, 178 455 C 136 440, 108 428, 115 395 Z",
  "M 175 380 C 185 335, 225 320, 258 324 C 302 312, 348 269, 400 273 C 445 277, 468 318, 452 360 C 441 396, 400 409, 352 399 C 310 390, 283 431, 232 418 C 200 408, 170 404, 175 380 Z",
  "M 230 365 C 238 341, 262 338, 284 340 C 312 333, 345 310, 379 313 C 407 316, 421 342, 410 364 C 403 383, 376 388, 348 381 C 321 375, 304 395, 272 388 C 252 382, 226 380, 230 365 Z",
  "M 276 354 C 282 344, 298 345, 311 346 C 328 342, 347 331, 365 333 C 380 335, 386 347, 380 357 C 376 365, 362 365, 346 361 C 332 358, 323 368, 307 365 C 294 362, 274 360, 276 354 Z",
] as const;

const BOTTOM_LEFT_CONTOURS = [
  "M 20 330 C 45 210, 140 150, 235 170 C 320 188, 360 260, 340 335 C 323 400, 250 430, 185 408 C 130 389, 90 445, 52 410 C 26 385, 12 362, 20 330 Z",
  "M 80 325 C 98 245, 165 207, 230 221 C 289 234, 313 286, 299 336 C 287 380, 237 397, 192 381 C 155 368, 128 403, 105 378 C 88 360, 76 348, 80 325 Z",
  "M 136 320 C 148 268, 190 247, 230 256 C 265 264, 279 296, 270 326 C 263 352, 232 361, 205 351 C 183 343, 166 364, 153 348 C 142 336, 133 335, 136 320 Z",
  "M 181 314 C 189 285, 212 277, 232 283 C 250 288, 257 305, 251 320 C 247 333, 230 337, 215 331 C 203 326, 194 337, 188 328 C 182 321, 179 321, 181 314 Z",
] as const;

const RULER_MARKS = ["00", "25", "50", "75", "100"] as const;

export function EndfieldBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 600 600"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute -right-28 -top-28 h-[38rem] w-[38rem] text-ink opacity-[0.06] dark:opacity-[0.08]"
      >
        {TOP_RIGHT_CONTOURS.map((path) => (
          <path key={path} d={path} />
        ))}
      </svg>

      <svg
        viewBox="0 0 600 600"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute -bottom-32 -left-28 h-[40rem] w-[40rem] text-ink opacity-[0.06] dark:opacity-[0.08]"
      >
        {BOTTOM_LEFT_CONTOURS.map((path) => (
          <path key={path} d={path} />
        ))}
      </svg>

      <div className="absolute inset-0 hidden xl:block">
        <span className="absolute left-6 top-24 h-4 w-4 border-l border-t border-hairline" />
        <span className="absolute right-6 top-24 h-4 w-4 border-r border-t border-hairline" />
        <span className="absolute bottom-6 left-6 h-4 w-4 border-b border-l border-hairline" />
        <span className="absolute bottom-6 right-6 h-4 w-4 border-b border-r border-hairline" />
      </div>

      <div className="absolute left-5 top-1/2 hidden -translate-y-1/2 xl:block">
        <div className="flex flex-col gap-9 border-l border-hairline pl-2.5 font-mono text-[9px] leading-none text-ink-muted/60">
          {RULER_MARKS.map((mark) => (
            <div key={mark} className="relative flex items-center">
              <span className="absolute -left-2.5 top-1/2 w-2 border-t border-hairline" />
              <span>{mark}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
