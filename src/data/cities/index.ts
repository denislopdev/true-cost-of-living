import type { CityProfile } from '../../types'
import edmonton from './edmonton.json'
import calgary from './calgary.json'
import vancouver from './vancouver.json'
import toronto from './toronto.json'
import ottawa from './ottawa.json'
import montreal from './montreal.json'
import victoria from './victoria.json'
import nyc from './nyc.json'
import la from './la.json'
import miami from './miami.json'
import london from './london.json'
import paris from './paris.json'
import berlin from './berlin.json'
import telAviv from './tel-aviv.json'
import dubai from './dubai.json'
import tokyo from './tokyo.json'
import custom from './custom.json'

/** Compare Cities default order (Custom last). */
export const COMPARE_CITY_IDS = [
  'edmonton',
  'calgary',
  'vancouver',
  'toronto',
  'ottawa',
  'montreal',
  'nyc',
  'la',
  'miami',
  'london',
  'paris',
  'berlin',
  'tel-aviv',
  'dubai',
  'tokyo',
  'custom',
] as const

const ALL: CityProfile[] = [
  edmonton,
  calgary,
  vancouver,
  toronto,
  ottawa,
  montreal,
  victoria,
  nyc,
  la,
  miami,
  london,
  paris,
  berlin,
  telAviv,
  dubai,
  tokyo,
  custom,
] as CityProfile[]

export const citiesById: Record<string, CityProfile> = Object.fromEntries(
  ALL.map((c) => [c.id, c]),
)

export function getCompareCities(): CityProfile[] {
  return COMPARE_CITY_IDS.map((id) => citiesById[id]).filter(Boolean)
}

export function getCity(id: string): CityProfile | undefined {
  return citiesById[id]
}

export function getVerifiedRent(cityId: string) {
  const city = citiesById[cityId]
  return city?.references.find(
    (r) => r.verified && r.category === 'housing.rent_2br_asking',
  )
}

export function allCities(): CityProfile[] {
  return ALL
}
