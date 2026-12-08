import fs from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { getConfig } from '../src/cli/config'

function createProject(viteConfig: string) {
  const dir = fs.mkdtempSync(resolve(tmpdir(), 'rattail-config-'))
  fs.writeFileSync(resolve(dir, 'vite.config.mjs'), viteConfig)
  vi.spyOn(process, 'cwd').mockReturnValue(dir)
  return dir
}

describe('getConfig', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should read rattail from an object config', async () => {
    createProject(`export default { rattail: { clean: 'dist' } }`)

    expect(await getConfig()).toEqual({ clean: 'dist' })
  })

  it('should call a function config with a vite config env', async () => {
    createProject(`export default ({ command, mode }) => ({ rattail: { clean: [command, mode] } })`)

    expect(await getConfig()).toEqual({ clean: ['serve', 'development'] })
  })

  it('should return an empty config when there is no rattail field', async () => {
    createProject(`export default {}`)

    expect(await getConfig()).toEqual({})
  })
})
