import axios from 'axios'
import fs from 'fs'
import { pipeline } from 'stream/promises'
import values from '../utils/Equivalent/values.json'

const downloadImage = async (slug: string, language: string) => {
  const response = await axios.get(`http://localhost:3000/api/dynamics/equivalents/${slug}?language=${language}`, {
    responseType: 'stream',
  })
  await pipeline(response.data, fs.createWriteStream(`./public/meta/${slug}-${language}.png`))
}

const getEquivalentsImage = async () => {
  const slugs = Object.keys(values)
  for (const index in slugs) {
    const slug = slugs[index]
    for (const language of ['fr', 'es', 'en']) {
      await downloadImage(slug, language)
    }

    if (
      slug === 'voiturethermique' ||
      slug === 'voitureelectrique' ||
      slug === 'voiturehybride' ||
      (slug.startsWith('voiture-') && slug !== 'voiture-lille-nimes')
    ) {
      for (let i = 1; i < 5; i++) {
        for (const language of ['fr', 'es', 'en']) {
          await downloadImage(`${slug}+${i}`, language)
        }
      }
    }
  }
}

getEquivalentsImage().catch((error) => {
  console.error('Erreur lors du téléchargement des images :', error)
  process.exitCode = 1
})
