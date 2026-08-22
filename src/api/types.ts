type DogAreaSource = 'osm' | 'manual' | 'zagreb'

type DogAreaProperties =
  | {
      id: number
      name?: string
      source: DogAreaSource
      radius: number
    }
  | {
      id: number
      name?: string
      source: DogAreaSource
      radius?: never
    }

export type PolygonGeometry = {
  type: 'Polygon'
  coordinates: number[][][]
}

type PointGeometry = {
  type: 'Point'
  coordinates: [number, number]
}

export type DogAreaFeature = {
  type: 'Feature'
  properties: DogAreaProperties
  geometry: PolygonGeometry | PointGeometry
}

export type DogAreasCollection = {
  type: 'FeatureCollection'
  features: DogAreaFeature[]
}

export const isPolygon = (
  feature: DogAreaFeature,
): feature is DogAreaFeature & { geometry: PolygonGeometry } => feature.geometry.type === 'Polygon'
