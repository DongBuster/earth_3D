export interface Scene {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  folderPath: string;
  gradient: string;
  accentColor: string;
  cameraMode: string;
}

export const scenes: Scene[] = [
  {
    id: "earth",
    title: "Full Earth",
    subtitle: "A quiet blue planet suspended in orbital night.",
    description: "The journey opens from deep space with a centered Earth, atmospheric rim light, and a long cinematic drift.",
    folderPath: "/sequences/earth",
    gradient: "from-[#1f5dff]/20 via-[#6ae4ff]/10 to-transparent",
    accentColor: "#82eaff",
    cameraMode: "orbital-wide",
  },
  {
    id: "asia",
    title: "Asia Rotation",
    subtitle: "The camera glides east as the continent turns into view.",
    description: "A measured orbital move reveals Asia beneath a gold sunrise with subtle geographic interface layers.",
    folderPath: "/sequences/asia",
    gradient: "from-[#ffcf7a]/18 via-[#2f7cff]/10 to-transparent",
    accentColor: "#ffd88a",
    cameraMode: "continent-orbit",
  },
  {
    id: "southeast-asia",
    title: "Southeast Asia Dive",
    subtitle: "Cloud decks rush by as the lens accelerates toward the tropics.",
    description: "The sequence transitions from globe scale to satellite scale as terrain detail and coastal geometry emerge.",
    folderPath: "/sequences/southeast-asia",
    gradient: "from-[#71f4b5]/16 via-[#82eaff]/12 to-transparent",
    accentColor: "#71f4b5",
    cameraMode: "satellite-accelerate",
  },
  {
    id: "vietnam",
    title: "Vietnam Target Lock",
    subtitle: "A slender coastline begins to glow inside the targeting array.",
    description: "Vietnam resolves with orange-gold border light, HUD calibration marks, and a precise documentary tone.",
    folderPath: "/sequences/vietnam",
    gradient: "from-[#ffb65c]/22 via-[#f59e0b]/10 to-transparent",
    accentColor: "#ffb65c",
    cameraMode: "target-lock",
  },
  {
    id: "north-vietnam",
    title: "Northern Vietnam",
    subtitle: "The frame descends until the country extends beyond the lens.",
    description: "Northern ridgelines, river systems, and atmospheric city glow take over the composition.",
    folderPath: "/sequences/north-vietnam",
    gradient: "from-[#d9ff94]/14 via-[#ffb65c]/14 to-transparent",
    accentColor: "#d9ff94",
    cameraMode: "regional-descent",
  },
  {
    id: "hanoi",
    title: "Hanoi Region",
    subtitle: "A final cinematic hold over the Red River Delta.",
    description: "The closing hero shot settles into a satellite perspective over northern Vietnam.",
    folderPath: "/sequences/hanoi",
    gradient: "from-[#ffe1a3]/24 via-[#82eaff]/10 to-transparent",
    accentColor: "#ffe1a3",
    cameraMode: "hero-hold",
  },
];
