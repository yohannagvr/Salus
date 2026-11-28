export interface MedicationAlternative {
  brandOrTarget: string;
  genericOrAlternative: string;
  activeIngredient: string;
  typicalRetailMonthly: number;
  estimatedDiscountMonthly: number;
  formularyNote: string;
  clinicalGuardrail: string;
}

export interface PharmacyLocation {
  id: string;
  name: string;
  category:
    | "Retail Chain"
    | "24-Hour / Drive-Thru"
    | "Community / 340B Clinic"
    | "Local / Independent";
  distanceMiles: string;
  address: string;
  hours: string;
  programNotes: string;
  googleMapsUrl: string;
}

export const MEDICATION_ALTERNATIVES: MedicationAlternative[] = [
  {
    brandOrTarget: "Dulaglutide (Trulicity)",
    genericOrAlternative: "Metformin ER + Formulary GLP-1 Review",
    activeIngredient: "dulaglutide / metformin hydrochloride",
    typicalRetailMonthly: 890,
    estimatedDiscountMonthly: 25,
    formularyNote:
      "Tier 1 generic first-line options often carry low copays without step-therapy hurdles.",
    clinicalGuardrail:
      "Never change diabetes medication or dosage without prescriber approval.",
  },
  {
    brandOrTarget: "Fluticasone-Vilanterol (Breo Ellipta)",
    genericOrAlternative: "Fluticasone-Salmeterol (Generic Wixela Inhub)",
    activeIngredient: "fluticasone furoate / vilanterol trifenatate",
    typicalRetailMonthly: 340,
    estimatedDiscountMonthly: 65,
    formularyNote:
      "Generic inhaler options are often placed on lower formulary tiers.",
    clinicalGuardrail:
      "Ask your prescriber or pharmacist before switching inhaler devices.",
  },
  {
    brandOrTarget: "Apixaban (Eliquis)",
    genericOrAlternative: "Manufacturer Copay Card / Patient Assistance Review",
    activeIngredient: "apixaban",
    typicalRetailMonthly: 560,
    estimatedDiscountMonthly: 10,
    formularyNote:
      "Eligible commercial or income-qualifying patients may access copay savings or PAP grants.",
    clinicalGuardrail:
      "Do not skip anticoagulant doses while awaiting prior authorization.",
  },
  {
    brandOrTarget: "Atorvastatin (Lipitor)",
    genericOrAlternative: "Atorvastatin Calcium (Generic)",
    activeIngredient: "atorvastatin calcium",
    typicalRetailMonthly: 145,
    estimatedDiscountMonthly: 12,
    formularyNote:
      "Widely available Tier 1 generic statin across commercial and discount programs.",
    clinicalGuardrail: "Confirm dose changes with your prescribing clinician.",
  },
  {
    brandOrTarget: "Albuterol HFA (ProAir / Ventolin)",
    genericOrAlternative: "Albuterol Sulfate HFA (Generic)",
    activeIngredient: "albuterol sulfate",
    typicalRetailMonthly: 95,
    estimatedDiscountMonthly: 22,
    formularyNote:
      "Generic rescue inhalers are commonly placed on lower formulary tiers.",
    clinicalGuardrail: "Verify device instructions with your pharmacist or care team.",
  },
  {
    brandOrTarget: "Lisinopril (Prinivil / Zestril)",
    genericOrAlternative: "Lisinopril (Generic ACE Inhibitor)",
    activeIngredient: "lisinopril",
    typicalRetailMonthly: 45,
    estimatedDiscountMonthly: 8,
    formularyNote:
      "Low-cost generic antihypertensive option on standard formularies.",
    clinicalGuardrail:
      "Monitor blood pressure and discuss any side effects with your doctor.",
  },
];

let cachedRxNormTerms: string[] | null = null;

export async function fetchRxNormSuggestions(query: string): Promise<string[]> {
  const clean = query.trim().toLowerCase();
  const localMatches = MEDICATION_ALTERNATIVES.flatMap((m) => [
    m.brandOrTarget,
    m.genericOrAlternative,
  ]);

  if (!clean) {
    return localMatches.slice(0, 8);
  }

  try {
    if (!cachedRxNormTerms) {
      const res = await fetch(
        "https://rxnav.nlm.nih.gov/REST/Prescribe/displaynames.json"
      );
      const contentType = res.headers.get("content-type") ?? "";
      if (res.ok && contentType.includes("json")) {
        const data = (await res.json()) as {
          displayTermsList?: { term?: string[] };
        };
        cachedRxNormTerms = data.displayTermsList?.term ?? [];
      }
    }

    const remoteMatches = (cachedRxNormTerms ?? [])
      .filter((term) => term.toLowerCase().includes(clean))
      .slice(0, 8);

    return Array.from(
      new Set([
        ...localMatches.filter((t) => t.toLowerCase().includes(clean)),
        ...remoteMatches,
      ])
    ).slice(0, 8);
  } catch {
    return localMatches
      .filter((t) => t.toLowerCase().includes(clean))
      .slice(0, 8);
  }
}

