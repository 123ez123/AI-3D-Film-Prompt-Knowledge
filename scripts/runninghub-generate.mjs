import fs from 'node:fs/promises'
import { createWriteStream } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { pipeline } from 'node:stream/promises'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const repoRoot = path.resolve(__dirname, '..')

const DEFAULT_OUTPUT_DIR = path.join(repoRoot, '05_项目资产', 'RunningHub生成')

const MODEL_DEFINITIONS = {
  'rh-image-x': {
    endpoint: '/openapi/v2/rhart-image-g/text-to-image',
    kind: 'text-x-low',
    maxReferenceImages: 0,
    requiresReference: false,
  },
  'rh-image-x-official': {
    endpoint: '/openapi/v2/rhart-image-x-official/text-to-image',
    kind: 'text-x-official',
    maxReferenceImages: 0,
    requiresReference: false,
  },
  'rh-image-v2': {
    endpoint: '/openapi/v2/rhart-image-n-g31-flash/image-to-image',
    kind: 'image-resolution',
    maxReferenceImages: 10,
    requiresReference: true,
  },
  'rh-image-v2-official': {
    endpoint: '/openapi/v2/rhart-image-n-g31-flash-official/image-to-image',
    kind: 'image-resolution',
    maxReferenceImages: 14,
    requiresReference: true,
  },
  'rh-image-pro': {
    endpoint: '/openapi/v2/rhart-image-n-pro/edit',
    kind: 'image-resolution',
    maxReferenceImages: 10,
    requiresReference: true,
  },
  'rh-image-pro-official': {
    endpoint: '/openapi/v2/rhart-image-n-pro-official/edit',
    kind: 'image-resolution',
    maxReferenceImages: 10,
    requiresReference: true,
  },
  'rh-image-g-2': {
    endpoint: '/openapi/v2/rhart-image-g-2/image-to-image',
    textEndpoint: '/openapi/v2/rhart-image-g-2/text-to-image',
    kind: 'image-resolution',
    maxReferenceImages: 10,
    requiresReference: false,
  },
  'rh-image-g-2-official': {
    endpoint: '/openapi/v2/rhart-image-g-2-official/image-to-image',
    textEndpoint: '/openapi/v2/rhart-image-g-2-official/text-to-image',
    kind: 'image-resolution-official',
    maxReferenceImages: 10,
    requiresReference: false,
  },
  'rh-image-g-1.5-official': {
    endpoint: '/openapi/v2/rhart-image-g-1.5-official/image-to-image',
    kind: 'image-g15',
    maxReferenceImages: 10,
    requiresReference: true,
  },
}

const ASPECT_TO_X_LOW_SIZE = {
  '1:1': '960x960',
  '9:16': '720x1280',
  '2:3': '720x1280',
  '3:4': '720x1280',
  '4:5': '720x1280',
  '16:9': '1280x720',
  '3:2': '1280x720',
  '4:3': '1280x720',
  '5:4': '1280x720',
  '21:9': '1280x720',
}

function printHelp() {
  console.log(`RunningHub standalone image generator

Usage:
  npm run rh:generate -- --prompt-file prompts/gem-village.txt --ref assets/fluorite.png --ref assets/village.png
  npm run rh:generate -- --prompt "A cinematic 3D animated frame..." --model rh-image-g-2 --aspect 16:9

Options:
  --prompt-file <path>      Read prompt from a UTF-8 text file.
  --prompt <text>           Prompt text. Used when --prompt-file is not provided.
  --ref <path>              Reference image path. Can be repeated.
  --model <name>            Primary RunningHub image model. Default: RUNNINGHUB_IMAGE_MODEL or rh-image-g-2.
  --compare-model <name>    Second model to run with the same prompt and references.
                            Default: RUNNINGHUB_COMPARE_MODEL or rh-image-v2.
  --no-compare              Run only the primary model.
  --aspect <ratio>          Aspect ratio. Default: 16:9.
  --image-size <1k|2k|4k>   Resolution tier for supported models. Default: 2k.
  --quality <low|medium|high|auto>
                              Quality for official models. Default: medium.
  --size <WxH>              Size for rh-image-g-1.5-official, e.g. 1536*1024.
  --out-dir <path>          Output directory. Default: 05_项目资产/RunningHub生成.
  --name <slug>             Output file prefix.
  --poll-ms <number>        Poll interval. Default: env or 5000.
  --timeout-ms <number>     Resolve timeout. Default: env or 600000.
  --dry-run                 Print request summary without submitting.
  --help                    Show this help.

Environment:
  Copy .env.example to .env and set RUNNINGHUB_API_KEY.
`)
}

