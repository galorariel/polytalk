import * as Location from "expo-location";

let cachedPermission = null;

export async function getLocation() {
  if (cachedPermission === null) {
    const { status } = await Location.requestForegroundPermissionsAsync();
    cachedPermission = status === "granted";
  }

  if (!cachedPermission) return null;

  try {
    const loc = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });
    return { lat: loc.coords.latitude, lng: loc.coords.longitude };
  } catch {
    return null;
  }
}
