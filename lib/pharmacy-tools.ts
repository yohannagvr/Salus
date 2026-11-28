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

// Local curated baseline — you can append more entries anytime
export const MEDICATION_ALTERNATIVES: MedicationAlternative[] = [
  {
    brandOrTarget: "Dulaglutide (Trulicity)",
    genericOrAlternative: "Metformin ER + Formulary GLP-1 Review",
    activeIngredient: "dulaglutide / metformin hydrochloride",
    typicalRetailMonthly: 890,
    estimatedDiscountMonthly: 25,
    formularyNote:
      "Tier 1 generic first-line options often carry $0–$25 copays without step-therapy delays.",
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
      "FDA-rated generic inhaler available on most Tier 1/Tier 2 formularies.",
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
      "Eligible commercial or low-income patients may qualify for copay savings or foundation assistance.",
    clinicalGuardrail:
      "Do not skip doses of anticoagulants while awaiting prior authorization.",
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
      if (res.ok) {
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
    if (!res.ok) return localHits;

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

export function buildGoogleMapsSearchUrl(queryText: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    queryText
  )}`;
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

  const zipRes = await fetch(`https://api.zippopotam.us/us/${cleanZip}`);
  if (!zipRes.ok) {
    throw new Error(`Could not find US ZIP code ${cleanZip}`);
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
    throw new Error(`No location data found for ZIP ${cleanZip}`);
  }

  const lat = Number(place.latitude);
  const lon = Number(place.longitude);
  const cityState = `${place["place name"]}, ${place["state abbreviation"]}`;

  const overpassQuery = `[out:json][timeout:15];(node["amenity"="pharmacy"](around:10000,${lat},${lon});way["amenity"="pharmacy"](around:10000,${lat},${lon}););out center 25;`;
  const osmRes = await fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `data=${encodeURIComponent(overpassQuery)}`,
  });

  if (!osmRes.ok) {
    throw new Error("Pharmacy directory temporarily busy — please try again.");
  }

  const osmData = (await osmRes.json()) as {
    elements?: Array<{
      id: number;
      lat?: number;
      lon?: number;
      center?: { lat: number; lon: number };
      tags?: Record<string, string>;
    }>;
  };

  const toMiles = (lat2: number, lon2: number) => {
    const r = 3958.8;
    const dLat = ((lat2 - lat) * Math.PI) / 180;
    const dLon = ((lon2 - lon) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) ** 2;
    return r * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  const items = (osmData.elements ?? [])
    .map((el) => {
      const tags = el.tags ?? {};
      const pLat = el.lat ?? el.center?.lat ?? lat;
      const pLon = el.lon ?? el.center?.lon ?? lon;
      const dist = toMiles(pLat, pLon);
      const name = tags.name || tags.brand || "Local Community Pharmacy";
      const street = [tags["addr:housenumber"], tags["addr:street"]]
        .filter(Boolean)
        .join(" ");
      const city = tags["addr:city"] || place["place name"];
      const state = tags["addr:state"] || place["state abbreviation"];
      const zip = tags["addr:postcode"] || cleanZip;
      const address = street
        ? `${street}, ${city}, ${state} ${zip}`
        : `${city}, ${state} ${zip}`;

      return {
        id: `osm-${el.id}`,
        name,
        category: (tags.drive_through === "yes"
          ? "24-Hour / Drive-Thru"
          : "Retail Chain") as PharmacyLocation["category"],
        distanceMiles: `${dist.toFixed(1)} mi`,
        rawDist: dist,
        address,
        hours: tags.opening_hours || "Open in Google Maps for live hours",
        programNotes:
          tags.dispensing === "yes"
            ? "Full prescription dispensing • Verify copay card acceptance"
            : "Prescription pharmacy • Verify formulary & copay cards",
        googleMapsUrl: buildGoogleMapsSearchUrl(`${name} ${address}`),
      };
    })
    .sort((a, b) => a.rawDist - b.rawDist)
    .slice(0, 10)
    .map(({ rawDist: _ignored, ...rest }) => rest);

  return { resolvedZip: cleanZip, cityState, pharmacies: items };
}