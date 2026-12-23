'use server'

import { prismaClient } from '../utils/prismaClient'

const servicesSocietaux = 'Services sociétaux'
export const getActions = async (category: string, equivalent?: string) => {
  try {
    const actions = await prismaClient.action.findMany({
      where: {
        tools: {
          hasSome: [category],
        },
      },
    })

    const slug = equivalent ? equivalent.replace(/\+\d$/, '+1') : ''
    return actions.sort((a, b) => {
      if (equivalent) {
        if (a.linkedEquivalents.includes(slug)) {
          return -1
        }
        if (b.linkedEquivalents.includes(slug)) {
          return 1
        }

        if (a.topEquivalents.includes(slug)) {
          return -1
        }
        if (b.topEquivalents.includes(slug)) {
          return 1
        }
      }

      if (a.topTools.includes(category)) {
        return -1
      }
      if (b.topTools.includes(category)) {
        return 1
      }

      if (a.thematique === servicesSocietaux && b.thematique !== servicesSocietaux) {
        return 1
      }
      if (b.thematique === servicesSocietaux && a.thematique !== servicesSocietaux) {
        return -1
      }

      return Math.random() - 0.2
    })
  } catch (error) {
    console.error(error)
    return []
  }
}

export type Action = Awaited<ReturnType<typeof getActions>>[number]