function parseArgs(argv) {
  const args = {
    refs: [],
    aspect: '16:9',
    imageSize: '2k',
    quality: 'medium',
    compare: true,
    outDir: DEFAULT_OUTPUT_DIR,
    dryRun: false,
  }

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    const next = () => {
      i += 1
      if (i >= argv.length) throw new Error(`Missing value for ${arg}`)
      return argv[i]
    }

    if (arg === '--help' || arg === '-h') args.help = true
    else if (arg === '--prompt-file') args.promptFile = next()
    else if (arg === '--prompt') args.prompt = next()
    else if (arg === '--ref') args.refs.push(next())
    else if (arg === '--model') args.model = next()
    else if (arg === '--compare-model') args.compareModel = next()
    else if (arg === '--no-compare') args.compare = false
    else if (arg === '--aspect') args.aspect = next()
    else if (arg === '--image-size') args.imageSize = next()
    else if (arg === '--quality') args.quality = next()
    else if (arg === '--size') args.size = next()
    else if (arg === '--out-dir') args.outDir = next()
    else if (arg === '--name') args.name = next()
    else if (arg === '--poll-ms') args.pollMs = Number(next())
    else if (arg === '--timeout-ms') args.timeoutMs = Number(next())
    else if (arg === '--dry-run') args.dryRun = true
    else throw new Error(`Unknown argument: ${arg}`)
  }

  return args
}

