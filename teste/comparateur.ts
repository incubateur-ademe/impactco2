import type { FrameLocator, Page } from '@playwright/test'
import { expect } from '@playwright/test'

export const comparateurTest = async (page: Page | FrameLocator, prod?: boolean) => {
  await page.getByRole('button', { name: 'Ajouter un équivalent' }).click()
  await expect(page.getByTestId('selected-equivalents-number')).toHaveText('3')
  await page.getByRole('button', { name: 'Fruits et légumes 0 /' }).click()
  await page.getByLabel('Abricot').check()
  await expect(page.getByTestId('selected-equivalents-fruitsetlegumes-number')).toHaveText('1')
  await expect(page.getByTestId('selected-equivalents-number')).toHaveText('4')
  await page.getByRole('button', { name: 'Revenir au comparateur' }).click()

  await expect(page.getByTestId('comparateur-abricot-value')).toHaveText('68.9')
  await expect(page.getByTestId('comparateur-abricot-name')).toHaveText("kg d'abricot")

  await page.getByRole('button', { name: 'Comparer' }).nth(3).click()
  await expect(page.getByTestId('compared-equivalent-value')).toHaveText('145 kg CO₂e')

  await page.getByRole('button', { name: 'Ajouter un équivalent' }).click()
  await page.getByRole('button', { name: 'Fruits et légumes 0 /' }).click()
  await page.getByLabel('Ail').check()
  await expect(page.getByTestId('selected-equivalents-number')).toHaveText('4')
  await page.getByRole('button', { name: 'Revenir au comparateur' }).click()

  await expect(page.getByTestId('comparateur-ail-value')).toHaveText('378')
  await expect(page.getByTestId('comparateur-ail-name')).toHaveText("kg d'ail")

  await page.getByLabel("kg d'abricot").fill('5')
  await expect(page.getByTestId('compared-equivalent-value')).toHaveText('7.26 kg CO₂e')
  await expect(page.getByTestId('comparateur-ail-value')).toHaveText('18.9')

  await page.getByTestId('comparateur-tile-close').nth(0).click()
  await page.getByTestId('comparateur-tile-close').nth(0).click()
  await page.getByTestId('comparateur-tile-close').nth(0).click()

  await page.getByRole('button', { name: 'Ajouter un équivalent' }).click()
  await page.getByRole('button', { name: 'Fruits et légumes 1 /' }).click()
  await page.getByLabel('Tomate').check()
  await expect(page.getByTestId('selected-equivalents-number')).toHaveText('2')
  await page.getByRole('button', { name: 'Revenir au comparateur' }).click()

  await page.getByRole('button', { name: 'Ajouter un équivalent' }).click()
  await page.getByRole('button', { name: 'Transport 0 /' }).click()
  await page.getByRole('button', { name: 'Covoiturage électrique 0 /' }).click()
  await page.getByText('Covoiturage électrique (3').click()
  await expect(page.getByTestId('selected-equivalents-voitureelectrique+1-number')).toHaveText('1')
  await expect(page.getByTestId('selected-equivalents-transport-number')).toHaveText('1')
  await page.getByRole('button', { name: 'Revenir au comparateur' }).click()

  await expect(page.getByTestId('comparateur-voitureelectrique+2-value')).toHaveText('186')
  await page.getByRole('button', { name: 'Comparer les valeurs avec Covoiturage électrique (3 personnes)' }).click()
  await expect(page.getByTestId('compared-equivalent-link')).toHaveAttribute(
    'href',
    '/outils/transport/voitureelectrique+2'
  )
  await expect(page.getByTestId('input-base-value-unit')).toHaveText('km en covoiturage électrique (3 personnes)')
  await expect(page.getByTestId('compared-equivalent-value')).toHaveText('3.91 kg CO₂e')

  await page.getByRole('button', { name: 'Comparer les valeurs avec Abricot' }).click()
  await page.getByLabel("kg d'abricot").fill('5')

  await page.getByTestId('header-integrate-button').nth(0).click()
  await expect(page.getByTestId('clipboard-box')).toHaveText(
    `<script data-name="impact-co2" src="${prod ? 'https://impactco2.fr' : 'http://localhost:3000'}/iframe.js" data-type="comparateur" data-search="?value=5&comparisons=ail,tomate,voitureelectrique+2&equivalent=abricot&language=fr&theme=default"></script>`
  )

  await page.locator('label').filter({ hasText: 'Intégrer ma propre comparaison' }).locator('span').nth(1).click()
  await expect(page.getByTestId('clipboard-box')).toHaveText(
    `<script data-name="impact-co2" src="${prod ? 'https://impactco2.fr' : 'http://localhost:3000'}/iframe.js" data-type="comparateur" data-search="?&language=fr&theme=default"></script>`
  )

  await page.getByTestId('cancel-button').nth(0).click()
  await page.getByRole('button', { name: "kg d'abricot" }).click()
  await expect(page.getByTestId('comparateur-abricot-value')).toHaveText('68.9')
  await expect(page.getByTestId('comparateur-ail-value')).toHaveText('261')
  await expect(page.getByTestId('comparateur-voitureelectrique+2-value')).toHaveText('2,560')
}
