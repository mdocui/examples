import { readFileSync } from 'node:fs'
import { join } from 'node:path'

/** A file under src/app, read at build time so example pages show the code they run. */
export const source = (file: string) =>
	readFileSync(join(process.cwd(), 'src/app', file), 'utf8').replaceAll('\t', '  ')
