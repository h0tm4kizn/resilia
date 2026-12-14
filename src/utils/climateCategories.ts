import type { ClimateCategory } from "../types/domain";

export const climateCategories: readonly ClimateCategory[] = ["Flooding", "Water Shortages", "Drought", "Agriculture", "Extreme Heat", "Landslides", "Severe Storms", "Coastal Hazards", "Environmental Degradation"];

export const climateCategoryKeywords: Record<ClimateCategory, readonly string[]> = {
  Flooding: ["flood", "drainage", "rain"],
  "Water Shortages": ["water", "drought", "irrigation"],
  Drought: ["drought", "heat", "agriculture"],
  Agriculture: ["agriculture", "crop", "farm", "soil"],
  "Extreme Heat": ["heat", "temperature", "thermal"],
  Landslides: ["landslide", "slope", "soil", "rain"],
  "Severe Storms": ["storm", "typhoon", "wind", "rain"],
  "Coastal Hazards": ["coastal", "coast", "storm surge", "erosion", "saltwater"],
  "Environmental Degradation": ["environment", "pollution", "ecosystem", "degradation", "waste", "deforestation"],
};
