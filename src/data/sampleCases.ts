import { SampleCase } from "../types/inspection";

export const SAMPLE_CASES: SampleCase[] = [
  {
    id: "cebu-road-pothole",
    title: "Water-Filled Asphalt Pothole",
    structureLabel: "Asphalt Road",
    location: "Colon Street near Osmeña Blvd, Cebu City",
    notes:
      "Deep pothole in the outer traffic lane holding rainwater; vehicles and motorcycles are swerving around it.",
    imageUrl: "/src/assets/images/sample_road_pothole_1796024211620.jpg",
    summary: "Crumbling pavement edges with exposed aggregate and ponded water.",
  },
  {
    id: "lahug-retaining-wall",
    title: "Fractured Hillside Retaining Wall",
    structureLabel: "Retaining Wall",
    location: "Barangay Lahug Hillside Road, Cebu City",
    notes:
      "Wide diagonal crack and concrete spalling with visible rusted steel reinforcement after monsoon rains.",
    imageUrl: "/src/assets/images/sample_retaining_wall_1796024210759.jpg",
    summary: "Diagonal structural crack with spalled cover and exposed corroded rebar.",
  },
  {
    id: "fuente-buckled-sidewalk",
    title: "Tree-Heaved Sidewalk Slabs",
    structureLabel: "Concrete Sidewalk",
    location: "Fuente Osmeña Perimeter Walk, Cebu City",
    notes:
      "Lifted and fractured concrete walkway panels beside the curb creating a pedestrian tripping hazard.",
    imageUrl: "/src/assets/images/sample_buckled_sidewalk_1796024212353.jpg",
    summary: "Severe vertical slab displacement caused by expanding street tree roots.",
  },
  {
    id: "guadalupe-bridge-pier",
    title: "River Footbridge Pier Spalling",
    structureLabel: "Concrete Bridge",
    location: "Guadalupe River Footbridge, Cebu City",
    notes:
      "Vertical cracking, heavy white mineral efflorescence streaks, and chipped concrete along the pier and girder.",
    imageUrl: "/src/assets/images/sample_bridge_abutment_1796024211831.jpg",
    summary: "Moisture seepage, efflorescence, and concrete delamination near waterline.",
  },
];
