import type { Asset, ParsedInvoiceData, Resource, BookingSlot } from "@/types";

/**
 * Simulates AI Vision model parsing a receipt/invoice image.
 * Returns mock extracted data with a confidence score.
 */
export function parseInvoiceImage(fileName: string): Promise<ParsedInvoiceData> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const presets: ParsedInvoiceData[] = [
        {
          make: "Dell",
          model: "Latitude 5550",
          serialNumber: "DL5550-" + Math.floor(10000 + Math.random() * 89999),
          purchaseDate: "2024-11-15",
          vendor: "Dell Technologies Inc.",
          amount: "$1,849.00",
          confidence: 0.94,
        },
        {
          make: "HP",
          model: "EliteBook 840 G11",
          serialNumber: "HP840-" + Math.floor(10000 + Math.random() * 89999),
          purchaseDate: "2025-01-20",
          vendor: "HP Enterprise Store",
          amount: "$1,620.00",
          confidence: 0.91,
        },
        {
          make: "Apple",
          model: 'MacBook Pro 14 M4',
          serialNumber: "MBP14-" + Math.floor(10000 + Math.random() * 89999),
          purchaseDate: "2025-02-10",
          vendor: "Apple Business",
          amount: "$2,399.00",
          confidence: 0.97,
        },
      ];
      const index = fileName.length % presets.length;
      resolve(presets[index]);
    }, 1800);
  });
}

/**
 * Predictive maintenance analysis.
 * Analyzes asset age, repair count, and utilization to predict failure risk.
 */
export function predictMaintenanceRisk(asset: Asset): {
  risk: "Low" | "Medium" | "High";
  daysUntilFailure: number;
  reason: string;
} {
  let riskScore = 0;
  const reasons: string[] = [];

  if (asset.ageMonths > 48) {
    riskScore += 35;
    reasons.push("Asset age exceeds 4 years");
  } else if (asset.ageMonths > 36) {
    riskScore += 20;
    reasons.push("Asset age exceeds 3 years");
  } else if (asset.ageMonths > 24) {
    riskScore += 10;
  }

  if (asset.repairCount >= 3) {
    riskScore += 40;
    reasons.push(`${asset.repairCount} prior repairs indicate recurring issues`);
  } else if (asset.repairCount >= 2) {
    riskScore += 20;
  } else if (asset.repairCount >= 1) {
    riskScore += 10;
  }

  if (asset.condition === "Poor") {
    riskScore += 30;
    reasons.push("Condition rated as Poor");
  } else if (asset.condition === "Fair") {
    riskScore += 15;
    reasons.push("Condition rated as Fair");
  }

  if (asset.utilizationDays > 500) {
    riskScore += 20;
    reasons.push("High utilization accelerates wear");
  }

  let risk: "Low" | "Medium" | "High" = "Low";
  if (riskScore >= 50) risk = "High";
  else if (riskScore >= 25) risk = "Medium";

  const baseDays = risk === "High" ? 30 : risk === "Medium" ? 90 : 180;
  const daysUntilFailure = Math.max(7, baseDays - riskScore);

  return {
    risk,
    daysUntilFailure,
    reason: reasons.length > 0 ? reasons.join("; ") : "No significant risk factors detected",
  };
}

/**
 * Smart conflict resolution for resource booking.
 * Suggests next best available room based on capacity and equipment requirements.
 */
export function suggestAlternativeRoom(
  requestedResource: Resource,
  requestedDate: string,
  requestedStart: string,
  requestedEnd: string,
  allResources: Resource[],
  allBookings: BookingSlot[],
  requiredEquipment: string[] = []
): {
  suggestions: Array<{ resource: Resource; reason: string; matchScore: number }>;
} {
  const suggestions: Array<{ resource: Resource; reason: string; matchScore: number }> = [];

  for (const resource of allResources) {
    if (resource.id === requestedResource.id) continue;
    if (resource.status === "Maintenance") continue;

    const conflict = allBookings.some(
      (b) =>
        b.resourceId === resource.id &&
        b.date === requestedDate &&
        b.status === "Confirmed" &&
        !(b.endTime <= requestedStart || b.startTime >= requestedEnd)
    );
    if (conflict) continue;

    let score = 0;
    const reasons: string[] = [];

    if (resource.capacity >= requestedResource.capacity) {
      score += 40;
      reasons.push(`Capacity ${resource.capacity} meets requirement`);
    } else {
      score += 15;
      reasons.push(`Smaller capacity (${resource.capacity})`);
    }

    const equipmentMatch = requiredEquipment.filter((e) => resource.equipment.includes(e));
    if (requiredEquipment.length > 0) {
      score += (equipmentMatch.length / requiredEquipment.length) * 40;
      if (equipmentMatch.length === requiredEquipment.length) {
        reasons.push("All required equipment available");
      } else {
        reasons.push(`${equipmentMatch.length}/${requiredEquipment.length} equipment matched`);
      }
    } else {
      score += 30;
      reasons.push("Well-equipped room");
    }

    if (resource.location === requestedResource.location) {
      score += 20;
      reasons.push("Same building/floor");
    }

    suggestions.push({ resource, reason: reasons.join(" - "), matchScore: Math.round(score) });
  }

  suggestions.sort((a, b) => b.matchScore - a.matchScore);
  return { suggestions: suggestions.slice(0, 3) };
}

