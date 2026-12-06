// Print resume.html to PDF with headless Edge. Two copies come out:
//   public/Stjepan-Erdeljac-Resume.pdf   for the website, without the phone number
//   resume/private/<same name>.pdf       for applications, with it (git-ignored)
// The phone number is read from resume/private/phone.txt, so it stays out of the repo.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const name = 'Stjepan-Erdeljac-Resume.pdf'
const edge = process.env.EDGE_PATH ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const template = fs.readFileSync(path.join(here, 'resume.html'), 'utf8')
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'resume-'))

function print(phone, out) {
  const page = path.join(tmp, 'resume.html')
  fs.writeFileSync(page, template.replace('<p class="contact">Port Coquitlam, BC (Metro Vancouver){{PHONE}}', () =>
    `<p class="contact">Port Coquitlam, BC (Metro Vancouver)${phone ? ` | ${phone}` : ''}`))
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.rmSync(out, { force: true })
  execFileSync(edge, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer',
    `--user-data-dir=${path.join(tmp, 'profile')}`, `--print-to-pdf=${out}`, pathToFileURL(page).href], { stdio: 'ignore' })
  // Edge's launcher can exit before the PDF is on disk, so wait for the file
  // to appear and stop growing.
  const sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms)
  const deadline = Date.now() + 30000
  let size = -1
  while (Date.now() < deadline) {
    const now = fs.existsSync(out) ? fs.statSync(out).size : -1
    if (now > 0 && now === size) break
    size = now
    sleep(500)
  }
  if (!fs.existsSync(out)) throw new Error(`resume: ${out} was not written`)
  console.log(`resume: wrote ${path.relative(root, out)}`)
}

print('', path.join(root, 'public', name))

const phoneFile = path.join(here, 'private', 'phone.txt')
if (fs.existsSync(phoneFile)) {
  print(fs.readFileSync(phoneFile, 'utf8').trim(), path.join(here, 'private', name))
} else {
  console.log('resume: no resume/private/phone.txt, so no application copy')
}
fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 })
