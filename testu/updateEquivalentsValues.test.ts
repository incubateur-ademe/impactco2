import { updateValues } from 'utils/Equivalent/updateValues'

describe('updateValues', () => {
  it('updates totals in grams while preserving metadata and unrelated entries', () => {
    const values = {
      pomme: { value: 10, category: 9, fr: 'Pomme' },
      autre: { value: 20, category: 13, fr: 'Autre' },
    }

    expect(updateValues(values, [{ slug: 'pomme', value: 1.25 }])).toEqual({
      pomme: { value: 1250, category: 9, fr: 'Pomme' },
      autre: values.autre,
    })
    expect(values.pomme.value).toBe(10)
  })

  it('rejects missing equivalents instead of creating entries without metadata', () => {
    expect(() => updateValues({}, [{ slug: 'absent', value: 1 }])).toThrow('Équivalent absent de values.json : absent')
  })

  it('rejects duplicate slugs and non-finite totals', () => {
    const values = { pomme: { value: 10 } }
    expect(() =>
      updateValues(values, [
        { slug: 'pomme', value: 1 },
        { slug: 'pomme', value: 2 },
      ])
    ).toThrow('Équivalent en double : pomme')
    expect(() => updateValues(values, [{ slug: 'pomme', value: Infinity }])).toThrow('Valeur invalide')
  })
})
