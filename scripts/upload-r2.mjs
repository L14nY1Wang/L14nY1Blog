#!/usr/bin/env node
/**
 * Zero-dependency Cloudflare R2 image uploader for VS Code + macOS Markdown writing.
 *
 * Supports two upload backends automatically:
 *   1. Direct S3 (AWS Signature V4 + native fetch) — when R2_ACCESS_KEY_ID & R2_SECRET_ACCESS_KEY are set.
 *   2. Wrangler OAuth fallback (`npx wrangler r2 object put --remote`) — works immediately after `npx wrangler login`!
 *
 * Usage:
 *   pnpm upload-img <image1> [image2 ...] [--alt "图片说明"] [--prefix posts]
 *   pnpm upload-clip [--alt "图片说明"] [--prefix posts]
 */
import crypto from "node:crypto"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { spawnSync } from "node:child_process"
import { fileURLToPath } from "node:url"

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(SCRIPT_DIR, "..")

const MIME_MAP = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
}

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/)
  for (const raw of lines) {
    const line = raw.trim()
    if (!line || line.startsWith("#")) continue
    const eq = line.indexOf("=")
    if (eq === -1) continue
    const key = line.slice(0, eq).trim()
    let val = line.slice(eq + 1).trim()
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1)
    }
    if (!process.env[key]) {
      process.env[key] = val
    }
  }
}

function extractMacClipboardImage() {
  if (process.platform !== "darwin") {
    throw new Error("--clipboard 仅支持 macOS，其他系统请传入本地图片路径。")
  }

  const tmpPath = path.join(
    os.tmpdir(),
    `r2-clip-${Date.now()}-${crypto.randomBytes(2).toString("hex")}.png`
  )
  const appleScript = [
    `set outPath to POSIX file "${tmpPath}"`,
    "try",
    "  set imgData to the clipboard as «class PNGf»",
    "on error",
    '  error "NO_IMAGE"',
    "end try",
    "set f to open for access outPath with write permission",
    "set eof of f to 0",
    "write imgData to f",
    "close access f",
  ]

  const res = spawnSync(
    "osascript",
    appleScript.flatMap((line) => ["-e", line]),
    { encoding: "utf8" }
  )

  if (res.status !== 0 || !fs.existsSync(tmpPath)) {
    throw new Error(
      "剪贴板中没有检测到 PNG 图片（请先截图或复制图片后再运行 pnpm upload-clip）。"
    )
  }

  return tmpPath
}

loadEnvFile(path.join(REPO_ROOT, ".env.local"))
loadEnvFile(path.join(REPO_ROOT, ".env"))

const rawArgs = process.argv.slice(2)
const clipboardMode = rawArgs.includes("--clipboard")

let altFlag = null
let prefixFlag = "posts"
const fileArgs = []

for (let i = 0; i < rawArgs.length; i++) {
  const arg = rawArgs[i]
  if (arg === "--clipboard") continue
  if (arg === "--alt" && rawArgs[i + 1]) {
    altFlag = rawArgs[++i]
    continue
  }
  if (arg === "--prefix" && rawArgs[i + 1]) {
    prefixFlag = rawArgs[++i]
    continue
  }
  if (!arg.startsWith("--")) {
    fileArgs.push(arg)
  }
}

if (!clipboardMode && fileArgs.length === 0) {
  console.error(
    '用法:\n  pnpm upload-img <本地图片路径...> [--alt "图片说明"] [--prefix posts]\n  pnpm upload-clip [--alt "图片说明"] [--prefix posts]'
  )
  process.exit(1)
}

const accountId = process.env.R2_ACCOUNT_ID?.trim()
const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim()
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim()
const bucket = process.env.R2_BUCKET?.trim()
const publicUrlBase = (
  process.env.R2_PUBLIC_URL ?? process.env.NEXT_PUBLIC_R2_PUBLIC_URL
)
  ?.trim()
  .replace(/\/+$/, "")

const missingBase = [
  ["R2_BUCKET", bucket],
  ["R2_PUBLIC_URL", publicUrlBase],
]
  .filter(([, val]) => !val)
  .map(([k]) => k)

if (missingBase.length > 0) {
  console.error(
    `缺少 Cloudflare R2 基础配置（请在 ${path.join(REPO_ROOT, ".env.local")} 中配置）:\n  - ${missingBase.join("\n  - ")}`
  )
  process.exit(1)
}

const useDirectS3 = Boolean(accountId && accessKeyId && secretAccessKey)

const hmac = (key, data) =>
  crypto.createHmac("sha256", key).update(data).digest()