async function loadDotEnv() {
  const envPath = path.join(repoRoot, '.env')
  let text = ''
  try {
    text = await fs.readFile(envPath, 'utf8')
  } catch {
    return
  }

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const index = line.indexOf('=')
    if (index === -1) continue
    const key = line.slice(0, index).trim()
    const value = line.slice(index + 1).trim().replace(/^["']|["']$/g, '')
    if (!(key in process.env)) process.env[key] = value
  }
}

function resolvePath(inputPath) {
  return path.isAbsolute(inputPath) ? inputPath : path.resolve(repoRoot, inputPath)
}

async function readPrompt(args) {
  if (args.promptFile) {
    return fs.readFile(resolvePath(args.promptFile), 'utf8')
  }
  if (args.prompt) return args.prompt
  throw new Error('Please provide --prompt-file or --prompt')
}

function requireApiKey() {
  const key = process.env.RUNNINGHUB_API_KEY
  if (!key) {
    throw new Error('Missing RUNNINGHUB_API_KEY. Copy .env.example to .env and fill the key.')
  }
  return key
}

function apiUrl(pathname) {
  const baseUrl = (process.env.RUNNINGHUB_BASE_URL || 'https://www.runninghub.cn').replace(/\/$/, '')
  return `${baseUrl}${pathname.startsWith('/') ? pathname : `/${pathname}`}`
}

async function parseJsonResponse(response, fallback) {
  const text = await response.text()
  let payload
  try {
    payload = text ? JSON.parse(text) : null
  } catch {
    payload = text
  }

  if (!response.ok) {
    const detail = typeof payload === 'string'
      ? payload
      : payload?.message || payload?.msg || payload?.error || response.statusText
    throw new Error(`${fallback}: ${response.status} ${detail}`)
  }

  return payload
}

async function requestJson(pathname, body) {
  const response = await fetch(apiUrl(pathname), {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${requireApiKey()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
  return parseJsonResponse(response, 'RunningHub request failed')
}

function detectMime(filename) {
  const ext = path.extname(filename).toLowerCase()
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg'
  if (ext === '.webp') return 'image/webp'
  if (ext === '.gif') return 'image/gif'
  return 'image/png'
}

async function uploadFile(filePath) {
  const filename = path.basename(filePath)
  const buffer = await fs.readFile(filePath)
  const formData = new FormData()
  formData.append('file', new Blob([new Uint8Array(buffer)], { type: detectMime(filename) }), filename)

  const response = await fetch(apiUrl('/openapi/v2/media/upload/binary'), {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${requireApiKey()}`,
    },
    body: formData,
  })
  const payload = await parseJsonResponse(response, 'RunningHub upload failed')
  if (payload.code !== undefined && payload.code !== 0 && payload.code !== 200) {
    throw new Error(`RunningHub upload failed: ${payload.message || payload.msg || payload.code}`)
  }
  const data = payload.data || {}
  const downloadUrl = data.download_url || data.downloadUrl
  const fileName = data.fileName || data.filename
  if (!downloadUrl || !fileName) {
    throw new Error(`RunningHub upload did not return download_url: ${JSON.stringify(payload)}`)
  }
  return {
    sourcePath: filePath,
    fileName,
    downloadUrl,
    size: data.size,
    type: data.type,
  }
}

function normalizeModel(modelName) {
  const model = (modelName || process.env.RUNNINGHUB_IMAGE_MODEL || 'rh-image-g-2').trim().toLowerCase()
  const definition = MODEL_DEFINITIONS[model]
  if (!definition) {
    throw new Error(`Unsupported RunningHub image model: ${model}`)
  }
  return { name: model, ...definition }
}

function normalizeModels(args) {
  const primary = normalizeModel(args.model)
  if (!args.compare) return [primary]

  const compareName = args.compareModel || process.env.RUNNINGHUB_COMPARE_MODEL || 'rh-image-v2'
  const compare = normalizeModel(compareName)
  if (compare.name === primary.name) return [primary]
  return [primary, compare]
}

function normalizeResolution(value) {
  const normalized = String(value || '2k').trim().toLowerCase()
  if (normalized === '2k' || normalized === '4k') return normalized
  return '1k'
}

function normalizeQuality(value) {
  const normalized = String(value || 'medium').trim().toLowerCase()
  if (['low', 'medium', 'high', 'auto'].includes(normalized)) return normalized
  return 'medium'
}

function buildBody({ prompt, model, uploads, args }) {
  const imageUrls = uploads.map((item) => item.downloadUrl)

  if (model.kind === 'text-x-low') {
    return {
      endpoint: model.endpoint,
      body: {
        model: 'g-4.2',
        prompt,
        aspectRatio: ASPECT_TO_X_LOW_SIZE[args.aspect] || '1280x720',
      },
    }
  }

  if (model.kind === 'text-x-official') {
    return {
      endpoint: model.endpoint,
      body: {
        prompt,
        aspectRatio: args.aspect,
        outputFormat: 'jpeg',
      },
    }
  }

  if (model.kind === 'image-g15') {
    return {
      endpoint: model.endpoint,
      body: {
        prompt,
        imageUrls,
        size: args.size || (args.aspect === '9:16' ? '1024*1536' : args.aspect === '1:1' ? '1024*1024' : '1536*1024'),
        quality: 'medium',
        background: 'auto',
      },
    }
  }

  if (model.kind === 'image-resolution-official') {
    const endpoint = imageUrls.length === 0 && model.textEndpoint ? model.textEndpoint : model.endpoint
    return {
      endpoint,
      body: {
        ...(imageUrls.length ? { imageUrls } : {}),
        prompt,
        aspectRatio: args.aspect,
        resolution: normalizeResolution(args.imageSize),
        quality: normalizeQuality(args.quality),
      },
    }
  }

  const endpoint = imageUrls.length === 0 && model.textEndpoint ? model.textEndpoint : model.endpoint
  return {
    endpoint,
    body: {
      ...(imageUrls.length ? { imageUrls } : {}),
      prompt,
      aspectRatio: args.aspect,
      resolution: normalizeResolution(args.imageSize),
    },
  }
}

async function submitTask(endpoint, body) {
  const payload = await requestJson(endpoint, body)
  if (payload.errorCode || payload.status === 'FAILED') {
    throw new Error(`RunningHub task submit failed: ${payload.errorMessage || payload.errorCode || 'unknown error'}`)
  }
  if (!payload.taskId) {
    throw new Error(`RunningHub did not return taskId: ${JSON.stringify(payload)}`)
  }
  return payload.taskId
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function waitTask(taskId, args) {
  const pollMs = Number.isFinite(args.pollMs)
    ? args.pollMs
    : Number(process.env.RUNNINGHUB_POLL_INTERVAL_MS || 5000)
  const timeoutMs = Number.isFinite(args.timeoutMs)
    ? args.timeoutMs
    : Number(process.env.RUNNINGHUB_RESOLVE_TIMEOUT_MS || 600000)
  const startedAt = Date.now()

  while (Date.now() - startedAt < timeoutMs) {
    const payload = await requestJson('/openapi/v2/query', { taskId })
    const status = payload.status || 'UNKNOWN'
    console.log(`[runninghub] task ${taskId}: ${status}`)

    if (status === 'FAILED') {
      throw new Error(`RunningHub task failed: ${payload.errorMessage || JSON.stringify(payload.failedReason || payload)}`)
    }

    if (status === 'SUCCESS') {
      const resultUrl = payload.results?.find((item) => item.url)?.url
      if (!resultUrl) {
        throw new Error(`RunningHub task completed without result URL: ${JSON.stringify(payload)}`)
      }
      return { payload, resultUrl }
    }

    await sleep(pollMs)
  }

  throw new Error(`RunningHub task timed out after ${timeoutMs}ms`)
}

async function downloadFile(url, outputPath) {
  const response = await fetch(url)
  if (!response.ok || !response.body) {
    throw new Error(`Download failed: ${response.status} ${response.statusText}`)
  }
  await pipeline(response.body, createWriteStream(outputPath))
}

async function readImageDimensions(filePath) {
  const buffer = await fs.readFile(filePath)
  if (
    buffer.length >= 24 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return {
      width: buffer.readUInt32BE(16),
      height: buffer.readUInt32BE(20),
    }
  }

  if (buffer.length >= 4 && buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2
    while (offset < buffer.length) {
      if (buffer[offset] !== 0xff) break
      const marker = buffer[offset + 1]
      const length = buffer.readUInt16BE(offset + 2)
      if (marker >= 0xc0 && marker <= 0xc3) {
        return {
          width: buffer.readUInt16BE(offset + 7),
          height: buffer.readUInt16BE(offset + 5),
        }
      }
      offset += 2 + length
    }
  }

  return null
}

function timestamp() {
  const date = new Date()
  const pad = (number) => String(number).padStart(2, '0')
  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
    '-',
    pad(date.getHours()),
    pad(date.getMinutes()),
    pad(date.getSeconds()),
  ].join('')
}

function slugify(value) {
  return String(value || 'runninghub')
    .trim()
    .replace(/[\\/:*?"<>|]+/g, '-')
    .replace(/\s+/g, '-')
    .slice(0, 60) || 'runninghub'
}

async function main() {
  await loadDotEnv()
  const args = parseArgs(process.argv.slice(2))
  if (args.help) {
    printHelp()
    return
  }

  const prompt = (await readPrompt(args)).trim()
  if (!prompt) throw new Error('Prompt is empty')

  const models = normalizeModels(args)
  for (const model of models) {
    if (model.requiresReference && args.refs.length === 0) {
      throw new Error(`${model.name} requires at least one --ref image`)
    }
  }

  const referencePaths = args.refs.map(resolvePath)
  const maxReferenceImages = Math.max(...models.map((model) => model.maxReferenceImages))
  const selectedReferencePaths = referencePaths.slice(0, maxReferenceImages)

  console.log('[runninghub] models:', models.map((model) => model.name).join(', '))
  console.log('[runninghub] prompt length:', prompt.length)
  console.log('[runninghub] references:', selectedReferencePaths.length)

  if (args.dryRun) {
    const uploads = selectedReferencePaths.map((ref) => ({ downloadUrl: `uploaded://${path.basename(ref)}` }))
    const dryRuns = models.map((model) => {
      const modelUploads = uploads.slice(0, model.maxReferenceImages)
      const dryBody = buildBody({ prompt, model, uploads: modelUploads, args })
      return {
        model: model.name,
        endpoint: dryBody.endpoint,
        body: dryBody.body,
        references: selectedReferencePaths.slice(0, model.maxReferenceImages),
      }
    })
    console.log(JSON.stringify(dryRuns, null, 2))
    return
  }

  const uploads = []
  for (const ref of selectedReferencePaths) {
    console.log('[runninghub] uploading:', ref)
    uploads.push(await uploadFile(ref))
  }

  const outDir = resolvePath(args.outDir)
  await fs.mkdir(outDir, { recursive: true })

  const submitted = await Promise.all(models.map(async (model) => {
    const modelUploads = uploads.slice(0, model.maxReferenceImages)
    const { endpoint, body } = buildBody({ prompt, model, uploads: modelUploads, args })
    console.log(`[runninghub] ${model.name} endpoint:`, endpoint)
    const taskId = await submitTask(endpoint, body)
    console.log(`[runninghub] ${model.name} submitted task:`, taskId)
    return { model, endpoint, body, taskId, uploads: modelUploads }
  }))

  const resolvedResults = await Promise.all(submitted.map(async (item) => {
    const resolved = await waitTask(item.taskId, args)
    const prefix = `${timestamp()}-${slugify(args.name || 'runninghub')}-${item.model.name}`
    const imagePath = path.join(outDir, `${prefix}.png`)
    const manifestPath = path.join(outDir, `${prefix}.json`)

    await downloadFile(resolved.resultUrl, imagePath)
    const dimensions = await readImageDimensions(imagePath)
    await fs.writeFile(manifestPath, JSON.stringify({
      createdAt: new Date().toISOString(),
      model: item.model.name,
      endpoint: item.endpoint,
      taskId: item.taskId,
      request: {
        aspectRatio: item.body.aspectRatio,
        resolution: item.body.resolution,
        quality: item.body.quality,
        size: item.body.size,
        referenceCount: Array.isArray(item.body.imageUrls) ? item.body.imageUrls.length : 0,
        bodyKeys: Object.keys(item.body),
      },
      prompt,
      aspectRatio: args.aspect,
      imageSize: args.imageSize,
      quality: args.quality,
      size: args.size,
      dimensions,
      references: item.uploads,
      resultUrl: resolved.resultUrl,
      imagePath,
      response: resolved.payload,
    }, null, 2), 'utf8')

    console.log(`[runninghub] ${item.model.name} saved image:`, imagePath)
    console.log(`[runninghub] ${item.model.name} saved manifest:`, manifestPath)
    return { model: item.model.name, imagePath, manifestPath }
  }))

  console.log('[runninghub] completed:', JSON.stringify(resolvedResults, null, 2))
}

main().catch((error) => {
  console.error('[runninghub] ERROR:', error instanceof Error ? error.message : error)
  process.exitCode = 1
})
