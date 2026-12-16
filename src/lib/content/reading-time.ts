const CJK = /[\u4e00-\u9fff\u3400-\u4dbf]/g;
const FENCE = /```[\s\S]*?```/g;
const LATIN_WORD = /[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g;

const CJK_PER_MINUTE = 320;
const LATIN_PER_MINUTE = 220;
const CODE_WEIGHT = 0.35;

function countWords(text: string): { cjk: number; latin: number } {
  const cjk = (text.match(CJK) ?? []).length;
  const latin = (text.replace(CJK, " ").match(LATIN_WORD) ?? []).length;
  return { cjk, latin };
}

export function estimateReadingTime(mdxContent: string): {
  wordCount: number;
  minutes: number;
} {
  const codeBlocks = mdxContent.match(FENCE) ?? [];
  const code = codeBlocks.join(" ");
  const prose = mdxContent.replace(FENCE, " ");

  const p = countWords(prose);
  const c = countWords(code);

  const cjk = p.cjk + c.cjk * CODE_WEIGHT;
  const latin = p.latin + c.latin * CODE_WEIGHT;

  const minutes = Math.max(
    1,
    Math.ceil(cjk / CJK_PER_MINUTE + latin / LATIN_PER_MINUTE),
  );

  return {
    wordCount: Math.round(cjk + latin),
    minutes,
  };
}
