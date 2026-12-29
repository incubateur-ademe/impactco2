import type { RuleName } from '@incubateur-ademe/publicodes-empreinte-carbone-chauffage'
import chauffageRules from '@incubateur-ademe/publicodes-empreinte-carbone-chauffage'
import Engine from 'publicodes'
import { chauffage } from 'data/categories/chauffage'

const chauffageEquipmentMapping: Record<string, RuleName> = {
  chauffagegaz: 'CEREN . empreinte chauffage gaz par m2',
  chauffagefioul: 'CEREN . empreinte chauffage fioul par m2',
  chauffageelectrique: 'CEREN . empreinte chauffage électricité hors PAC par m2',
  pompeachaleur: 'CEREN . empreinte chauffage électricité PAC par m2',
  poeleagranule: 'CEREN . empreinte chauffage poêle granulés par m2',
  poeleabois: 'CEREN . empreinte chauffage poêle bûches par m2',
  chaudiereagranule: 'CEREN . empreinte chauffage chaudière granulés par m2',
  chaudiereabois: 'CEREN . empreinte chauffage chaudière bûches par m2',
  reseaudechaleur: 'CEREN . empreinte chauffage réseau de chaleur par m2',
}

export const extractChauffageValues = () => {
  const engine = new Engine(chauffageRules)

  for (const [slug, ruleName] of Object.entries(chauffageEquipmentMapping)) {
    try {
      const data = chauffage.find((item) => item.slug === slug)
      if (!data) {
        console.warn(`Aucune donnée trouvée pour le slug: ${slug}`)
        continue
      }

      data.total = engine.evaluate(ruleName).nodeValue as number

      console.log(`${slug}: ${data.total} kgCO2e`)
    } catch (error) {
      console.error(`Erreur lors de l'extraction de ${slug}:`, error)
    }
  }
}