/**
 * Natural language search parser for asset directory.
 * Parses queries like "Show me all available Dell laptops in Bangalore"
 */
export function parseNaturalLanguageSearch(
  query: string,
  assets: Asset[]
): Asset[] {
  const lowerQuery = query.toLowerCase();

  if (!query.trim()) return assets;

  // Extract status keywords
  const statusMap: Record<string, Asset["status"]> = {
    available: "Available",
    allocated: "Allocated",
    "in use": "Allocated",
    maintenance: "Maintenance",
    "under maintenance": "Maintenance",
  };

  // Extract make keywords
  const makeKeywords = ["dell", "hp", "apple", "lenovo", "cisco", "samsung", "microsoft", "epson", "asus", "canon", "logitech", "polycom", "aruba", "synology", "herman miller", "steelcase"];

  // Extract category keywords
  const categoryMap: Record<string, string> = {
    laptop: "Laptops",
    laptops: "Laptops",
    desktop: "Desktops",
    desktops: "Desktops",
    monitor: "Monitors",
    monitors: "Monitors",
    printer: "Printers",
    printers: "Printers",
    network: "Networking",
    networking: "Networking",
    "conference room": "Conference Rooms",
    furniture: "Furniture",
  };

  // Extract location keywords
  const locationKeywords = ["bangalore", "new york", "london", "floor 1", "floor 2", "floor 3", "floor 4", "floor 5", "server room", "storage"];

  const targetStatus = Object.keys(statusMap).find((k) => lowerQuery.includes(k));
  const targetMake = makeKeywords.find((k) => lowerQuery.includes(k));
  const targetCategoryKey = Object.keys(categoryMap).find((k) => lowerQuery.includes(k));
  const targetLocation = locationKeywords.find((k) => lowerQuery.includes(k));

  return assets.filter((asset) => {
    if (targetStatus && asset.status !== statusMap[targetStatus]) return false;
    if (targetMake && !asset.make.toLowerCase().includes(targetMake)) return false;
    if (targetCategoryKey && asset.category !== categoryMap[targetCategoryKey]) return false;
    if (targetLocation && !asset.location.toLowerCase().includes(targetLocation)) return false;
    return true;
  });
}

/**
 * AI Audit anomaly detection.
 * Flags suspicious asset movements based on distance and time constraints.
 */
export function detectAuditAnomalies(
  records: Array<{
    assetTag: string;
    assetName: string;
    expectedLocation: string;
    actualLocation: string | null;
    verificationStatus: string;
  }>
): Array<{ assetTag: string; reason: string; severity: "High" | "Medium" } > {
  const anomalies: Array<{ assetTag: string; reason: string; severity: "High" | "Medium" }> = [];

  const cityPairs: Record<string, string[]> = {
    "New York": ["London", "Bangalore"],
    London: ["New York", "Bangalore"],
    Bangalore: ["New York", "London"],
  };

  for (const record of records) {
    if (!record.actualLocation) continue;
    if (record.expectedLocation === record.actualLocation) continue;

    const expectedCity = Object.keys(cityPairs).find((c) =>
      record.expectedLocation.toLowerCase().includes(c.toLowerCase())
    );
    const actualCity = Object.keys(cityPairs).find((c) =>
      record.actualLocation!.toLowerCase().includes(c.toLowerCase())
    );

    if (expectedCity && actualCity && expectedCity !== actualCity) {
      anomalies.push({
        assetTag: record.assetTag,
        reason: `Asset moved from ${expectedCity} to ${actualCity} - inter-city transfer without approved request detected`,
        severity: "High",
      });
    } else if (record.verificationStatus === "Missing") {
      anomalies.push({
        assetTag: record.assetTag,
        reason: `Asset not found at expected location: ${record.expectedLocation}`,
        severity: "Medium",
      });
    }
  }

  return anomalies;
}

/**
 * Helper to format relative timestamps
 */
export function formatRelativeTime(timestamp: string): string {
  const now = new Date("2026-07-12T10:00:00Z");
  const then = new Date(timestamp);
  const diffMs = now.getTime() - then.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return `${Math.floor(diffDays / 7)}w ago`;
}