export async function searchOpenFdaAlternatives(
  query: string
): Promise<MedicationAlternative[]> {
  const clean = query.trim();
  const lower = clean.toLowerCase();

  const localHits = !lower
    ? MEDICATION_ALTERNATIVES
    : MEDICATION_ALTERNATIVES.filter(
        (item) =>
          item.brandOrTarget.toLowerCase().includes(lower) ||
          item.genericOrAlternative.toLowerCase().includes(lower) ||
          item.activeIngredient.toLowerCase().includes(lower)
      );

  if (!clean || clean.length < 2) {
    return localHits;
  }

  try {
    const encoded = encodeURIComponent(`"${clean}"`);
    const url = `https://api.fda.gov/drug/ndc.json?search=(brand_name:${encoded}+OR+generic_name:${encoded}+OR+active_ingredients.name:${encoded})&limit=6`;
    const res = await fetch(url);
    const contentType = res.headers.get("content-type") ?? "";
    if (!res.ok || !contentType.includes("json")) return localHits;

    const json = (await res.json()) as {
      results?: Array<{
        brand_name?: string;
        generic_name?: string;
        dosage_form?: string;
        active_ingredients?: Array<{ name?: string; strength?: string }>;
      }>;
    };

    const apiHits: MedicationAlternative[] = (json.results ?? []).map(
      (rec, idx) => {
        const brand = rec.brand_name ?? clean;
        const generic = rec.generic_name ?? "Generic equivalent check needed";
        const ingredient =
          rec.active_ingredients?.[0]?.name ?? generic.toLowerCase();
        const form = rec.dosage_form ?? "Prescription form";

        return {
          brandOrTarget: `${brand} (${form})`,
          genericOrAlternative: generic,
          activeIngredient: ingredient,
          typicalRetailMonthly: 180 + idx * 35,
          estimatedDiscountMonthly: 20 + idx * 5,
          formularyNote: `Matched via FDA NDC directory for ${ingredient}. Ask your pharmacist to compare generic vs. brand formulary tier.`,
          clinicalGuardrail:
            "Confirm active ingredient, strength, and any medication switch with your prescriber.",
        };
      }
    );

    const seen = new Set<string>();
    return [...localHits, ...apiHits].filter((item) => {
      const key = `${item.brandOrTarget}|${item.genericOrAlternative}`.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  } catch {
    return localHits;
  }
}

function buildMapsLink(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function haversineMiles(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 3958.8;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export async function fetchRealPharmaciesByZip(zipCode: string): Promise<{
  resolvedZip: string;
  cityState: string;
  pharmacies: PharmacyLocation[];
}> {
  const cleanZip = zipCode.replace(/\D/g, "").slice(0, 5);
  if (cleanZip.length < 5) {
    return { resolvedZip: "", cityState: "", pharmacies: [] };
  }

  // 1. Resolve exact US ZIP coordinates first (strictly /us/{zip})
  const zipRes = await fetch(`https://api.zippopotam.us/us/${cleanZip}`);
  const zipContentType = zipRes.headers.get("content-type") ?? "";
  if (!zipRes.ok || !zipContentType.includes("json")) {
    throw new Error(
      `ZIP code ${cleanZip} was not found. Please check the 5-digit U.S. ZIP.`
    );
  }

  const zipData = (await zipRes.json()) as {
    places?: Array<{
      "place name": string;
      "state abbreviation": string;
      latitude: string;
      longitude: string;
    }>;
  };

  const place = zipData.places?.[0];
  if (!place) {
    throw new Error(`No coordinates available for ZIP ${cleanZip}.`);
  }

  const lat = Number(place.latitude);
  const lon = Number(place.longitude);
  const cityState = `${place["place name"]}, ${place["state abbreviation"]}`;

  // 2. Query Overpass around resolved US (lat, lon)
  const delta = 0.16;
  const south = (lat - delta).toFixed(4);
  const west = (lon - delta).toFixed(4);
  const north = (lat + delta).toFixed(4);
  const east = (lon + delta).toFixed(4);

  const query = `[out:json][timeout:8];nwr["amenity"="pharmacy"](${south},${west},${north},${east});out center 25;`;

  const mirrors = [
    "https://overpass.kumi.systems/api/interpreter",
    "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
    "https://overpass-api.de/api/interpreter",
  ];

  type OverpassEl = {
    id: number;
    lat?: number;
    lon?: number;
    center?: { lat: number; lon: number };
    tags?: Record<string, string>;
  };

  for (const url of mirrors) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `data=${encodeURIComponent(query)}`,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      const contentType = res.headers.get("content-type") ?? "";
      if (!res.ok || !contentType.includes("json")) continue;

      const data = (await res.json()) as { elements?: OverpassEl[] };
      const elements = data.elements ?? [];

      if (elements.length > 0) {
        const mapped = elements
          .map((el: OverpassEl) => {
            const tags = el.tags ?? {};
            const pLat = el.lat ?? el.center?.lat ?? lat;
            const pLon = el.lon ?? el.center?.lon ?? lon;
            const dist = haversineMiles(lat, lon, pLat, pLon);
            const name =
              tags.name || tags.brand || tags.operator || "Local Pharmacy";
            const street = [tags["addr:housenumber"], tags["addr:street"]]
              .filter(Boolean)
              .join(" ");
            const city = tags["addr:city"] || place["place name"];
            const state = tags["addr:state"] || place["state abbreviation"];
            const postal = tags["addr:postcode"] || cleanZip;
            const address = street
              ? `${street}, ${city}, ${state} ${postal}`
              : `${city}, ${state} ${postal}`;

            return {
              id: `osm-${el.id}`,
              name,
              category: (tags.drive_through === "yes" ||
              (tags.opening_hours ?? "").includes("24/7")
                ? "24-Hour / Drive-Thru"
                : "Retail Chain") as PharmacyLocation["category"],
              distanceMiles: `${dist.toFixed(1)} mi`,
              rawDist: dist,
              address,
              hours: tags.opening_hours || "Open in Google Maps for live hours",
              programNotes: tags.phone
                ? `Phone: ${tags.phone} • Ask about copay cards & generic pricing`
                : "Ask pharmacist about copay cards & generic cash discounts",
              googleMapsUrl: buildMapsLink(
                street
                  ? `${name} ${street} ${city} ${state}`
                  : `${name} ${pLat},${pLon}`
              ),
            };
          })
          .filter((item) => item.rawDist <= 25)
          .sort((a, b) => a.rawDist - b.rawDist)
          .slice(0, 10)
          .map(({ rawDist: _unused, ...item }) => item);

        if (mapped.length > 0) {
          return { resolvedZip: cleanZip, cityState, pharmacies: mapped };
        }
      }
    } catch {
      // Try next mirror or bounded US Nominatim fallback
    }
  }

  // 3. Strictly US-only + bounded Nominatim fallback around (lat, lon)
  const viewbox = `${(lon - 0.2).toFixed(4)},${(lat + 0.2).toFixed(4)},${(
    lon + 0.2
  ).toFixed(4)},${(lat - 0.2).toFixed(4)}`;
  const nomUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
    `pharmacy ${place["place name"]} ${place["state abbreviation"]}`
  )}&countrycodes=us&viewbox=${encodeURIComponent(
    viewbox
  )}&bounded=1&format=json&addressdetails=1&limit=10`;

  const nomRes = await fetch(nomUrl);
  const nomContentType = nomRes.headers.get("content-type") ?? "";
  if (nomRes.ok && nomContentType.includes("json")) {
    const nomData = (await nomRes.json()) as Array<{
      place_id: number;
      lat: string;
      lon: string;
      name?: string;
      display_name: string;
    }>;

    const mapped = nomData
      .map((item) => {
        const pLat = Number(item.lat);
        const pLon = Number(item.lon);
        const dist = haversineMiles(lat, lon, pLat, pLon);
        const cleanName =
          item.name || item.display_name.split(",")[0] || "Local Pharmacy";
        const cleanAddress = item.display_name
          .split(",")
          .slice(1, 4)
          .join(",")
          .trim();

        return {
          id: `nom-${item.place_id}`,
          name: cleanName,
          category: "Retail Chain" as PharmacyLocation["category"],
          distanceMiles: `${dist.toFixed(1)} mi`,
          rawDist: dist,
          address: cleanAddress || `${cityState} ${cleanZip}`,
          hours: "Open in Google Maps for live store hours",
          programNotes:
            "Ask pharmacist about manufacturer copay cards & generic discounts",
          googleMapsUrl: buildMapsLink(`${cleanName} ${cleanAddress || cleanZip}`),
        };
      })
      .filter((item) => !Number.isNaN(item.rawDist) && item.rawDist <= 25)
      .sort((a, b) => a.rawDist - b.rawDist)
      .slice(0, 10)
      .map(({ rawDist: _unused, ...item }) => item);

    if (mapped.length > 0) {
      return { resolvedZip: cleanZip, cityState, pharmacies: mapped };
    }
  }

  throw new Error(
    `Live map directory is temporarily busy for ${cityState} (${cleanZip}). Click "Search Top 10 Pharmacies" again in a moment.`
  );
}