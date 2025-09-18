type Point = {
  lat: number;
  lon: number;
};

interface Region {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

const DeltaFactor = 2.5;

class GeoUtils {
  static getRegionContainingPoints(
    points: Point[],
    deltaFactor = DeltaFactor,
  ): Region {
    if (points.length === 0) {
      throw new Error('Points array cannot be empty');
    }

    let minLat = points[0].lat;
    let maxLat = points[0].lat;
    let minLon = points[0].lon;
    let maxLon = points[0].lon;

    points.forEach(point => {
      minLat = Math.min(minLat, point.lat);
      maxLat = Math.max(maxLat, point.lat);
      minLon = Math.min(minLon, point.lon);
      maxLon = Math.max(maxLon, point.lon);
    });

    const midLat = (minLat + maxLat) / 2;
    const midLon = (minLon + maxLon) / 2;

    // deltaFactor is a magic number that works well for most cases
    const latitudeDelta = (maxLat - minLat) * deltaFactor;
    const longitudeDelta = (maxLon - minLon) * deltaFactor;

    return {
      latitude: midLat,
      longitude: midLon,
      latitudeDelta: latitudeDelta,
      longitudeDelta: longitudeDelta,
    };
  }

  static getCoordinatesDistanceInKilometers([pointA, pointB]: [
    Point,
    Point,
  ]): number {
    const {lat: latA, lon: lonA} = pointA;
    const {lat: latB, lon: lonB} = pointB;

    const earthRadiusInKm = 6371.0;

    // Convert degrees to radians
    const toRad = (angle: number) => (angle * Math.PI) / 180;

    const latitudeDifference = toRad(latB - latA);
    const longitudeDifference = toRad(lonB - lonA);

    const a =
      Math.sin(latitudeDifference / 2) * Math.sin(latitudeDifference / 2) +
      Math.cos(toRad(latA)) *
        Math.cos(toRad(latB)) *
        Math.sin(longitudeDifference / 2) *
        Math.sin(longitudeDifference / 2);

    const angularDistanceInRad = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    const distanceInKm = earthRadiusInKm * angularDistanceInRad;
    return distanceInKm;
  }
}

export default GeoUtils;
