import fs from 'fs'
import path from 'path'
import { categories } from '../data/categories'

const updateValues = <T extends { value: number }>(
  values: Record<string, T>,
  equivalents: {
    slug: string
    value: number
  }[]
): Record<string, T> => {
  const updated = { ...values }
  const seen = new Set<string>()

  for (const { slug, value } of equivalents) {
    if (seen.has(slug)) {
      throw new Error(`Équivalent en double : ${slug}`)
    }
    seen.add(slug)

    if (!Object.hasOwn(values, slug)) {
      throw new Error(`Équivalent absent de values.json : ${slug}`)
    }
    if (!Number.isFinite(value) || !Number.isFinite(value * 1000)) {
      throw new Error(`Valeur invalide pour l'équivalent : ${slug}`)
    }

    updated[slug] = { ...values[slug], value: value * 1000 }
  }

  return updated
}

const valuesPath = path.join(__dirname, '../utils/Equivalent/values.json')
const values = JSON.parse(fs.readFileSync(valuesPath, 'utf8')) as Record<string, { value: number }>
const equivalents = categories.flatMap((category) => category.equivalents || [])
const updated = updateValues(values, equivalents)

fs.writeFileSync(valuesPath, `${JSON.stringify(updated, null, 2)}\n`)
console.log(`Valeurs mises à jour pour ${equivalents.length} équivalents : ${valuesPath}`)
