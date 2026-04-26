import raw from './dogAreas.json'
import type { DogAreasCollection, DogAreaFeature } from './types'

const collection = raw as DogAreasCollection

export const dogAreas: DogAreaFeature[] = collection.features
