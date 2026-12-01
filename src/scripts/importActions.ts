import 'dotenv/config'
import { computedEquivalents } from 'src/providers/equivalents'
import { categories } from 'src/data/categories'
import { getAllNotionDBUncached } from '../utils/notion'
import { prismaClient } from 'src/utils/prismaClient'

const allCategories = ['Quiz', 'Repas', 'Télétravail', ...categories.map((category) => category.name)]
const extraIcons = ['mobiliteactive', 'truellejardin', 'ferry', 'panneausolaire']

const importFromNotion = async () => {
  if (process.env.AUTO_IMPORT_ACTIONS !== 'true') {
    return
  }

  const results = await getAllNotionDBUncached<{
    published_at: { date: { start: string } }
    slug: { rich_text: ({ plain_text: string } | undefined)[] }
    long_description_fr: { rich_text: ({ plain_text: string } | undefined)[] }
    long_description_en: { rich_text: ({ plain_text: string } | undefined)[] }
    seo_description_fr: { rich_text: ({ plain_text: string } | undefined)[] }
    seo_description_en: { rich_text: ({ plain_text: string } | undefined)[] }
    front_title_fr: { title: ({ plain_text: string } | undefined)[] }
    front_title_en: { rich_text: ({ plain_text: string } | undefined)[] }
    further_explore_fr: { rich_text: ({ plain_text: string } | undefined)[] }
    further_explore_en: { rich_text: ({ plain_text: string } | undefined)[] }
    tips_fr: { rich_text: ({ plain_text: string } | undefined)[] }
    tips_en: { rich_text: ({ plain_text: string } | undefined)[] }
    financial_incentives_fr: { rich_text: ({ plain_text: string } | undefined)[] }
    financial_incentives_en: { rich_text: ({ plain_text: string } | undefined)[] }
    ico2_outils: { multi_select: { name: string }[] }
    ico2_top_action_outils: { multi_select: { name: string }[] }
    ico2_top_action_equivalents: { multi_select: { name: string }[] }
    ico2_linked_action_equivalents: { multi_select: { name: string }[] }
    ico2_action_picto: { select: { name: string } }
    ico2_couleur_picto_action: { select: { name: string } }
    theme: { select: { name: string } }
  }>('https://api.notion.com/v1/databases/3506523d57d7803ca43ccc0e947eb369/query')

  console.log(`Importing ${results.length} Actions from Notion`)

  const existingsActions = await prismaClient.action.findMany({
    select: {
      slug: true,
      id: true,
    },
  })
  let created = 0
  let updated = 0
  let skipped = 0
  let errored = 0
  const slugs: string[] = []
  for (const result of results) {
    const slug = result.properties.slug.rich_text.map((text) => text?.plain_text).join('')
    if (!result.properties.published_at.date) {
      console.log(`Skipping Action ${result.id} - ${slug} because it is not published`)
      skipped++
      continue
    }

    console.log(`Importing Action ${result.id} - ${slug}`)

    const action = {
      slug,
      thematique: result.properties.theme.select?.name || '',
      icon: result.properties.ico2_action_picto.select?.name || '',
      tools: result.properties.ico2_outils.multi_select.map((select) => select.name),
      topTools: result.properties.ico2_top_action_outils.multi_select.map((select) => select.name),
      topEquivalents: result.properties.ico2_top_action_equivalents.multi_select.map((select) => select.name),
      linkedEquivalents: result.properties.ico2_linked_action_equivalents.multi_select.map((select) => select.name),

      frTitle: JSON.stringify(result.properties.front_title_fr.title),
      frDescription: JSON.stringify(result.properties.seo_description_fr.rich_text),
      frUnderstanding: JSON.stringify(result.properties.long_description_fr.rich_text),
      frAlso: JSON.stringify(result.properties.further_explore_fr.rich_text),
      frAction: JSON.stringify(result.properties.tips_fr.rich_text),
      frBenefits: JSON.stringify(result.properties.financial_incentives_fr.rich_text),

      enTitle: JSON.stringify(result.properties.front_title_en.rich_text),
      enDescription: JSON.stringify(result.properties.seo_description_en.rich_text),
      enUnderstanding: JSON.stringify(result.properties.long_description_en.rich_text),
      enAlso: JSON.stringify(result.properties.further_explore_en.rich_text),
      enAction: JSON.stringify(result.properties.tips_en.rich_text),
      enBenefits: JSON.stringify(result.properties.financial_incentives_en.rich_text),
    }

    const [icon] = action.icon?.split('+') || []
    if (action.icon && !computedEquivalents.some((computed) => computed.slug === icon) && !extraIcons.includes(icon)) {
      console.log(`Error importing Action ${result.id} - ${slug} because it has unknown icon`, action.icon)
      errored++
      continue
    }

    if (
      action.topEquivalents.some((equivalent) => {
        const [slug] = equivalent.split('+')
        return !computedEquivalents.find((computed) => computed.slug === slug)
      })
    ) {
      console.log(
        `Error importing Action ${result.id} - ${slug} because it has unknown top equivalents`,
        action.topEquivalents
      )
      errored++
      continue
    }

    if (
      action.linkedEquivalents.some((equivalent) => {
        const [slug] = equivalent.split('+')
        return !computedEquivalents.find((computed) => computed.slug === slug)
      })
    ) {
      console.log(
        `Error importing Action ${result.id} - ${slug} because it has unknown linked equivalents`,
        action.linkedEquivalents
      )
      errored++
      continue
    }

    if (
      action.tools.some((category) => {
        return !allCategories.find((c) => c === category)
      })
    ) {
      console.log(`Error importing Action ${result.id} - ${slug} because it has unknown tools`, action.tools)
      errored++
      continue
    }

    if (
      action.topTools.some((category) => {
        return !allCategories.find((c) => c === category)
      })
    ) {
      console.log(`Error importing Action ${result.id} - ${slug} because it has unknown top tools`, action.topTools)
      errored++
      continue
    }

    const existingAction = existingsActions.find((action) => action.slug === slug)
    if (existingAction) {
      await prismaClient.action.update({
        where: {
          id: existingAction.id,
        },
        data: {
          ...action,
        },
      })
      updated++
    } else {
      await prismaClient.action.create({
        data: action,
      })
      created++
    }
    slugs.push(slug)
  }

  const deleted =
    errored > 0
      ? { count: 0 }
      : await prismaClient.action.deleteMany({
          where: {
            slug: {
              notIn: slugs,
            },
          },
        })

  console.log(`Imported ${created} Actions from Notion`)
  console.log(`Skipped ${skipped} Actions from Notion`)
  console.log(`Updated ${updated} Actions from Notion`)
  console.log(`Deleted ${deleted.count} Actions from Notion`)
  console.log(`Invalid ${errored} Actions from Notion`)
}

importFromNotion()
