import { spawn } from 'node:child_process'
import { setTimeout } from 'node:timers/promises'

const origin = 'http://127.0.0.1:4173'
const preview = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '4173', '--strictPort'], { stdio: ['ignore', 'pipe', 'inherit'] })
const stop = () => preview.kill()
process.once('SIGINT', stop)
process.once('SIGTERM', stop)
let started = false
preview.stdout.on('data', chunk => {
  process.stdout.write(chunk)
  started ||= String(chunk).includes(origin)
})
try {
  for (let attempt = 0; attempt < 100 && !started && preview.exitCode === null; attempt++) await setTimeout(100)
  if (!started) throw new Error('Could not start the production preview on ' + origin)
  const response = await fetch(origin)
  if (!response.ok || !(await response.text()).includes('Where technology')) throw new Error('Run npm run build before the browser tests.')
  const runner = spawn(process.execPath, ['node_modules/@playwright/test/cli.js', 'test', ...process.argv.slice(2)], { stdio: 'inherit' })
  process.exitCode = await new Promise((resolve, reject) => {
    runner.on('error', reject)
    runner.on('exit', code => resolve(code ?? 1))
  })
} finally {
  stop()
  process.removeListener('SIGINT', stop)
  process.removeListener('SIGTERM', stop)
}
