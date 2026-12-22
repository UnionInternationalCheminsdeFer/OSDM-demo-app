import type { components } from "@/schemas/schema";

export type StopPlaceRef = {
    objectType: "StopPlaceRef";
    stopPlaceRef: string,
}

export type AddressRef = {
    objectType: "AddressRef";
    addressRef: string,
}

export type FareConnectionPointRef = {
    objectType: "FareConnectionPointRef";
    fareConnectionPointRef: string,
}

export type GeoPositionRef = {
    objectType: "GeoPositionRef";
    geoPositionRef: string,
}

export type PointOfInterestRef = {
    objectType: "PointOfInterestRef";
    pointOfInterestRef: string,
}

export const convertPlaceToRef = (place: components["schemas"]["Place"]):  StopPlaceRef | AddressRef | FareConnectionPointRef | GeoPositionRef | PointOfInterestRef => {
    switch (place.objectType) {
        case 'StopPlace': {
            return {
                objectType: "StopPlaceRef",
                stopPlaceRef: place.id
            }
        }
        case 'Address': {
            return {
                objectType: "AddressRef",
                addressRef: place.id
            }
        }
        case 'FareConnectionPoint': {
            return {
                objectType: "FareConnectionPointRef",
                fareConnectionPointRef: place.id
            }
        }
        case 'GeoPosition': {
            return {
                objectType: "GeoPositionRef",
                geoPositionRef: place.id
            }
        }
        case 'PointOfInterest': {
            return {
                objectType: "PointOfInterestRef",
                pointOfInterestRef: place.id
            }
        }
    }
    throw Error(`Unknown Place Type ${place.objectType} found. One of [ StopPlace | Address | FareConnectionPoint | GeoPosition | PointOfInterest] are expected.`)
}

// RFC 3339 date-time in local time with its UTC offset, e.g. 2026-12-22T18:57:11+01:00.
// OSDM asks for local time, so this must not be converted to UTC.
export const convertDateToOsdmDateTime = (date: Date): string => {
    const pad = (value: number) => String(value).padStart(2, '0')
    const offset = -date.getTimezoneOffset()
    const sign = offset < 0 ? '-' : '+'
    const absoluteOffset = Math.abs(offset)

    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
        + `T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
        + `${sign}${pad(Math.floor(absoluteOffset / 60))}:${pad(absoluteOffset % 60)}`
}

export const convertDateToOsdmDate = (date: Date): string => {
    return date.toISOString().split('T')[0]
}

export const convertOsdmDateToDate = (osdmDate: string): Date => {
    return new Date(osdmDate)
}


export const convertPassengerToAnonymousPassengerSpecification = (passenger: components['schemas']['Passenger']): components['schemas']['AnonymousPassengerSpecification'] => ({
    externalRef: passenger.externalRef,
    type: passenger.type,
    dateOfBirth: passenger.dateOfBirth,
});