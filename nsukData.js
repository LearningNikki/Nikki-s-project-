export const ARRIVAL_RADIUS_METERS = 25;
const WALK_METERS_PER_MIN = 75;

export const NSUK_START_POINTS = [
  {
    id: "main-gate",
    name: "NSUK Main Gate",
    campus: "Nasarawa State University, Keffi",
    lat: 8.8458,
    lng: 7.8768,
  },
  {
    id: "senate-junction",
    name: "Senate / Central Plaza",
    campus: "Nasarawa State University, Keffi",
    lat: 8.8471,
    lng: 7.8776,
  },
];

export const NSUK_FACULTIES = [
  {
    id: "faculty-of-law",
    name: "Faculty of Law",
    campus: "NSUK Keffi",
    lat: 8.8466,
    lng: 7.8777,
    points: 60,
    landmarkHint: "Look for the Faculty of Law building entrance and faculty sign board.",
    accent: "#1e3a8a",
    badgeText: "LAW",
  },
  {
    id: "faculty-of-administration",
    name: "Faculty of Administration",
    campus: "NSUK Keffi",
    lat: 8.8474,
    lng: 7.8772,
    points: 50,
    landmarkHint: "Spot the Faculty of Administration block and directional signboard.",
    accent: "#0f766e",
    badgeText: "ADM",
  },
  {
    id: "faculty-of-arts",
    name: "Faculty of Arts",
    campus: "NSUK Keffi",
    lat: 8.8472,
    lng: 7.8779,
    points: 50,
    landmarkHint: "Find the Faculty of Arts facade and notice/sign board.",
    accent: "#7c2d12",
    badgeText: "ART",
  },
  {
    id: "faculty-of-social-sciences",
    name: "Faculty of Social Sciences",
    campus: "NSUK Keffi",
    lat: 8.8469,
    lng: 7.8774,
    points: 50,
    landmarkHint: "Look for the Social Sciences complex and faculty identification board.",
    accent: "#4338ca",
    badgeText: "SSC",
  },
  {
    id: "faculty-of-natural-applied-sciences",
    name: "Faculty of Natural & Applied Sciences",
    campus: "NSUK Keffi",
    lat: 8.8468,
    lng: 7.8781,
    points: 50,
    landmarkHint: "Check the Natural & Applied Sciences building entrance and sign.",
    accent: "#15803d",
    badgeText: "NAS",
  },
  {
    id: "faculty-of-education",
    name: "Faculty of Education",
    campus: "NSUK Keffi",
    lat: 8.8475,
    lng: 7.8782,
    points: 50,
    landmarkHint: "Spot the Faculty of Education block and main sign marker.",
    accent: "#b45309",
    badgeText: "EDU",
  },
  {
    id: "faculty-of-environmental-science",
    name: "Faculty of Environmental Science",
    campus: "NSUK Keffi",
    lat: 8.8477,
    lng: 7.8775,
    points: 50,
    landmarkHint: "Look for the Environmental Science building and faculty board.",
    accent: "#0369a1",
    badgeText: "ENV",
  },
];

export function haversineMeters(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371000;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

export function getEtaMinutes(distanceMeters) {
  if (!Number.isFinite(distanceMeters) || distanceMeters <= 0) return 1;
  return Math.max(1, Math.ceil(distanceMeters / WALK_METERS_PER_MIN));
}

export function bearingDegrees(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const toDeg = (rad) => (rad * 180) / Math.PI;
  const y = Math.sin(toRad(lon2 - lon1)) * Math.cos(toRad(lat2));
  const x =
    Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
    Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(toRad(lon2 - lon1));
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

export function angleDiffDegrees(a, b) {
  const diff = Math.abs(((a - b + 540) % 360) - 180);
  return diff;
}
