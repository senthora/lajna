export type DogAreaSource = 'osm' | 'manual' | 'zagreb'

export type DogAreaProperties =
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

export type PointGeometry = {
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
    feature: DogAreaFeature
): feature is DogAreaFeature & { geometry: PolygonGeometry } =>
    feature.geometry.type === 'Polygon'

export const isPoint = (
    feature: DogAreaFeature
): feature is DogAreaFeature & { geometry: PointGeometry } =>
    feature.geometry.type === 'Point'