async function uploadViaS3(body, objectKey, contentType) {
  const now = new Date()
  const payloadHash = crypto.createHash("sha256").update(body).digest("hex")
  const host = `${accountId}.r2.cloudflarestorage.com`
  const canonicalUri = `/${encodeURIComponent(bucket)}/${objectKey
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`

  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "")
  const dateStamp = amzDate.slice(0, 8)
  const region = "auto"
  const service = "s3"

  const headers = {
    "cache-control": "public, max-age=31536000, immutable",
    "content-type": contentType,
    host,
    "x-amz-content-sha256": payloadHash,
    "x-amz-date": amzDate,
  }

  const signedHeaderKeys = Object.keys(headers).sort()
  const canonicalHeaders = signedHeaderKeys
    .map((k) => `${k}:${headers[k]}\n`)
    .join("")
  const signedHeaders = signedHeaderKeys.join(";")

  const canonicalRequest = [
    "PUT",
    canonicalUri,
    "",
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join("\n")

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    crypto.createHash("sha256").update(canonicalRequest).digest("hex"),
  ].join("\n")

  const kDate = hmac(`AWS4${secretAccessKey}`, dateStamp)
  const kRegion = hmac(kDate, region)
  const kService = hmac(kRegion, service)
  const kSigning = hmac(kService, "aws4_request")
  const signature = crypto
    .createHmac("sha256", kSigning)
    .update(stringToSign)
    .digest("hex")

  const authorization = `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`
  const uploadEndpoint = `https://${host}${canonicalUri}`

  const res = await fetch(uploadEndpoint, {
    method: "PUT",
    headers: {
      "Cache-Control": headers["cache-control"],
      "Content-Type": headers["content-type"],
      "x-amz-content-sha256": payloadHash,
      "x-amz-date": amzDate,
      Authorization: authorization,
    },
    body,
  })

  if (!res.ok) {
    const errText = await res.text().catch(() => "")
    throw new Error(`S3 上传失败 (HTTP ${res.status}): ${errText}`)
  }
}

function uploadViaWrangler(resolvedFile, objectKey, contentType) {
  const res = spawnSync(
    "npx",
    [
      "--yes",
      "wrangler",
      "r2",
      "object",
      "put",
      `${bucket}/${objectKey}`,
      "--file",
      resolvedFile,
      "--remote",
      "--content-type",
      contentType,
      "--cache-control",
      "public, max-age=31536000, immutable",
    ],
    {
      encoding: "utf8",
      env: {
        ...process.env,
        WRANGLER_HIDE_BANNER: "true",
        WRANGLER_SEND_METRICS: "false",
      },
    }
  )

  if (res.status !== 0) {
    const detail = (res.stderr || res.stdout || "").trim()
    throw new Error(
      `Wrangler 上传失败（请确认已执行 npx wrangler login）:\n${detail}`
    )
  }
}

async function uploadOne(filePath, forcedBaseName = null) {
  const resolvedFile = path.resolve(filePath)
  if (!fs.existsSync(resolvedFile)) {
    throw new Error(`找不到文件: ${resolvedFile}`)
  }

  const ext = path.extname(resolvedFile).toLowerCase()
  const contentType = MIME_MAP[ext] ?? "application/octet-stream"
  const baseName =
    forcedBaseName ??
    (path
      .basename(resolvedFile, ext)
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/^-+|-+$/g, "") ||
      "image")

  const now = new Date()
  const yyyy = String(now.getUTCFullYear())
  const mm = String(now.getUTCMonth() + 1).padStart(2, "0")
  const shortHash = crypto.randomBytes(3).toString("hex")
  const prefix = prefixFlag.replace(/^\/+|\/+$/g, "")
  const objectKey = `${prefix}/${yyyy}/${mm}/${baseName}-${shortHash}${ext}`

  const body = fs.readFileSync(resolvedFile)

  if (useDirectS3) {
    await uploadViaS3(body, objectKey, contentType)
  } else {
    uploadViaWrangler(resolvedFile, objectKey, contentType)
  }

  return {
    objectKey,
    publicUrl: `${publicUrlBase}/${objectKey}`,
    altText: altFlag ?? baseName,
    sizeKb: (body.length / 1024).toFixed(1),
    mode: useDirectS3 ? "S3 API" : "Wrangler OAuth",
  }
}

const results = []
let tempClipFile = null

try {
  if (clipboardMode) {
    tempClipFile = extractMacClipboardImage()
    results.push(await uploadOne(tempClipFile, "clip"))
  } else {
    for (const file of fileArgs) {
      results.push(await uploadOne(file))
    }
  }
} finally {
  if (tempClipFile && fs.existsSync(tempClipFile)) {
    fs.unlinkSync(tempClipFile)
  }
}

const markdownLines = results.map((r) => `![${r.altText}](${r.publicUrl})`)
if (process.platform === "darwin") {
  spawnSync("pbcopy", { input: markdownLines.join("\n"), encoding: "utf8" })
}

for (const r of results) {
  console.log(`上传成功 [${r.mode}] (${r.sizeKb} KB)`)
  console.log(`URL:      ${r.publicUrl}`)
  console.log(`Markdown: ![${r.altText}](${r.publicUrl})`)
}
if (process.platform === "darwin") {
  console.log("(已自动复制 Markdown 链接到剪贴板，回 VS Code 直接 Cmd+V 粘贴即可)")
}
