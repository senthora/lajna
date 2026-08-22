import raw from './dogAreas.json'
import type { DogAreaFeature, DogAreasCollection } from './types'

const collection = raw as DogAreasCollection

export const dogAreas: DogAreaFeature[] = collection.features
