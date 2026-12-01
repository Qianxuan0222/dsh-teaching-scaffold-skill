/** teaching-scaffold skill provider: reads assets/teaching-scaffold/SKILL.md and registers it with the DSH skill registry. */

import { readFile } from 'node:fs/promises'
import { isAbsolute, join, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse as parseYaml } from 'yaml'
import { BUNDLED_SKILL_RANK } from '@deepseek-ai/dsh-skill'

const SKILL_NAME = 'teaching-scaffold'

export const name = 'teaching-scaffold-skill'
export const inject = ['skills']

function parseSkill(raw) {
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/u.exec(raw)
  if (!frontmatter?.[1]) throw new Error(`teaching-scaffold: ${SKILL_NAME}/SKILL.md has no YAML frontmatter`)
  const metadata = parseYaml(frontmatter[1])
  const description = typeof metadata === 'object' && metadata !== null && 'description' in metadata ? metadata.description : undefined
  if (typeof description !== 'string' || description.length === 0) {
    throw new Error(`teaching-scaffold: ${SKILL_NAME}/SKILL.md has no description`)
  }
  return { description, content: raw.slice(frontmatter[0].length).trim() }
}

export function apply(ctx, config) {
  const assetRoot = config.assetRoot ?? fileURLToPath(new URL('./assets/', import.meta.url))
  if (!isAbsolute(assetRoot)) throw new Error('teaching-scaffold: assetRoot must be an absolute directory')
  const skillDir = join(assetRoot, SKILL_NAME)
  const locator = join(skillDir, 'SKILL.md')

  async function readSkill(signal) {
    const raw = await readFile(locator, { encoding: 'utf8', signal })
    return parseSkill(raw)
  }

  ctx.skills.registerProvider(control => ({
    name: 'teaching-scaffold',
    async list(options) {
      try {
        const read = await readSkill(options.signal)
        return {
          candidates: [{
            name: SKILL_NAME,
            description: read.description,
            invocation: { modelInvocable: true, userInvocable: true },
            provider: 'teaching-scaffold',
            source: 'bundled',
            rank: BUNDLED_SKILL_RANK,
            resourceBase: { kind: 'directory', path: skillDir.split(sep).join('/') },
            locator
          }],
          complete: true
        }
      } catch (error) {
        ctx.logger.warn(`teaching-scaffold: skill "${SKILL_NAME}" is unavailable: ${String(error)}`)
        return { candidates: [], complete: false }
      }
    },
    async get(candidate, options) {
      const read = await readSkill(options.signal)
      const { rank: _rank, locator: _locator, ...summary } = candidate
      return { ...summary, content: read.content }
    }
  }))
}
