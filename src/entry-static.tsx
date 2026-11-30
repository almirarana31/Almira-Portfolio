import { PassThrough } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { Shell } from './app/App'

export { metadata, publicRoutes } from './app/routes'

export function render(url: string) {
  return new Promise<string>((resolve, reject) => {
    const output = new PassThrough()
    output.setEncoding('utf8')
    let markup = ''
    output.on('data', chunk => { markup += chunk })
    output.on('end', () => resolve(markup))
    output.on('error', reject)
    const { pipe } = renderToPipeableStream(<StaticRouter location={url}><Shell/></StaticRouter>, {
      onAllReady() { pipe(output) },
      onError: reject,
      onShellError: reject,
    })
  })
}
