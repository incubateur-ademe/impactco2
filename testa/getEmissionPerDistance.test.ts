/**
 * @jest-environment node
 */

describe('getEmissionPerDistance', () => {
  test('peut être filtré par champ', async () => {
    const result = await fetch(
      'http://localhost:3000/api/getEmissionsPerDistance?km=3&fields=emoji,display&transportations=14'
    )

    expect(result.status).toBe(200)
    const data = await result.json()
    expect(data).toEqual([
      {
        id: 14,
        name: 'RER ou Transilien',
        emissions: { gco2e: 19.799999999999997, kgco2e: 0.019799999999999998, tco2e: 0.000019799999999999997 },
        display: { min: 11, max: 100 },
      },
    ])
  })

  test('peut renvoyer toutes les données de manière brute', async () => {
    const result = await fetch('http://localhost:3000/api/getEmissionsPerDistance')

    expect(result.status).toBe(200)
    const data = await result.json()
    expect(data).toEqual([
      { id: 1, name: 'Avion trajet court', emissions: { gco2e: 224.20000000000002, kgco2e: 0.2242, tco2e: 0.0002242 } },
      { id: 2, name: 'TGV', emissions: { gco2e: 2.3, kgco2e: 0.0023, tco2e: 0.0000023 } },
      { id: 3, name: 'Intercités', emissions: { gco2e: 5.8, kgco2e: 0.0058, tco2e: 0.0000057999999999999995 } },
      {
        id: 4,
        name: 'Voiture thermique',
        emissions: { gco2e: 214.17748322225032, kgco2e: 0.2141774832222503, tco2e: 0.0002141774832222503 },
      },
      {
        id: 5,
        name: 'Voiture électrique',
        emissions: { gco2e: 21.3350832222503, kgco2e: 0.0213350832222503, tco2e: 0.0000213350832222503 },
      },
      {
        id: 6,
        name: 'Autocar thermique',
        emissions: { gco2e: 33.14, kgco2e: 0.03314, tco2e: 0.000033140000000000005 },
      },
      { id: 30, name: 'Marche', emissions: { gco2e: 0, kgco2e: 0, tco2e: 0 } },
      { id: 7, name: 'Vélo mécanique', emissions: { gco2e: 0, kgco2e: 0, tco2e: 0 } },
      {
        id: 8,
        name: 'Vélo à assistance électrique',
        emissions: { gco2e: 2.2300000000000004, kgco2e: 0.00223, tco2e: 0.0000022300000000000002 },
      },
      { id: 9, name: 'Bus thermique', emissions: { gco2e: 113.5, kgco2e: 0.1135, tco2e: 0.00011350000000000001 } },
      { id: 10, name: 'Tramway', emissions: { gco2e: 3.8, kgco2e: 0.0038, tco2e: 0.0000038 } },
      { id: 11, name: 'Métro', emissions: { gco2e: 4.2, kgco2e: 0.0042, tco2e: 0.0000042 } },
      {
        id: 12,
        name: 'Scooter thermique',
        emissions: { gco2e: 60.400000000000006, kgco2e: 0.0604, tco2e: 0.000060400000000000004 },
      },
      {
        id: 13,
        name: 'Moto thermique (> 250 cm³)',
        emissions: { gco2e: 140, kgco2e: 0.14, tco2e: 0.00014000000000000001 },
      },
      { id: 14, name: 'RER ou Transilien', emissions: { gco2e: 6.6, kgco2e: 0.0066, tco2e: 0.0000066 } },
      { id: 15, name: 'TER', emissions: { gco2e: 22.9, kgco2e: 0.0229, tco2e: 0.0000229 } },
      { id: 16, name: 'Bus électrique', emissions: { gco2e: 9.5, kgco2e: 0.0095, tco2e: 0.0000095 } },
      { id: 17, name: 'Trottinette à assistance électrique', emissions: { gco2e: 2, kgco2e: 0.002, tco2e: 0.000002 } },
      {
        id: 31,
        name: 'Camping-car thermique (1 personne)',
        emissions: { gco2e: 423.5774832222503, kgco2e: 0.4235774832222503, tco2e: 0.0004235774832222503 },
      },
      { id: 32, name: 'Moto thermique (<= 250 cm³)', emissions: { gco2e: 53, kgco2e: 0.053, tco2e: 0.000053 } },
      { id: 33, name: 'Scooter électrique', emissions: { gco2e: 3.8848, kgco2e: 0.0038848, tco2e: 0.0000038848 } },
      {
        id: 34,
        name: 'Vélo cargo triporteur',
        emissions: { gco2e: 2.997, kgco2e: 0.002997, tco2e: 0.0000029970000000000003 },
      },
      {
        id: 35,
        name: 'Van thermique (1 personne)',
        emissions: { gco2e: 264.3706632222503, kgco2e: 0.2643706632222503, tco2e: 0.0002643706632222503 },
      },
      {
        id: 100,
        name: 'Voiture thermique (Petite - Essence - 1 personne)',
        emissions: { gco2e: 217.5614832222503, kgco2e: 0.2175614832222503, tco2e: 0.0002175614832222503 },
      },
      {
        id: 105,
        name: 'Voiture thermique (Petite - Diesel - 1 personne)',
        emissions: { gco2e: 172.2974832222503, kgco2e: 0.1722974832222503, tco2e: 0.0001722974832222503 },
      },
      {
        id: 110,
        name: 'Voiture électrique (Petite - 1 personne)',
        emissions: { gco2e: 20.2286832222503, kgco2e: 0.0202286832222503, tco2e: 0.0000202286832222503 },
      },
      {
        id: 115,
        name: 'Voiture hybride (Petite - Non rechargeable - 1 personne)',
        emissions: { gco2e: 179.8574832222503, kgco2e: 0.1798574832222503, tco2e: 0.00017985748322225028 },
      },
      {
        id: 120,
        name: 'Voiture hybride (Petite - Rechargeable - 1 personne)',
        emissions: { gco2e: 190.1690832222503, kgco2e: 0.1901690832222503, tco2e: 0.0001901690832222503 },
      },
      {
        id: 125,
        name: 'Voiture thermique (Moyenne - Essence - 1 personne)',
        emissions: { gco2e: 256.24948322225026, kgco2e: 0.2562494832222503, tco2e: 0.00025624948322225025 },
      },
      {
        id: 130,
        name: 'Voiture thermique (Moyenne - Diesel - 1 personne)',
        emissions: { gco2e: 214.17748322225032, kgco2e: 0.2141774832222503, tco2e: 0.0002141774832222503 },
      },
      {
        id: 135,
        name: 'Voiture électrique (Moyenne - 1 personne)',
        emissions: { gco2e: 21.3350832222503, kgco2e: 0.0213350832222503, tco2e: 0.0000213350832222503 },
      },
      {
        id: 140,
        name: 'Voiture hybride (Moyenne - Non rechargeable - 1 personne)',
        emissions: { gco2e: 198.5774832222503, kgco2e: 0.1985774832222503, tco2e: 0.0001985774832222503 },
      },
      {
        id: 145,
        name: 'Voiture hybride (Moyenne - Rechargeable - 1 personne)',
        emissions: { gco2e: 191.8286832222503, kgco2e: 0.1918286832222503, tco2e: 0.0001918286832222503 },
      },
      {
        id: 175,
        name: 'Voiture thermique (SUV - Essence - 1 personne)',
        emissions: { gco2e: 333.6254832222503, kgco2e: 0.3336254832222503, tco2e: 0.0003336254832222503 },
      },
      {
        id: 180,
        name: 'Voiture thermique (SUV - Diesel - 1 personne)',
        emissions: { gco2e: 256.0574832222503, kgco2e: 0.2560574832222503, tco2e: 0.0002560574832222503 },
      },
      {
        id: 185,
        name: 'Voiture électrique (SUV - 1 personne)',
        emissions: { gco2e: 24.1010832222503, kgco2e: 0.0241010832222503, tco2e: 0.0000241010832222503 },
      },
      {
        id: 190,
        name: 'Voiture hybride (SUV - Non rechargeable - 1 personne)',
        emissions: { gco2e: 236.0174832222503, kgco2e: 0.2360174832222503, tco2e: 0.00023601748322225031 },
      },
      {
        id: 195,
        name: 'Voiture hybride (SUV - Rechargeable - 1 personne)',
        emissions: { gco2e: 279.8414832222503, kgco2e: 0.2798414832222503, tco2e: 0.00027984148322225027 },
      },
      {
        id: 200,
        name: 'Voiture hybride',
        emissions: { gco2e: 198.5774832222503, kgco2e: 0.1985774832222503, tco2e: 0.0001985774832222503 },
      },
    ])

    expect(data.length).toBe(39)
  })
})
