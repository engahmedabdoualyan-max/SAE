    // ══════════════════════════════════════════════════════════
    // FLEET PROFILES — Expanded Granular Matrix
    // ══════════════════════════════════════════════════════════
    const FLEET = {
        // ── SAE Level 0: Standard Conventional ──
        mlaijy: {
            name: "Mlaiky (Passenger Car)", sae: 0, len: 4.5, width: 1.8, category: "standard",
            cf: { accel: 2.4, decel: 5.0, decisiveDecel: 8.0, reaction: 0.85, minGap: 1.8, standstillAccel: 2.0, safety: 0.45, sigma: 0.85, desiredSpeed: 25.0 },
            lc: { prob: 75, rightThresh: 10, gapDetect: 0.7, slowProb: 0.35, brakeProb: 0.6, brakeStandstill: 0.7, dwell: 5, minDist: 2.0 },
            dwell: null, color: "#00AAFF",
            catalog: "Hyundai Elantra / Toyota Corolla Specifications", weight: 0.30,
            officialModels: [
                { name: "Hyundai Elantra", market: "EG/SA", type: "Sedan", mass: 1290, engine: "1.6L MPI", url: "https://www.hyundai.com/worldwide/en/vehicles/elantra" },
                { name: "Kia Cerato", market: "EG/SA", type: "Sedan", mass: 1230, engine: "1.6L CRDi", url: "https://www.kia.com/worldwide/models/cerato" },
                { name: "Chevrolet Optra", market: "EG", type: "Sedan", mass: 1185, engine: "1.5L DOHC", url: "https://www.chevrolet.com/middle-east" },
                { name: "Toyota Corolla", market: "EG/SA", type: "Sedan", mass: 1250, engine: "1.6L Valvematic", url: "https://www.toyota.com/corolla" },
                { name: "Nissan Sentra", market: "EG/SA", type: "Sedan", mass: 1280, engine: "1.6L DIG-T", url: "https://www.nissan-global.com/EN/VEHICLES/sentra" }
            ]
        },
        microbus: {
            name: "Egyptian Microbus", sae: 0, len: 5.3, width: 1.9, category: "standard",
            cf: { accel: 3.0, decel: 6.0, decisiveDecel: 10.8, reaction: 0.7, minGap: 1.2, standstillAccel: 2.8, safety: 0.35, sigma: 0.95, desiredSpeed: 22.2222 },
            lc: { prob: 95, rightThresh: 12, gapDetect: 0.5, slowProb: 0.6, brakeProb: 0.8, brakeStandstill: 0.95, dwell: 25, minDist: 1.5 },
            dwell: { mean: 25, std: 12, freq: 0.4, dist: "exponential" },
            color: "#FF6B21",
            catalog: "Toyota Hiace Minivan (2.5L Diesel) Catalog", weight: 0.20,
            officialModels: [
                { name: "Toyota HiAce", market: "EG/SA", type: "Van 14-seat", mass: 2070, engine: "2.7L VVT-i", url: "https://www.toyota.com/hice" },
                { name: "Hyundai H-1 (Starex)", market: "EG/SA", type: "Van 12-seat", mass: 2150, engine: "2.5L CRDi", url: "https://www.hyundai.com/worldwide/en/vehicles/h-1" },
                { name: "Nissan Urvan", market: "EG/SA", type: "Van 14-seat", mass: 2120, engine: "2.5L YD25", url: "https://www.nissan-global.com/EN/VEHICLES/urvan" },
                { name: "Chevrolet Express", market: "EG", type: "Van 15-seat", mass: 2430, engine: "4.3L V6", url: "https://www.chevrolet.com/middle-east" }
            ]
        },
        noss_naql: {
            name: "Noss-Naql (Light Goods / Half-Truck)", sae: 0, len: 6.5, width: 2.2, category: "standard",
            cf: { accel: 1.8, decel: 5.2, decisiveDecel: 8.5, reaction: 0.9, minGap: 2.2, standstillAccel: 1.5, safety: 0.40, sigma: 0.80, desiredSpeed: 20.8333 },
            lc: { prob: 55, rightThresh: 9, gapDetect: 0.8, slowProb: 0.25, brakeProb: 0.55, brakeStandstill: 0.65, dwell: 10, minDist: 2.5 },
            dwell: null, color: "#D97706",
            catalog: "Isuzu NPR Commercial Truck Series", weight: 0.08,
            officialModels: [
                { name: "Isuzu N-Series", market: "EG/SA", type: "Light Truck", mass: 3200, engine: "4JJ1 3.0L", url: "https://www.isuzu.co.jp/truck/n-series/" },
                { name: "Hyundai Porter", market: "EG/SA", type: "Light Truck", mass: 2700, engine: "2.5L CRDi", url: "https://www.hyundai.com/worldwide/en/vehicles/commercial/porter" },
                { name: "Toyota Dyna", market: "EG/SA", type: "Light Truck", mass: 3100, engine: "1HZ 4.2L", url: "https://www.toyota.com/dyna" }
            ]
        },
        rob_naql: {
            name: "Rob-Naql (Quarter-Truck / Dababa)", sae: 0, len: 5.1, width: 1.8, category: "standard",
            cf: { accel: 2.0, decel: 5.5, decisiveDecel: 9.0, reaction: 0.8, minGap: 1.8, standstillAccel: 1.8, safety: 0.38, sigma: 0.88, desiredSpeed: 19.4444 },
            lc: { prob: 80, rightThresh: 11, gapDetect: 0.6, slowProb: 0.45, brakeProb: 0.7, brakeStandstill: 0.8, dwell: 15, minDist: 1.8 },
            dwell: { mean: 15, std: 8, freq: 0.3, dist: "exponential" },
            color: "#B45309",
            catalog: "Chevrolet T-Series Dababa Catalog", weight: 0.07,
            officialModels: [
                { name: "Chevrolet T-Series", market: "EG", type: "Pickup", mass: 2200, engine: "2.4L Duramax", url: "https://www.chevrolet.com/middle-east" },
                { name: "Toyota Hilux", market: "EG/SA", type: "Pickup", mass: 2070, engine: "2.7L VVT-i", url: "https://www.toyota.com/hilux" },
                { name: "Ford Ranger", market: "EG/SA", type: "Pickup", mass: 2150, engine: "2.2L TDCi", url: "https://www.ford.com/trucks/ranger/" },
                { name: "Nissan Navara", market: "EG/SA", type: "Pickup", mass: 2100, engine: "2.3L dCi", url: "https://www.nissan-global.com/EN/VEHICLES/navara" }
            ]
        },
        naql_taqeel: {
            name: "Naql-Taqeel (Heavy Truck / Semitrailer)", sae: 0, len: 16.5, width: 2.6, category: "standard",
            cf: { accel: 0.7, decel: 4.0, decisiveDecel: 5.6, reaction: 1.4, minGap: 3.5, standstillAccel: 0.6, safety: 0.60, sigma: 0.70, desiredSpeed: 16.6667 },
            lc: { prob: 30, rightThresh: 7, gapDetect: 2.0, slowProb: 0.15, brakeProb: 0.9, brakeStandstill: 0.95, dwell: 5, minDist: 5.0 },
            dwell: null, color: "#78350F",
            catalog: "Mercedes-Benz Actros 1845 Freight Catalog", weight: 0.05,
            officialModels: [
                { name: "Mercedes Actros", market: "EG/SA", type: "Heavy Truck", mass: 18000, engine: "OM501 V6", url: "https://www.mercedes-benz.com/en/commercial/trucks/actros/" },
                { name: "MAN TGX", market: "EG/SA", type: "Heavy Truck", mass: 18000, engine: "D2676 12.4L", url: "https://www.truck.man.eu/en/tgx" },
                { name: "Scania R-Series", market: "EG/SA", type: "Heavy Truck", mass: 18000, engine: "DC16 16.4L", url: "https://www.scania.com/" },
                { name: "Volvo FH", market: "EG/SA", type: "Heavy Truck", mass: 18000, engine: "D16K 16.1L", url: "https://www.volvotrucks.com/trucks/fh/" }
            ]
        },
        motorcycle: {
            name: "Motorcycle (Darrah)", sae: 0, len: 2.0, width: 0.8, category: "standard",
            cf: { accel: 3.5, decel: 6.5, decisiveDecel: 11.0, reaction: 0.6, minGap: 0.5, standstillAccel: 3.2, safety: 0.25, sigma: 0.95, desiredSpeed: 27.7778 },
            lc: { prob: 98, rightThresh: 14, gapDetect: 0.3, slowProb: 0.7, brakeProb: 0.9, brakeStandstill: 0.98, dwell: 2, minDist: 0.5 },
            dwell: null, color: "#DC2626",
            catalog: "Honda CG125 Local Spec Sheet", weight: 0.05,
            officialModels: [
                { name: "Honda CD 110", market: "EG/SA", type: "Commuter 110cc", mass: 105, engine: "110cc", url: "https://www.honda.com.eg" },
                { name: "Bajaj RE 150", market: "EG/SA", type: "Three-Wheel 150cc", mass: 285, engine: "150cc", url: "https://www.bajajauto.com/three-wheelers" },
                { name: "Honda TMX 125", market: "EG", type: "Cargo 125cc", mass: 115, engine: "125cc", url: "https://www.honda.com.eg" },
                { name: "Yamaha SZ-RR", market: "EG/SA", type: "Commuter 150cc", mass: 128, engine: "150cc", url: "https://www.yamaha-motor.com" }
            ]
        },
        bicycle: {
            name: "Bicycle (Ajala)", sae: 0, len: 1.7, width: 0.6, category: "standard",
            cf: { accel: 0.8, decel: 1.5, decisiveDecel: 3.0, reaction: 0.5, minGap: 0.3, standstillAccel: 0.7, safety: 0.20, sigma: 0.90, desiredSpeed: 4.1667 },
            lc: { prob: 30, rightThresh: 5, gapDetect: 1.0, slowProb: 0.1, brakeProb: 0.3, brakeStandstill: 0.4, dwell: 0, minDist: 0.5 },
            dwell: null, color: "#059669",
            catalog: "Trinx Mountain Bike Baseline Specifications", weight: 0.02,
            officialModels: [
                { name: "Generic City Bicycle", market: "EG", type: "Urban 26in", mass: 14, engine: "Human", url: "" },
                { name: "Delivery Tricycle", market: "EG", type: "Cargo Trike", mass: 45, engine: "Human", url: "" }
            ]
        },
        // ── SAE Level 0: Chaotic / Informal ──
        trooscoor: {
            name: "Trooscoor (Tricycle / Open Freight)", sae: 0, len: 3.2, width: 1.3, category: "chaotic",
            cf: { accel: 1.5, decel: 4.5, decisiveDecel: 7.5, reaction: 0.65, minGap: 0.8, standstillAccel: 1.3, safety: 0.22, sigma: 0.95, desiredSpeed: 15.2778 },
            lc: { prob: 90, rightThresh: 13, gapDetect: 0.4, slowProb: 0.55, brakeProb: 0.75, brakeStandstill: 0.9, dwell: 20, minDist: 0.8 },
            dwell: { mean: 20, std: 10, freq: 0.35, dist: "exponential" },
            color: "#F97316",
            catalog: "Local 200cc Cargo Tricycle Spec Sheets", weight: 0.015,
            officialModels: [
                { name: "TVS King", market: "EG/SA", type: "Three-Wheel Cargo", mass: 350, engine: "200cc", url: "https://www.tvsmotor.com/three-wheelers" },
                { name: "Bajaj RE Cargo", market: "EG/SA", type: "Three-Wheel Freight", mass: 380, engine: "236cc", url: "https://www.bajajauto.com/three-wheelers" },
                { name: "Piaggio Ape", market: "EG/SA", type: "Three-Wheel Freight", mass: 400, engine: "218cc", url: "https://www.piaggio.com/commercial/ape/" }
            ]
        },
        tuktuk: {
            name: "Tuk-Tuk (Auto-Rickshaw)", sae: 0, len: 2.6, width: 1.3, category: "chaotic",
            cf: { accel: 1.8, decel: 5.0, decisiveDecel: 8.0, reaction: 0.55, minGap: 0.6, standstillAccel: 1.6, safety: 0.18, sigma: 0.98, desiredSpeed: 18.0556 },
            lc: { prob: 95, rightThresh: 14, gapDetect: 0.3, slowProb: 0.65, brakeProb: 0.85, brakeStandstill: 0.95, dwell: 12, minDist: 0.6 },
            dwell: { mean: 12, std: 6, freq: 0.25, dist: "exponential" },
            color: "#FBBF24",
            catalog: "Bajaj RE Optima 4-Stroke Specifications Catalog", weight: 0.015,
            officialModels: [
                { name: "Bajaj RE 177", market: "EG/SA", type: "Passenger 177cc", mass: 315, engine: "177cc", url: "https://www.bajajauto.com/three-wheelers" },
                { name: "TVS King 200", market: "EG/SA", type: "Passenger 200cc", mass: 330, engine: "200cc", url: "https://www.tvsmotor.com/three-wheelers" },
                { name: "Tuk-Tuk (Chinese Clone)", market: "EG", type: "Passenger 150cc", mass: 290, engine: "150cc", url: "" }
            ]
        },
        // ── SAE Level 1: Driver Assistance ──
        av_l1: {
            name: "SAE L1 - Driver Assistance", sae: 1, len: 4.6, width: 1.8, category: "av",
            cf: { accel: 2.0, decel: 3.5, decisiveDecel: 5.0, reaction: 1.0, minGap: 2.2, standstillAccel: 1.8, safety: 0.70, sigma: 0.25, desiredSpeed: 25.0 },
            lc: { prob: 55, rightThresh: 7, gapDetect: 1.5, slowProb: 0.08, brakeProb: 0.2, brakeStandstill: 0.3, dwell: 3, minDist: 2.5 },
            dwell: null, color: "#A78BFA",
            catalog: "Toyota Safety Sense 2.0 (TSS) — Single Lane Keeping Assist",
            realModels: [
                { name: "Toyota Corolla (TSS 2.0)", system: "Lane Trace + ACC", url: "https://www.toyota.com/safety-sense" },
                { name: "Ford F-150 (Co-Pilot360)", system: "Lane Centering + ACC", url: "https://www.ford.com/support/how-tos/safety/copilot360/" },
                { name: "Hyundai Tucson (HDA)", system: "Highway Driving Assist", url: "https://www.hyundai.com/worldwide/en/vehicles/tucson" },
                { name: "Nissan X-Trail (ProPILOT 1.0)", system: "Lane Keep + ACC", url: "https://www.nissan-global.com/EN/VEHICLES/x-trail" }
            ],
            manufacturerLinks: { toyota: "https://www.toyota.com/safety-sense", ford: "https://www.ford.com/support/how-tos/safety/copilot360/", hyundai: "https://www.hyundai.com/worldwide/en/vehicles/tucson", nissan: "https://www.nissan-global.com/EN/VEHICLES/x-trail" }
        },
        // ── SAE Level 2: Partial Automation ──
        av_l2: {
            name: "SAE L2 - Partial Automation", sae: 2, len: 4.7, width: 1.9, category: "av",
            cf: { accel: 1.8, decel: 3.2, decisiveDecel: 4.48, reaction: 0.9, minGap: 2.5, standstillAccel: 1.6, safety: 0.80, sigma: 0.12, desiredSpeed: 25.0 },
            lc: { prob: 70, rightThresh: 5, gapDetect: 2.0, slowProb: 0.05, brakeProb: 0.15, brakeStandstill: 0.2, dwell: 3, minDist: 2.5 },
            dwell: null, color: "#60A5FA",
            catalog: "Tesla Model Y Autopilot / GM Cadillac Super Cruise — Coordinated ACC + Lane Centering",
            realModels: [
                { name: "Tesla Model 3 (Autopilot)", system: "TACC + Auto Steer", url: "https://www.tesla.com/autopilot" },
                { name: "Cadillac Lyriq (Super Cruise)", system: "Hands-Free Highway", url: "https://www.cadillac.com/super-cruise" },
                { name: "BMW 7 Series (Driving Assistant Pro)", system: "Highway Assistant", url: "https://www.bmw.com/en/innovation/automated-driving.html" },
                { name: "Mercedes C-Class (Active Steering Assist)", system: "Active Steering + ACC", url: "https://www.mercedes-benz.com/en/innovation/automated-driving/" }
            ],
            manufacturerLinks: { tesla: "https://www.tesla.com/autopilot", gm: "https://www.cadillac.com/super-cruise", bmw: "https://www.bmw.com/en/innovation/automated-driving.html", mb: "https://www.mercedes-benz.com/en/innovation/automated-driving/" }
        },
        // ── SAE Level 3: Conditional Automation ──
        av_l3: {
            name: "SAE L3 - Conditional Automation", sae: 3, len: 5.2, width: 1.9, category: "av",
            cf: { accel: 2.0, decel: 3.5, decisiveDecel: 4.5, reaction: 0.5, minGap: 2.0, standstillAccel: 1.8, safety: 0.88, sigma: 0.06, desiredSpeed: 27.7778 },
            lc: { prob: 80, rightThresh: 4, gapDetect: 1.5, slowProb: 0.02, brakeProb: 0.08, brakeStandstill: 0.1, dwell: 2, minDist: 2.0 },
            dwell: null, color: "#34D399",
            catalog: "Mercedes-Benz DRIVE PILOT / BMW Personal Pilot L3 — Certified LiDAR Tracking ≤130 km/h",
            realModels: [
                { name: "Mercedes S-Class (DRIVE PILOT)", system: "Level 3 Highway, <=60km/h", url: "https://www.mercedes-benz.com/en/innovation/automated-driving/" },
                { name: "Mercedes EQS (DRIVE PILOT)", system: "Level 3 Highway, <=60km/h", url: "https://www.mercedes-benz.com/en/innovation/automated-driving/" },
                { name: "BMW 7 Series (Personal Pilot L3)", system: "Level 3 Highway, <=60km/h", url: "https://www.bmw.com/en/innovation/automated-driving.html" },
                { name: "Honda Legend (Traffic Jam Pilot)", system: "Level 3 Congestion (Discontinued)", url: "https://global.honda/en/" }
            ],
            manufacturerLinks: { mb: "https://www.mercedes-benz.com/en/innovation/automated-driving/", bmw: "https://www.bmw.com/en/innovation/automated-driving.html", honda: "https://global.honda/en/" }
        },
        // ── SAE Level 4: High Automation ──
        av_l4: {
            name: "SAE L4 - High Automation", sae: 4, len: 4.9, width: 2.0, category: "av",
            cf: { accel: 2.2, decel: 3.5, decisiveDecel: 4.55, reaction: 0.3, minGap: 1.2, standstillAccel: 2.0, safety: 0.92, sigma: 0.03, desiredSpeed: 26.3889 },
            lc: { prob: 88, rightThresh: 3, gapDetect: 0.6, slowProb: 0.0, brakeProb: 0.03, brakeStandstill: 0.05, dwell: 2, minDist: 1.2 },
            dwell: null, caccHeadway: 0.4, defensiveFactor: 2.5, color: "#10B981",
            catalog: "Waymo Driver / Zoox (vendor references) — illustrative L4 profile parameters; not performance claims for this corridor",
            realModels: [
                { name: "Waymo One (Jaguar I-PACE)", system: "Robotaxi, 24/7 Urban", url: "https://waymo.com/waymo-one/" },
                { name: "Amazon Zoox Robotaxi", system: "Bidirectional Robotaxi", url: "https://zoox.com/" },
                { name: "Baidu Apollo Go (RT6)", system: "Robotaxi, Chinese Cities", url: "https://www.apollo.auto/" },
                { name: "Cruise Origin (GM)", system: "Purpose-Built Robotaxi", url: "https://www.getcruise.com/" },
                { name: "Pony.ai Robotaxi", system: "L4 Urban, China/US", url: "https://www.pony.ai/" }
            ],
            manufacturerLinks: { waymo: "https://waymo.com/waymo-one/", zoox: "https://zoox.com/", baidu: "https://www.apollo.auto/", cruise: "https://www.getcruise.com/", ponyai: "https://www.pony.ai/" }
        },
        // ── SAE Level 5: Full Automation ──
        av_l5: {
            name: "SAE L5 - Full Automation", sae: 5, len: 4.7, width: 2.0, category: "av",
            cf: { accel: 2.5, decel: 4.0, decisiveDecel: 5.0, reaction: 0.2, minGap: 0.8, standstillAccel: 2.2, safety: 0.98, sigma: 0.01, desiredSpeed: 27.7778 },
            lc: { prob: 95, rightThresh: 2, gapDetect: 0.4, slowProb: 0.0, brakeProb: 0.01, brakeStandstill: 0.02, dwell: 1, minDist: 0.8 },
            dwell: null, caccHeadway: 0.3, defensiveFactor: 3.0, color: "#059669",
            catalog: "Tesla Cybercab (vendor concept/marketing reference) — illustrative L5 profile, not a validated deployment result",
            realModels: [
                { name: "Tesla Cybercab (Target 2026+)", system: "Purpose-Built L5 Robotaxi", url: "https://www.tesla.com/AI" },
                { name: "Nuro Autonomous Delivery", system: "Goods-Only, No Occupants", url: "https://www.nuro.ai/" },
                { name: "Motional (Hyundai/Aptiv)", system: "L4+ Robotaxi (scaling to L5)", url: "https://www.motional.com/" },
                { name: "WeRide", system: "Multi-Mode Autonomous (China)", url: "https://www.weride.ai/" }
            ],
            manufacturerLinks: { tesla: "https://www.tesla.com/AI", nuro: "https://www.nuro.ai/", motional: "https://www.motional.com/", weride: "https://www.weride.ai/" }
        }
    };;
    const L0_STANDARD = [FLEET.mlaijy, FLEET.microbus, FLEET.noss_naql, FLEET.rob_naql, FLEET.naql_taqeel, FLEET.motorcycle, FLEET.bicycle];
    const L0_CHAOTIC = [FLEET.trooscoor, FLEET.tuktuk];
    const L0_ALL = L0_STANDARD.concat(L0_CHAOTIC);
    const AV_PROFILES = [FLEET.av_l1, FLEET.av_l2, FLEET.av_l3, FLEET.av_l4, FLEET.av_l5];
    const EGYPTIAN_PROFILES = L0_ALL;
    const ALL_PROFILES = L0_ALL.concat(AV_PROFILES);

    // ══════════════════════════════════════════════════════════
    // MAPPING FUNCTIONS
    // ══════════════════════════════════════════════════════════
    function safeDistance(vRef, cf) {
        var sqrt_ab = Math.sqrt(Math.max(cf.accel, 0.1) * Math.max(cf.decel, 0.1));
        return cf.minGap + vRef * cf.reaction * cf.safety + (vRef * vRef) / (2 * sqrt_ab) * cf.safety;
    }

    function mapToWiedemann99(p) {
        var cf = p.cf, lc = p.lc;
        // Wiedemann 99: CC1 = headway time (s), CC3 = threshold for entering following (s, negative).
        // This is a documented parameter mapping, NOT a validated PTV .inpx project file.
        var cc1 = Math.max(0.5, Math.min(1.5, cf.reaction)); // headway time seconds
        var cc3 = -Math.max(4, Math.min(12, (2 * cf.minGap + vRefSafe(cf.desiredSpeed) * cf.reaction) / 2));
        // keep CC3 negative (seconds). Use a conservative negative threshold scaled by reaction.
        cc3 = -(4 + 4 * Math.max(0, Math.min(1, (cf.reaction - 0.2) / 1.2))); // -4 (aggressive) to -8 (conservative)
        return {
            CC0: cf.minGap,            // standstill distance (m)
            CC1: +cc1.toFixed(3),      // headway time (s) — NOT meters
            CC2: +(0.5 * cf.minGap).toFixed(3), // following variation (m)
            CC3: +cc3.toFixed(3),      // entering following threshold (s, negative)
            CC4: -0.35,                // negative following threshold
            CC5: 0.35,                 // positive following threshold
            CC6: 11.44,                // speed dependency of oscillation
            CC7: +(cf.accel * 0.25).toFixed(3), // oscillation acceleration (m/s2)
            CC8: +(cf.standstillAccel).toFixed(3), // standstill accel (m/s2)
            CC9: +(cf.accel * 0.6).toFixed(3)      // accel at 80 km/h (m/s2)
        };
    }
    function vRefSafe(v){ return Math.max(0, v); }

    function mapToSumo(p) {
        var cf = p.cf, lc = p.lc;
        // Use profile sigma as source of truth (same value shown on cards/Hub/Case).
        var sigma = Math.max(0, Math.min(1, cf.sigma));
        return {
            accel: cf.accel, decel: cf.decel, tau: cf.reaction,
            minGap: cf.minGap, sigma: +sigma.toFixed(4),
            k: +cf.accel.toFixed(4), phi: 0, delta: 4,
            speedFactor: 1, speedDev: 0.05,
            lcCooperative: lc.prob, lcAssertive: lc.rightThresh * 0.25,
            lcSpeedAdd: 5, lcLookahead: lc.gapDetect, lcTimeToIndent: lc.gapDetect,
            length: p.len, width: p.width, color: p.color
        };
    }

    function ff(v) { return parseFloat(v.toFixed(6)).toString(); }

    // ══════════════════════════════════════════════════════════
    // VISSIM PARAMETER TABLE EXPORT (CSV) — honest, not a fake .inpx
    // ══════════════════════════════════════════════════════════
    function generateVISSIM(mpr) {
        // NOTE: This exports a documented Wiedemann 99 parameter table (CSV).
        // It is NOT a PTV Vissim .inpx project file. A real .inpx is a PTV project
        // container and cannot be honestly generated here without Vissim.
        var rows = [];
        rows.push('# SAE AutoSim Hub — Wiedemann 99 parameter table (NOT a PTV .inpx project file)');
        rows.push('# Generated: ' + new Date().toISOString());
        rows.push('# MPR (AV penetration): ' + Math.round(mpr * 100) + '%');
        rows.push('# CC1 = headway time (seconds, ~0.5-1.5). CC3 = entering-following threshold (seconds, negative).');
        rows.push('# Source of truth: FLEET profiles in assets/app.js (same values used by Hub/Case/exports).');
        rows.push(['name','sae_level','length_m','width_m','desired_speed_kmh','CC0_standstill_m','CC1_headway_s','CC2_following_var_m','CC3_following_threshold_s_negative','CC4_neg_following','CC5_pos_following','CC6_speed_dependency','CC7_oscillation_accel_m_s2','CC8_standstill_accel_m_s2','CC9_accel_80kmh_m_s2','reaction_time_s','min_gap_m','sigma'].join(','));

        var profiles = EGYPTIAN_PROFILES.slice();
        if (mpr > 0) AV_PROFILES.forEach(function(p){ profiles.push(p); });
        profiles.forEach(function(p){
            var w = mapToWiedemann99(p);
            var vals = [
                '"' + p.name + '"',
                p.sae,
                ff(p.len),
                ff(p.width),
                ff(p.cf.desiredSpeed * 3.6),
                ff(w.CC0), ff(w.CC1), ff(w.CC2), ff(w.CC3), ff(w.CC4), ff(w.CC5), ff(w.CC6), ff(w.CC7), ff(w.CC8), ff(w.CC9),
                ff(p.cf.reaction), ff(p.cf.minGap), ff(p.cf.sigma)
            ];
            rows.push(vals.join(','));
        });
        return rows.join('\n');
    }

    // ══════════════════════════════════════════════════════════
    // SUMO .rou.xml GENERATOR
    // ══════════════════════════════════════════════════════════
    function generateSUMO(mpr) {
        var simTime = 3600; // 1-hour demand window
        // Field count at Bassous: 8,800–10,600 PCU/h (use midpoint 9,700 PCU/h).
        var FIELD_PCU_H = 9700;
        // Derive vehicle demand from PCU/h using profile-based PCE (so vehicles/h is not a made-up 650).
        function pceOf(p) {
            if (p.sae > 0) return 1.0;
            if (p.len <= 3.0) return 0.6;   // motorcycle/tuktuk/trooscoor
            if (p.len <= 5.5) return 1.0;   // cars
            if (p.len <= 7.0) return 1.5;   // microbus / light truck
            if (p.len <= 12.0) return 2.0;  // quarter/heavy-ish
            return 2.5;                     // heavy truck
        }
        var wSum = 0, pceW = 0;
        EGYPTIAN_PROFILES.forEach(function(p){ var w = (p.weight || 0); wSum += w; pceW += w * pceOf(p); });
        var avgPce = wSum > 0 ? (pceW / wSum) : 1.2;
        var numVeh = Math.round(FIELD_PCU_H / avgPce);
        var xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
        xml += '<routes xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:noNamespaceSchemaLocation="http://sumo.dlr.de/xsd/routes_file.xsd">\n';
        xml += '  <!-- SAE AutoSim Hub — SUMO route file | MPR=' + Math.round(mpr*100) + '% | ' + new Date().toISOString() + ' -->\n';
        xml += '  <!-- Demand: ' + numVeh + ' vehicles over ' + simTime + 's = ' + numVeh + ' veh/h (' + FIELD_PCU_H + ' PCU/h / avg PCE ' + avgPce.toFixed(2) + '). Field range 8,800–10,600 PCU/h at Bassous. -->\n';
        xml += '  <!-- Shares match MPR exactly. Source of truth: FLEET profiles in assets/app.js. -->\n\n';

        var allProfiles = EGYPTIAN_PROFILES.slice();
        if (mpr > 0) AV_PROFILES.forEach(function(p) { allProfiles.push(p); });

        allProfiles.forEach(function(p, i) {
            var sp = mapToSumo(p);
            var vClass = (p.category === 'standard' || p.category === 'chaotic') ? (p.name.indexOf('Truck') >= 0 || p.name.indexOf('Naql') >= 0 ? 'truck' : (p.name.indexOf('Motorcycle')>=0 ? 'motorcycle' : (p.name.indexOf('Bicycle')>=0 ? 'bicycle' : (p.name.indexOf('Microbus')>=0 ? 'minibus' : 'passenger')))) : 'passenger';
            if (p.sae >= 1) vClass = 'passenger';
            xml += '  <vType id="veh_' + String(i+1).padStart(2,'0') + '" vClass="' + vClass + '"';
            xml += ' guiShape="passenger"';
            xml += ' accel="' + ff(sp.accel) + '" decel="' + ff(sp.decel) + '"';
            xml += ' tau="' + ff(sp.tau) + '" minGap="' + ff(sp.minGap) + '"';
            xml += ' sigma="' + ff(p.cf.sigma) + '" length="' + ff(sp.length) + '" width="' + ff(sp.width) + '"';
            xml += ' maxSpeed="' + ff(p.cf.desiredSpeed) + '"';
            xml += ' lcCooperative="' + ff(sp.lcCooperative) + '" lcSpeedGain="' + ff(sp.lcSpeedAdd) + '"';
            xml += ' color="' + sp.color + '">\n';
            xml += '    <param key="sae.level" value="' + p.sae + '"/>\n';
            xml += '    <param key="name" value="' + p.name.replace(/"/g,'&quot;') + '"/>\n';
            if (p.sae >= 4 && p.caccHeadway !== undefined) {
                xml += '    <param key="has.cacc" value="true"/>\n';
                xml += '    <param key="cacc.headway" value="' + ff(p.caccHeadway) + '"/>\n';
            }
            xml += '  </vType>\n';
        });

        // Routes (edges defined in companion net file)
        xml += '\n  <route id="ring_cw" edges="ring_road_1 ring_road_2 ring_road_3 ring_road_4"/>\n';
        xml += '  <route id="ring_ccw" edges="ring_road_4 ring_road_3 ring_road_2 ring_road_1"/>\n\n';

        // Deterministic seeded "random" departures (reproducible)
        function seeded(i) {
            var x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
            return x - Math.floor(x);
        }

        // Build exact vehicle counts that sum to numVeh and match MPR
        var humanShare = Math.max(0, 1 - mpr);
        var avShare = Math.max(0, mpr);
        var counts = [];
        var totalAssigned = 0;
        // Human vehicles: proportional to weights
        var humanWeightsSum = 0;
        EGYPTIAN_PROFILES.forEach(function(p){ humanWeightsSum += (p.weight || 0); });
        EGYPTIAN_PROFILES.forEach(function(p, i){
            var c = (humanShare > 0) ? Math.round(numVeh * humanShare * ((p.weight||0) / humanWeightsSum)) : 0;
            counts.push({ idx:i, count:c, profile:p });
            totalAssigned += c;
        });
        // AV vehicles: split equally across AV profiles
        var avCounts = [];
        if (avShare > 0) {
            AV_PROFILES.forEach(function(p, j){
                var c = Math.round(numVeh * avShare * (1 / AV_PROFILES.length));
                avCounts.push({ idx: EGYPTIAN_PROFILES.length + j, count:c, profile:p });
                totalAssigned += c;
            });
        } else {
            AV_PROFILES.forEach(function(p, j){ avCounts.push({ idx: EGYPTIAN_PROFILES.length + j, count:0, profile:p }); });
        }
        // Adjust rounding to match exact total
        var diff = numVeh - totalAssigned;
        // adjust by adding/removing from the largest human bucket (or AV if 100%)
        var adjustList = counts.concat(avCounts).filter(function(x){ return x.count > 0 || (diff>0 && ((x.profile.sae===0 && humanShare>0) || (x.profile.sae>0 && avShare>0))); });
        var guard = 0;
        while (diff !== 0 && guard < 1000) {
            for (var ai = 0; ai < adjustList.length && diff !== 0; ai++) {
                if (diff > 0) { adjustList[ai].count++; diff--; }
                else if (adjustList[ai].count > 0) { adjustList[ai].count--; diff++; }
            }
            guard++;
        }

        var allCounts = counts.concat(avShare>0 ? avCounts : []);
        // Build vehicles with randomized departures, then sort by depart (SUMO expects mostly ordered departures)
        var vehIdx = 0, records = [];
        allCounts.forEach(function(entry){
            var count = entry.count;
            if (count <= 0) return;
            var vtid = 'veh_' + String(entry.idx + 1).padStart(2,'0');
            for (var k = 0; k < count; k++) {
                var base = (simTime * k) / count;
                var jitter = (seeded(vehIdx + entry.idx * 1000) - 0.5) * Math.min(30, (simTime / count));
                var depart = Math.max(0, Math.min(simTime - 1, base + jitter));
                var route = (seeded(vehIdx + 77) > 0.5) ? 'ring_cw' : 'ring_ccw';
                records.push({ id: vtid + '_' + k, type: vtid, route: route, depart: depart, idx: vehIdx });
                vehIdx++;
            }
        });
        records.sort(function(a,b){ return a.depart - b.depart || a.idx - b.idx; });
        records.forEach(function(r){
            xml += '  <vehicle id="' + r.id + '" type="' + r.type + '" route="' + r.route + '"';
            xml += ' depart="' + r.depart.toFixed(2) + '" departLane="best" departSpeed="max"/>\n';
        });

        xml += '\n  <!-- Total vehicles: ' + vehIdx + ' (target ' + numVeh + '), MPR=' + Math.round(mpr*100) + '% -->\n';
        xml += '</routes>';
        return xml;
    }

    function generateSUMONet() {
        // Minimal companion network defining the edges referenced by the route file.
        return '<?xml version="1.0" encoding="UTF-8"?>\n'
            + '<net version="1.16" junctionCornerDetail="5" limitTurnSpeed="5.50" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:noNamespaceSchemaLocation="http://sumo.dlr.de/xsd/net_file.xsd">\n'
            + '  <!-- Minimal ring network for SAE AutoSim Hub export (illustrative). -->\n'
            + '  <location netOffset="0.00,0.00" convBoundary="0.00,0.00,1000.00,1000.00" origBoundary="-10000000000.00,-10000000000.00,10000000000.00,10000000000.00" projParameter="!"/>\n'
            + '  <edge id="ring_road_1" from="n1" to="n2" priority="1"><lane id="ring_road_1_0" index="0" speed="22.22" length="1000.00" shape="0.00,0.00 1000.00,0.00"/><lane id="ring_road_1_1" index="1" speed="22.22" length="1000.00" shape="0.00,-3.20 1000.00,-3.20"/><lane id="ring_road_1_2" index="2" speed="22.22" length="1000.00" shape="0.00,-6.40 1000.00,-6.40"/></edge>\n'
            + '  <edge id="ring_road_2" from="n2" to="n3" priority="1"><lane id="ring_road_2_0" index="0" speed="22.22" length="1000.00" shape="1000.00,0.00 1000.00,1000.00"/><lane id="ring_road_2_1" index="1" speed="22.22" length="1000.00" shape="1003.20,0.00 1003.20,1000.00"/><lane id="ring_road_2_2" index="2" speed="22.22" length="1000.00" shape="1006.40,0.00 1006.40,1000.00"/></edge>\n'
            + '  <edge id="ring_road_3" from="n3" to="n4" priority="1"><lane id="ring_road_3_0" index="0" speed="22.22" length="1000.00" shape="1000.00,1000.00 0.00,1000.00"/><lane id="ring_road_3_1" index="1" speed="22.22" length="1000.00" shape="1000.00,1003.20 0.00,1003.20"/><lane id="ring_road_3_2" index="2" speed="22.22" length="1000.00" shape="1000.00,1006.40 0.00,1006.40"/></edge>\n'
            + '  <edge id="ring_road_4" from="n4" to="n1" priority="1"><lane id="ring_road_4_0" index="0" speed="22.22" length="1000.00" shape="0.00,1000.00 0.00,0.00"/><lane id="ring_road_4_1" index="1" speed="22.22" length="1000.00" shape="-3.20,1000.00 -3.20,0.00"/><lane id="ring_road_4_2" index="2" speed="22.22" length="1000.00" shape="-6.40,1000.00 -6.40,0.00"/></edge>\n'
            + '  <junction id="n1" type="priority" x="0.00" y="0.00" incLanes="ring_road_4_0 ring_road_4_1 ring_road_4_2" intLanes="" shape="-6.40,0.00 0.00,0.00 0.00,-6.40"/>\n'
            + '  <junction id="n2" type="priority" x="1000.00" y="0.00" incLanes="ring_road_1_0 ring_road_1_1 ring_road_1_2" intLanes="" shape="1000.00,0.00 1006.40,0.00 1000.00,-6.40"/>\n'
            + '  <junction id="n3" type="priority" x="1000.00" y="1000.00" incLanes="ring_road_2_0 ring_road_2_1 ring_road_2_2" intLanes="" shape="1006.40,1000.00 1000.00,1000.00 1000.00,1006.40"/>\n'
            + '  <junction id="n4" type="priority" x="0.00" y="1000.00" incLanes="ring_road_3_0 ring_road_3_1 ring_road_3_2" intLanes="" shape="0.00,1006.40 0.00,1000.00 -6.40,1000.00"/>\n'
            + '</net>\n';
    }

    // ══════════════════════════════════════════════════════════
    // PYTHON OVERRIDE SCRIPT GENERATOR
    // ══════════════════════════════════════════════════════════
    function generateScript(mpr, platform) {
        var lines = [];
        var hr = "# " + "=".repeat(68);
        lines.push(hr);
        lines.push("# SAE Calibration Hub — " + platform + " Override Script");
        lines.push("# MPR (AV penetration): " + Math.round(mpr * 100) + "%");
        lines.push("# Auto-generated by SAE AutoSim Hub (sae.fimtosoft.com)");
        lines.push(hr);
        lines.push("");

        if (platform === "VISSIM") {
            lines.push("import win32com.client");
            lines.push("import pythoncom, time, csv");
            lines.push("");
            lines.push('vissim = win32com.client.GetActiveObject("Vissim.Vissim-64")');
            lines.push("");
        }

        lines.push("# Vehicle profiles");
        lines.push("PROFILES = {");

        EGYPTIAN_PROFILES.forEach(function(p) {
            lines.push('  "' + p.name + '": {');
            var w = mapToWiedemann99(p);
            Object.keys(w).forEach(function(k) {
                lines.push('    "' + k + '": ' + ff(w[k]) + ',');
            });
            lines.push('  },');
        });

        if (mpr > 0) {
            AV_PROFILES.forEach(function(p) {
                lines.push('  "' + p.name + '": {');
                var w = mapToWiedemann99(p);
                Object.keys(w).forEach(function(k) {
                    lines.push('    "' + k + '": ' + ff(w[k]) + ',');
                });
                if (p.caccHeadway !== undefined) {
                    lines.push('    "CACC_HEADWAY": ' + ff(p.caccHeadway) + ',');
                    lines.push('    "DEFENSIVE_FACTOR": ' + ff(p.defensiveFactor) + ',');
                }
                lines.push('  },');
            });
        }

        lines.push("}");
        lines.push("");
        lines.push("# ── Apply parameters to vehicle types ──");
        lines.push("net = vissim.Net");
        lines.push("for vt in net.VehicleTypes:");
        lines.push("    name = vt.get_attribute_value('NAME')");
        lines.push("    if name in PROFILES:");
        lines.push("        p = PROFILES[name]");
        lines.push("        for key, val in p.items():");
        lines.push("            if key.startswith('CC') or key.startswith('OP'):");
        lines.push("                vt.set_attribute_value(key, val)");
        lines.push('        print(f"Applied {name}: {len(p)} parameters")');
        lines.push("");
        lines.push("# ── Run simulation ──");
        lines.push("sim = vissim.Simulation");
        lines.push("sim.set_attribute_value('MAXTIME', 3600)");
        lines.push("sim.set_attribute_value('SIMRESOLUTION', 10)");
        lines.push("sim.Start()");
        lines.push('print("Simulation started...")');
        lines.push("while sim.get_attribute_value('RUNNING') == 1:");
        lines.push("    time.sleep(1)");
        lines.push('print("Simulation complete.")');

        return lines.join("\n");
    }

    // ══════════════════════════════════════════════════════════
    // DOWNLOAD HELPER
    // ══════════════════════════════════════════════════════════
    // A7: every export/report/print carries this header.
    // V38-9 / H1: commit id is baked into the build (no GitHub runtime fetch).
    function getCommitId() {
        var m = (typeof SAE_K !== 'undefined' && SAE_K && SAE_K.meta) ? SAE_K.meta : {};
        var c = m.commit;
        if (c && c !== 'dynamic' && c !== 'unknown') return String(c);
        return 'unknown';
    }
    var _saeCommitId = getCommitId();
    function resolveCommitId() {
        _saeCommitId = getCommitId();
        return Promise.resolve(_saeCommitId);
    }
    function a7Meta() {
        var m = (SAE_K && SAE_K.meta) ? SAE_K.meta : {};
        var cal = (typeof getActiveCalibration === 'function') ? getActiveCalibration() : (typeof _calActive !== 'undefined' ? _calActive : null);
        return {
            version: m.version || '1.0.0',
            buildDate: m.buildDate || '2026-12-08',
            commit: getCommitId(),
            license: m.license || 'ISC',
            repo: m.repo || 'https://github.com/engahmedabdoualyan-max/SAE',
            calibration: cal ? ('User upload: ' + cal.name + ' (' + cal.tool + ' ' + cal.toolVersion + ', ' + cal.date + ') [user supplied, not verified]') : 'Built-in, assumed'
        };
    }
    function a7MetaLine() {
        var x = a7Meta();
        return 'version=' + x.version + ' build=' + x.buildDate + ' commit=' + x.commit + ' license=' + x.license + ' repo=' + x.repo + ' | calibration=' + (x.calibration || 'Built-in, assumed');
    }
    function a7Disclaimer() {
        var m = (SAE_K && SAE_K.meta) ? SAE_K.meta : null;
        var d = (m && m.disclaimer) || 'Simulation model. Parameters are assumed unless a source is shown. Not field-validated.';
        var n = (m && m.defaultsNote) || 'Default scenario values are defaults, not calibrated field measurements.';
        return d + ' ' + n;
    }
    function a7Stamp(content, filename) {
        var ext = String(filename || '').split('.').pop().toLowerCase();
        var txt = a7Disclaimer();
        var m = (typeof SAE_K !== 'undefined' && SAE_K && SAE_K.meta) ? SAE_K.meta : {};
        var meta = {
            version: m.version || '1.0.0',
            buildDate: m.buildDate || '2026-12-08',
            commit: (typeof getCommitId === 'function') ? getCommitId() : ((m.commit && m.commit !== 'dynamic') ? m.commit : 'unknown'),
            license: m.license || 'ISC',
            repo: m.repo || 'https://github.com/engahmedabdoualyan-max/SAE'
        };
        meta.calibration = (typeof getActiveCalibration === 'function' && getActiveCalibration()) ? ('User upload: '+getActiveCalibration().name+' ('+getActiveCalibration().tool+' '+getActiveCalibration().toolVersion+', '+getActiveCalibration().date+') [user supplied, not verified]') : 'Built-in, assumed';
        var metaLine = 'version=' + meta.version + ' build=' + meta.buildDate + ' commit=' + meta.commit + ' license=' + meta.license + ' repo=' + meta.repo + ' | calibration=' + meta.calibration;
        if (ext === 'json' || ext === 'geojson') {
            try {
                var o = JSON.parse(content);
                o._disclaimer = txt;
                o._meta = { version: meta.version, buildDate: meta.buildDate, commit: meta.commit, license: meta.license, repo: meta.repo };
                return JSON.stringify(o, null, 2);
            } catch (e) { return content; }
        }
        if (ext === 'xml') {
            var c = '<!-- ' + txt.replace(/--/g, '- -') + ' | ' + metaLine.replace(/--/g, '- -') + ' -->';
            return /^<\?xml[^>]*\?>/.test(content)
                ? content.replace(/^(<\?xml[^>]*\?>)/, '$1\n' + c)
                : c + '\n' + content;
        }
        if (ext === 'csv' || ext === 'py' || ext === 'txt') return '# ' + txt + '\n# ' + metaLine + '\n' + content;
        return txt + '\n' + metaLine + '\n' + content;
    }
    function downloadFile(content, filename, mime) {
        content = a7Stamp(content, filename);
        var blob = new Blob([content], { type: mime });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    function handleDownload(type) {
        var mpr = mprValue / 100;
        if (type === 'vissim') {
            // Honest export: CSV parameter table (not a PTV .inpx project file)
            downloadFile(generateVISSIM(mpr), 'sae_vissim_wiedemann99_params_mpr' + Math.round(mpr*100) + '.csv', 'text/csv;charset=utf-8');
        } else if (type === 'sumo') {
            downloadFile(generateSUMO(mpr), 'sae_sumo_fleet_mpr' + Math.round(mpr*100) + '.rou.xml', 'application/xml');
            // Companion net file so edges ring_road_1..4 are defined (not a real city network; illustrative ring).
            downloadFile(generateSUMONet(), 'sae_sumo_ring_mpr' + Math.round(mpr*100) + '.net.xml', 'application/xml');
        } else if (type === 'script') {
            var plat = currentPlatform === 'sumo' ? 'SUMO' : currentPlatform === 'aimsun' ? 'AIMSUN' : 'VISSIM';
            downloadFile(generateScript(mpr, plat), 'sae_' + currentPlatform + '_override.py', 'text/x-python');
        }
    }

    // ══════════════════════════════════════════════════════════
    // FLEET CALCULATOR — Weighted τ, capacity, metrics
    // ══════════════════════════════════════════════════════════

    // A2: all modelled constants live in assets/constants.js (single table).
    var SAE_K = (typeof SAE_CONSTANTS !== 'undefined' && SAE_CONSTANTS) ? SAE_CONSTANTS : null;
    const PHYS = SAE_K ? SAE_K.phys : {
        dCoeff: { mlaijy:0.25, microbus:0.6, noss_naql:0.8, rob_naql:0.7, naql_taqeel:1.4, motorcycle:0.15, bicycle:0.05, trooscoor:0.5, tuktuk:0.4, av:0.1 },
        pceFlat: { mlaijy:1.0, microbus:1.5, noss_naql:1.8, rob_naql:1.6, naql_taqeel:2.5, motorcycle:0.5, bicycle:0.3, trooscoor:0.8, tuktuk:0.7, av:1.0 },
        pceIncline: { mlaijy:1.1, microbus:2.2, noss_naql:2.6, rob_naql:2.3, naql_taqeel:4.5, motorcycle:0.6, bicycle:0.35, trooscoor:1.1, tuktuk:0.9, av:1.0 },
        baseSpeed: { mlaijy:25.0, microbus:22.2, noss_naql:20.8, rob_naql:19.4, naql_taqeel:16.7, motorcycle:27.8, bicycle:4.2, trooscoor:12.0, tuktuk:10.0, av:22.0 }
    };
    function countryGrade() {
        var cal = (typeof getActiveCalibration === 'function') ? getActiveCalibration() : null;
        if (cal && cal.raw && cal.raw.road && isFinite(+cal.raw.road.grade_pct)) return +cal.raw.road.grade_pct;
        var table = SAE_K ? SAE_K.countryGrade : null;
        if (table && table[currentCountry] && typeof table[currentCountry].value === 'number') return table[currentCountry].value;
        return table && table.default ? table.default.value : 3.0;
    }
    function gradeAdjustedSpeed(key, G) {
        var vf = PHYS.baseSpeed[key] !== undefined ? PHYS.baseSpeed[key] : 22.0;
        var d = PHYS.dCoeff[key] !== undefined ? PHYS.dCoeff[key] : 0.3;
        var s = vf - d * G;
        return s < 5 ? 5 : s;
    }
    function dynamicPCE(key, G, platoonShare) {
        var pce = (G > 3) ? (PHYS.pceIncline[key] !== undefined ? PHYS.pceIncline[key] : 1.5)
                          : (PHYS.pceFlat[key] !== undefined ? PHYS.pceFlat[key] : 1.0);
        if ((key === 'naql_taqeel' || key === 'noss_naql') && platoonShare > 0.2) pce *= 0.75;
        if (typeof airPCEmult !== 'undefined' && airPCEmult > 1) pce *= airPCEmult;
        return pce;
    }
    // ── A10: SAE level mix (L1..L5 shares, normalised to 100 %) ──
    // The shares only distribute the AV part of the fleet; MPR still sets the
    // total AV penetration, so 100 % L1 and 100 % L5 are different fleets.
    var SAE_MIX = { L1: 20, L2: 20, L3: 20, L4: 20, L5: 20 };
    function saeMixWeights(mix) {
        var src = mix || SAE_MIX;
        var raw = [], total = 0;
        for (var i = 1; i <= 5; i++) {
            var v = Math.max(0, Math.min(100, Number(src['L' + i]) || 0));
            raw.push(v); total += v;
        }
        if (total <= 0) { raw = [1, 1, 1, 1, 1]; total = 5; }
        return raw.map(function (v) { return v / total; });
    }
    function saeMixTotal(mix) {
        var src = mix || SAE_MIX, total = 0;
        for (var i = 1; i <= 5; i++) total += Math.max(0, Math.min(100, Number(src['L' + i]) || 0));
        return total;
    }
    function updateSaeMixDisplay() {
        var el = document.getElementById('sae-mix-sum');
        if (!el) return;
        var total = saeMixTotal(SAE_MIX);
        el.textContent = total + '%';
        el.className = 'text-xs font-mono ' + (total === 100 ? 'text-cyan-300' : 'text-amber-300');
        el.title = total === 100 ? '' : 'Shares will be normalised';
    }
    function updateSaeMixFromInputs() {
        var inputs = document.querySelectorAll('[data-sae-mix]');
        for (var i = 0; i < inputs.length; i++) {
            var key = inputs[i].getAttribute('data-sae-mix');
            var v = Math.max(0, Math.min(100, Number(inputs[i].value) || 0));
            inputs[i].value = v;
            if (key && SAE_MIX[key] != null) SAE_MIX[key] = v;
        }
        updateSaeMixDisplay();
        if (typeof SAE_EngineRuns !== 'undefined' && SAE_EngineRuns) {
            if (typeof SAE_EngineRuns.clear === 'function') SAE_EngineRuns.clear();
            if (typeof SAE_EngineRuns.ensure === 'function') SAE_EngineRuns.ensure(mprValue);
        }
        if (typeof SAE_Sim !== 'undefined' && SAE_Sim && typeof SAE_Sim.setSaeMix === 'function') {
            SAE_Sim.setSaeMix(SAE_MIX);
        }
        updateFleetTable(mprValue);
        updateDisplay();
        if (typeof updateAllModules === 'function') updateAllModules(mprValue);
    }

    // ── ONE capacity function for the whole hub (A1) ──
    // Capacity is derived from the weighted headway h = tau + (len+gap)/v,
    // i.e. C = 3600/h * fHV (veh/h/lane). The former linear 1,800 + 1,400×MPR
    // line was removed; 1,800 and 3,200 are kept only as labelled reference
    // values (assumed conventional / full-AV band), never as the model itself.
    function weightedFleetParams(mpr) {
        var mprClamped = Math.max(0, Math.min(100, +mpr || 0));
        var m = mprClamped / 100;
        var humanShare = 1 - m;
        var v = (COUNTRY_DATA[currentCountry] ? COUNTRY_DATA[currentCountry].road.speedLimit / 3.6 : 22.22);
        var tauFactor = (COUNTRY_DATA[currentCountry] ? (COUNTRY_DATA[currentCountry].reactionFactor || 1) : 1) * (currentScenario === 'B' ? 0.7 : 1);
        var weighted = { tau: 0, safety: 0, accel: 0, decel: 0, sigma: 0, gap: 0, len: 0 };
        var totalW = 0;
        L0_ALL.forEach(function (p) { totalW += (p.weight || 0); });
        if (totalW <= 0) totalW = 1;
        L0_ALL.forEach(function (p) {
            var w = humanShare * ((p.weight || 0) / totalW);
            weighted.tau += tauFactor * w * p.cf.reaction;
            weighted.safety += w * p.cf.safety;
            weighted.accel += w * p.cf.accel;
            weighted.decel += w * p.cf.decel;
            weighted.sigma += w * p.cf.sigma;
            weighted.gap += w * p.cf.minGap;
            weighted.len += w * p.len;
        });
        if (m > 0) {
            var avMix = saeMixWeights();
            var cal = (typeof getActiveCalibration === 'function') ? getActiveCalibration() : null;
            var calLevels = (cal && cal.raw && cal.raw.saeLevels) ? cal.raw.saeLevels : null;
            var calTauFactor = (cal && cal.raw && cal.raw.road && isFinite(+cal.raw.road.reactionFactor)) ? +cal.raw.road.reactionFactor : 1;
            AV_PROFILES.forEach(function (p, ai) {
                var w = m * avMix[ai];
                var levelKey = 'L'+(ai+1);
                var ov = (calLevels && calLevels[levelKey]) ? calLevels[levelKey] : null;
                var cf = ov ? {
                    reaction: +ov.reaction_s, safety: (isFinite(+ov.minGap_m)?+ov.minGap_m:p.cf.safety), accel:+ov.accel_mps2, decel:+ov.decel_mps2, sigma:+ov.sigma, minGap:+ov.minGap_m
                } : p.cf;
                var len = (ov && isFinite(+ov.length_m)) ? +ov.length_m : p.len;
                var tauF = ov ? calTauFactor : tauFactor;
                weighted.tau += tauF * w * cf.reaction;
                weighted.safety += w * (cf.safety != null ? cf.safety : cf.minGap);
                weighted.accel += w * cf.accel;
                weighted.decel += w * cf.decel;
                weighted.sigma += w * cf.sigma;
                weighted.gap += w * cf.minGap;
                weighted.len += w * len;
            });
        }
        // PCE / heavy-vehicle adjustment (used by the headway formula).
        var G = countryGrade();
        var fleet = (COUNTRY_DATA[currentCountry] && COUNTRY_DATA[currentCountry].fleet)
            ? COUNTRY_DATA[currentCountry].fleet
            : { mlaijy:0.30, microbus:0.20, noss_naql:0.08, rob_naql:0.07, naql_taqeel:0.05, motorcycle:0.05, bicycle:0.02, trooscoor:0.015, tuktuk:0.015, av:0.20 };
        var numPCE = 0, denom = 0, pHV = 0;
        Object.keys(fleet).forEach(function (k) {
            var share = fleet[k];
            if (k === 'av') {
                var pa = dynamicPCE('av', G, m);
                numPCE += m * share * pa; denom += m * share;
            } else {
                var pk = dynamicPCE(k, G, m);
                numPCE += (1 - m) * share * pk; denom += (1 - m) * share;
                if (pk > 1.3) pHV += (1 - m) * share;
            }
        });
        var pceAvg = denom > 0 ? numPCE / denom : 1;
        var fHV = 1 / (1 + pHV * (pceAvg - 1));
        // F6: Capacity is computed once from inputs/assumptions (not from fluctuating simulated feed).
        // simulatedTraffic is kept as a visual illustrative indicator only.
        return { weighted: weighted, pceAvg: pceAvg, fHV: fHV, pHV: pHV, humanPct: Math.round(humanShare * 100), v: v };
    }

    function capacityFor(mpr) {
        var p = weightedFleetParams(mpr);
        var tau = p.weighted.tau;
        var effLenGap = Math.max(0.5, p.weighted.len + p.weighted.gap);
        var headway = tau + effLenGap / Math.max(1, p.v);
        var Cphys = Math.round(3600 / headway * p.fHV);
        return {
            C: Cphys,
            Cphys: Cphys,
            headway: headway,
            method: 'headway',
            ref0: SAE_K ? SAE_K.capacity.referenceBandLow.value : 1800,
            ref100: SAE_K ? SAE_K.capacity.referenceBandHigh.value : 3200,
            pceAvg: p.pceAvg,
            fHV: p.fHV,
            pHV: p.pHV,
            humanPct: p.humanPct,
            weighted: p.weighted
        };
    }

    function compositeCapacity(mpr, G) {
        var r = capacityFor(mpr);
        return { C: r.C, pceAvg: r.pceAvg, fHV: r.fHV, pHV: r.pHV, Cphys: r.Cphys, headway: r.headway };
    }
    function emissionsIndex(mpr, G) {
        var e = SAE_K ? SAE_K.emissionsIndex : { gradeDivisor:{value:10}, humanShareWeight:{value:1.2} };
        return 1 + (G / e.gradeDivisor.value) + ((100 - Math.max(0, Math.min(100, +mpr || 0))) / 100) * e.humanShareWeight.value;
    }
    function updatePhysicsBox(mpr) {
        var G = countryGrade();
        var res = compositeCapacity(mpr, G);
        var el;
        el = document.getElementById('phys-grade'); if (el) el.textContent = '+' + G.toFixed(1) + '%';
        el = document.getElementById('phys-pce'); if (el) el.textContent = res.pceAvg.toFixed(2);
        el = document.getElementById('phys-fhv'); if (el) el.textContent = res.fHV.toFixed(3);
        el = document.getElementById('phys-cap'); if (el) el.textContent = res.C.toLocaleString();
    }
    function updateEnvTracker(mpr) {
        var G = countryGrade();
        var e = emissionsIndex(mpr, G);
        var el;
        var engineRun = engineRunFor(mpr);
        if (engineRun && engineRun.emissions && engineRun.emissions.co2GPerKm != null) {
            el = document.getElementById('env-co2'); if (el) el.textContent = engineRun.emissions.co2GPerKm.toFixed(1) + ' g/km';
            el = document.getElementById('env-nox'); if (el) el.textContent = (engineRun.emissions.noxGPerKm == null ? '—' : engineRun.emissions.noxGPerKm.toFixed(2) + ' g/km');
            el = document.getElementById('env-source');
            if (el) el.textContent = t('engine_run') + ' ' + engineRun.runId + ' · ' + t('engine_source_emissions');
        } else if (airQuality.co != null && airQuality.no2 != null) {
            el = document.getElementById('env-co2'); if (el) el.textContent = (airQuality.co).toFixed(airQuality.cou === 'PARTS_PER_BILLION' ? 0 : 2) + ' ' + (airQuality.cou || '');
            el = document.getElementById('env-nox'); if (el) el.textContent = (airQuality.no2).toFixed(1) + ' ' + (airQuality.no2u || '');
            el = document.getElementById('env-source'); if (el) el.textContent = t('engine_source_formula');
        } else {
            var ec = SAE_K ? SAE_K.emissionsIndex : { co2PerIndex:{value:0.18}, noxPerIndex:{value:0.9} };
            el = document.getElementById('env-co2'); if (el) el.textContent = (e * ec.co2PerIndex.value).toFixed(2) + ' g/km';
            el = document.getElementById('env-nox'); if (el) el.textContent = (e * ec.noxPerIndex.value).toFixed(2) + ' mg/km';
            el = document.getElementById('env-source'); if (el) el.textContent = t('engine_source_formula');
        }
        var aqi;
        if (airQuality.aqi != null) aqi = Math.round(airQuality.aqi);
        else {
            var ea = SAE_K ? SAE_K.emissionsIndex : { aqiBase:{value:40}, aqiPerIndex:{value:60}, aqiPerVolume:{value:40} };
            aqi = Math.round(ea.aqiBase.value + (e - 1) * ea.aqiPerIndex.value);
            if (typeof simulatedTraffic !== 'undefined' && simulatedTraffic && simulatedTraffic.volume) aqi = Math.round(aqi + simulatedTraffic.volume * ea.aqiPerVolume.value);
        }
        el = document.getElementById('env-aqi'); if (el) el.textContent = aqi;
        var banner = document.getElementById('env-banner');
        if (banner) {
            var liveNote = ''; // no live Google telemetry claim
            if (mpr < 40) { banner.className = 'mt-3 px-3 py-2 rounded-lg text-sm bg-red-500/20 border border-red-400 text-red-200'; banner.textContent = t('env_high') + liveNote; }
            else if (mpr < 75) { banner.className = 'mt-3 px-3 py-2 rounded-lg text-sm bg-yellow-500/20 border border-yellow-400 text-yellow-200'; banner.textContent = t('env_mid') + liveNote; }
            else { banner.className = 'mt-3 px-3 py-2 rounded-lg text-sm bg-green-500/20 border border-green-400 text-green-200'; banner.textContent = t('carbon_red') + liveNote; }
        }
    }
    function updateMapPhysics() {
        try { if (typeof refreshRingRoadLabels === 'function') refreshRingRoadLabels(); } catch (e) {}
    }

    function computeWeightedFleet(mpr) {
        var p = weightedFleetParams(mpr);
        return { weighted: p.weighted, capacity: capacityFor(mpr).C, humanPct: p.humanPct };
    }

    // ── A8: one seeded engine run per 10% MPR step (see engineRuns.js) ──
    function engineStep(mpr) {
        return Math.max(0, Math.min(100, Math.round((+mpr || 0) / 10) * 10));
    }
    function engineRunFor(mpr) {
        if (typeof SAE_EngineRuns === 'undefined' || !SAE_EngineRuns) return null;
        var run = SAE_EngineRuns.get(engineStep(mpr));
        if (!run && typeof SAE_EngineRuns.ensure === 'function') SAE_EngineRuns.ensure(engineStep(mpr));
        return run;
    }
    function fmtOrDash(v, d) {
        return (v == null || !isFinite(v)) ? '—' : Number(v).toFixed(d == null ? 1 : d);
    }
    function updateEngineProvenance(mpr) {
        var el = document.getElementById('engine-provenance');
        if (!el) return;
        var run = engineRunFor(mpr);
        if (run) {
            el.innerHTML = '<span class="text-emerald-400">' + t('engine_run') + '</span> '
                + run.runId + ' · seed ' + run.seed + ' · MPR ' + run.mpr + '% · '
                + t('engine_flow') + ' ' + fmtOrDash(run.flow, 0) + ' veh/h/lane · '
                + t('engine_density') + ' ' + fmtOrDash(run.density, 2) + ' veh/km/lane · '
                + t('engine_speed') + ' ' + fmtOrDash(run.speed, 1) + ' km/h · '
                + t('engine_delay') + ' ' + fmtOrDash(run.delay, 1) + ' s · '
                + 'CO₂ ' + fmtOrDash(run.emissions && run.emissions.co2GPerKm, 1) + ' g/km · '
                + '<span class="text-slate-500">' + t('engine_source_engine') + '</span>';
        } else {
            el.innerHTML = '<span class="text-amber-400">' + t('engine_run') + '</span> '
                + t('engine_source_formula') + ' — ' + t('engine_wait');
        }
    }

    function updateFleetTable(mpr) {
        var result = computeWeightedFleet(mpr);
        var w = result.weighted;
        var el;
        el = document.getElementById('wt-tau');    if (el) el.textContent = w.tau.toFixed(2);
        el = document.getElementById('wt-safety');  if (el) el.textContent = w.safety.toFixed(2);
        el = document.getElementById('wt-accel');   if (el) el.textContent = w.accel.toFixed(2);
        el = document.getElementById('wt-decel');   if (el) el.textContent = w.decel.toFixed(2);
        el = document.getElementById('wt-sigma');   if (el) el.textContent = w.sigma.toFixed(2);
        el = document.getElementById('wt-gap');     if (el) el.textContent = w.gap.toFixed(2);
        el = document.getElementById('wt-dims');    if (el) el.textContent = w.len.toFixed(1) + '\u00d7' + '--';

        el = document.getElementById('metric-tau');  if (el) el.textContent = w.tau.toFixed(2);
        el = document.getElementById('metric-cap');  if (el) el.textContent = result.capacity.toLocaleString();
        el = document.getElementById('metric-ego');  if (el) el.textContent = result.humanPct + '%';

        // Reference band only (assumed conventional .. full-AV; see constants.js).
        var refLo = SAE_K ? SAE_K.capacity.referenceBandLow.value : 1800;
        var refHi = SAE_K ? SAE_K.capacity.referenceBandHigh.value : 3200;
        var capPct = ((result.capacity - refLo) / (refHi - refLo) * 100);
        capPct = Math.max(0, Math.min(100, capPct));
        el = document.getElementById('cap-bar');     if (el) el.style.width = Math.max(2, capPct) + '%';

        el = document.getElementById('sim-mpr-label'); if (el) el.textContent = 'MPR: ' + mpr + '%';
        updatePhysicsBox(mpr);
        updateEnvTracker(mpr);
        updateEngineProvenance(mpr);
        updateMapPhysics();
    }

    // ══════════════════════════════════════════════════════════
    // 2D CANVAS TRAFFIC SIMULATION
    // ══════════════════════════════════════════════════════════
    var simCanvas, simCtx, simAnimId;
    var simVehicles = [];
    var LANE_COUNT = 4, LANE_W = 70, CANVAS_W = 800, CANVAS_H = 320;
    var ROAD_TOP = 30;

    function initSim() {
        simCanvas = document.getElementById('sim-canvas');
        if (!simCanvas) return;
        simCtx = simCanvas.getContext('2d');
        CANVAS_W = simCanvas.parentElement.clientWidth - 16;
        simCanvas.width = CANVAS_W;
        simCanvas.height = CANVAS_H;
        ROAD_TOP = 20;
        LANE_W = Math.floor((CANVAS_H - 40) / LANE_COUNT);
        simVehicles = [];
        for (var i = 0; i < 40; i++) simVehicles.push(createVehicle());
        if (!simAnimId) animateSim();
    }
    window.addEventListener('resize', function () {
        if (!simCanvas) return;
        CANVAS_W = simCanvas.parentElement.clientWidth - 16;
        simCanvas.width = CANVAS_W;
        LANE_W = Math.floor((CANVAS_H - 40) / LANE_COUNT);
    });

    function createVehicle() {
        var isAv = Math.random() * 100 < mprValue;
        var type;
        if (isAv) {
            var avPool = [FLEET.av_l1, FLEET.av_l2, FLEET.av_l3, FLEET.av_l4, FLEET.av_l5];
            type = avPool[Math.floor(Math.random() * avPool.length)];
        } else {
            var r = Math.random();
            if (r < 0.30) type = FLEET.mlaijy;
            else if (r < 0.50) type = FLEET.microbus;
            else if (r < 0.58) type = FLEET.noss_naql;
            else if (r < 0.65) type = FLEET.rob_naql;
            else if (r < 0.70) type = FLEET.naql_taqeel;
            else if (r < 0.75) type = FLEET.motorcycle;
            else if (r < 0.77) type = FLEET.bicycle;
            else if (r < 0.785) type = FLEET.trooscoor;
            else type = FLEET.tuktuk;
        }
        var lane = Math.floor(Math.random() * LANE_COUNT);
        var baseSpeed = type.cf.desiredSpeed * 0.6;
        return {
            x: Math.random() * CANVAS_W,
            y: ROAD_TOP + lane * LANE_W + LANE_W * 0.5,
            lane: lane,
            w: Math.max(10, type.len * 1.5),
            h: Math.max(6, type.width * 4),
            speed: baseSpeed + (Math.random() - 0.5) * 4,
            baseSpeed: baseSpeed,
            color: isAv ? type.color : type.color,
            isAv: isAv,
            isErratic: !isAv && type.category === 'chaotic',
            erraticTimer: 0,
            targetLane: lane,
            label: isAv ? type.name.charAt(0) + type.sae : (type === FLEET.microbus ? 'M' : type === FLEET.naql_taqeel ? 'T' : type === FLEET.tuktuk ? 'TK' : type === FLEET.trooscoor ? 'TR' : type === FLEET.noss_naql ? 'NN' : type === FLEET.rob_naql ? 'RN' : type === FLEET.motorcycle ? 'MC' : type === FLEET.bicycle ? 'B' : '')
        };
    }

    function animateSim() {
        if (!simCtx) { simAnimId = null; return; }
        var m = mprValue / 100;
        simCtx.fillStyle = '#334155';
        simCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        for (var l = 0; l < LANE_COUNT; l++) {
            var ly = ROAD_TOP + l * LANE_W;
            simCtx.fillStyle = l % 2 === 0 ? '#475569' : '#3E4C5E';
            simCtx.fillRect(0, ly, CANVAS_W, LANE_W);
            simCtx.strokeStyle = '#FCD34D';
            simCtx.lineWidth = 1;
            simCtx.setLineDash([12, 8]);
            simCtx.beginPath();
            simCtx.moveTo(0, ly + LANE_W);
            simCtx.lineTo(CANVAS_W, ly + LANE_W);
            simCtx.stroke();
            simCtx.setLineDash([]);
        }
        simCtx.strokeStyle = '#FCD34D';
        simCtx.lineWidth = 3;
        simCtx.strokeRect(0, ROAD_TOP, CANVAS_W, LANE_COUNT * LANE_W);

        simVehicles.forEach(function(v) {
            var chaos = 1 - m;
            v.x += v.speed * 0.3;

            if (v.isErratic && Math.random() < 0.008 * chaos) {
                var dir = Math.random() < 0.5 ? -1 : 1;
                v.targetLane = Math.max(0, Math.min(LANE_COUNT - 1, v.lane + dir));
            }
            if (v.lane !== v.targetLane) {
                var diff = v.targetLane - v.lane;
                v.lane += Math.sign(diff) * 0.04;
                if (Math.abs(v.targetLane - v.lane) < 0.02) v.lane = v.targetLane;
                v.y = ROAD_TOP + v.lane * LANE_W + LANE_W * 0.5;
            }

            if (v.isErratic && Math.random() < 0.003 * chaos) {
                v.speed = v.baseSpeed * (0.3 + Math.random() * 0.4);
                v.erraticTimer = 60;
            }
            if (v.erraticTimer > 0) {
                v.erraticTimer--;
                if (v.erraticTimer === 0) v.speed = v.baseSpeed + (Math.random() - 0.5) * 4;
            }

            if (v.isAv && !v.isErratic) {
                v.speed += (v.baseSpeed - v.speed) * 0.02;
            }

            if (v.x > CANVAS_W + 40) {
                var nv = createVehicle();
                nv.x = -nv.w - Math.random() * 60;
                nv.lane = v.lane;
                nv.targetLane = v.lane;
                nv.y = ROAD_TOP + v.lane * LANE_W + LANE_W * 0.5;
                Object.assign(v, nv);
            }

            simCtx.fillStyle = v.color;
            simCtx.globalAlpha = 0.9;
            simCtx.beginPath();
            simCtx.roundRect(v.x, v.y - v.h / 2, v.w, v.h, 3);
            simCtx.fill();
            simCtx.globalAlpha = 1;

            if (v.label) {
                simCtx.fillStyle = '#FFF';
                simCtx.font = 'bold 8px sans-serif';
                simCtx.textAlign = 'center';
                simCtx.fillText(v.label, v.x + v.w / 2, v.y + 3);
            }

            if (v.isAv && v.isAv) {
                simCtx.fillStyle = 'rgba(0,255,127,0.15)';
                simCtx.beginPath();
                simCtx.arc(v.x + v.w / 2, v.y, 12, 0, Math.PI * 2);
                simCtx.fill();
            }
        });

        simAnimId = requestAnimationFrame(animateSim);
    }

    // ══════════════════════════════════════════════════════════
    // CITATION / BibTeX
    // ══════════════════════════════════════════════════════════
    var BIBTEX = '@misc{sae_autosim_hub_2026,\n  title        = {SAE AutoSim Hub: Scenario-Based Vehicle Fleets (Assumed Parameters) for Chaotic Traffic Environments},\n  author       = {{SAE AutoSim Hub}},\n  year         = {2026},\n  url          = {https://sae.fimtosoft.com},\n  note         = {Accessed: ' + new Date().toISOString().slice(0,10) + '}\n}';

    function copyBibtex() {
        navigator.clipboard.writeText(BIBTEX).then(function() {
            showToast(t('copied'));
        }).catch(function() {
            var ta = document.createElement('textarea');
            ta.value = BIBTEX;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            showToast(t('copied'));
        });
    }

    // ══════════════════════════════════════════════════════════
    // TOAST
    // ══════════════════════════════════════════════════════════
    var toastTimer;
    function showToast(msg) {
        var el = document.getElementById('toast');
        var txt = document.getElementById('toast-text');
        if (!el || !txt) return;
        txt.textContent = msg;
        el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function() { el.classList.remove('show'); }, 2500);
    }

    // ══════════════════════════════════════════════════════════
    // CODE SANDBOX MODAL
    // ══════════════════════════════════════════════════════════
    var sandboxCode = '';

    function openSandbox() {
        var mpr = mprValue / 100;
        var plat = currentPlatform === 'sumo' ? 'SUMO' : currentPlatform === 'aimsun' ? 'AIMSUN' : 'VISSIM';
        sandboxCode = generateScript(mpr, plat);
        var highlighted = highlightPython(sandboxCode);
        document.getElementById('sandbox-code').innerHTML = highlighted;
        document.getElementById('sandbox-modal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeSandbox() {
        document.getElementById('sandbox-modal').classList.add('hidden');
        document.body.style.overflow = '';
    }

    function copySandboxCode() {
        navigator.clipboard.writeText(sandboxCode).then(function() {
            showToast(t('copied'));
        }).catch(function() {
            var ta = document.createElement('textarea');
            ta.value = sandboxCode;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            showToast(t('copied'));
        });
    }

    function downloadSandboxFile() {
        var plat = currentPlatform === 'sumo' ? 'sumo' : currentPlatform === 'aimsun' ? 'aimsun' : 'vissim';
        downloadFile(sandboxCode, 'sae_' + plat + '_override.py', 'text/x-python');
    }

    function highlightPython(code) {
        return code
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/(#.*$)/gm, '<span class="cm">$1</span>')
            .replace(/\b(import|from|def|for|in|if|elif|else|while|return|print|as|class|True|False|None)\b/g, '<span class="kw">$1</span>')
            .replace(/\b(win32com|client|pythoncom|time|csv)\b/g, '<span class="fn">$1</span>')
            .replace(/("[^"]*")/g, '<span class="st">$1</span>')
            .replace(/\b(\d+\.?\d*)\b/g, '<span class="num">$1</span>');
    }

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeSandbox();
    });

    const TRANSLATIONS = {
  "en": {
    "rp_refs": "References / value status",
    "rp_trace": "Calculation trace (from real run)",
    "rp_export_json": "Export JSON",
    "rp_print": "Printable report",
    "rp_no_results": "No route run yet. Run the engine on a route to see traced results.",
    "rp_results": "Route run results",
    "rp_preset_note": "Editable presets. AV share is used exactly (no rounding). SAE split must sum to 100%. All preset values are assumed scenario inputs unless sourced.",
    "rp_presets": "Scenario presets (assumed scenario inputs)",
    "rp_map_attr": "Map: © OpenStreetMap contributors (Leaflet). Route geometry: OSRM (when available).",
    "rp_run": "Run engine on route",
    "rp_speed": "Speed limit km/h (fallback assumed)",
    "rp_lanes": "Lanes (fallback assumed)",
    "rp_no_route": "No route yet.",
    "rp_corridor": "Corridor builder (from route)",
    "rp_attr": "Search: Nominatim (OpenStreetMap). Routing: OSRM public demo. Max 1 geocode request/second. © OpenStreetMap contributors. Public servers may be slow/fail.",
    "rp_clear": "Clear",
    "rp_route_btn": "Find route",
    "rp_end": "End (place name)",
    "rp_start": "Start (place name)",
    "rp_search": "Place search & routing",
    "rp_badge": "Route Planner",
    "tab_route": "Route Planner",
    "corridor_total": "total two-way",
    "corridor_per_dir": "per direction",
    "rr_desc": "__CORRIDOR_LENGTH__ corridor from Qalyub Interchange through the Dar Al Salam bottleneck to the Adly Mansour Intermodal Hub, with simulated (illustrative) traffic conditions and incline-grade micro-simulation",
    "nav_more": "More",
    "nav_menu": "Navigation",
    "case_cta_title": "Case Study: Ring Road — Al-Salam ⇄ Qalyub Sector",
    "case_cta_desc": "Surveyed corridor <span class=\"corridor-length\">__CORRIDOR_LENGTH__</span> • 5 observed hotspots • Basus count (30-min window) • live SAE simulation",
    "case_cta_btn": "Open case study",
    "t": "SAE AutoSim Hub",
    "meta_title": "SAE AutoSim Hub | Scenario-Based Traffic Simulation Fleets (Assumed Parameters) for Egypt & Arab World",
    "meta_title_case": "Case Study — Cairo Ring Road • SAE AutoSim Hub",
    "m": "To assist traffic simulation researchers worldwide, with a special focus on Arab Countries.",
    "ls": "Language",
    "h1": "Bridging the Local Calibration Deficit",
    "hs": "Scenario-based vehicle fleet profiles (assumed parameters) for chaotic, aggressive, non-lane-based traffic environments",
    "hd1": "Standard simulation defaults <i>(Wiedemann 74/99)</i> collapse in mixed aggressive environments like the Egyptian Ring Road. Our localized profiles capture real-world driving behavior so your micro-simulations produce valid, policy-relevant results.",
    "hd2": "Download scenario configuration files (assumed parameters) for PTV VISSIM, SUMO, and Aimsun Next - plus Python automation scripts that dynamically override vehicle behavior during conflicts.",
    "hd3": "Supporting researchers in Egypt, the Arab world, and other developing markets where standard Western defaults fail.",
    "cta1": "Download Configurations",
    "cta2": "View Documentation",
    "f0": "SAE Level 0 - Conventional Fleet",
    "f0d": "The Egyptian conventional fleet dominates todays roads. Microbuses, passenger cars (Mlaiky), and heavy trucks (Naql) exhibit aggressive, non-lane-based driving patterns rarely captured by standard simulation models.",
    "mb": "Egyptian Microbus",
    "mbd": "High acceleration/deceleration, zero lateral headway, aggressive lane changes, and frequent roadside stops for passenger boarding. Dwell times follow an exponential distribution (mean ~25s, frequency ~0.4 stops/km).",
    "mbp": "Accel: 3.0 m/s2 | Decel: 6.0 m/s2 | tau: 0.7s | Safety: 0.35 | sigma: 0.95",
    "ml": "Mlaiky (Passenger Cars)",
    "mld": "Reduced additive and multiplicative safety distances, high cooperative lane-changing thresholds. These vehicles tailgate and cut in unpredictably.",
    "mlp": "Accel: 2.4 m/s2 | Decel: 5.0 m/s2 | tau: 0.85s | Safety: 0.45 | sigma: 0.85",
    "nt": "Naql (Heavy Trucks)",
    "ntd": "Low power-to-weight ratios result in extended braking distances. These vehicles dominate slower lanes, especially during nighttime scenarios.",
    "ntp": "Accel: 0.7 m/s2 | Decel: 4.0 m/s2 | tau: 1.4s | Safety: 0.60 | sigma: 0.70 | Night-dominant",
    "f2": "SAE Level 2 - Partial Automation",
    "f2d": "ACC (Adaptive Cruise Control) with rigid lane-keeping. Stable but human-like reaction times (~1.0-1.2s). Maintains conservative gaps with high safety margins.",
    "f2p": "Accel: 1.8 m/s2 | Decel: 3.2 m/s2 | tau: 0.9s | Safety: 0.80 | sigma: 0.12",
    "f4": "SAE Level 4 & 5 - Full Automation",
    "f4d": "V2X-enabled CACC (Cooperative ACC) platoons with near-zero safety headways when interacting with other AVs. Activates defensive mode (safety x3) when a Level 0 microbus cuts in.",
    "f4p": "L4: tau 0.3s | Safety 0.92 | sigma 0.03 | CACC 0.4s. L5: tau 0.2s | Safety 0.98 | sigma 0.01 | CACC 0.3s",
    "fh": "Localized File Download Hub",
    "fhd": "Download scenario configuration files (assumed parameters) mapped to standard directory targets:",
    "dv": "Download VISSIM Parameters (CSV)",
    "dvd": "Honest CSV parameter table (Wiedemann 99) for all Egyptian vehicle types. This is NOT a PTV .inpx project file — real .inpx creation requires Vissim.",
    "dv_file": "sae_vissim_wiedemann99_params_mpr*.csv (documented table, not a PTV .inpx)",
    "ds": "Download SUMO Fleet",
    "dsd": "SUMO .rou.xml with Krauss car-following and SL2015 lane-changing parameters.",
    "ds_file": "sae_sumo_fleet_mpr*.rou.xml + sae_sumo_ring_mpr*.net.xml",
    "dc": "Download Override Script",
    "dcd": "Python script using TraCI/COM/Aimsun API to monitor TTC and resolve conflicts in real time.",
    "dc_file": "generated on demand: sae_vissim_override.py",
    "rf": "Academic References",
    "rfd": "Scientific foundation for all calibrated parameters:",
    "r1": "<span class='inline-block text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded mr-2'>UNVERIFIED</span>Ahmed, S. et al. (2023). \"Chaotic Traffic Driving Characteristics on the Cairo Ring Road.\" <i>Journal of Traffic Engineering</i>. <span class='text-amber-700 text-xs'>(Unverified citation — no confirmed DOI/publisher record found; do not treat as an established source until proven.)</span>",
    "r2": "<span class='inline-block text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded mr-2'>UNVERIFIED</span>El-Baset, M. et al. (2022). \"Calibration of Microsimulation Models for Non-Lane-Based Traffic in Egypt.\" <i>IEEE Transactions on Intelligent Transportation Systems</i>. <span class='text-amber-700 text-xs'>(Unverified citation — no confirmed DOI/record found in this repo; do not treat as an established source until proven.)</span>",
    "r3": "SAE International. (2021). \"J3016 - Taxonomy and Definitions for Terms Related to Driving Automation Systems.\"",
    "r4": "PTV Group. (2026). \"VISSIM 2026 User Manual - Wiedemann 99 Car-Following Model.\"",
    "r5": "DLR Institute of Transportation Systems. (2026). \"SUMO Documentation - Car-Following Models.\"",
    "r6": "Aimsun. (2026). \"Aimsun Next 26 User Guide - Microscopic Traffic Simulation.\"",
"ft": "Open Research Platform. Code under ISC licence. Powered by Fimtosoft.",
    "fc": "Copyright 2026 SAE AutoSim Hub. Built for the research community.",
    "mpr": "AV Market Penetration Rate (MPR)",
    "mprd": "Adjust the slider to set the proportion of autonomous vehicles in the traffic stream.",
    "param_assumed_note": "Parameter values are modelling assumptions unless a source is shown. Manufacturer/catalog names identify the reference vehicle class, not a calibrated field measurement.",
    "param_csv_btn": "Download parameter table (CSV)",
    "scenario_export_btn": "Run scenarios and export (MPR 0–100, 10 seeds)",
    "sae_mix_title": "SAE level mix (AV shares)",
    "sae_mix_hint": "Shares distribute the AV penetration set by MPR; values are normalised to 100% for weighting.",
    "engine_run": "Engine run",
    "engine_flow": "Flow",
    "engine_density": "Density",
    "engine_speed": "Speed",
    "engine_delay": "Delay",
    "engine_source_engine": "Source: seeded IDM engine run (assumed FLEET profiles)",
    "engine_source_formula": "Illustrative formula (no engine run yet)",
    "engine_source_emissions": "CO₂/NOx from engine speeds × COPERT coefficients (assumed)",
    "engine_wait": "computing seeded run…",
    "sel": "Select Platform",
    "vis": "PTV VISSIM",
    "sum": "SUMO",
    "aim": "Aimsun Next",
    "gen": "Configuration generated. Download the files below.",
    "math": "Mathematical Mappings",
    "mathd": "Wiedemann 99 * SUMO Krauss * IDM - All share kinematic base sqrt(a*b)",
    "m1": "Safe Gap (W99): d = CC0 + v*tau*safety + v*(v-vl)/(2*sqrt(a*b))*safety",
    "m2": "Safe Gap (SUMO): s* = minGap + v*tau - v*(vl-v)/(2*sqrt(a*b))",
    "m3": "Time-To-Collision: TTC = delta_s / delta_v",
    "m4": "Required Deceleration: a = v^2 / (2*gap)",
    "param_table": "Parameter Comparison",
    "vehicle": "Vehicle",
    "level": "Level",
    "reaction": "Reaction (s)",
    "safety_factor": "Safety",
    "accel": "Accel",
    "decel": "Decel",
    "sigma": "Sigma",
    "egyptian_aggressive": "Aggressive (Short tau, Low Safety)",
    "av_conservative": "Conservative (CACC, High Safety)",
    "nav_home": "Home",
    "nav_math": "Math",
    "nav_refs": "References",
"sim_title": "Traffic Flow Simulation (Illustrative)",
    "sim_desc": "Visualize how increasing AV penetration smooths chaotic Egyptian Ring Road traffic in real-time.",
    "pref_title": "Parameter register (generated)",
    "pref_desc": "Every modelled constant, its unit and source. Rows are generated from assets/constants.js so the text and code use the same values.",
    "pref_col_param": "Parameter",
    "pref_col_value": "Value",
    "pref_col_unit": "Unit",
    "pref_col_source": "Source",
    "pref_col_status": "Status",
    "pref_status_assumed": "assumed",
    "pref_status_derived": "derived",
    "adv_mode": "Advanced IDM Mode",
    "run_sim": "Run",
    "pause_sim": "Pause",
    "reset_sim": "Reset",
    "ne_title": "Network Editor",
    "ne_desc": "Draw roads, junctions and signals on the map. Import OpenDRIVE, SUMO or GeoJSON networks.",
    "ne_tools": "Tools",
    "ne_import": "Import",
    "ne_export": "Export",
    "se_title": "Signal Timing Editor",
    "se_desc": "Design and optimize traffic signal phase plans with an interactive phase diagram.",
    "cal_title": "Calibration Wizard",
    "cal_desc": "Upload field data (CSV) and auto-calibrate IDM parameters to match observed counts.",
    "cal_upload": "Upload Field Data",
    "cal_upload_btn": "Upload calibration JSON",
    "cal_reset": "Reset to built-in (assumed)",
    "cal_schema": "Download schema",
    "cal_example": "Download EXAMPLE ONLY",
    "tools_menu": "Tools",
    "cal_results": "Calibration Results",
    "aa_title": "Advanced Analysis",
    "aa_desc": "Emissions, noise, safety, energy and V2X analysis calibrated with field data.",
    "sm_title": "Scenario Manager",
    "sm_desc": "Save, load, fork and compare simulation scenarios with full versioning.",
    "rp_title": "Reports & Export",
    "lab_title": "Simulation Lab",
    "lab_desc": "Scenario templates, live driver-parameter sliders, loop detectors, time-space diagram and the fundamental flow-density diagram.",
    "cl_title": "Cloud Simulation",
    "cl_desc": "Run your network on the server-side SUMO engine with live WebSocket progress and real trip KPIs.",
    "nr_title": "Network Runner",
    "nr_desc": "Run the IDM engine on your edited or imported network \u2014 with route choice between alternative paths.",
    "dp_title": "Development Plan",
    "dp_desc": "The factory\u2019s targets \u2014 distributed to every department as monthly tasks, projected month by month.",
    "dp_dept_sales": "Sales",
    "dp_dept_plants": "Batch Plants",
    "dp_dept_quality": "Quality Lab",
    "dp_dept_logistics": "Logistics",
    "dp_kpi_concrete": "Readymix concrete sales",
    "dp_kpi_bricks": "Bricks / blocks sales",
    "dp_kpi_station1": "Plant 1 output",
    "dp_kpi_station2": "Plant 2 output",
    "dp_kpi_compliance": "Sample compliance",
    "dp_kpi_turnaround": "Mixer turnaround",
    "dp_per_month": "per month",
    "dp_trajectory": "Monthly trajectory",
    "dp_depts_title": "Departments & targets",
    "dp_tasks_title": "Task board \u2014 who does what",
    "dp_edit": "Edit plan",
    "dp_export": "Export CSV",
    "dp_reset": "Reset template",
    "dp_save": "Save plan",
    "dp_cancel": "Cancel",
    "dp_add_kpi": "Add KPI",
    "dp_current": "Current",
    "dp_target": "Target",
    "dp_progress": "Progress",
    "dp_month": "Month",
    "dp_dept": "Department",
    "dp_kpi": "KPI",
    "dp_tasks": "Monthly task",
    "dp_depts": "Departments",
    "dp_active": "Active KPIs",
    "dp_horizon": "Horizon",
    "dp_avgProg": "Avg progress",
    "dp_now": "Now",
    "dp_actual": "Actual",
    "dp_actuals": "Record actuals",
    "dp_ontrack": "On target",
    "dp_ops_title": "Capacity planner",
    "dp_ops_desc": "Turn the monthly concrete target into an everyday task for every department.",
    "dp_ops_assume": "Assumptions",
    "dp_ops_target": "Target",
    "dp_ops_rev": "Revenue est.",
    "dp_ops_dayreq": "required daily (w/ buffer)",
    "dp_ops_util": "utilisation",
    "dp_ops_mixers": "mixers",
    "dp_ops_trips": "trips / day",
    "dp_ops_cycle": "cycle",
    "dp_ops_shift": "shift",
    "dp_a_days": "Working days / mo",
    "dp_a_load": "Mixer load (m³)",
    "dp_a_shift": "Shift (h)",
    "dp_a_unload": "Load+unload (min)",
    "dp_a_reserve": "Buffer %",
    "dp_a_price": "Price / m³",
    "dp_a_sample": "Sample every (m³)",
    "dp_ops_samples": "samples",
    "dp_ops_every": "sampling every",
    "dp_unit_min": "min",
    "dp_rm_title": "Development roadmap",
    "dp_rm_goal": "From today to the goal",
    "dp_rm_months": "months",
    "dp_rm_config": "Define current → target → time",
    "dp_rm_rebase": "Re-baseline after review",
    "dp_rm_brain": "The advisor",
    "dp_rm_brain_desc": "Thinks like the sharpest planner — EVM, variance & corrective action.",
    "dp_rm_tasks": "Who carries the goal",
    "dp_rm_rebaselined": "Plan re-baselined after the last review.",
    "dp_rm_config_title": "Plan parameters",
    "dp_rm_apply": "Apply plan",
    "dp_rm_eval": "Phase evaluation",
    "dp_rm_actual": "Actual",
    "dp_rm_real_month": "Real month",
    "dp_rm_notes": "Notes",
    "dp_rm_save": "Save",
    "dp_rm_done_past": "phase closed",
    "dp_rm_rev_log": "Phase review log",
    "dp_rm_result": "vs plan",
    "dp_rm_met": "met",
    "dp_rm_missed": "missed",
    "dp_rm_planned_cum": "Planned (cum.)",
    "dp_rm_actual_cum": "Actual (cum.)",
    "dp_mgmt_pos_plant_mgr": "Plant manager",
    "dp_mgmt_pos_station_mgr": "Station manager",
    "dp_mgmt_pos_quality": "Quality supervisor",
    "dp_mgmt_pos_sales": "Sales supervisor",
    "dp_mgmt_pos_logistics": "Logistics supervisor",
    "dp_mgmt_pos_hr": "HR / manpower",
    "dp_mgmt_pos_finance": "Finance manager",
    "dp_mgmt_st_draft": "Draft",
    "dp_mgmt_st_mgmt_ok": "Management OK",
    "dp_mgmt_st_finance_ok": "Finance OK",
    "dp_mgmt_st_distributed": "Distributed",
    "dp_mgmt_st_monitoring": "Monitoring",
    "dp_mgmt_st_todo": "To do",
    "dp_mgmt_st_doing": "In progress",
    "dp_mgmt_st_done": "Done",
    "dp_mgmt_prob_open": "Open",
    "dp_mgmt_prob_solved": "Solved",
    "dp_mgmt_role_mgmt": "Management",
    "dp_mgmt_role_finance": "Finance",
    "dp_mgmt_role_hr": "HR",
    "dp_mgmt_approve_note": "plan approved",
    "dp_mgmt_dist_note": "tasks distributed to the people in charge",
    "dp_mgmt_monitor_note": "monitoring started",
    "dp_mgmt_fin_note": "funding approved:",
    "dp_mgmt_fin_reject": "Reject",
    "dp_mgmt_sec": "Execution management",
    "dp_mgmt_title": "Execution management",
    "dp_mgmt_status": "status",
    "dp_mgmt_desc": "Management approves the plan; finance secures the money; tasks are delegated by job title; HR fills the team.",
    "dp_mgmt_print": "Print the plan",
    "dp_mgmt_act_mgmt": "Approve plan / send it on",
    "dp_mgmt_act_dist": "Distribute to those in charge",
    "dp_mgmt_act_mon": "Start monitoring",
    "dp_mgmt_act_restart": "Restart cycle",
    "dp_mgmt_fin_need": "Funding needed",
    "dp_mgmt_fin_approve": "Approve funding",
    "dp_mgmt_fin_approved_note": "Funding approved",
    "dp_mgmt_fin_approved": "Approved",
    "dp_mgmt_tasks_title": "Tasks by job title",
    "dp_mgmt_add_task": "Add task",
    "dp_mgmt_task_new": "New task",
    "dp_mgmt_no_tasks": "No tasks yet",
    "dp_mgmt_task": "Task",
    "dp_mgmt_position": "Job title",
    "dp_mgmt_cost": "cost",
    "dp_mgmt_cost_total": "total cost",
    "dp_mgmt_eval": "evaluation",
    "dp_mgmt_eval_save": "Save",
    "dp_mgmt_add_follow": "Follow-up note",
    "dp_mgmt_follow": "Follow",
    "dp_mgmt_hr_title": "HR — fill the team",
    "dp_mgmt_request_staff": "Request staff",
    "dp_mgmt_staff_why": "Why do we need them",
    "dp_mgmt_no_staff": "No requests",
    "dp_mgmt_pending": "pending",
    "dp_mgmt_hire": "Hire",
    "dp_mgmt_approved": "Approved",
    "dp_mgmt_declined": "Declined",
    "dp_mgmt_staff_filled": "team request approved",
    "dp_mgmt_staff_declined": "team request declined",
    "dp_mgmt_cross": "cross-functional",
    "dp_mgmt_problem_title": "Problem scheduler",
    "dp_mgmt_problem_outside": "even outside the plan",
    "dp_mgmt_prob_new": "New problem",
    "dp_mgmt_add_prob": "Schedule",
    "dp_mgmt_no_probs": "No scheduled problems",
    "dp_mgmt_sev_low": "Low",
    "dp_mgmt_sev_med": "Medium",
    "dp_mgmt_sev_high": "High",
    "dp_mgmt_month": "Month",
    "dp_mgmt_prob": "Problem",
    "dp_mgmt_tbl_summary": "Plan summary",
    "dp_mgmt_tbl_steps": "Work steps",
    "dp_mgmt_tbl_current_target": "current → target",
    "dp_mgmt_tbl_tasks": "Delivered tasks",
    "dp_mgmt_tbl_problems": "Scheduled problems",
    "dp_mgmt_tbl_follow": "follow-up (colored)",
    "dp_mgmt_current": "Current",
    "dp_mgmt_target": "Target",
    "dp_mgmt_horizon": "Horizon",
    "dp_mgmt_planned": "Planned",
    "dp_mgmt_step_draft_note": "management draws the plan",
    "dp_mgmt_step_mgmt_note": "management review",
    "dp_mgmt_step_finance_note": "money secured",
    "dp_mgmt_step_dist_note": "each manager follows his section / station manager follows all",
    "dp_mgmt_step_monitor_note": "follow-up & evaluations",
    "dp_cpm_critical": "Critical",
    "dp_cpm_days": "days",
    "dp_cpm_float": "Float",
    "dp_cpm_duration": "Duration",
    "dp_cpm_set_dur": "Set duration",
    "dp_cpm_add_pred": "Add predecessor",
    "dp_cpm_critical_tasks": "critical tasks",
    "dp_cpm_project_dur": "Project duration",
    "dp_wbs_title": "Work Breakdown Structure (WBS)",
    "dp_gantt_title": "Gantt Chart",
    "dp_baseline_title": "Baselines",
    "dp_baseline_save": "Save baseline",
    "dp_baseline_phases": "phases",
    "dp_baseline_tasks": "tasks",
    "dp_baseline_restore": "Restore",
    "dp_baseline_none": "No baselines saved yet",
    "dp_rm_risk": "Risk register",
    "dp_rm_risk_clear": "No open risks",
    "dp_rm_risk_score": "score",
    "dp_rm_risk_mitigated": "mitigated",
    "dp_rm_risk_accepted": "accepted",
    "dp_rm_risk_schedule": "Schedule-slip risk",
    "dp_rm_risk_capacity": "Capacity risk",
    "dp_rm_risk_schedule_mit": "corrective: raise pace to",
    "dp_rm_risk_capacity_mit": "corrective: lift capacity +",
    "dp_rm_risk_extend": "or extend to",
    "dp_rm_pending": "awaiting turn",
    "dp_rm_phase": "Phase",
    "dp_rm_done": "Done",
    "dp_rm_active": "Active",
    "dp_rm_planned": "Planned",
    "dp_rm_planned_end": "Planned end",
    "dp_rm_idle": "Not evaluated yet",
    "dp_rm_on_track": "On track",
    "dp_rm_late": "Behind schedule",
    "dp_rm_spi": "SPI",
    "dp_rm_variance": "Variance",
    "dp_rm_progress": "Progress",
    "dp_rm_no_eval": "No evaluation yet — close a phase to unlock EVM.",
    "dp_rm_remaining": "Remaining",
    "dp_rm_needed": "needed / mo",
    "dp_rm_rate": "required / mo",
    "dp_rm_growth": "growth / mo",
    "dp_rm_verdict": "Verdict",
    "dp_rm_current": "Current state",
    "dp_rm_target": "Target (goal)",
    "dp_rm_phase_count": "Phases",
    "dp_rm_eac": "Trend forecast",
    "dp_rm_eac_months": "Forecast time",
    "dp_rm_miss": "milestone miss",
    "dp_rm_advice": "Advisor",
    "dp_rm_advice_faster": "raise pace to",
    "dp_rm_advice_extend": "or extend to",
    "dp_rm_or": "or",
    "dp_rm_report": "Management report",
    "dp_rm_evals": "Phase reviews",
    "dp_rm_feed": "Today\u2019s job for every department",
    "dp_rm_feas": "Feasibility on plant floor",
    "dp_rm_feas_ok": "Plants can deliver this phase.",
    "dp_rm_feas_warn": "Not feasible at current capacity",
    "dp_rm_timeline": "Timeline",
    "dp_rm_scen": "Decision scenarios",
    "dp_rm_scen_keep": "Keep the plan as is",
    "dp_rm_scen_keep_desc": "if you keep the current pace the goal slips past its deadline",
    "dp_rm_scen_pace": "Re-baseline the pace",
    "dp_rm_scen_pace_desc": "finish on target by raising the monthly pace to",
    "dp_rm_scen_pace_ok": "you\u2019re on target \u2014 hold this pace",
    "dp_rm_scen_extend": "Extend the horizon",
    "dp_rm_scen_extend_desc": "hold the pace and extend the schedule by",
    "dp_rm_reco": "recommended",
    "dp_rm_choose": "Choose this",
    "dp_rm_keep": "Accept the slip",
    "dp_rm_on_time": "on time",
    "dp_cancel": "Cancel",
    "tab_main": "Reference",
    "tab_case": "Case Study",
    "nav_countries": "Countries",
    "nav_field": "Field Data (Case)",
    "rr_mode": "Simulation Mode",
    "exp_tools": "Export & Tools",
    "fd_title": "Real Field Data",
    "rp_desc": "Generate PDF reports with methodology, results and calibration data.",
    "w_tau": "Weighted Avg tau (s)",
    "w_cap": "Est. Capacity (veh/hr/lane)",
    "w_h": "Human %",
    "w_cap_bar": "Capacity vs. Baseline",
    "w_row": "Current Fleet Weighted",
    "cite_btn": "Cite this Platform / Copy BibTeX",
    "sandbox_title": "Code Sandbox - Override Script",
    "sandbox_hint": "Review the conflict-resolution logic before downloading.",
    "copy_code": "Copy Code",
    "dl_file": "Download .py",
    "copied": "Copied to clipboard!",
    "guide_title": "Software Integration Guides",
    "guide_desc": "Step-by-step instructions to deploy these scenario fleet profiles (assumed parameters) into your simulation environment.",
    "guide_vissim": "PTV VISSIM",
    "guide_sumo": "SUMO",
    "guide_aimsun": "Aimsun Next",
    "guide_vissim_title": "Deploying Fleet into PTV VISSIM",
    "vissim_s1_title": "Open Your Base Network",
    "vissim_s1_desc": "Launch PTV VISSIM and open your existing base network layout file (.inpx) containing road geometry, signal controllers, and traffic demand.",
    "vissim_s2_title": "Read Additional Network",
    "vissim_s2_desc": "Navigate to File > Read Additional > Network from the top menu. This merges vehicle type definitions without overwriting your existing road links or signal plans.",
    "vissim_s3_title": "Select Fleet File",
    "vissim_s3_desc": "Browse to and select our downloaded sae_vissim_wiedemann99_params_mpr*.csv table. It documents Wiedemann 99 parameters (CC0-CC9) for all Egyptian vehicle types; it is not a PTV .inpx project file.",
    "vissim_s4_title": "Verify & Run",
    "vissim_s4_desc": "Open the vehicle type list to confirm the new types appear. Assign them to your desired vehicle inputs and run the simulation to verify calibrated behavior.",
    "guide_sumo_title": "Deploying Fleet into SUMO",
    "sumo_s1_title": "Place Route File",
    "sumo_s1_desc": "Copy the downloaded sae_sumo_fleet_mpr*.rou.xml and sae_sumo_ring_mpr*.net.xml into your core SUMO project folder alongside your .sumocfg and network files.",
    "sumo_s2_title": "Edit Master Config",
    "sumo_s2_desc": "Open your .sumocfg in a text editor. Inside the <input> tag, add: <route-files value=\"sae_sumo_fleet_mpr30.rou.xml\"/>",
    "sumo_s3_title": "Add Additional Files (Optional)",
    "sumo_s3_desc": "For microbus dwell-time simulation with bus stops, add: <additional-files value=\"sae_sumo_fleet_mpr30.rou.xml\"/>",
    "sumo_s4_title": "Launch & Validate",
    "sumo_s4_desc": "Run via sumo-gui -c your_config.sumocfg or through Python/TraCI. Visually confirm vehicle colors, types, and lane-changing behavior match the calibrated profiles.",
    "guide_aimsun_title": "Deploying Fleet into Aimsun Next",
    "aimsun_s1_title": "Open Your Aimsun Model",
    "aimsun_s1_desc": "Launch Aimsun Next and open your existing micro-simulation model (.ang or .aprx). Ensure network geometry and demand are properly defined.",
    "aimsun_s2_title": "Register API Extension",
    "aimsun_s2_desc": "Navigate to Project > Properties > API Extension. Register our generated on demand: sae_vissim_override.py script to execute dynamic vehicle kinematic overrides on each time step.",
    "aimsun_s3_title": "Configure Vehicle Types",
    "aimsun_s3_desc": "Open the Vehicle Types editor. Create or import types matching the profiles in our script: Egyptian Microbus, Mlaiky, Naql, AV L2, AV L4-5. Link each to the IDM parameters in the override script.",
    "aimsun_s4_title": "Run & Inspect",
    "aimsun_s4_desc": "Start the micro-simulation. The Python script will dynamically apply TTC-based conflict resolution and override vehicle kinematics during cut-in events. Check the output console for confirmations.",
    "f0c": "SAE Level 0 — Chaotic / Informal Vehicles",
    "f0cd": "Critical for local calibration. These informal vehicles exhibit zero lane discipline, erratic overtaking, and sudden cross-lane maneuvers that standard simulation defaults fail to capture.",
    "nn": "Noss-Naql (Half-Truck)",
    "nnd": "Medium commercial distribution vans, moderate braking distances, moderate lane discipline.",
    "nnp": "a:1.8 d:5.2 t:0.9 s:0.40",
    "rn": "Rob-Naql (Dababa)",
    "rnd": "Quarter-truck pickups (Chevrolet T-Series). High-frequency local logistics, frequent stops.",
    "rnp": "a:2.0 d:5.5 t:0.8 s:0.38",
    "ntt": "Naql-Taqeel (Semitrailer)",
    "nttd": "Heavy freight trucks, massive braking distances, very low power-to-weight, night-dominant.",
    "nttp": "a:0.7 d:4.0 t:1.4 s:0.60",
    "moto": "Motorcycle (Darrah)",
    "motod": "Ultra-narrow lateral footprint, high filtering through queues, aggressive gap acceptance.",
    "motop": "a:3.5 d:6.5 t:0.6 s:0.25",
    "bicy": "Bicycle (Ajala)",
    "bicyd": "Low speed, operates on extreme right boundaries, minimal lateral footprint.",
    "bicyp": "a:0.8 d:1.5 t:0.5 s:0.20",
    "trc": "Trooscoor (Tricycle)",
    "trcd": "Three-wheeled open freight, highly erratic overtaking, unpredictable stop patterns.",
    "trcp": "a:1.5 d:4.5 t:0.65 s:0.22",
    "ttk": "Tuk-Tuk (Auto-Rickshaw)",
    "ttkd": "Small footprint, sudden cross-lane maneuvers, zero lane discipline.",
    "ttkp": "a:1.8 d:5.0 t:0.55 s:0.18",
    "av_sec": "SAE Levels 1–5 — Autonomous Vehicles",
    "av_secd": "Each isolated SAE automation level with kinematic profiles, core capabilities, and real-world production fleet catalogs.",
    "f1": "SAE L1 — Driver Assistance",
    "f1d": "Single automated system (steering OR acceleration/braking). Human driver remains fully responsible.",
    "f1p": "t:1.0 s:0.70 sigma:0.25 headway:2.2m",
    "f3": "SAE L3 — Conditional Automation",
    "f3d": "Vehicle drives itself in geofenced ODD (e.g., highway jams up to 130 km/h). Human must intervene upon request.",
    "f3p": "t:0.5 s:0.88 sigma:0.06 headway:2.0m",
    "f4": "SAE L4 — High Automation",
    "f4d": "Fully driverless within predefined areas. No steering wheel option required for purpose-built deployments.",
    "f4p": "t:0.3 s:0.92 sigma:0.03 CACC:0.4s",
    "f5": "SAE L5 — Full Automation",
    "f5d": "Complete autonomous driving under any environment worldwide. Zero operational domain boundaries.",
    "f5p": "t:0.2 s:0.98 sigma:0.01 CACC:0.3s",
    "real_models": "Real-World Models:",
    "l1_m1": "Toyota Corolla (TSS 2.0)",
    "l1_m2": "Ford F-150 (Co-Pilot360)",
    "l2_m1": "Tesla Model 3 / Model Y (Autopilot)",
    "l2_m2": "Cadillac Lyriq (Super Cruise)",
    "l3_m1": "Mercedes S-Class / EQS (DRIVE PILOT)",
    "l3_m2": "BMW 7 Series (Personal Pilot L3)",
    "l4_m1": "Waymo One (Jaguar I-PACE Fleet)",
    "l4_m2": "Amazon Zoox Robotaxi",
    "l4_m3": "Baidu Apollo Go (RT6)",
    "l5_m1": "Tesla Cybercab (Target)",
    "l5_m2": "Global theoretical research platforms",
    "min_gap": "Gap (m)",
    "param_sub": "All vehicle profiles with kinematic coefficients for micro-simulation calibration",
    "dims": "Dimensions (L×W)",
    "catalog_col": "Manufacturer Catalog",
    "meth_title": "Methodology & Analytical Derivations",
    "meth_sub": "Transparent documentation of how physical vehicle dimensions and kinematic constants are converted client-side into Weighted Average Reaction Time (τ_avg) and Estimated Roadway Capacity (C)",
    "meth_s1": "Effective Space per Vehicle in Queue",
    "meth_s1d": "Each vehicle occupies a physical space in the queue equal to its body length plus its safe standstill gap (CC0). This is the minimum bumper-to-bumper distance at zero speed:",
    "meth_s1e": "Example: Mlaiky → 4.5m + 1.8m = 6.3m effective space. Naql-Taqeel → 16.5m + 3.5m = 20.0m effective space.",
    "meth_s2": "Dynamic Space Headway at Speed",
    "meth_s2d": "At operational speed v, the dynamic space headway is a direct function of the vehicle's reaction time (τ) and safety factor. The browser computes:",
    "meth_s2e": "This is the Wiedemann 99 safe distance formula, computed per-vehicle for the Cairo Ring Road free-flow speed (v = 80 km/h = 22.22 m/s).",
    "meth_s3": "Weighted Fleet Averages (τ_avg)",
    "meth_s3d": "When the MPR slider is adjusted, the client-side engine computes a weighted average across the heterogeneous fleet. For each parameter p:",
    "meth_s3e": "The L0 human-driven share is distributed proportionally across 9 vehicle types (Mlaiky 30%, Microbus 20%, etc.). The AV share is split equally across 5 SAE levels.",
    "meth_s4": "Estimated Roadway Capacity (C)",
    "meth_s4d": "The browser computes the capacity metric (veh/hr/lane) using a weighted macro-mapping derived from individual micro-parameters. The formula explicitly incorporates physical vehicle length and gap:",
    "meth_s4d2": "Where:",
    "meth_s4_l1": "<strong>̄L</strong> = dynamic weighted fleet average length (m), computed from FLEET[i].len × MPR[i]",
    "meth_s4_l2": "<strong>̄Gap</strong> = weighted safe buffer distance (m) = Σ(MPR_i · CC0_i)",
    "meth_s4_l3": "<strong>v</strong> = operational free-flow speed = 80 km/h (22.22 m/s) for Cairo Ring Road",
    "meth_s4_l4": "<strong>τ_i</strong> = per-vehicle reaction time (s), from FLEET[i].cf.reaction",
    "meth_s4e": "C is computed by the headway formula above, then multiplied by f_HV. 1,800 and 3,200 veh/h/lane are assumed reference bands (conventional and full-AV), not the model output.",
    "vid_demo": "Official Demo Video",
    "hw_blueprint": "Sensor Hardware Blueprint",
    "hw_fallback": "LiDAR + Redundant Steering Cameras + Moisture Sensors",
    "l3_vid_cap": "Mercedes-Benz DRIVE PILOT \u2014 Level 3 Automated Driving up to 95 km/h (2026)",
    "l3_hw_cap": "LiDAR placement, redundant steering cameras, and moisture sensor positions",
    "l3_catalog": "Mercedes-Benz DRIVE PILOT Manual / BMW Personal Pilot L3 \u2014 Certified LiDAR tracking up to 130 km/h",
    "l4_vid_cap": "Inside Waymo's Self-Driving Car \u2014 Full Autonomous Ride Demonstration",
    "l4_hw_cap": "Waymo 5th-Gen Driver: 29 cameras, 5 LiDAR, 6 radar units on I-PACE platform",
    "l4_catalog": "Waymo 5th-Gen Driver / Jaguar I-PACE Sensor Array Platform \u2014 Driverless geofenced deployment",
    "l5_vid_cap": "Tesla Cybercab \u2014 Official Design, Capabilities & Core Specs",
    "l5_hw_cap": "Tesla FSD Architecture: vision-only, no LiDAR, end-to-end neural net",
    "l5_catalog": "Tesla Cybercab Engineering Concept \u2014 Pure Vision/AI End-to-End Full Automation. EPA Registry reference sheets.",
    "official_models": "Production Models:",
    "l1_m3": "Hyundai Tucson (HDA)",
    "l1_m4": "Nissan X-Trail (ProPILOT 1.0)",
    "l2_m3": "BMW 7 Series (Driving Assistant Pro)",
    "l2_m4": "Mercedes C-Class (Active Steering)",
    "l3_m3": "Honda Legend (Traffic Jam Pilot)",
    "l4_m4": "Cruise Origin (GM)",
    "l4_m5": "Pony.ai Robotaxi",
    "l5_m3": "Nuro Autonomous Delivery",
    "l5_m4": "Motional (Hyundai/Aptiv)",
    "l5_m5": "WeRide (Multi-Mode)",
    "nav_sim": "Simulation",
    "nav_case": "Case Study",
    "nav_fleet": "Fleets",
    "nav_compare": "AV Compare",
    "nav_country": "Countries",
    "rr_title": "Cairo Ring Road Simulator",
    "rr_desc": "__CORRIDOR_LENGTH__ corridor from Qalyub Interchange through the Dar Al Salam bottleneck to the Adly Mansour Intermodal Hub, with simulated (illustrative) traffic conditions and incline-grade micro-simulation",
    "rr_scenA": "Scenario A: Current Baseline",
    "rr_scenB": "Scenario B: Managed AV Corridor",
    "rr_leg_ramp": "On-Ramp",
    "rr_leg_exit": "Exit",
    "rr_leg_grade": "Upgrade",
    "rr_leg_av": "AV Platoon Lane",
    "cmp_title": "Autonomous Vehicle Comparison Engine",
    "cmp_desc": "Side-by-side technical benchmark of leading SAE Level 2 to 4 driving-automation platforms.",
    "cmp_spec": "Specification",
    "ch_title": "Multi-Country Calibration Hub",
    "ch_desc": "Region-specific fleet mix, road geometry & safety calibration for Arab & developing markets.",
    "ch_egypt": "Egypt",
    "ch_ksa": "Saudi Arabia",
    "ch_uae": "UAE",
    "ch_jordan": "Jordan",
    "ch_fleet": "Fleet Mix",
    "ch_road": "Road Parameters",
    "ch_calib": "Calibration Summary",
    "rr_qalyub_entry": "Qalyub Entry Ramp",
    "rr_bahtim_entry": "Bahtim Entry Ramp",
    "rr_maadi_exit": "Maadi / El-Nasr Exit",
    "rr_dar_exit": "Dar Al Salam Exit",
    "rr_incline": "Incline Grade",
    "rr_decline": "Decline Grade",
    "rr_av_lane": "Dedicated AV Lane",
    "rr_mk_qalyub": "Qalyub Major Entry",
    "rr_mk_qalyub_d": "Primary northern interchange feeding the corridor with mixed passenger and freight demand.",
    "rr_mk_bahtim": "Northeast Ring Arc Segment",
    "rr_mk_bahtim_d": "Dense mid-corridor access node with sustained heavy-vehicle ingress.",
    "rr_mk_mostorod": "Dar Al Salam Lane Bottleneck",
    "rr_mk_mostorod_d": "Critical grade-constrained bottleneck producing microbus shockwaves on inclines.",
    "rr_mk_dar": "Adly Mansour Terminal Hub",
    "rr_mk_dar_d": "Eastern intermodal transit hub terminating the dual-direction corridor.",
    "ramp_qalyub": "Nazlet Qalyub Entry Ramp",
    "ramp_qalyub_d": "Northern Ring Road Nile crossing | Corridor start | Simulated traffic (illustrative).",
    "ramp_mostorod": "Mostorod Bridge Incline Segment",
    "ramp_mostorod_d": "Critical Vertical Profile: +3.5% Grade Incline | Heavy Truck PCE Adjusted: 4.5 | Operational Capacity Reduced.",
    "ramp_darsalam": "Al-Salam Interchange Weaving Zone",
    "ramp_darsalam_d": "High-frequency weaving friction at Ismailia Rd junction | Microbus dwell ~25s simulated.",
    "ramp_adly": "Mawqif Al-Salam Terminal (Adly Mansour)",
    "ramp_adly_d": "Eastern terminus hub | Monorail & intercity bus integration corridor.",
    "env_tracker": "Environmental & Air Quality Tracker",
    "env_aqi": "AQI",
    "env_co2": "CO2",
    "env_nox": "NOx",
    "env_high": "High emissions: microbus stop-and-go shockwaves on steep inclines dominate.",
    "env_mid": "Transitioning: partial AV penetration beginning to smooth traffic flow.",
    "env_low": "Low emissions: fluent platooning reduces carbon output.",
    "phys_title": "Advanced Traffic Physics",
    "phys_grade": "Active Grade",
    "pce_lbl": "Passenger Car Equivalent",
    "phys_fhv": "Heavy-Vehicle fHV",
    "phys_cap": "PCE Capacity",
    "carbon_red": "Carbon Emissions Reduction achieved via AV platooning.",
    "ksa_express": "Saudi Arabia Expressways",
    "grade_lbl": "Grade Incline",
    "prop_band": "Open Research Platform",
    "prop_band_d": "Open data and code. Parameters are assumed unless a source is shown.",
    "rr_corridor": "Qalyub to Adly Mansour Hub",
    "rr_twoway": "Two-Way Dynamic Flow",
    "rr_livecat": "Traffic conditions (illustrative)",
    "rr_pce_full": "Passenger Car Equivalent (PCE)",
    "rr_weather": "Weather (illustrative)",


    "fleet_sae": "SAE Level",
    "fleet_model_a": "Vehicle A",
    "fleet_model_b": "Vehicle B",
    "fleet_sensors": "Total Sensors",
    "fleet_odd": "Operational Design Domain",
    "fleet_liability": "Legal Liability",
    "fleet_price": "Est. Price / Option",
    "chart_sensor": "Sensor Density vs. Cost",
    "chart_safety": "Safety Intervention Curves",

    "mode_uf": "User-Friendly",
    "mode_sci": "Scientific Academic",
    "uf_year": "Production Year",
    "uf_price": "Est. Price / Option",
    "uf_benefit": "Consumer Benefit",
    "uf_avail": "Availability",
    "sci_liability": "Legal Liability",
    "sci_maxspeed": "Max Speed",
    "sci_odd_weather": "Weather Limits",

    "wi_title": "Weather Impact Modeling",
    "wi_desc": "Illustrative speed-reduction coefficients based on ambient weather assumptions (FHWA Road Weather Management / HCM weather adjustment guidance; not a calibrated local measurement).",
    "wi_clear": "Clear",
    "wi_clear_d": "No speed reduction",
    "wi_rain": "Rain",
    "wi_rain_d": "Reduced friction + visibility",
    "wi_fog": "Fog",
    "wi_fog_d": "Severe visibility reduction",
    "wi_ice": "Ice/Snow",
    "wi_ice_d": "Critical surface condition",
    "wi_current": "Current Conditions",
    "wi_temp": "Temperature",
    "wi_humidity": "Humidity",
    "wi_visibility": "Visibility",
    "wi_ref": "Reference (weather effects): FHWA Road Weather Management Program; HCM weather adjustment factors. (Previous NCHRP Report 586 citation was incorrect for wet-pavement speeds and was removed.)",
    "ca_title": "Pedestrian & Cyclist Conflict Analysis",
    "ca_desc": "TTC-based conflict detection for vulnerable road users at corridor hotspots",
    "ca_severe": "Severe Conflicts",
    "ca_moderate": "Moderate Conflicts",
    "ca_safe": "Safe Interactions",
    "ca_hotspots": "Conflict Hotspot Analysis",
    "ca_ref": "Reference: FHWA-HRT-11-034 — Safety Effectiveness of Pedestrian Countermeasures",
    "ca_ttc_avg": "Avg TTC (s)",

    "ca_ttc_range": "Counted when TTC < 1.5 s",

    "ca_pet_avg": "Avg PET (s)",

    "ca_pet_range": "Counted when PET < 3.0 s",

    "ca_rear_end": "Rear-End Conflicts",

    "ca_lane_change": "Lane-Change Conflicts",

    "ca_per_hour": "per hour",

    "ca_show_hotspots": "Show Hotspots",

    "ca_show_labels": "Show Labels",

    "ca_ttc_incline": "TTC @ Incline (+3.5%)",

    "ca_pet_weaving": "PET @ Weaving Zone",

    "ca_resolution": "Conflict Resolution",

    "ca_unresolved": "Unresolved",

    "ca_resolved": "Resolved",
    "exp_sumo": "Export SUMO Config",
    "exp_vissim": "Export VISSIM Config",
    "exp_pdf": "Download PDF Report",
    "exp_csv": "Export Fleet CSV",
    "cmp_a": "Corridor A",
    "cmp_b": "Corridor B",
    "cmp_speed": "Speed Limit",

    "cc_title": "Carbon Credit & Economic Analysis",
    "cc_desc": "Monetize CO2 reduction from AV penetration — EU ETS carbon market pricing",
    "cc_co2_saved": "CO2 Reduced",
    "cc_credit_value": "Carbon Credit Value",
    "cc_time_saved": "Time Saved",
    "cc_crash_saved": "Crashes Prevented",
    "cc_benefit": "Benefit-Cost Summary",
    "cc_crash_cost": "Crash Cost Avoided",
    "cc_fuel_savings": "Fuel Savings",
    "cc_emission_penalty": "Emission Penalty",
    "cc_net_benefit": "Net Annual Benefit",
    "cc_ref": "Reference: USDOT Benefit-Cost Analysis Guidance (2022), EU ETS Carbon Market",
    "pl_title": "Platooning & V2X Communication",
    "pl_desc": "CACC formation display and Vehicle-to-Everything communication simulation",
    "pl_formation": "Platoon Formation",
    "pl_headway": "CACC Headway",
    "pl_size": "Platoon Size",
    "pl_savings": "Fuel Savings",
    "pl_v2x": "V2X Communication Status",
    "pl_v2v": "V2V (Vehicle-to-Vehicle)",
    "pl_v2i": "V2I (Vehicle-to-Infrastructure)",
    "pl_v2p": "V2P (Vehicle-to-Pedestrian)",
    "pl_v2n": "V2N (Vehicle-to-Network)",
    "pl_ref": "Reference: IEEE 802.11p (DSRC), 3GPP C-V2X, SAE J2735 Message Set",
    "af_title": "AV Penetration Forecasting",
    "af_desc": "Bass Diffusion Model for autonomous vehicle adoption forecasting",
    "af_2026": "2026 Adoption",
    "af_2030": "2030 Forecast",
    "af_2035": "2035 Forecast",
    "af_2040": "2040 Forecast",
    "af_ref": "Reference: Bass (1969) Diffusion of Innovations, ITS America Adoption Forecasts",
    "cp_title": "Crash Prediction Model",
    "cp_desc": "Empirical crash frequency estimation using Safety Performance Functions (HSM)",
    "cp_crashes": "Estimated Crashes/Year",
    "cp_reduction": "Crash Reduction Factor",
    "cp_cost": "Crash Cost Avoided",
    "cp_spf": "Based on HSM Safety Performance Function",
    "cp_crf": "From AV penetration increase",
    "cp_cval": "USDOT crash cost values (2022)",
    "cp_formula": "Safety Performance Function",
    "cp_ref": "Reference: Highway Safety Manual (HSM), AASHTO (2010), USDOT Crash Cost Guidelines",
    "pdf_title": "Export Simulation Report",
    "pdf_desc": "Generate a comprehensive academic paper-ready PDF report",
    "pdf_btn": "Download PDF Report",

    "ns_title": "Night-Time & Road Surface Conditions",
    "ns_desc": "Headlight visibility, lane marking detection, pavement friction (AASHTO Green Book)",
    "ns_night": "Night-Time Visibility",
    "ns_headlight": "Headlight Range",
    "ns_lane_det": "Lane Detection Rate",
    "ns_speed_red": "Night Speed Reduction",
    "ns_crash_risk": "Crash Risk Multiplier",
    "ns_surface": "Road Surface Condition",
    "ns_friction": "Friction Coefficient",
    "ns_braking": "Braking Distance Factor",
    "ns_condition": "Surface Condition",
    "ns_grip": "Tire Grip Level",
    "ns_ref": "Reference: AASHTO Green Book (2018), ASTM E1911, FMVSS 108",
    "iw_title": "Intersection & Work Zone Analysis",
    "iw_desc": "Signalized vs unsignalized conflicts, work zone queue, climbing lanes",
    "iw_signal": "Signalized Intersection",
    "iw_cycle": "Cycle Length",
    "iw_green": "Green Ratio",
    "iw_capacity": "Capacity",
    "iw_delay": "Avg Delay",
    "iw_workzone": "Work Zone Management",
    "iw_lane_closure": "Lane Closure",
    "iw_queue": "Queue Length",
    "iw_speed_wz": "Work Zone Speed",
    "iw_ttc_wz": "TTC (Work Zone)",
    "iw_climb": "Climbing Lane Analysis",
    "iw_grade_seg": "Grade Segment",
    "iw_hv_speed": "HV Speed on Grade",
    "iw_overtake": "Overtaking Frequency",
    "iw_lane_need": "Climbing Lane Needed",
    "iw_ref": "Reference: HCM Ch.19, MUTCD Ch.6, AASHTO Green Book",
    "rp_title": "Route Planner",
    "meth_s4_l5": "fHV = heavy-vehicle adjustment factor from the PCE mix (HCM-style)",
    "naql_taqeel": "Heavy Truck",
    "rob_naql": "Quarter-Truck",
    "noss_naql": "Half-Truck",
    "rp_desc": "Record and replay simulation scenarios for analysis",
    "rp_record": "Record",
    "rp_stop": "Stop",
    "rp_play": "Replay",
    "rp_status": "Ready to record",

    "vid_fallback": "Video requires HTTPS — deploy to sae.fimtosoft.com",
  },
  };
    const LANG_OPTIONS = [];

    let currentLang = localStorage.getItem('sae-lang') || 'en';
    let currentPlatform = 'vissim';
    let mprValue = 30;

    function t(key) {
        const gT = (typeof window !== 'undefined' && window.TRANSLATIONS) ? window.TRANSLATIONS : null;
        const langData = TRANSLATIONS[currentLang] || (gT && gT[currentLang]) || TRANSLATIONS['en'] || (gT && gT['en']);
        if (!langData) return key;
        return langData[key]
            || (TRANSLATIONS['en'] && TRANSLATIONS['en'][key])
            || (gT && gT['en'] && gT['en'][key])
            || (gT && gT[currentLang] && gT[currentLang][key])
            || key;
    }

    function _applyLanguageData(lang) {
        currentLang = lang;
        localStorage.setItem('sae-lang', lang);
        document.documentElement.lang = lang;
        document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
        document.body.classList.toggle('rtl', lang === 'ar');
        document.querySelectorAll('[data-key]').forEach(function(el) {
            var key = el.getAttribute('data-key');
            var txt = t(key);
            if (txt.indexOf('__CORRIDOR_LENGTH__') !== -1) txt = txt.split('__CORRIDOR_LENGTH__').join(corridorLengthLabel());
            if (el.tagName === 'INPUT') return;
            if (txt.includes('<')) {
                el.innerHTML = txt;
            } else {
                el.textContent = txt;
            }
        });
        try { if (typeof refreshRingRoadLabels === 'function') refreshRingRoadLabels(); } catch (e) {}
        try { if (typeof renderParameterRegister === 'function') renderParameterRegister(); } catch (e) {}
        try { if (typeof renderOpenDataMeta === 'function') renderOpenDataMeta(); } catch (e) {}
        try { if (typeof renderCorridorLength === 'function') renderCorridorLength(); } catch (e) {}
        updateDisplay();
        try { if (typeof updateURL === 'function') updateURL(); } catch (e) {}
    }

// ─── Lazy per-language loader (restored) ───
const _langPromises = {};
function ensureLang(lang) {
    var gT = (typeof window !== 'undefined' && window.TRANSLATIONS) ? window.TRANSLATIONS : null;
    if (TRANSLATIONS[lang] || (gT && gT[lang])) return Promise.resolve();
    if (!_langPromises[lang]) {
        _langPromises[lang] = new Promise(function (resolve) {
            var s = document.createElement('script');
            s.src = '/locales/' + lang + '.js';
            s.onload = resolve;
            s.onerror = function () { console.warn('locale load failed:', lang); resolve(); };
            document.head.appendChild(s);
        });
    }
    return _langPromises[lang];
}
function _syncLangUI(lang){
    var flags = {en:'🇬🇧',ar:'🇪🇬',ru:'🇷🇺',hi:'🇮🇳',de:'🇩🇪',zh:'🇨🇳',ja:'🇯🇵',ko:'🇰🇷',fr:'🇫🇷'};
    var f = flags[lang] || '🌐';
    var fb = document.getElementById('lang-flag-btn'); if (fb) fb.textContent = f;
    ['lang-select','lang-select-mobile'].forEach(function(id){ var el=document.getElementById(id); if(el && el.value!==lang) el.value = lang; });
    document.querySelectorAll('.theme-icon-mirror').forEach(function(el){ var ic=document.getElementById('theme-icon'); if(ic) el.textContent = ic.textContent; });
    var isAr = (lang==='ar');
    document.querySelectorAll('.rp-next-label').forEach(function(el){ el.textContent = isAr ? 'التالي' : 'Next'; });
    document.querySelectorAll('.rp-back-label').forEach(function(el){ el.textContent = isAr ? 'السابق' : 'Back'; });
    document.querySelectorAll('.rp-next-arrow').forEach(function(el){ el.textContent = isAr ? '←' : '→'; });
    document.querySelectorAll('.rp-back-arrow').forEach(function(el){ el.textContent = isAr ? '→' : '←'; });
    var std=document.getElementById('rp-use-standard-btn'); if(std) std.textContent = isAr ? 'استخدم سيناريو الطريق الدائري القياسي' : 'Use standard Ring Road scenario';
    var ns=document.querySelector('[data-key="rp_new_sim"]'); if(ns) ns.textContent = isAr ? 'بدء محاكاة جديدة' : 'Start New Simulation';
    var tabLabels = {overview:['Overview','نظرة عامة'], charts:['Charts','الرسوم البيانية'], compare:['Comparison table','جدول المقارنة'], details:['Scenario details','تفاصيل السيناريو'], method:['Method and assumptions','المنهج والافتراضات'], refs:['References and value status','المراجع وحالة القيم']};
    document.querySelectorAll('.rp-report-tab[data-rp-tab]').forEach(function(btn){ var k=btn.getAttribute('data-rp-tab'); if(tabLabels[k]) btn.textContent = isAr ? tabLabels[k][1] : tabLabels[k][0]; });
    var rt=document.querySelector('[data-key="rp_report_title"]'); if(rt) rt.textContent = isAr ? 'تقرير المسار' : 'Route Report';
    var rs=document.getElementById('rp-report-sub'); if(rs) rs.textContent = isAr ? 'تُعرض فقط القيم القادمة من مخرجات المحرك/النموذج. لا يوجد تقييم كلي. لا يوجد ترتيب للسيناريوهات.' : 'Values shown only from engine/model outputs. No aggregate score. No recommended scenario.';
    var stepNames = isAr ? {route:'1. المسار', scenarios:'2. السيناريوهات', run:'3. التشغيل', report:'4. التقرير'} : {route:'1. Route', scenarios:'2. Scenarios', run:'3. Run', report:'4. Report'};
    Object.keys(stepNames).forEach(function(k){ var b=document.getElementById('rp-step-'+k); if(b) b.textContent = stepNames[k]; });
    try{ _rpSetStepProgress(); }catch(e){}
    document.querySelectorAll('.rp-caveat-text').forEach(function(el){ el.textContent = isAr ? 'بذرة واحدة، نافذة 81 ثانية. الفروق ليست ذات دلالة إحصائية.' : 'Single seed, 81 s window. Differences are not statistically meaningful.'; });
    document.querySelectorAll('.rp-pdf-label').forEach(function(el){ el.textContent = isAr ? 'تحميل PDF' : 'Download PDF'; });
    document.querySelectorAll('.rp-new-sim-label').forEach(function(el){ el.textContent = isAr ? 'بدء محاكاة جديدة' : 'Start new simulation'; });
    // calibration / misc labels
    var skipBtn = document.querySelector('[data-call-click="rpSkipCalibration"]'); if(skipBtn) skipBtn.textContent = isAr ? 'تخطي ومتابعة' : 'Skip and continue';
    var calReset = document.querySelector('[data-key="cal_reset"]'); if(calReset) calReset.textContent = isAr ? 'إعادة إلى الافتراضي (مفترض)' : 'Reset to built-in (assumed)';
    var calSchema = document.querySelector('[data-key="cal_schema"]'); if(calSchema) calSchema.textContent = isAr ? 'المخطط (Schema)' : 'Download schema';
    var calExample = document.querySelector('[data-key="cal_example"]'); if(calExample) calExample.textContent = isAr ? 'تحميل مثال (EXAMPLE ONLY)' : 'Download EXAMPLE ONLY';
    var calUploadBtn = document.querySelector('[data-key="cal_upload_btn"]'); if(calUploadBtn) calUploadBtn.textContent = isAr ? 'رفع ملف معايرة JSON' : 'Upload calibration JSON';
    var calTitle = document.querySelector('[data-key="cal_title"]'); if(calTitle) calTitle.textContent = isAr ? 'رفع المعايرة (اختياري)' : 'Calibration upload (optional)';
    var calDesc = document.querySelector('[data-key="cal_desc"]'); if(calDesc) calDesc.textContent = isAr ? 'ارفع ملف معايرة (JSON). يتم التحليل في المتصفح فقط؛ لا يتم تنفيذ أي كود؛ لا تخزين على الخادم. القيم المرفوعة تُسمّى "مقدّمة من المستخدم، غير مُحققة من المنصة".' : 'Upload a user calibration set (JSON). Parsed in browser only; no code is executed; no server storage. Uploaded values are labelled “user supplied, not verified by the platform”.';
    var calActive = document.getElementById('cal-active'); if(calActive && /Built-in, assumed/.test(calActive.textContent||'')) calActive.textContent = isAr ? 'المجموعة النشطة: مدمجة، مفترضة' : 'Active set: Built-in, assumed';
    var calWarn = document.getElementById('cal-warning'); if(calWarn) calWarn.textContent = isAr ? 'تحذير: النتائج ليست صالحة 100% بدون معايرة سلوك السائق من بياناتك الخاصة. يمكنك أخذ معاملات السلوك من Vissim أو SUMO أو بيانات ميدانية.' : 'Warning: Results are not fully valid (100%) without calibrated driver behavior from your own data. You can take the behavior parameters from Vissim, SUMO or field data.';
    // optional badge
    document.querySelectorAll('#rp-calibration-block .bg-amber-100').forEach(function(el){ if(/Optional/i.test(el.textContent||'')) el.textContent = isAr ? 'اختياري' : 'Optional'; });
    // run view buttons
    var expJson=document.querySelector('[data-call-click="rpExportResult"]'); if(expJson) expJson.textContent = isAr ? 'تصدير نتيجة JSON' : 'Export result JSON';
    var expCsv=document.querySelector('[data-call-click="rpExportCSV"]'); if(expCsv) expCsv.textContent = isAr ? 'تصدير CSV' : 'Export CSV';
    var prn=document.querySelector('[data-call-click="rpPrintReport"]'); if(prn) prn.textContent = isAr ? 'طباعة التقرير' : 'Print report';
    var runBtn=document.querySelector('[data-call-click="rpRunEngine"]'); if(runBtn) runBtn.innerHTML = isAr ? '<i class="fas fa-play mr-1"></i>شغّل المحرك على المسار' : '<i class="fas fa-play mr-1"></i>Run engine on route';
    var runAll=document.querySelector('[data-call-click="rpRunAllPresets"]'); if(runAll) runAll.innerHTML = isAr ? '<i class="fas fa-layer-group mr-1"></i>شغّل كل الـ9 presets' : '<i class="fas fa-layer-group mr-1"></i>Run all 9 presets';
    var stdBtn=document.querySelector('[data-call-click="rpUseStandardRingRoad"]'); if(stdBtn) stdBtn.textContent = isAr ? 'استخدم سيناريو الطريق الدائري القياسي' : 'Use standard Ring Road scenario';
    var buildBtn=document.querySelector('[data-call-click="rpBuildCorridorFromRoute"]'); if(buildBtn) buildBtn.textContent = isAr ? 'بناء الممر من المسار' : 'Build corridor from route';
    var planBtn=document.querySelector('[data-call-click="rpPlanRoute"]'); if(planBtn) planBtn.textContent = isAr ? 'تخطيط المسار' : 'Plan route';
    var baseLbl=document.querySelector('label.inline-flex input#rp-show-baseline');
    if(baseLbl && baseLbl.parentNode) { var t = baseLbl.parentNode; t.childNodes.forEach(function(n){ if(n.nodeType===3 && /Show baseline row/.test(n.textContent||'')) n.textContent = isAr ? ' إظهار صف الأساس (0%)' : ' Show baseline row (0%)'; }); }
}
function setLanguage(lang) {
    currentLang = lang;
    try { localStorage.setItem('sae-lang', lang); } catch (e) {}
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    document.body.classList.toggle('rtl', lang === 'ar');
    _syncLangUI(lang);
    ensureLang(lang).then(function () { _applyLanguageData(lang); });
}

    function switchPlatform(platform) {
        currentPlatform = platform;
        document.querySelectorAll('[data-platform-btn]').forEach(function(btn) {
            btn.classList.toggle('active', btn.getAttribute('data-platform') === platform);
        });
        updateDisplay();
    }

    function switchGuide(name) {
        document.querySelectorAll('.guide-panel').forEach(function(p) { p.classList.add('hidden'); });
        document.querySelectorAll('[data-guide-btn]').forEach(function(b) {
            var isActive = b.getAttribute('data-guide') === name;
            b.classList.toggle('active', isActive);
            if (!isActive) {
                b.style.color = '';
                b.style.borderColor = 'transparent';
            } else {
                b.style.color = '';
                b.style.borderColor = '';
            }
        });
        var panel = document.getElementById('guide-' + name);
        if (panel) panel.classList.remove('hidden');
    }

    var mprRequested = 0;
    function updateMPR(value) {
        mprRequested = parseInt(value, 10);
        if (isNaN(mprRequested)) mprRequested = 0;
        mprRequested = Math.max(0, Math.min(100, mprRequested));
        // H4: one MPR value drives slider/card/PDF/engine. Engine is stepped to 10%.
        var stepped = (typeof engineStep === 'function') ? engineStep(mprRequested) : Math.round(mprRequested/10)*10;
        mprValue = stepped;
        var slider = document.getElementById('mpr-slider');
        if (slider) slider.value = String(mprValue);
        var bar = document.getElementById('mpr-bar'); if (bar) bar.style.width = mprValue + '%';
        var label = mprValue + '%';
        if (mprRequested !== mprValue) label = mprRequested + '% requested, ' + mprValue + '% run';
        var mv = document.getElementById('mpr-val'); if (mv) mv.textContent = label;
        var mprNote = document.getElementById('mpr-note');
        if (!mprNote && mv && mv.parentNode) { mprNote = document.createElement('div'); mprNote.id='mpr-note'; mprNote.className='text-xs text-amber-400 mt-1'; mv.parentNode.appendChild(mprNote); }
        if (mprNote) mprNote.textContent = (mprRequested !== mprValue) ? (mprRequested + '% requested → ' + mprValue + '% run (engine 10% step)') : '';
        updateFleetTable(mprValue);
        updateDisplay();
        // Keep the SAE level mix and any running example sim in sync.
        if (typeof SAE_Sim !== 'undefined' && SAE_Sim && typeof SAE_Sim.setSaeMix === 'function') {
            try { SAE_Sim.setSaeMix(SAE_MIX); } catch (e) {}
        }
        // Keep ring-road scenario/map/metrics in sync with the main slider.
        try { if (typeof updateRingRoadStyle === 'function') updateRingRoadStyle(mprValue); } catch (e) {}
        if (typeof updateAllModules === 'function') updateAllModules(mprValue);
    }

    function updateDisplay() {
        var pd = document.getElementById('platform-display');
        var gd = document.getElementById('gen-display');
        if (pd) pd.textContent = currentPlatform.toUpperCase();
        if (gd) gd.textContent = t('gen') + ' ' + currentPlatform.toUpperCase() + ' - ' + mprValue + '%';
    }


// True analytical corridor: Qalyub Interchange -> Dar Al Salam bottleneck -> Adly Mansour Intermodal Hub
var RING_ROAD_COORDS = [
  { lat: 30.1755, lng: 31.2545 },   // Nazlet Qalyub - corridor start
  { lat: 30.1700, lng: 31.2710 },
  { lat: 30.1660, lng: 31.2880 },   // Mostorod bridge incline +3.5%
  { lat: 30.1600, lng: 31.3075 },
  { lat: 30.1550, lng: 31.3280 },
  { lat: 30.1505, lng: 31.3475 },
  { lat: 30.1470, lng: 31.3660 },   // Al-Salam interchange weaving
  { lat: 30.1495, lng: 31.3865 },
  { lat: 30.1535, lng: 31.4085 }    // Mawqif Al-Salam / Adly Mansour
];

// Parallel offset polyline = opposing direction (Two-Way Highway Dynamics)
function offsetPath(path, dLat, dLng) {
  return path.map(function (p) { return { lat: p.lat + dLat, lng: p.lng + dLng }; });
}
var RING_ROAD_COORDS_B = offsetPath(RING_ROAD_COORDS, 0.006, 0.006);

// ═══════════════════════════════ MULTI-CORRIDOR DATA ═══════════════════════════════
var CORRIDORS = {
  egypt: {
    coords: RING_ROAD_COORDS,
    center: { lat: 30.162, lng: 31.331 }, zoom: 11,
    markers: [
      { pos: { lat: 30.1755, lng: 31.2545 }, t: 'rr_mk_qalyub', d: 'rr_mk_qalyub_d' },
      { pos: { lat: 30.1470, lng: 31.3660 }, t: 'rr_mk_bahtim', d: 'rr_mk_bahtim_d' },
      { pos: { lat: 30.1660, lng: 31.2880 }, t: 'rr_mk_mostorod', d: 'rr_mk_mostorod_d' },
      { pos: { lat: 30.1535, lng: 31.4085 }, t: 'rr_mk_dar', d: 'rr_mk_dar_d' }
    ],
    vehicleTypes: ['microbus', 'tuktuk', 'mlaiky', 'mlaiky']
  },
  ksa: {
    coords: [
      { lat: 24.745, lng: 46.645 },   // King Fahd Rd North Entry
      { lat: 24.710, lng: 46.670 },
      { lat: 24.680, lng: 46.695 },   // Eastern Ring Interchange
      { lat: 24.650, lng: 46.720 },
      { lat: 24.610, lng: 46.740 },   // Al Batha Bottleneck
      { lat: 24.580, lng: 46.710 },
      { lat: 24.555, lng: 46.680 },
      { lat: 24.530, lng: 46.655 }    // Riyadh Southern Terminal
    ],
    center: { lat: 24.640, lng: 46.690 }, zoom: 11,
    markers: [
      { pos: { lat: 24.745, lng: 46.645 }, t: 'rr_mk_qalyub', d: 'rr_mk_qalyub_d' },
      { pos: { lat: 24.680, lng: 46.695 }, t: 'rr_mk_bahtim', d: 'rr_mk_bahtim_d' },
      { pos: { lat: 24.610, lng: 46.740 }, t: 'rr_mk_mostorod', d: 'rr_mk_mostorod_d' },
      { pos: { lat: 24.530, lng: 46.655 }, t: 'rr_mk_dar', d: 'rr_mk_dar_d' }
    ],
    vehicleTypes: ['sedan', 'suv', 'truck', 'bus']
  },
  uae: {
    coords: [
      { lat: 25.230, lng: 55.270 },   // Sheikh Zayed Rd North (Deira)
      { lat: 25.210, lng: 55.255 },
      { lat: 25.190, lng: 55.240 },   // Bur Dubai Corridor
      { lat: 25.170, lng: 55.225 },
      { lat: 25.140, lng: 55.210 },   // Al Quoz Industrial
      { lat: 25.120, lng: 55.195 },
      { lat: 25.100, lng: 55.180 },
      { lat: 25.080, lng: 55.155 }    // Dubai Marina / Abu Dhabi Link
    ],
    center: { lat: 25.155, lng: 55.215 }, zoom: 11,
    markers: [
      { pos: { lat: 25.230, lng: 55.270 }, t: 'rr_mk_qalyub', d: 'rr_mk_qalyub_d' },
      { pos: { lat: 25.190, lng: 55.240 }, t: 'rr_mk_bahtim', d: 'rr_mk_bahtim_d' },
      { pos: { lat: 25.140, lng: 55.210 }, t: 'rr_mk_mostorod', d: 'rr_mk_mostorod_d' },
      { pos: { lat: 25.080, lng: 55.155 }, t: 'rr_mk_dar', d: 'rr_mk_dar_d' }
    ],
    vehicleTypes: ['sedan', 'suv', 'luxury', 'truck']
  },
  jordan: {
    coords: [
      { lat: 31.970, lng: 35.930 },   // King Abdullah II Hwy North
      { lat: 31.950, lng: 35.945 },
      { lat: 31.930, lng: 35.960 },   // 4th Circle Interchange
      { lat: 31.910, lng: 35.975 },
      { lat: 31.890, lng: 35.990 },   // Airport Road Junction
      { lat: 31.870, lng: 36.005 },
      { lat: 31.855, lng: 36.020 },
      { lat: 31.840, lng: 36.035 }    // Queen Alia Airport Link
    ],
    center: { lat: 31.905, lng: 35.980 }, zoom: 11,
    markers: [
      { pos: { lat: 31.970, lng: 35.930 }, t: 'rr_mk_qalyub', d: 'rr_mk_qalyub_d' },
      { pos: { lat: 31.930, lng: 35.960 }, t: 'rr_mk_bahtim', d: 'rr_mk_bahtim_d' },
      { pos: { lat: 31.890, lng: 35.990 }, t: 'rr_mk_mostorod', d: 'rr_mk_mostorod_d' },
      { pos: { lat: 31.840, lng: 36.035 }, t: 'rr_mk_dar', d: 'rr_mk_dar_d' }
    ],
    vehicleTypes: ['microbus', 'sedan', 'truck', 'taxi']
  }
};
var currentCorridor = 'egypt';

var RING_ROAD_MARKERS = CORRIDORS.egypt.markers;
window.addEventListener('load', function() {
        // Check for file:// protocol (causes black screens for YouTube/Maps)
        if (window.location.protocol === 'file:') {
            var msg = document.createElement('div');
            msg.id = 'file-protocol-warning';
            msg.className = 'fixed top-0 inset-x-0 bg-red-500 text-white text-center py-3 text-sm z-[100]';
            msg.innerHTML = '<i class="fas fa-exclamation-triangle mr-2"></i>Local file mode detected. External map tiles, media and API requests may not load. Please deploy to <strong>https://sae.fimtosoft.com</strong> or use a local HTTP server <code>python3 -m http.server 8080</code>';
            document.body.insertBefore(msg, document.body.firstChild);
        }
        try {
            window.__st = parseStateFromURL();
            if (window.__st.lang) { try { localStorage.setItem('sae-lang', window.__st.lang); } catch(e) {} }
            var saved = localStorage.getItem('sae-lang') || 'en';
            document.getElementById('lang-select').value = saved;
            setLanguage(saved);
            document.querySelectorAll('[data-platform-btn]').forEach(function(btn) {
                btn.classList.toggle('active', btn.getAttribute('data-platform') === 'vissim');
            });
            updateFleetTable(mprValue);
            setTimeout(initSim, 500);
            loadRingRoadMap();
            if (typeof fleetOnLevel === 'function') fleetOnLevel();
            renderCountryHub();
            setTimeout(function() {
                if (typeof renderForecastChart === 'function') renderForecastChart();
                if (typeof renderConflictChart === 'function') renderConflictChart();
                if (typeof updateAllModules === 'function') updateAllModules(mprValue);
                if (window.__st) { try {
                    var st = window.__st;
                    if (st.corridor && typeof CORRIDORS !== 'undefined' && CORRIDORS[st.corridor] && typeof switchCorridor === 'function') switchCorridor(st.corridor);
                    if (st.mpr != null) { var _s = document.getElementById('mpr-slider'); if (_s) { _s.value = st.mpr; _s.dispatchEvent(new Event('input')); } }
                    if (st.scenario === 'B' && typeof setScenario === 'function') setScenario('B');
                    if (st.view === 'case') applyView('case');
                } catch(e) { console.warn('urlState apply:', e); } }
            }, 800);
        } catch(err) {
            console.error('SAE AutoSim Hub initialization error:', err, err.stack);
            console.error('CORRIDORS type:', typeof CORRIDORS, 'value:', CORRIDORS);
            console.error('currentCorridor:', currentCorridor);
            console.error('Window load handler reached CORRIDORS?', typeof CORRIDORS !== 'undefined');
        }
    });

// ════════════════════════ CAIRO RING ROAD + AV COMPARISON ════════════════════════



var currentCountry = 'egypt';
var currentScenario = 'A';
var rrScenario = 'A';
var rrMap = null, rrPolyA = null, rrPolyB = null, rrMarkers = [], rrMPR = 10;
var rrOverlay = null, rrAnim = null;
var rrSnappedPath = null, rrDirectionsRenderer = null, rrSnappedPathB = null;
var _st = SAE_K ? SAE_K.simulatedTraffic : { volumeBase:{value:0.60}, hvBase:{value:0.22} };
var simulatedTraffic = { volume: _st.volumeBase.value, hvShare: _st.hvBase.value, speed: 45, aqi: 120, co2: 0, nox: 0, weather: 'Clear', ts: 0 };
var airQuality = { aqi: null, pm25: null, co: null, no2: null, pm25u: '', cou: '', no2u: '', ts: 0 };
var airPCEmult = 1;

// NOTE: Third-party Air Quality / Weather API calls and the embedded API key
// were removed. Weather/AQ values shown in the UI are simulated, local model
// outputs (see label in the panel), not measurements.

function markerContent(mk) {
  var G = countryGrade();
  var microPCE = dynamicPCE('microbus', G, mprValue / 100).toFixed(1);
  var linkSpeed = Math.round(gradeAdjustedSpeed('microbus', G) * 3.6);
  return '<div style="min-width:240px"><strong>' + t(mk.t) + '</strong><br>'
    + '<span style="font-size:12px;color:#334155">' + t(mk.d) + '</span><br>'
    + '<span style="font-size:11px;color:#0ea5e9">Sector Elevation Profile: +' + G.toFixed(1) + '% Incline Grade | Current Link Speed: ' + linkSpeed + ' km/h | Heavy Vehicle Segment PCE: ' + microPCE + '</span></div>';
}

function ringRoadColorForMPR(mpr) {
  var r1 = 239, g1 = 68, b1 = 68, r2 = 16, g2 = 185, b2 = 129;
  var f = Math.max(0, Math.min(100, mpr)) / 100;
  return 'rgb(' + Math.round(r1 + (r2 - r1) * f) + ',' + Math.round(g1 + (g2 - g1) * f) + ',' + Math.round(b1 + (b2 - b1) * f) + ')';
}

function updateRingRoadStyle(mpr) {
  rrMPR = mpr;
  var col = ringRoadColorForMPR(mpr);
  if (rrPolyA) {
    if (typeof rrPolyA.setStyle === 'function') {
      rrPolyA.setStyle({ color: (rrScenario === 'B') ? '#10b981' : col, weight: (rrScenario === 'B') ? 8 : 4 + mpr / 16, opacity: 0.9 });
    } else if (typeof rrPolyA.setOptions === 'function') {
      rrPolyA.setOptions({ strokeColor: (rrScenario === 'B') ? '#10b981' : col, strokeWeight: (rrScenario === 'B') ? 8 : 4 + mpr / 16 });
    }
  }
  if (rrPolyB) {
    if (typeof rrPolyB.setStyle === 'function') {
      rrPolyB.setStyle({ color: col, weight: 4 + mpr / 16, opacity: (rrScenario === 'B') ? 0.35 : 0.0 });
    } else if (typeof rrPolyB.setOptions === 'function') {
      rrPolyB.setOptions({ strokeColor: col, strokeWeight: 4 + mpr / 16 });
    }
  }
  var stats = document.getElementById('rr-stats');
  var cap = capacityFor(mpr).C;
  var statusLabel = mpr < 40 ? 'Congested' : (mpr < 75 ? 'Transitioning' : 'Fluent Platooning');
  if (stats) {
    var cc = mpr < 40 ? 'text-red-400' : (mpr < 75 ? 'text-yellow-400' : 'text-green-400');
    stats.innerHTML = '<div class="text-slate-400">MPR: ' + Math.round(mpr) + '%</div>'
      + '<div class="' + cc + '">Status: ' + statusLabel + '</div>'
      + '<div class="text-primary">Capacity: ' + cap.toLocaleString() + ' veh/h/lane</div>';
  }
  var scenEl = document.getElementById('scenario-status');
  if (scenEl) {
    var scenName = (rrScenario === 'B') ? 'Scenario B — Managed AV Corridor' : 'Scenario A — Baseline';
    scenEl.textContent = scenName + ' | MPR ' + Math.round(mpr) + '% | Capacity ' + cap.toLocaleString() + ' veh/h/lane | ' + statusLabel;
  }
}

// Illustrative simulated traffic only — no third-party feed, no random drift.
function startSimulatedTrafficFeed() {
  if (window._rrSimFeed) return;
  function tick() {
    var tm = Date.now() / 1000;
    var s = SAE_K ? SAE_K.simulatedTraffic : null;
    var volBase = s ? s.volumeBase.value : 0.60, volAmp = s ? s.volumeAmplitude.value : 0.10;
    var volPer = s ? s.volumePeriod.value : 25, volMin = s ? s.volumeMin.value : 0.15, volMax = s ? s.volumeMax.value : 0.98;
    var hvBase = s ? s.hvBase.value : 0.22, hvAmp = s ? s.hvAmplitude.value : 0.04, hvPer = s ? s.hvPeriod.value : 40;
    var hvMin = s ? s.hvMin.value : 0.08, hvMax = s ? s.hvMax.value : 0.45;
    var spBase = s ? s.speedBase.value : 35, spRange = s ? s.speedRange.value : 30;
    simulatedTraffic.volume = Math.max(volMin, Math.min(volMax, volBase + volAmp * Math.sin(tm / volPer)));
    simulatedTraffic.hvShare = Math.max(hvMin, Math.min(hvMax, hvBase + hvAmp * Math.sin(tm / hvPer)));
    simulatedTraffic.speed = Math.round(spBase + spRange * (1 - simulatedTraffic.volume));
    simulatedTraffic.weather = 'Clear';
    simulatedTraffic.ts = Date.now();
    updateSimulatedTraffic();
    if (typeof updatePhysicsBox === 'function') updatePhysicsBox(rrMPR);
    if (typeof updateEnvTracker === 'function') updateEnvTracker(rrMPR);
  }
  tick();
  window._rrSimFeed = setInterval(tick, 2500);
}
function updateSimulatedTraffic() {
  var vol = document.getElementById('live-vol');
  var hv = document.getElementById('live-hv');
  var cat = document.getElementById('live-cat');
  var wth = document.getElementById('live-weather');
  var catTxt, catCls;
  if (simulatedTraffic.volume > 0.75) { catTxt = 'Severe Congestion'; catCls = 'text-red-300'; }
  else if (simulatedTraffic.volume > 0.5) { catTxt = 'Heavy'; catCls = 'text-yellow-300'; }
  else { catTxt = 'Moderate'; catCls = 'text-green-300'; }
  if (vol) vol.textContent = Math.round(simulatedTraffic.volume * 100) + '%';
  if (hv) hv.textContent = Math.round(simulatedTraffic.hvShare * 100) + '%';
  if (wth) wth.textContent = simulatedTraffic.weather;
  if (cat) { cat.textContent = catTxt; cat.className = 'font-mono ' + catCls; }
}

function refreshRingRoadLabels() {
  rrMarkers.forEach(function (o) {
    if (!o.marker) return;
    var content = '<div style="min-width:260px"><strong>' + t(o.t) + '</strong><br>'
      + '<span style="font-size:12px;color:#334155">' + t(o.d) + '</span></div>';
    if (o.isLeaflet && typeof o.marker.bindPopup === 'function') {
      o.marker.bindPopup(content);
      return;
    }
    if (typeof o.marker.setTitle === 'function') o.marker.setTitle(t(o.t));
    if (o.iw && typeof o.iw.setContent === 'function') o.iw.setContent(content);
  });
}


function initRingRoadMap() {
  if (typeof CORRIDORS === 'undefined' || !CORRIDORS[currentCorridor]) {
    console.error('CORRIDORS not defined - retrying...');
    setTimeout(initRingRoadMap, 500);
    return;
  }
  var el = document.getElementById('ringroad-map');
  if (!el) return;
  if (typeof L === 'undefined') {
    el.innerHTML = '<div class="h-full flex items-center justify-center text-slate-200 text-sm p-6 text-center">Map library (Leaflet/OSM) could not load. Check network/CDN access.</div>';
    return;
  }
  try {
    var cor = CORRIDORS[currentCorridor] || CORRIDORS.egypt;
    // Clear previous map if re-initialized
    if (rrMap && rrMap.remove) { try { rrMap.remove(); } catch(e) {} rrMap = null; }
    rrMarkers = [];
    rrPolyA = null; rrPolyB = null; rrOverlay = null;

    rrMap = L.map(el, { zoomControl: true }).setView([cor.center.lat, cor.center.lng], cor.zoom || 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors (no API key/billing)'
    }).addTo(rrMap);

    // Build latlng path from corridor data (prefer real centerline if present)
    var path = (typeof RING_CENTERLINE_REAL !== 'undefined' && RING_CENTERLINE_REAL.length > 10)
      ? RING_CENTERLINE_REAL.map(function(p){ return [p[0], p[1]]; })
      : cor.path.map(function(p){ return [p.lat, p.lng]; });

    rrPolyA = L.polyline(path, { color: ringRoadColorForMPR(rrMPR), weight: 5, opacity: 0.9 }).addTo(rrMap);
    // Scenario B overlay is the same route highlighted differently
    rrPolyB = L.polyline(path, { color: '#10b981', weight: 3, opacity: 0.0 }).addTo(rrMap);

    // Hotspots / markers
    var rampSpots = (cor.rampSpots || []);
    rampSpots.forEach(function(rp){
      var m = L.circleMarker([rp.lat, rp.lng], { radius: 7, color: '#0f172a', weight: 2, fillColor: '#ef4444', fillOpacity: 0.9 }).addTo(rrMap);
      var content = '<strong>' + t(rp.t) + '</strong><br><span style="font-size:12px;color:#334155">' + t(rp.d) + '</span>';
      m.bindPopup(content);
      rrMarkers.push({ marker: m, t: rp.t, d: rp.d, mk: rp, isLeaflet: true });
    });

    // Workzone markers (optional)
    if (typeof WORKZONE !== 'undefined' && WORKZONE && WORKZONE.pos) {
      var wz = L.circleMarker([WORKZONE.pos.lat, WORKZONE.pos.lng], { radius: 6, color: '#7c2d12', weight: 2, fillColor: '#f59e0b', fillOpacity: 0.9 }).addTo(rrMap);
      wz.bindPopup('<strong>Work Zone</strong><br><span style="font-size:12px;color:#334155">Illustrative work-zone marker</span>');
      rrMarkers.push({ marker: wz, t: 'workzone', d: 'workzone_d', mk: {pos: WORKZONE.pos}, isLeaflet: true });
    }

    rrMap.fitBounds(rrPolyA.getBounds(), { padding: [20, 20] });
    try { drawCaseInterchanges(); } catch(e) { console.warn('interchanges', e); }
    updateRingRoadStyle(rrMPR);
    startSimulatedTrafficFeed();
  } catch (e) {
    console.error('Leaflet init error', e);
    el.innerHTML = '<div class="h-full flex items-center justify-center text-red-200 text-sm p-6 text-center">Map initialization error: ' + (e && e.message ? e.message : e) + '</div>';
  }
}

function loadRingRoadMap() {
  // Leaflet + OpenStreetMap (no external map API key/billing).
  if (typeof L !== 'undefined') { initRingRoadMap(); return; }
  var el = document.getElementById('ringroad-map');
  if (el) el.innerHTML = '<div class="h-full flex items-center justify-center text-slate-200 text-sm p-6 text-center">Map library (Leaflet/OSM) not loaded. Please allow unpkg.com or host Leaflet locally.</div>';
}

function RingRoadOverlay(map) {
  this.map_ = map; this.div_ = null; this.canvas_ = null;
   this.vehicles_ = []; this.proj_ = null;
   this.setMap(map);
}
RingRoadOverlay.prototype.onAdd = function () {
  var self = this;
  var div = document.createElement('div');
  div.style.position = 'absolute'; div.style.top = '0'; div.style.left = '0';
  div.style.pointerEvents = 'none'; div.style.width = '100%'; div.style.height = '100%';
  var canvas = document.createElement('canvas');
  canvas.style.position = 'absolute'; canvas.style.top = '0'; canvas.style.left = '0';
  canvas.style.pointerEvents = 'none';
  div.appendChild(canvas);
  this.div_ = div; this.canvas_ = canvas;
  this.getPanes().overlayLayer.appendChild(div);
  this.initVehicles();
  if (!rrAnim) {
    var loop = function () { self.tick(0.045); self.drawVehicles(); rrAnim = requestAnimationFrame(loop); };
    rrAnim = requestAnimationFrame(loop);
  }
};
RingRoadOverlay.prototype.onRemove = function () {
  if (this.div_ && this.div_.parentNode) this.div_.parentNode.removeChild(this.div_);
  this.div_ = null; this.canvas_ = null;
};
RingRoadOverlay.prototype.draw = function () {
  var proj = this.getProjection();
  if (!proj) return;
  this.proj_ = proj;
  var container = this.map_.getDiv();
  var w = container.offsetWidth, h = container.offsetHeight;
  if (this.canvas_.width !== w) this.canvas_.width = w;
  if (this.canvas_.height !== h) this.canvas_.height = h;
  this.canvas_.style.width = w + 'px';
  this.canvas_.style.height = h + 'px';
  this.drawVehicles();
};


function setScenario(s) {
  rrScenario = s;
  currentScenario = s;
  var a = document.getElementById('scenario-a-btn');
  var b = document.getElementById('scenario-b-btn');
  if (a) a.className = s === 'A'
    ? 'px-6 py-2 rounded-lg font-medium bg-red-500/20 border border-red-400 text-red-300 hover:bg-red-500/30 transition active'
    : 'px-6 py-2 rounded-lg font-medium bg-slate-600/20 border border-slate-500 text-slate-400 hover:bg-red-500/30 transition';
  if (b) b.className = s === 'B'
    ? 'px-6 py-2 rounded-lg font-medium bg-green-500/20 border border-green-400 text-green-300 hover:bg-green-500/30 transition active'
    : 'px-6 py-2 rounded-lg font-medium bg-slate-600/20 border border-slate-500 text-slate-400 hover:bg-green-500/30 transition';
  var targetMpr = (s === 'B' ? 90 : 10);
  var sl = document.getElementById('mpr-slider');
  if (sl) { sl.value = targetMpr; updateMPR(sl.value); 
    // visual segmented sync
    var bA = document.getElementById('scenario-a-btn');
    var bB = document.getElementById('scenario-b-btn');
    if (bA) { bA.classList.toggle('is-active-a', s === 'A'); bA.classList.toggle('is-active-b', false); }
    if (bB) { bB.classList.toggle('is-active-b', s === 'B'); bB.classList.toggle('is-active-a', false); }
}
  // Always refresh scenario status/KPIs, even if the map failed to load.
  updateRingRoadStyle(parseInt(sl ? sl.value : 10, 10));
  if (s === 'B') respacePlatoon();
}

// ---- AV Comparison Engine ----
// ---- Dual-Mode Fleet Comparison Engine ----
var FLEET_DB = {
  L1: [
    { key:'toyota_corolla',
      uf:{ brand:'Toyota', name:'Corolla (TSS 2.0)', year:2026, price:'$28,500', benefit:'Lane-keep + Adaptive Cruise + Pre-Collision', availability:'Global (160+ countries)' },
      sci:{ sensors:{lidar:0,radar:1,cameras:3,ultrasonic:4}, liability:'OEM', maxSpeed:180, oddWeather:'Clear / Light rain', odScope:'Any paved road; lane-keep assist, adaptive cruise, pre-collision up to 180 km/h', intervention:0.15 } },
    { key:'ford_f150',
      uf:{ brand:'Ford', name:'F-150 (Co-Pilot360)', year:2026, price:'$52,000', benefit:'Hands-on highway driving assist + 360 camera', availability:'North America, Europe, Middle East' },
      sci:{ sensors:{lidar:0,radar:1,cameras:4,ultrasonic:4}, liability:'OEM', maxSpeed:180, oddWeather:'Clear / Light rain', odScope:'Adaptive cruise + lane centering; highways and urban roads', intervention:0.14 } }
  ],
  L2: [
    { key:'tesla_my',
      uf:{ brand:'Tesla', name:'Model Y (Autopilot/FSD)', year:2026, price:'$42,000', benefit:'Full Self-Driving supervised; city + highway; OTA updates', availability:'Global (50+ countries)' },
      sci:{ sensors:{lidar:0,radar:0,cameras:8,ultrasonic:0}, liability:'Driver', maxSpeed:150, oddWeather:'Clear / Overcast', odScope:'Mapped highways + urban; driver supervision required', intervention:0.32 } },
    { key:'cadillac_lyriq',
      uf:{ brand:'Cadillac', name:'Lyriq (Super Cruise)', year:2026, price:'$58,000', benefit:'Hands-free highway driving on 400,000+ mapped miles', availability:'North America, China' },
      sci:{ sensors:{lidar:0,radar:1,cameras:4,ultrasonic:8}, liability:'Driver', maxSpeed:200, oddWeather:'Clear', odScope:'Mapped highways with dividers only', intervention:0.25 } },
    { key:'bmw_7',
      uf:{ brand:'BMW', name:'7 Series (Driving Assistant Pro)', year:2026, price:'$95,000', benefit:'Highway assistant with traffic jam assist up to 60 km/h', availability:'Global' },
      sci:{ sensors:{lidar:0,radar:4,cameras:4,ultrasonic:10}, liability:'Driver', maxSpeed:180, oddWeather:'Clear / Light rain', odScope:'Highways + urban; hands-off below 60 km/h', intervention:0.22 } }
  ],
  L3: [
    { key:'mercedes_s',
      uf:{ brand:'Mercedes-Benz', name:'S-Class (DRIVE PILOT)', year:2026, price:'$120,000', benefit:'Hands-off up to 130 km/h; OEM liability when active', availability:'Germany, USA, UK, China' },
      sci:{ sensors:{lidar:1,radar:5,cameras:4,ultrasonic:12}, liability:'OEM', maxSpeed:130, oddWeather:'Clear / Day and night', odScope:'Highways with physical divider; up to 130 km/h', intervention:0.08 } },
    { key:'bmw_l3',
      uf:{ brand:'BMW', name:'7 Series (Personal Pilot L3)', year:2026, price:'$115,000', benefit:'Hands-off highway driving; OEM liability at 60+ km/h', availability:'Germany, Europe (2026 rollout)' },
      sci:{ sensors:{lidar:1,radar:5,cameras:5,ultrasonic:12}, liability:'OEM', maxSpeed:130, oddWeather:'Clear / Day and night', odScope:'Highways with physical divider; traffic jam and highway pilot', intervention:0.07 } }
  ],
  L45: [
    { key:'waymo_one',
      uf:{ brand:'Waymo', name:'One Robotaxi (5th Gen)', year:2026, price:'Per-ride hailing', benefit:'Fully driverless urban ride-hailing; no human needed', availability:'Phoenix, San Francisco, Los Angeles' },
      sci:{ sensors:{lidar:5,radar:6,cameras:29,ultrasonic:0}, liability:'OEM', maxSpeed:113, oddWeather:'Most weather; day/night', odScope:'Geofenced urban (Phoenix/SF/LA)', intervention:0.02 } },
    { key:'zoox',
      uf:{ brand:'Amazon', name:'Zoox Autonomous Platform', year:2026, price:'Per-ride (planned)', benefit:'Bidirectional purpose-built robotaxi; no steering wheel', availability:'San Francisco (geofenced)' },
      sci:{ sensors:{lidar:6,radar:6,cameras:16,ultrasonic:6}, liability:'OEM', maxSpeed:72, oddWeather:'Clear / Light rain', odScope:'Geofenced urban corridors; bidirectional', intervention:0.01 } },
    { key:'tesla_cybercab',
      uf:{ brand:'Tesla', name:'Cybercab (Robotaxi)', year:2026, price:'$30,000 (est.)', benefit:'Vision-only autonomous; no steering wheel; mass-market target', availability:'USA (initial rollout)' },
      sci:{ sensors:{lidar:0,radar:0,cameras:8,ultrasonic:0}, liability:'OEM', maxSpeed:115, oddWeather:'Clear / Overcast', odScope:'Mapped urban + highway; vision-only', intervention:0.03 } }
  ]
};
var fleetLevel = 'L2';
var fleetMode = 'uf';
var fleetChartA = null, fleetChartB = null;

function fleetSetMode(mode) {
  fleetMode = mode;
  var u = document.getElementById('mode-uf');
  var s = document.getElementById('mode-sci');
  if (u) u.className = mode === 'uf' ? 'px-5 py-2 text-sm font-semibold bg-slate-800 text-white transition' : 'px-5 py-2 text-sm font-semibold bg-white text-slate-500 hover:bg-slate-50 transition';
  if (s) s.className = mode === 'sci' ? 'px-5 py-2 text-sm font-semibold bg-slate-800 text-white transition' : 'px-5 py-2 text-sm font-semibold bg-white text-slate-500 hover:bg-slate-50 transition';
  fleetRender();
}

function fleetOnLevel() {
  var el = document.getElementById('fleet-level');
  fleetLevel = el ? el.value : 'L2';
  var selA = document.getElementById('fleet-sel-a');
  var selB = document.getElementById('fleet-sel-b');
  var list = FLEET_DB[fleetLevel] || [];
  if (selA) { selA.innerHTML = ''; list.forEach(function(v,i){ var o = document.createElement('option'); o.value = i; o.textContent = v.uf.brand + ' ' + v.uf.name; selA.appendChild(o); }); }
  if (selB) { selB.innerHTML = ''; list.forEach(function(v,i){ var o = document.createElement('option'); o.value = i; o.textContent = v.uf.brand + ' ' + v.uf.name; if (list.length > 1 && i === 1) o.selected = true; selB.appendChild(o); }); }
  fleetRender();
}

function fleetRender() {
  var selA = document.getElementById('fleet-sel-a');
  var selB = document.getElementById('fleet-sel-b');
  var list = FLEET_DB[fleetLevel] || [];
  var idxA = selA ? parseInt(selA.value, 10) : 0;
  var idxB = selB ? parseInt(selB.value, 10) : (list.length > 1 ? 1 : 0);
  var vA = list[idxA], vB = list[idxB];
  if (!vA || !vB) return;
  var grid = document.getElementById('fleet-grid');
  if (!grid) return;
  if (fleetMode === 'uf') {
    grid.innerHTML = fleetCardUF(vA, 'border-primary') + fleetCardUF(vB, 'border-secondary');
  } else {
    grid.innerHTML = fleetCardSCI(vA, 'border-primary') + fleetCardSCI(vB, 'border-secondary');
  }
  fleetRenderCharts(vA, vB);
}

function fleetCardUF(v, borderCls) {
  var u = v.uf;
  var lvlTag = fleetLevel === 'L45' ? '<span class="text-xs px-2 py-0.5 rounded bg-green-100 text-green-700 font-semibold">L4/L5</span>' : '<span class="text-xs px-2 py-0.5 rounded bg-blue-100 text-blue-700 font-semibold">' + fleetLevel + '</span>';
  return '<div class="bg-white rounded-xl shadow-md border-2 ' + borderCls + ' p-5">'
    + '<div class="flex items-center gap-3 mb-4"><div class="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-lg font-bold text-slate-400">' + u.brand.charAt(0) + '</div><div><h4 class="font-bold text-slate-800">' + u.brand + ' ' + u.name + '</h4>' + lvlTag + '</div></div>'
    + '<div class="space-y-2 text-sm">'
    + '<div class="flex justify-between border-b border-slate-100 pb-1"><span class="text-slate-400"><i class="fas fa-calendar mr-1"></i>' + t('uf_year') + '</span><span class="font-semibold">' + u.year + '</span></div>'
    + '<div class="flex justify-between border-b border-slate-100 pb-1"><span class="text-slate-400"><i class="fas fa-tag mr-1"></i>' + t('uf_price') + '</span><span class="font-mono font-semibold text-primary">' + u.price + '</span></div>'
    + '<div class="flex justify-between border-b border-slate-100 pb-1"><span class="text-slate-400"><i class="fas fa-star mr-1"></i>' + t('uf_benefit') + '</span><span class="text-right text-xs max-w-[65%]">' + u.benefit + '</span></div>'
    + '<div class="flex justify-between pb-1"><span class="text-slate-400"><i class="fas fa-globe mr-1"></i>' + t('uf_avail') + '</span><span class="text-right text-xs max-w-[60%]">' + u.availability + '</span></div>'
    + '</div></div>';
}

function fleetCardSCI(v, borderCls) {
  var s = v.sci;
  var tot = s.sensors.lidar + s.sensors.radar + s.sensors.cameras + s.sensors.ultrasonic;
  var lvlTag = fleetLevel === 'L45' ? '<span class="text-xs px-2 py-0.5 rounded bg-green-100 text-green-700 font-semibold">L4/L5</span>' : '<span class="text-xs px-2 py-0.5 rounded bg-blue-100 text-blue-700 font-semibold">' + fleetLevel + '</span>';
  return '<div class="bg-white rounded-xl shadow-md border-2 ' + borderCls + ' p-5">'
    + '<div class="flex items-center justify-between mb-3"><h4 class="font-bold text-slate-800">' + v.uf.brand + ' ' + v.uf.name + '</h4>' + lvlTag + '</div>'
    + '<div class="grid grid-cols-2 gap-2 mb-3 text-center">'
    + '<div class="bg-slate-50 rounded-lg p-2"><div class="text-xl font-bold text-red-500">' + s.sensors.lidar + '</div><div class="text-[10px] text-slate-400 uppercase">LiDAR</div></div>'
    + '<div class="bg-slate-50 rounded-lg p-2"><div class="text-xl font-bold text-blue-500">' + s.sensors.radar + '</div><div class="text-[10px] text-slate-400 uppercase">Radar</div></div>'
    + '<div class="bg-slate-50 rounded-lg p-2"><div class="text-xl font-bold text-green-500">' + s.sensors.cameras + '</div><div class="text-[10px] text-slate-400 uppercase">Cameras</div></div>'
    + '<div class="bg-slate-50 rounded-lg p-2"><div class="text-xl font-bold text-purple-500">' + s.sensors.ultrasonic + '</div><div class="text-[10px] text-slate-400 uppercase">Ultrasonic</div></div>'
    + '</div>'
    + '<div class="space-y-2 text-sm">'
    + '<div class="flex justify-between border-b border-slate-100 pb-1"><span class="text-slate-400">' + t('fleet_sensors') + ':</span><span class="font-mono font-bold">' + tot + '</span></div>'
    + '<div class="flex justify-between border-b border-slate-100 pb-1"><span class="text-slate-400">' + t('sci_liability') + ':</span><span class="font-semibold ' + (s.liability === 'OEM' ? 'text-green-600' : 'text-amber-600') + '">' + s.liability + '</span></div>'
    + '<div class="flex justify-between border-b border-slate-100 pb-1"><span class="text-slate-400">' + t('sci_maxspeed') + ':</span><span class="font-mono">' + s.maxSpeed + ' km/h</span></div>'
    + '<div class="flex justify-between border-b border-slate-100 pb-1"><span class="text-slate-400">' + t('sci_odd_weather') + ':</span><span class="text-right text-xs max-w-[60%]">' + s.oddWeather + '</span></div>'
    + '<div class="flex justify-between pb-1"><span class="text-slate-400">' + t('fleet_odd') + ':</span><span class="text-right text-xs max-w-[60%]">' + s.odScope + '</span></div>'
    + '</div></div>';
}

function fleetRenderCharts(vA, vB) {
  if (typeof Chart === 'undefined') return;
  if (fleetChartA) { fleetChartA.destroy(); fleetChartA = null; }
  if (fleetChartB) { fleetChartB.destroy(); fleetChartB = null; }
  var ctxS = document.getElementById('fleet-chart-sensor');
  var ctxI = document.getElementById('fleet-chart-safety');
  if (!ctxS || !ctxI) return;
  var cA = ['rgba(14,165,233,0.85)','rgba(99,102,241,0.85)','rgba(245,158,11,0.85)','rgba(168,162,158,0.7)'];
  var cB = ['rgba(14,165,233,0.45)','rgba(99,102,241,0.45)','rgba(245,158,11,0.45)','rgba(168,162,158,0.35)'];
  var sLabels = ['LiDAR','Radar','Cameras','Ultrasonic'];
  var sA = vA.sci.sensors, sB = vB.sci.sensors;
  fleetChartA = new Chart(ctxS, { type:'bar', data:{ labels: sLabels, datasets:[
    { label: vA.uf.brand + ' ' + vA.uf.name, data:[sA.lidar,sA.radar,sA.cameras,sA.ultrasonic], backgroundColor: cA, borderRadius: 6 },
    { label: vB.uf.brand + ' ' + vB.uf.name, data:[sB.lidar,sB.radar,sB.cameras,sB.ultrasonic], backgroundColor: cB, borderRadius: 6 }
  ]}, options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'bottom', labels:{ font:{ size:11 } } } }, scales:{ y:{ beginAtZero:true, title:{ display:true, text:'Count', font:{size:11} } } } }});
  var lvls = ['L0','L1','L2','L3','L4/5'];
  var ivA = [0, 0.15, 0.32, 0.08, 0.03];
  var ivB = [0, 0.14, 0.25, 0.05, 0.02];
  fleetChartB = new Chart(ctxI, { type:'line', data:{ labels: lvls, datasets:[
    { label: vA.uf.brand + ' ' + vA.uf.name, data: ivA, borderColor:'rgb(14,165,233)', backgroundColor:'rgba(14,165,233,0.1)', fill:true, tension:0.4, pointRadius:4 },
    { label: vB.uf.brand + ' ' + vB.uf.name, data: ivB, borderColor:'rgb(99,102,241)', backgroundColor:'rgba(99,102,241,0.1)', fill:true, tension:0.4, pointRadius:4 }
  ]}, options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'bottom', labels:{ font:{ size:11 } } } }, scales:{ y:{ beginAtZero:true, max:0.5, title:{ display:true, text:'Interventions/km', font:{size:11} } } } }});
}

window.addEventListener('load', function () { setTimeout(fleetOnLevel, 500); });


// ════════════════════════════════ MULTI-COUNTRY CALIBRATION HUB ════════════════════════════════
var COUNTRY_DATA = {
    egypt: { name: 'Egypt (Cairo Ring Road)',
        fleet: { mlaijy: 0.30, microbus: 0.20, noss_naql: 0.08, rob_naql: 0.07, naql_taqeel: 0.05, motorcycle: 0.05, bicycle: 0.02, trooscoor: 0.015, tuktuk: 0.015, av: 0.20 },
        road: { laneWidth: 3.5, shoulder: 1.5, maxGrade: 6.0, speedLimit: 80 },
        enforcement: 'Moderate', congestion: 'High', reactionFactor: 1.0,
        notes: 'Chaotic mixed traffic, non-lane-based movement, frequent roadside stops',
        avgReaction: 0.85, avgSafety: 0.42, avgSigma: 0.82 },
    ksa: { name: 'Kingdom of Saudi Arabia',
        fleet: { mlaijy: 0.25, microbus: 0.08, noss_naql: 0.10, rob_naql: 0.05, naql_taqeel: 0.15, motorcycle: 0.03, bicycle: 0.01, trooscoor: 0.005, tuktuk: 0.005, av: 0.20 },
        road: { laneWidth: 3.75, shoulder: 3.0, maxGrade: 4.0, speedLimit: 120 },
        enforcement: 'Strict (Saher)', congestion: 'Moderate', reactionFactor: 0.85,
        notes: 'High-speed expressways, strict speed enforcement (Saher), luxury vehicle dominance',
        avgReaction: 0.72, avgSafety: 0.55, avgSigma: 0.65 },
    uae: { name: 'United Arab Emirates',
        fleet: { mlaijy: 0.30, microbus: 0.05, noss_naql: 0.06, rob_naql: 0.03, naql_taqeel: 0.10, motorcycle: 0.02, bicycle: 0.01, trooscoor: 0.002, tuktuk: 0.002, av: 0.22 },
        road: { laneWidth: 3.75, shoulder: 3.5, maxGrade: 3.0, speedLimit: 140 },
        enforcement: 'Very Strict', congestion: 'Moderate-Low', reactionFactor: 0.80,
        notes: 'Smart V2I infrastructure, modern corridors, high AV adoption potential',
        avgReaction: 0.68, avgSafety: 0.60, avgSigma: 0.55 },
    jordan: { name: 'Jordan (Levant)',
        fleet: { mlaijy: 0.22, microbus: 0.12, noss_naql: 0.12, rob_naql: 0.08, naql_taqeel: 0.15, motorcycle: 0.08, bicycle: 0.04, trooscoor: 0.01, tuktuk: 0.01, av: 0.08 },
        road: { laneWidth: 3.5, shoulder: 2.0, maxGrade: 8.0, speedLimit: 90 },
        enforcement: 'Moderate', congestion: 'Moderate', reactionFactor: 0.95,
        notes: 'Mountainous terrain, steep grades, challenging geometry, mixed corridors',
        avgReaction: 0.80, avgSafety: 0.48, avgSigma: 0.75 }
};

function switchCorridor(country) {
  if (!CORRIDORS[country] || !rrMap) return;
  currentCorridor = country;
  var cor = CORRIDORS[country];
  // Clear existing polylines/markers (Google or Leaflet)
  try { if (rrPolyA && rrPolyA.setMap) rrPolyA.setMap(null); if (rrPolyA && rrPolyA.remove) rrPolyA.remove(); } catch(e) {}
  try { if (rrPolyB && rrPolyB.setMap) rrPolyB.setMap(null); if (rrPolyB && rrPolyB.remove) rrPolyB.remove(); } catch(e) {}
  rrPolyA = null; rrPolyB = null;
  rrMarkers.forEach(function(o) { try { if (o.marker && o.marker.setMap) o.marker.setMap(null); if (o.marker && o.marker.remove) o.marker.remove(); } catch(e) {} });
  rrMarkers = [];
  if (rrOverlay && rrOverlay.setMap) { try { rrOverlay.setMap(null); } catch(e) {} }
  rrOverlay = null;
  if (rrDirectionsRenderer && rrDirectionsRenderer.setMap) { try { rrDirectionsRenderer.setMap(null); } catch(e) {} rrDirectionsRenderer = null; }
  rrSnappedPath = null; rrSnappedPathB = null;
  try { clearCaseInterchanges(); } catch(e) {}
  // Re-init map for new corridor (Leaflet/OSM)
  initRingRoadMap();
}

function selectCountry(country) {
    currentCountry = country;
    ['egypt','ksa','uae','jordan'].forEach(function(c) {
        var btn = document.getElementById('ch-' + c);
        if (!btn) return;
        if (c === country) btn.className = 'ch-btn active px-5 py-2.5 rounded-lg font-medium text-sm transition bg-white text-slate-700 border-2 border-primary shadow-md';
        else btn.className = 'ch-btn px-5 py-2.5 rounded-lg font-medium text-sm transition bg-white text-slate-600 border-2 border-slate-200 hover:border-primary';
    });
    renderCountryHub();
    if (rrMap && country !== currentCorridor) switchCorridor(country);
    var slider = document.getElementById('mpr-slider');
    if (slider) updateFleetTable(parseInt(slider.value, 10));
}

function renderCountryHub() {
    var c = COUNTRY_DATA[currentCountry];
    if (!c) return;
    var fleetDiv = document.getElementById('ch-fleet-bars');
    if (fleetDiv) {
        var html = '';
        Object.keys(c.fleet).forEach(function(k) {
            var pct = Math.round(c.fleet[k] * 100);
            var color = k === 'av' ? '#10b981' : '#0ea5e9';
            html += '<div class="flex items-center gap-2"><span class="text-xs text-slate-500 w-20 truncate">' + k + '</span>'
                + '<div class="flex-1 bg-slate-100 rounded-full h-4 overflow-hidden"><div class="h-full rounded-full" style="width:' + pct + '%;background:' + color + '"></div></div>'
                + '<span class="text-xs font-mono text-slate-600 w-10 text-right">' + pct + '%</span></div>';
        });
        fleetDiv.innerHTML = html;
    }
    var roadDiv = document.getElementById('ch-road-params');
    if (roadDiv) {
        roadDiv.innerHTML = '<div class="flex justify-between text-sm"><span class="text-slate-500">Lane Width</span><span class="font-mono">' + c.road.laneWidth + ' m</span></div>'
            + '<div class="flex justify-between text-sm"><span class="text-slate-500">Shoulder</span><span class="font-mono">' + c.road.shoulder + ' m</span></div>'
            + '<div class="flex justify-between text-sm"><span class="text-slate-500">Max Grade</span><span class="font-mono">' + c.road.maxGrade + '%</span></div>'
            + '<div class="flex justify-between text-sm"><span class="text-slate-500">Speed Limit</span><span class="font-mono">' + c.road.speedLimit + ' km/h</span></div>';
    }
    var calDiv = document.getElementById('ch-calib-grid');
    if (calDiv) {
        calDiv.innerHTML = '<div class="bg-white rounded-xl shadow-md border border-slate-200 p-5"><h4 class="font-bold text-slate-800 mb-2"><i class="fas fa-stopwatch mr-2 text-primary"></i>Reaction Time</h4><div class="text-3xl font-bold text-blue-500">' + (c.avgReaction*1000).toFixed(0) + ' ms</div><p class="text-xs text-slate-500 mt-1">' + (c.reactionFactor>1?'Weaker enforcement, longer gaps':'Strong enforcement, shorter gaps') + '</p></div>'
            + '<div class="bg-white rounded-xl shadow-md border border-slate-200 p-5"><h4 class="font-bold text-slate-800 mb-2"><i class="fas fa-shield-alt mr-2 text-green-500"></i>Safety Index</h4><div class="text-3xl font-bold text-green-500">' + (c.avgSafety*100).toFixed(0) + '/100</div><p class="text-xs text-slate-500 mt-1">Region-calibrated risk score</p></div>'
            + '<div class="bg-white rounded-xl shadow-md border border-slate-200 p-5"><h4 class="font-bold text-slate-800 mb-2"><i class="fas fa-chart-area mr-2 text-accent"></i>Behavior Sigma</h4><div class="text-3xl font-bold text-orange-500">' + c.avgSigma.toFixed(2) + '</div><p class="text-xs text-slate-500 mt-1">Lateral deviation std (m)</p></div>'
            + '<div class="bg-white rounded-xl shadow-md border border-slate-200 p-5"><h4 class="font-bold text-slate-800 mb-2"><i class="fas fa-gavel mr-2 text-purple-500"></i>Enforcement</h4><div class="text-2xl font-bold text-purple-500">' + c.enforcement + '</div><p class="text-xs text-slate-500 mt-1">Congestion: ' + c.congestion + '</p></div>';
    }
    var notesDiv = document.getElementById('ch-notes');
    if (notesDiv) {
        notesDiv.innerHTML = '<div class="bg-slate-800 rounded-xl p-5 text-sm text-slate-300"><i class="fas fa-info-circle mr-2 text-primary"></i>' + c.notes + '</div>';
    }
}

// ══════════════════════════════════════════════════════════
// RATE LIMITING FOR API CALLS
// ══════════════════════════════════════════════════════════
var API_RATE_LIMIT = { lastCall: {}, minInterval: 60000 };
function rateLimitedFetch(key, fn) {
    var now = Date.now();
    if (API_RATE_LIMIT.lastCall[key] && (now - API_RATE_LIMIT.lastCall[key]) < API_RATE_LIMIT.minInterval) return;
    API_RATE_LIMIT.lastCall[key] = now;
    return fn();
}

// ══════════════════════════════════════════════════════════
// WEATHER IMPACT MODELING
// ══════════════════════════════════════════════════════════
var WEATHER_COLORS = {
    clear: 'text-green-500', rain: 'text-yellow-500', fog: 'text-orange-500',
    ice: 'text-red-500', snow: 'text-red-400', drizzle: 'text-yellow-300'
};
var WEATHER_IMPACT = (function () {
    var src = SAE_K ? SAE_K.weather : null;
    if (!src) return {
        clear:   { factor: 1.00, reduction: '0%',   label: 'Clear',   color: 'text-green-500' },
        rain:    { factor: 0.80, reduction: '-20%', label: 'Rain',    color: 'text-yellow-500' },
        fog:     { factor: 0.65, reduction: '-35%', label: 'Fog',     color: 'text-orange-500' },
        ice:     { factor: 0.50, reduction: '-50%', label: 'Ice/Snow', color: 'text-red-500' },
        snow:    { factor: 0.55, reduction: '-45%', label: 'Snow',    color: 'text-red-400' },
        drizzle: { factor: 0.90, reduction: '-10%', label: 'Drizzle', color: 'text-yellow-300' }
    };
    var out = {};
    Object.keys(src).forEach(function (k) {
        var w = src[k], pct = Math.round((w.factor - 1) * 100);
        out[k] = { factor: w.factor, reduction: (pct > 0 ? '+' : '') + pct + '%',
                   label: w.label, color: WEATHER_COLORS[k] || 'text-slate-500',
                   source: w.source, status: w.status };
    });
    return out;
})();
var currentWeatherCondition = 'clear';
function getWeatherFactor() {
    var w = WEATHER_IMPACT[currentWeatherCondition];
    return w ? w.factor : 1.0;
}
function updateWeatherImpact() {
    var cond = (simulatedTraffic && simulatedTraffic.weather) ? simulatedTraffic.weather.toLowerCase() : 'clear';
    if (cond.indexOf('rain') !== -1 || cond.indexOf('shower') !== -1) currentWeatherCondition = 'rain';
    else if (cond.indexOf('fog') !== -1 || cond.indexOf('mist') !== -1) currentWeatherCondition = 'fog';
    else if (cond.indexOf('snow') !== -1 || cond.indexOf('sleet') !== -1) currentWeatherCondition = 'snow';
    else if (cond.indexOf('ice') !== -1 || cond.indexOf('freez') !== -1) currentWeatherCondition = 'ice';
    else if (cond.indexOf('drizzle') !== -1) currentWeatherCondition = 'drizzle';
    else currentWeatherCondition = 'clear';
    var w = WEATHER_IMPACT[currentWeatherCondition];
    var el;
    el = document.getElementById('wi-condition'); if (el) el.textContent = w.label + ' (' + w.reduction + ' speed)';
    el = document.getElementById('wi-temp'); if (el) el.textContent = simulatedTraffic ? (simulatedTraffic.temp || '--') : '--';
    el = document.getElementById('wi-humidity'); if (el) el.textContent = simulatedTraffic ? (simulatedTraffic.humidity || '--') : '--';
    el = document.getElementById('wi-visibility'); if (el) el.textContent = simulatedTraffic ? (simulatedTraffic.visibility || '--') : '--';
}
function weatherAdjustedSpeed(baseSpeed) {
    return baseSpeed * getWeatherFactor();
}



// ═══════════════════════════════════════════════════════════
// CONFLICT HOTSPOT ANALYSIS & SSAM (Surrogate Safety Assessment Model)
// ═══════════════════════════════════════════════════════════
var ssamData = { ttcAvg: 0, petAvg: 0, rearEnd: 0, laneChange: 0, hotspots: [] };
var ssamChart = null;
var ssamHotspotMarkers = [];
var ssamLastRenderTime = 0;
function fmtSSAM(v, d) {
    return (v == null || !isFinite(v)) ? '—' : Number(v).toFixed(d == null ? 1 : d);
}
function computeSSAMMetrics(mpr) {
    // A8/A9: prefer the seeded engine run (sampled trajectories) and keep the
    // closed-form estimate only as a clearly labelled fallback while the run
    // is queued. The fallback is illustrative, not a field measurement.
    var run = (typeof engineRunFor === 'function') ? engineRunFor(mpr) : null;
    if (run && run.safety) {
        ssamData = {
            ttcAvg: run.safety.ttcAvg,
            petAvg: run.safety.petAvg,
            rearEnd: run.safety.rearEndPerHour,
            laneChange: run.safety.laneChangePerHour,
            conflictCount: run.safety.conflictCount,
            ttcMin: run.safety.ttcMin,
            petMin: run.safety.petMin,
            measuredSeconds: run.safety.measuredSeconds,
            thresholds: run.safety.thresholds,
            source: 'engine',
            runId: run.runId,
            seed: run.seed,
            mpr: run.mpr,
            hotspots: (run.safety.hotspots || []).map(function (h, i) {
                var ttc = h.ttc, pet = h.pet;
                return {
                    name: h.name,
                    ttc: ttc,
                    pet: pet,
                    type: ['merge', 'bottleneck', 'weaving'][i] || 'segment',
                    severity: ttc == null ? 'low' : ttc < 1.0 ? 'high' : ttc < 1.5 ? 'medium' : 'low'
                };
            })
        };
        updateSSAMDisplay();
        renderSSAMChart();
        renderSSAMHotspots();
        updateSSAMProvenance();
        return;
    }

    var m = mpr / 100;
    // Illustrative closed-form fallback (not an engine run).
    var baseTTC = 0.6;
    var basePET = 4.5;
    var baseRearEnd = 18;
    var baseLaneChange = 12;
    var ttcReduction = 1 - m * 0.8;
    var petIncrease = 1 + m * 0.8;
    var rearEndReduction = m * 0.9;
    var laneChangeReduction = m * 0.7;
    var ttcAvg = baseTTC * ttcReduction;
    var petAvg = basePET * petIncrease;
    var rearEnd = Math.round(baseRearEnd * (1 - rearEndReduction));
    var laneChange = Math.round(baseLaneChange * (1 - laneChangeReduction));
    var hotspots = [
        { name: 'Qalyub Merge Inflow', ttc: 1.8 * ttcReduction, pet: 3.5 * petIncrease, type: 'merge', severity: ttcReduction > 0.5 ? 'low' : ttcReduction > 0.2 ? 'medium' : 'high' },
        { name: 'Mostorod Bridge Bottleneck', ttc: 2.2 * ttcReduction, pet: 4.0 * petIncrease, type: 'bottleneck', severity: ttcReduction > 0.5 ? 'low' : ttcReduction > 0.2 ? 'medium' : 'high' },
        { name: 'Al-Salam Interchange Weaving', ttc: 2.5 * ttcReduction, pet: 5.0 * petIncrease, type: 'weaving', severity: ttcReduction > 0.5 ? 'low' : ttcReduction > 0.2 ? 'medium' : 'high' }
    ];
    ssamData = {
        ttcAvg: ttcAvg, petAvg: petAvg, rearEnd: rearEnd, laneChange: laneChange,
        conflictCount: rearEnd + laneChange, source: 'formula',
        thresholds: (typeof SAE_K !== 'undefined' && SAE_K && SAE_K.safety) ? {
            ttcS: SAE_K.safety.ttcConflict.value,
            petS: SAE_K.safety.petConflict.value,
            source: SAE_K.safety.ttcConflict.source
        } : { ttcS: 1.5, petS: 3.0, source: 'assumed' },
        hotspots: hotspots
    };
    updateSSAMDisplay();
    renderSSAMChart();
    renderSSAMHotspots();
    updateSSAMProvenance();
}
function updateSSAMProvenance() {
    var el = document.getElementById('ssam-provenance');
    if (!el) return;
    var th = ssamData.thresholds || { ttcS: 1.5, petS: 3.0 };
    var label = (ssamData.source === 'engine')
        ? t('engine_run') + ' ' + ssamData.runId + ' · seed ' + ssamData.seed + ' · MPR ' + ssamData.mpr + '% · '
        : t('engine_source_formula') + ' · ';
    var mins = '';
    if (ssamData.source === 'engine') {
        mins = 'min TTC ' + fmtSSAM(ssamData.ttcMin, 2) + ' s · min PET ' + fmtSSAM(ssamData.petMin, 2) + ' s · ';
    }
    var mode = ssamData.source === 'engine' ? 'episodes/h · ' : '';
    el.innerHTML = label
        + t('ssam_thresholds') + ': TTC < ' + th.ttcS + ' s, PET < ' + th.petS + ' s · '
        + mins
        + (ssamData.measuredSeconds != null ? t('ssam_window') + ' ' + ssamData.measuredSeconds + ' s · ' : '')
        + mode
        + '<span class="text-slate-500">' + (th.source || 'assumed') + '</span>';
}
function updateSSAMDisplay() {
    var el;
    el = document.getElementById('ca-ttc-avg'); if (el) el.textContent = fmtSSAM(ssamData.ttcAvg, 1);
    el = document.getElementById('ca-pet-avg'); if (el) el.textContent = fmtSSAM(ssamData.petAvg, 1);
    el = document.getElementById('ca-rear-end'); if (el) el.textContent = fmtSSAM(ssamData.rearEnd, 1);
    el = document.getElementById('ca-lane-change'); if (el) el.textContent = fmtSSAM(ssamData.laneChange, 1);
    var resolutionEl = document.getElementById('ca-resolution');
    if (resolutionEl) {
        var resolved = (ssamData.source === 'engine')
            ? !ssamData.conflictCount
            : ssamData.ttcAvg >= 2.0;
        resolutionEl.innerHTML = '<span class="font-mono font-bold ' + (resolved ? 'text-green-500' : 'text-red-500') + '">'
            + t(resolved ? 'ca_resolved' : 'ca_unresolved') + '</span>';
    }
    var h0 = ssamData.hotspots && ssamData.hotspots[0];
    var h1 = ssamData.hotspots && ssamData.hotspots[1];
    el = document.getElementById('ca-ttc-incline'); if (el) el.textContent = fmtSSAM(h0 && h0.ttc, 1) + (h0 && h0.ttc != null ? 's' : '');
    el = document.getElementById('ca-pet-weaving'); if (el) el.textContent = fmtSSAM(h1 && h1.pet, 1) + (h1 && h1.pet != null ? 's' : '');
}
function renderSSAMChart() {
    if (typeof Chart === 'undefined') return;
    if (ssamChart) { ssamChart.destroy(); ssamChart = null; }
    var ctx = document.getElementById('ca-hotspot-canvas');
    if (!ctx) return;
    // Get canvas dimensions with fixed height constraint
    var canvasEl = ctx.parentNode;
    var maxHeight = parseFloat(getComputedStyle(canvasEl).getPropertyValue('max-height')) || 500;
    var containerHeight = canvasEl.offsetHeight || maxHeight;
    var chartHeight = Math.min(containerHeight - 40, 300);
    ssamChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ssamData.hotspots.map(function(h) { return h.name; }),
            datasets: [{
                label: 'TTC (seconds)',
                data: ssamData.hotspots.map(function(h) { return h.ttc == null ? 0 : h.ttc; }),
                backgroundColor: ssamData.hotspots.map(function(h) {
                    return h.ttc == null ? 'rgba(148,163,184,0.6)' :
                           h.ttc < 1.0 ? 'rgba(239,68,68,0.8)' :
                           h.ttc < 1.5 ? 'rgba(234,179,8,0.8)' :
                           h.ttc < 2.0 ? 'rgba(245,158,11,0.8)' :
                           'rgba(34,197,94,0.8)';
                }),
                borderColor: ssamData.hotspots.map(function(h) {
                    return h.ttc == null ? '#94a3b8' :
                           h.ttc < 1.0 ? '#ef4444' :
                           h.ttc < 1.5 ? '#eab308' :
                           h.ttc < 2.0 ? '#f59e0b' :
                           '#22c55e';
                }),
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false }, tooltip: { enabled: false } },
            scales: {
                y: { beginAtZero: true, max: 5, title: { display: true, text: 'TTC (seconds)' } }
            }
        }
    });
}
function renderSSAMHotspots() {
    var container = document.getElementById('ca-hotspot-container');
    if (!container) return;
    var overlay = document.getElementById('ca-hotspot-overlay');
    if (!overlay) return;
    overlay.innerHTML = '';
    var canvas = document.createElement('canvas');
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    overlay.appendChild(canvas);
    var c = canvas.getContext('2d');
    // Render pulsing hotspot circles
    ssamData.hotspots.forEach(function(hotspot, index) {
        var ttc = hotspot.ttc;
        var pet = hotspot.pet;
        var severity = hotspot.severity;
        var x = 20 + index * 200 + 50;
        var y = c.canvas.height / 2;
        var radius = 12;
        var pulsePhase = (Date.now() / 200) % 1;
        // Color and pulse based on severity and MPR
        if (ttc == null) {
            color = 'rgba(148,163,184,0.6)';
            c.fillStyle = color;
            c.beginPath();
            c.arc(x, y, radius, 0, Math.PI * 2);
            c.fill();
            c.fillStyle = '#fff';
            c.font = 'bold 10px sans-serif';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText('—', x, y);
        } else if (ttc < 1.0) {
            color = 'rgba(239,68,68,' + (0.4 + 0.3 * Math.sin(pulsePhase)) + ')';
            // Draw red pulsing circle for high severity
            c.fillStyle = color;
            c.beginPath();
            c.arc(x, y, radius, 0, Math.PI * 2);
            c.fill();
            // Draw inner pulsing dot
            var innerRadius = radius * (0.4 + 0.3 * Math.sin(pulsePhase * 3));
            c.fillStyle = 'rgba(255,255,255,' + (0.6 + 0.4 * Math.sin(pulsePhase * 3)) + ')';
            c.beginPath();
            c.arc(x, y, innerRadius, 0, Math.PI * 2);
            c.fill();
            // Add "HOT" label
            c.fillStyle = '#fff';
            c.font = 'bold 11px sans-serif';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText('HOT', x, y);
        } else if (ttc < 1.5) {
            color = 'rgba(234,179,8,' + (0.4 + 0.3 * Math.sin(pulsePhase)) + ')';
            // Draw orange pulsing circle for medium severity
            c.fillStyle = color;
            c.beginPath();
            c.arc(x, y, radius, 0, Math.PI * 2);
            c.fill();
            c.fillStyle = '#fff';
            c.font = 'bold 10px sans-serif';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText('MED', x, y);
        } else {
            color = 'rgba(34,197,94,' + (0.4 + 0.3 * Math.sin(pulsePhase)) + ')';
            c.fillStyle = color;
            c.beginPath();
            c.arc(x, y, radius, 0, Math.PI * 2);
            c.fill();
            c.fillStyle = '#fff';
            c.font = 'bold 10px sans-serif';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText('OK', x, y);
        }
        // Draw PET value below
        c.fillStyle = color;
        c.font = '9px sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'bottom';
        c.fillText(hotspot.name.substring(0, 12), x, y + radius + 18);
        c.fillStyle = '#fff';
        c.font = '9px bold sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'top';
        c.fillText(ttc == null ? '—' : ttc.toFixed(1) + 's', x, y - radius - 4);
    });
    // Draw legend
    var legendEl = document.getElementById('ca-hotspot-legend');
    if (legendEl) {
        var legendHTML = '';
        ssamData.hotspots.forEach(function(h, i) {
            var c = 'rgba(239,68,68,0.5)';
            var ttc = h.ttc;
            if (ttc == null) {
                c = 'rgba(148,163,184,0.5)';
            } else if (ttc < 1.5 && ttc >= 1.0) {
                c = 'rgba(234,179,8,0.5)';
            } else if (ttc >= 1.5) {
                c = 'rgba(34,197,94,0.5)';
            }
            legendHTML += '<div class="flex items-center gap-2 mb-1"><span class="w-2 h-2 rounded" style="background:' + c + ';"></span>' + h.name + '</div>';
        });
        legendEl.innerHTML = legendHTML;
        legendEl.classList.remove('hidden');
        legendEl.classList.add('block');
    }
    ssamLastRenderTime = Date.now();
}
// ══════════════════ A13: FLEET PARAMETER TABLE CSV ══════════════════
function exportFleetParamsCSV() {
    var rows = [['profile','name','sae_level','length_m','width_m','reaction_tau_s','safety_factor','accel_m_s2','decel_m_s2','min_gap_m','sigma','desired_speed_m_s','catalog_reference','source_status','notes']];
    Object.keys(FLEET).forEach(function (k) {
        var p = FLEET[k];
        var cf = p.cf || {};
        rows.push([
            k,
            p.name || k,
            p.sae,
            p.len,
            p.width,
            cf.reaction,
            cf.safety,
            cf.accel,
            cf.decel,
            cf.minGap,
            cf.sigma,
            cf.desiredSpeed,
            (p.catalog || '').replace(/,/g, ';'),
            'assumed (no field calibration)',
            'Parameters are modelling assumptions; catalog name is a vehicle-class reference only.'
        ]);
    });
    var csv = rows.map(function (r) { return r.map(function (v) { return '"' + String(v == null ? '' : v).replace(/"/g,'""') + '"'; }).join(','); }).join('\n');
    _dl('sae_fleet_parameters_assumed.csv', csv);
}

// ══════════════════ A11: SCENARIO EXPORT (MPR 0..100, 10 seeds) ══════════════════
var _scenarioExportRunning = false;
function runScenarioExport() {
  if (_scenarioExportRunning) return;
  var R = window.SAE_EngineRuns;
  if (!R || typeof R.run !== 'function') {
    var st = document.getElementById('scenario-export-status');
    if (st) st.textContent = 'Engine not loaded.';
    return;
  }
  _scenarioExportRunning = true;
  var btn = document.getElementById('scenario-export-btn');
  var status = document.getElementById('scenario-export-status');
  if (btn) { btn.disabled = true; btn.classList.add('opacity-60'); }
  var seeds = Math.max(1, (R._test && R.baseSeed != null) ? 10 : 10);
  var base = R.baseSeed || 20260824;
  var step = R.step || 10;
  var steps = [];
  for (var m = 0; m <= 100; m += step) steps.push(m);
  var summary = [];
  var runs = [];
  var si = 0, ki = 0, group = [];

  function finish() {
    var meta = {
      version: R.version || '1.0.0',
      buildDate: (window.SAE_CONSTANTS && SAE_CONSTANTS.meta && SAE_CONSTANTS.meta.buildDate) || '2026-12-08',
      commit: (typeof getCommitId === 'function') ? getCommitId() : ((typeof R.getCommitId === 'function') ? R.getCommitId() : 'unknown'),
      engine: 'IDM engine (fullIntegration.js), headless',
      paramSet: 'FLEET profiles in assets/app.js (assumed unless marked otherwise)',
      saeMix: (typeof SAE_MIX !== 'undefined' && SAE_MIX) ? JSON.parse(JSON.stringify(SAE_MIX)) : null,
      seeds: 10,
      baseSeed: base,
      mprSteps: steps,
      warmupSteps: (window.SAE_CONSTANTS && SAE_CONSTANTS.engineRuns && SAE_CONSTANTS.engineRuns.warmupSteps.value) || 900,
      measureSteps: (window.SAE_CONSTANTS && SAE_CONSTANTS.engineRuns && SAE_CONSTANTS.engineRuns.measureSteps.value) || 1800,
      sampleEvery: (window.SAE_CONSTANTS && SAE_CONSTANTS.engineRuns && SAE_CONSTANTS.engineRuns.sampleEvery.value) || 4,
      thresholds: (window.SAE_CONSTANTS && SAE_CONSTANTS.safety) ? {
        ttcS: SAE_CONSTANTS.safety.ttcConflict.value,
        petS: SAE_CONSTANTS.safety.petConflict.value,
        source: SAE_CONSTANTS.safety.ttcConflict.source
      } : { ttcS: 1.5, petS: 3.0, source: 'assumed' },
      determinism: 'No wall-clock timestamp is written; same seeds + version + inputs => same output.'
    };
    var result = { meta: meta, summary: summary, runs: runs };
    // Use engineRuns formatters if present (keeps one source of truth).
    if (R._test && typeof R._test.scenarioCsv === 'function') result.csv = R._test.scenarioCsv(result);
    else result.csv = JSON.stringify(result);
    if (R._test && typeof R._test.scenarioJson === 'function') result.json = R._test.scenarioJson(result);
    else result.json = JSON.stringify(result, null, 2);
    _dl('sae_scenarios_mpr0-100_10seeds.csv', result.csv);
    _dl('sae_scenarios_mpr0-100_10seeds.json', result.json);
    if (status) status.textContent = 'Done: ' + runs.length + ' runs (11 MPR steps × 10 seeds).';
    if (btn) { btn.disabled = false; btn.classList.remove('opacity-60'); }
    _scenarioExportRunning = false;
  }

  function tick() {
    if (si >= steps.length) { finish(); return; }
    var mpr = steps[si];
    try {
      var r = R.run(mpr, base + ki, { force: true, quiet: true });
      if (r) { group.push(r); runs.push(r); }
    } catch (e) { console.error('scenario run failed', mpr, ki, e); }
    ki++;
    if (status) status.textContent = 'Running MPR ' + mpr + '% — seed ' + ki + '/10 (' + (si * 10 + ki) + '/110)…';
    if (ki >= 10) {
      // Aggregate this MPR.
      if (R._test && typeof R._test.aggregate === 'function') summary.push(R._test.aggregate(mpr, group));
      group = []; ki = 0; si++;
    }
    setTimeout(tick, 0);
  }
  if (status) status.textContent = 'Starting 11 MPR steps × 10 seeds…';
  setTimeout(tick, 0);
}

// ══════════════════ EXPORT & SHARE STATE ENGINE ══════════════════
function _dl(name, text) {
  text = a7Stamp(text, name);
  var b = new Blob([text], { type: 'text/plain;charset=utf-8' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(b); a.download = name; a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); }, 2000);
}
function _tauFromMPR(mpr) { return +(1.2 - mpr * 0.006).toFixed(2); }
function exportSUMO() {
  var mpr = (typeof rrMPR !== 'undefined' ? rrMPR : 0) / 100;
  // Use the same source-of-truth generator (profiles from FLEET). Exports route file + companion net.
  _dl('sae_sumo_fleet_mpr' + Math.round(mpr*100) + '.rou.xml', generateSUMO(mpr));
  _dl('sae_sumo_ring_mpr' + Math.round(mpr*100) + '.net.xml', generateSUMONet());
}
function exportVISSIM() {
  // Honest export: documented parameter table, NOT a real PTV .inpx project.
  var mpr = (typeof rrMPR !== 'undefined' ? rrMPR : 0) / 100;
  var csv = generateVISSIM(mpr);
  _dl('sae_vissim_wiedemann99_params_mpr' + Math.round(mpr*100) + '.csv', csv);
}
function getSimSnapshot() {
  // H4: requested MPR is stored before engine rounding; slider shows run MPR.
  var requestedMpr = (typeof mprRequested !== 'undefined' && isFinite(+mprRequested)) ? +mprRequested : null;
  var sliderMpr = (typeof mprValue !== 'undefined') ? mprValue : ((typeof rrMPR !== 'undefined') ? rrMPR : 0);
  var run = (typeof engineRunFor === 'function') ? engineRunFor(sliderMpr) : null;
  // F7: tie all numbers to the same run/MPR. If a stepped engine run exists, use its MPR.
  var mpr = (run && run.mpr != null) ? +run.mpr : +sliderMpr;
  var cap = (typeof capacityFor === 'function') ? capacityFor(mpr) : { C: 0 };
  var ssam = (run && run.safety) ? {
    ttcAvg: run.safety.ttcAvg, petAvg: run.safety.petAvg,
    ttcMin: run.safety.ttcMin, petMin: run.safety.petMin,
    rearEnd: run.safety.rearEndPerHour, laneChange: run.safety.laneChangePerHour,
    conflictCount: run.safety.conflictCount,
    thresholds: run.safety.thresholds || { ttcS: 1.5, petS: 3.0, source: 'assumed' },
    source: 'engine', runId: run.runId, seed: run.seed, mpr: run.mpr,
    measuredSeconds: run.safety.measuredSeconds
  } : ((typeof ssamData !== 'undefined' && ssamData) ? ssamData : {});
  return { mpr: mpr, sliderMpr: sliderMpr, requestedMpr: requestedMpr, run: run, capacity: cap.C, ssam: ssam };
}
function exportReport() {
  if (!window.jspdf || !jspdf.jsPDF) { showToast('PDF library not loaded'); return; }
  var doc = new jspdf.jsPDF();
  var y = 14;
  var meta = (typeof a7Meta==='function') ? a7Meta() : {version:'1.0.0',buildDate:'2026-12-08',commit:'unknown',license:'ISC',repo:''};
  var snap = getSimSnapshot();
  var ssam = snap.ssam || {};
  var th = ssam.thresholds || {ttcS:1.5,petS:3.0,source:'assumed'};
  doc.setFontSize(8); doc.setTextColor(150); doc.text(a7Disclaimer(), 14, 9, { maxWidth: 182 });
  doc.setFontSize(16); doc.setTextColor(0); doc.text('SAE AutoSim Hub - Simulation Report', 14, y); y += 8;
  doc.setFontSize(9); doc.setTextColor(110);
  doc.text(meta.buildDate + ' | v' + meta.version + ' | commit ' + meta.commit + ' | ' + meta.repo, 14, y); y += 10; doc.setTextColor(0);
  doc.setFontSize(11);
  var req = (snap.requestedMpr != null && isFinite(+snap.requestedMpr)) ? +snap.requestedMpr : null;
  var mprLabel = snap.mpr + '%' + ((req != null && req !== +snap.mpr) ? ' (' + req + '% requested, engine 10% step)' : '');
  var rows = [
    ['Corridor', (typeof currentCorridor !== 'undefined' ? currentCorridor : 'egypt').toUpperCase()],
    ['Scenario', ((typeof rrScenario !== 'undefined' ? rrScenario : 'A') === 'B') ? 'B - Managed AV Corridor' : 'A - Current Baseline'],
    ['MPR (run)', mprLabel],
    ['Run ID', (ssam.runId || 'n/a') + (ssam.seed != null ? ' (seed ' + ssam.seed + ')' : '')],
    ['Measured window', (ssam.measuredSeconds != null ? ssam.measuredSeconds + ' s' : 'n/a')],
    ['Avg TTC', (ssam.ttcAvg == null ? 'n/a' : Number(ssam.ttcAvg).toFixed(2) + ' s')],
    ['Min TTC', (ssam.ttcMin == null ? 'n/a' : Number(ssam.ttcMin).toFixed(2) + ' s')],
    ['Avg PET', (ssam.petAvg == null ? 'n/a' : Number(ssam.petAvg).toFixed(2) + ' s')],
    ['Min PET', (ssam.petMin == null ? 'n/a' : Number(ssam.petMin).toFixed(2) + ' s')],
    ['Rear-End conflicts', (ssam.rearEnd == null ? 'n/a' : Number(ssam.rearEnd).toFixed(1) + ' /h (TTC < ' + th.ttcS + ' s); short window, not a rate estimate')],
    ['Lane-Change conflicts', (ssam.laneChange == null ? 'n/a' : Number(ssam.laneChange).toFixed(1) + ' /h (PET < ' + th.petS + ' s); short window, not a rate estimate')],
    ['Capacity (headway model)', Number(snap.capacity).toLocaleString() + ' veh/h/lane'],
    ['Source', ssam.source === 'engine' ? (ssam.runId + ' seed ' + ssam.seed) : 'illustrative formula (no engine run)']
  ];
  rows.forEach(function(r){ doc.text(r[0]+':', 14, y); doc.text(String(r[1]), 70, y); y += 7; });
  y += 4;
  doc.setFontSize(8); doc.setTextColor(120);
  doc.text('SSAM thresholds (assumed): TTC < ' + th.ttcS + ' s, PET < ' + th.petS + ' s. ' + (th.source || ''), 14, y, { maxWidth: 182 }); y += 5;
  doc.text(a7MetaLine(), 14, y, { maxWidth: 182 });
  doc.save('sae_report_mpr' + snap.mpr + '_' + (ssam.runId || meta.commit) + '.pdf');
}
var BASE_TITLE = document.title;
function parseStateFromURL() {
    var p = new URLSearchParams(location.search);
    var path = location.pathname.toLowerCase();
    function g(short, legacy) { return p.get(short) || p.get(legacy); }
    var st = {};
    var vq = g('v', 'view');
    st.view = (path.indexOf('case') !== -1 || vq === 'case') ? 'case' : 'main';
    st.corridor = g('c', 'corridor');
    if (!CORRIDORS || !CORRIDORS[st.corridor]) st.corridor = null;
    var m = parseInt(g('m', 'mpr'), 10);
    st.mpr = isNaN(m) ? null : Math.max(0, Math.min(100, m));
    var s = g('s', 'scenario');
    st.scenario = (s === 'B' || s === 'A') ? s : null;
    st.lang = g('l', 'lang');
    return st;
}
function updateURL() {
    try {
        var v = document.body.classList.contains('view-case') ? 'case' : 'main';
        var cor = (typeof currentCorridor !== 'undefined') ? currentCorridor : 'egypt';
        var mpr = (typeof rrMPR !== 'undefined') ? rrMPR : 10;
        var scn = (typeof rrScenario !== 'undefined') ? rrScenario : 'A';
        var lang = 'en';
        try { lang = localStorage.getItem('sae-lang') || 'en'; } catch (e) {}
        var q = [];
        if (cor !== 'egypt') q.push('c=' + cor);
        if (mpr !== 10) q.push('m=' + mpr);
        if (scn !== 'A') q.push('s=' + scn);
        if (lang !== 'en') q.push('l=' + lang);
        var url = '/';
        if (v === 'case') url = '/case' + (q.length ? '?' + q.join('&') : '');
        else if (q.length) url = '/?' + q.join('&');
        history.replaceState(null, '', url);
        document.title = t(v === 'case' ? 'meta_title_case' : 'meta_title');
    } catch (e) {}
}
['setScenario','switchCorridor','setLanguage'].forEach(function(fn){
  var origFn = window[fn];
  if (typeof origFn === 'function') {
    window[fn] = function(){
      var r = origFn.apply(this, arguments);
      setTimeout(updateURL, 50);
      return r;
    };
  }
});

/* Expose the translation helper for ES-module sections (e.g. devPlan.js). */
try {
  if (typeof t === 'function') window.t = t;
  Object.defineProperty(window, 'currentLangSafe', {
    get: function () { return currentLang; }
  });
} catch (e) {}

// A8: when a seeded engine run finishes, refresh the panels that read it.
window.addEventListener('sae-engine-run', function(ev) {
    try {
        var run = ev && ev.detail;
        if (!run) return;
        if (engineStep(mprValue) === run.mpr) {
            updateEngineProvenance(mprValue);
            updateEnvTracker(mprValue);
            if (typeof computeSSAMMetrics === 'function') computeSSAMMetrics(mprValue);
        }
    } catch (e) {}
});

// Initialize SSAM metrics when page loads
document.addEventListener('DOMContentLoaded', function() {
    // A8: one seeded run for the current MPR, then cache the 0..100 grid.
    try {
        if (typeof SAE_EngineRuns !== 'undefined' && SAE_EngineRuns) {
            /* Cache the current step on demand; other steps are queued when
             * the slider reaches them. */
            SAE_EngineRuns.ensure(mprValue);
        }
        try { updateSaeMixDisplay(); } catch (e) {}
        try { resolveCommitId(); } catch (e) {}
    } catch (e) {}
    // Set initial MPR from slider if exists
    var initialMPR = 10; // default
    var mprSlider = document.getElementById('mpr-slider');
    if (mprSlider) {
        initialMPR = parseInt(mprSlider.value, 10);
    }
    computeSSAMMetrics(initialMPR);
    // Update on MPR slider change
    if (mprSlider) {
        mprSlider.addEventListener('input', function() {
            var v = parseInt(this.value, 10);
            computeSSAMMetrics(v);
            updateURL();
            // Also update ring road style
            if (typeof updateRingRoadStyle === 'function') {
                updateRingRoadStyle(v);
            }
        });
    }
    // Update on Scenario B toggle
    var scenarioB = document.getElementById('scenario-b') || document.querySelector('input[name="scenario"]');
    if (scenarioB) {
        scenarioB.addEventListener('change', function() {
            var v = parseInt(document.getElementById('mpr-slider').value, 10);
            computeSSAMMetrics(v);
            if (typeof updateRingRoadStyle === 'function') {
                updateRingRoadStyle(v);
            }
        });
    }
});

// CARBON CREDIT & ECONOMIC ANALYSIS
// ══════════════════════════════════════════════════════════
var CARBON_ECON = {
    co2PerVehKm: 0.12,   // kg CO2 per vehicle-km (average fleet)
    annualVehKm: 15000000, // annual vehicle-km on corridor
    carbonPricePerTon: 85,  // EUR/ton EU ETS (2026)
    eurToUsd: 1.08,
    crashCostPerCrash: 125000, // USD average crash cost (USDOT 2022)
    fuelPricePerLiter: 1.15,   // USD/liter
    fuelConsumption: 8.5,      // L/100km average
    timeValuePerHour: 15.50    // USD/hour value of time
};
function computeCarbonCredits(mpr) {
    var m = mpr / 100;
    var baseCO2 = CARBON_ECON.co2PerVehKm * CARBON_ECON.annualVehKm / 1000;
    var reduction = m * 0.35;
    var co2Saved = baseCO2 * reduction;
    var creditValue = co2Saved * CARBON_ECON.carbonPricePerTon * CARBON_ECON.eurToUsd;
    var timeSaved = Math.round(m * 2.8 * 365);
    var crashReduction = Math.round(m * 12);
    var crashCostAvoided = crashReduction * CARBON_ECON.crashCostPerCrash;
    var fuelSavings = Math.round(CARBON_ECON.annualVehKm * m * 0.25 * CARBON_ECON.fuelConsumption / 100 * CARBON_ECON.fuelPricePerLiter);
    var emissionPenalty = Math.round(co2Saved * 5);
    var netBenefit = Math.round(creditValue + crashCostAvoided + fuelSavings - emissionPenalty);
    var el;
    el = document.getElementById('cc-co2'); if (el) el.textContent = Math.round(co2Saved).toLocaleString();
    el = document.getElementById('cc-value'); if (el) el.textContent = '$' + Math.round(creditValue).toLocaleString();
    el = document.getElementById('cc-time'); if (el) el.textContent = timeSaved.toLocaleString();
    el = document.getElementById('cc-crash'); if (el) el.textContent = crashReduction;
    el = document.getElementById('cc-crash-cost'); if (el) el.textContent = '$' + crashCostAvoided.toLocaleString();
    el = document.getElementById('cc-fuel'); if (el) el.textContent = '$' + fuelSavings.toLocaleString();
    el = document.getElementById('cc-emission'); if (el) el.textContent = '-$' + emissionPenalty.toLocaleString();
    el = document.getElementById('cc-net'); if (el) el.textContent = '$' + netBenefit.toLocaleString();
}

// ══════════════════════════════════════════════════════════
// PLATOONING & V2X VISUALIZATION
// ══════════════════════════════════════════════════════════
var PLATOON_CONFIG = {
    headway: 0.6,  // seconds
    size: 5,
    fuelSavings: 15,
    latency: 20,   // ms
    range: 300,    // meters
    msgRate: 10,   // messages/sec
    bandwidth: 10  // Mbps
};
var platoonAnim = null;
function updatePlatooning(mpr) {
    var m = mpr / 100;
    PLATOON_CONFIG.size = Math.max(1, Math.round(2 + m * 8));
    PLATOON_CONFIG.headway = Math.max(0.4, 0.6 - m * 0.15);
    PLATOON_CONFIG.fuelSavings = Math.round(5 + m * 20);
    PLATOON_CONFIG.latency = Math.max(5, 20 - m * 10);
    PLATOON_CONFIG.range = Math.round(200 + m * 200);
    PLATOON_CONFIG.msgRate = Math.round(5 + m * 15);
    PLATOON_CONFIG.bandwidth = Math.round(5 + m * 20);
    var el;
    el = document.getElementById('pl-headway'); if (el) el.textContent = PLATOON_CONFIG.headway.toFixed(1) + 's';
    el = document.getElementById('pl-size'); if (el) el.textContent = PLATOON_CONFIG.size;
    el = document.getElementById('pl-savings'); if (el) el.textContent = PLATOON_CONFIG.fuelSavings + '%';
    el = document.getElementById('pl-latency'); if (el) el.textContent = PLATOON_CONFIG.latency + 'ms';
    el = document.getElementById('pl-range'); if (el) el.textContent = PLATOON_CONFIG.range + 'm';
    el = document.getElementById('pl-msgrate'); if (el) el.textContent = PLATOON_CONFIG.msgRate;
    el = document.getElementById('pl-bandwidth'); if (el) el.textContent = PLATOON_CONFIG.bandwidth + ' Mbps';
    el = document.getElementById('pl-v2v-status'); if (el) el.textContent = m > 0.3 ? 'Active' : 'Standby';
    el = document.getElementById('pl-v2i-status'); if (el) el.textContent = m > 0.2 ? 'Active' : 'Standby';
    el = document.getElementById('pl-v2p-status'); if (el) el.textContent = m > 0.5 ? 'Active' : 'Limited';
    renderPlatoonDisplay();
}
function renderPlatoonDisplay() {
    var container = document.getElementById('platoon-display');
    if (!container) return;
    var html = '<div class="flex items-center gap-2">';
    for (var i = 0; i < PLATOON_CONFIG.size; i++) {
        var isLeader = i === 0;
        var color = isLeader ? '#10b981' : '#06b6d4';
        var size = isLeader ? 'w-14 h-8' : 'w-10 h-6';
        html += '<div class="' + size + ' rounded flex items-center justify-center text-white text-[9px] font-bold" style="background:' + color + '">';
        html += isLeader ? 'LEADER' : 'V' + (i + 1);
        html += '</div>';
        if (i < PLATOON_CONFIG.size - 1) {
            var gap = Math.max(4, Math.round(PLATOON_CONFIG.headway * 10));
            html += '<div class="text-[8px] text-slate-500 font-mono" style="width:' + gap + 'px;text-align:center">↕</div>';
        }
    }
    html += '</div>';
    container.innerHTML = html;
}

// ══════════════════════════════════════════════════════════
// AV PENETRATION FORECASTING (Bass Diffusion Model)
// ══════════════════════════════════════════════════════════
var BASS_PARAMS = { p: 0.03, q: 0.38, M: 1.0 };
var forecastChart = null;
function bassDiffusion(t, p, q, M) {
    return M * (1 - Math.exp(-(p + q) * t)) / (1 + (q / p) * Math.exp(-(p + q) * t));
}
function renderForecastChart() {
    if (typeof Chart === 'undefined') return;
    if (forecastChart) { forecastChart.destroy(); forecastChart = null; }
    var ctx = document.getElementById('forecast-chart');
    if (!ctx) return;
    var years = [];
    var adoption = [];
    var incremental = [];
    var prev = 0;
    for (var y = 2020; y <= 2045; y++) {
        years.push(y);
        var t = y - 2020;
        var val = bassDiffusion(t, BASS_PARAMS.p, BASS_PARAMS.q, BASS_PARAMS.M) * 100;
        adoption.push(val);
        incremental.push(val - prev);
        prev = val;
    }
    forecastChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: years,
            datasets: [
                { label: 'Cumulative Adoption %', data: adoption, borderColor: '#6366F1', backgroundColor: 'rgba(99,102,241,0.1)', fill: true, tension: 0.4, pointRadius: 2 },
                { label: 'Annual Incremental %', data: incremental, borderColor: '#F59E0B', backgroundColor: 'rgba(245,158,11,0.1)', fill: true, tension: 0.4, pointRadius: 2 }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            scales: { y: { beginAtZero: true, max: 100, title: { display: true, text: 'Market Penetration (%)' } } }
        }
    });
    var el;
    el = document.getElementById('af-2026'); if (el) el.textContent = Math.round(adoption[6]) + '%';
    el = document.getElementById('af-2030'); if (el) el.textContent = Math.round(adoption[10]) + '%';
    el = document.getElementById('af-2035'); if (el) el.textContent = Math.round(adoption[15]) + '%';
    el = document.getElementById('af-2040'); if (el) el.textContent = Math.round(adoption[20]) + '%';
}

// ══════════════════════════════════════════════════════════
// CRASH PREDICTION MODEL (HSM SPF)
// ══════════════════════════════════════════════════════════
var CRASH_MODEL = {
    aadt: 120000,     // annual average daily traffic (assumed)
    segmentLengthKm: 32, // fallback km (assumed); runtime uses computed corridor length
    crashCost: 125000  // USD per crash (USDOT 2022, assumed for local context)
};
function computeCrashPrediction(mpr) {
    var m = mpr / 100;
    var aadt = CRASH_MODEL.aadt;
    var L = (typeof corridorLengthKm === 'function') ? (corridorLengthKm() / 2) : CRASH_MODEL.segmentLengthKm; // one direction (km), computed from mapped geometry
    var nSpf = aadt * L * 365 * 1e-6 * Math.exp(-0.4865 + 0.0925 * Math.log(aadt) - 0.0001 * aadt);
    var cmf = 1 - m * 0.55;
    var crashes = nSpf * cmf;
    var reduction = Math.round(m * 55);
    var costAvoided = Math.round((nSpf - crashes) * CRASH_MODEL.crashCost);
    var el;
    // Illustrative model output; avoid presenting a misleading hard "0.0" when below resolution.
    el = document.getElementById('cp-crashes'); if (el) el.textContent = (crashes > 0 && crashes < 0.05) ? '<0.1' : crashes.toFixed(1);
    el = document.getElementById('cp-reduction'); if (el) el.textContent = reduction + '%';
    el = document.getElementById('cp-cost'); if (el) el.textContent = '$' + costAvoided.toLocaleString();
}

// ══════════════════════════════════════════════════════════
// PDF REPORT GENERATOR (jsPDF)
// ══════════════════════════════════════════════════════════
function _rpPdfChartDescriptors(){
  // V75d: PDF charts mirror the Charts tab (6 metric charts + change vs 0%), each with axis titles/units/value captions.
  var cmp=_rpState.compare;
  var isAr=(typeof currentLang!=='undefined' && currentLang==='ar');
  if(!cmp || !cmp.rows || !cmp.rows.length) return [];
  var rows=cmp.rows;
  var base=rows[0];
  var specs=[
    {id:'rp-chart-0', key:'speedKmh', title:isAr?'متوسط السرعة':'Avg speed', unit:isAr?'كم/س':'km/h', better:'higher', model:false, how:(isAr?'متوسط السرعة مطلوب للمقارنة.' : 'Average speed is required for the comparison.')},
    {id:'rp-chart-1', key:'flowVehH', title:isAr?'التدفق':'Flow', unit:isAr?'مركبة/ساعة':'veh/h', better:'higher', model:false, how:(isAr?'التدفق مطلوب للمقارنة.' : 'Flow is required for the comparison.')},
    {id:'rp-chart-2', key:'vehicles', title:isAr?'عدد المركبات':'Vehicles', unit:isAr?'عدد':'count', better:'higher', model:false, how:(isAr?'عدد المركبات مطلوب للمقارنة.' : 'Vehicle count is required for the comparison.')},
    {id:'rp-chart-3', key:'capacityVehHPerLane', title:isAr?'السعة':'Capacity', unit:isAr?'مركبة/ساعة/حارة':'veh/h/lane', better:'higher', model:true, how:(isAr?'السعة مستنتجة من نموذج المناوبات (model-derived).' : 'Capacity is model-derived from the headway model.')},
    {id:'rp-chart-4', key:'minTTCs', title:isAr?'أقل TTC':'Min TTC', unit:isAr?'ثانية':'s', better:'higher', model:false, how:(isAr?'أقل زمن تفاعل مطلوب للمقارنة.' : 'Min TTC is required for the comparison.')},
    {id:'rp-chart-5', key:'emissionsIndex', title:isAr?'مؤشر الانبعاثات':'Emissions index', unit:isAr?'مؤشر':'index', better:'lower', model:true, how:(isAr?'مؤشر الانبعاثات مستنتج من النموذج (model-derived).' : 'Emissions index is model-derived.')}
  ];
  var charts=[];
  specs.forEach(function(sp){
    var vals=rows.map(function(r){ var v=r[sp.key]; return (v==null||!isFinite(+v))?null:+v; });
    charts.push({id:sp.id, type:'bar', title:sp.title, xTitle:'MPR (%)', yTitle:sp.title+' ('+sp.unit+')', unit:sp.unit, better:sp.better, model:sp.model, howTo:sp.how, values:vals, labels: rows.map(function(r){return String(r.mpr)+'%';})});
  });
  var metrics=[specs[0], specs[1], specs[4]];
  var ds=[];
  metrics.forEach(function(sp, i){
    var color=['#0f766e','#2563eb','#d97706'][i]||'#64748b';
    var vals=rows.map(function(r){ var v=r[sp.key], b=base[sp.key]; if(v==null||b==null||!isFinite(+v)||!isFinite(+b)) return null; return +(+v - +b).toFixed(3); });
    ds.push({key:sp.key, label:sp.title, data:vals, color:color, unit:sp.unit});
  });
  charts.push({id:'rp-chart-delta', type:'bar', title:(isAr?'التغير مقابل 0%':'Change versus 0%'), xTitle:'MPR (%)', yTitle:(isAr?'التغير (وحدات أصلية)':'Delta (native units)'), unit:(isAr?'وحدة أصلية':'native units'), better:null, model:false, howTo:(isAr?'الفرق مقابل الصف 0%.' : 'Change versus the first preset (0% MPR).'), series:ds, values: ds.map(function(d){ return d.data; }) });
  return charts;
}

function generatePDFReport() {
    if (typeof jspdf === 'undefined' && typeof window.jspdf === 'undefined') {
        showToast('PDF library loading... please try again in 2 seconds');
        return;
    }
    var doc = new (window.jspdf.jsPDF || jspdf.jsPDF)({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    var pageWidth = doc.internal.pageSize.getWidth();
    var y = 20;
    doc.setFontSize(8); doc.setTextColor(150);
    doc.text(a7Disclaimer(), pageWidth / 2, 12, { align: 'center', maxWidth: pageWidth - 30 });
    doc.setTextColor(0);
    doc.setFontSize(18);
    doc.setFont(undefined, 'bold');
    doc.text('SAE AutoSim Hub — Simulation Report', pageWidth / 2, y, { align: 'center' });
    y += 8;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    var _meta = (typeof a7Meta==='function') ? a7Meta() : {version:'1.0.0',buildDate:'2026-12-08',commit:'unknown'};
    doc.text('Generated: ' + _meta.buildDate + ' | Version: ' + _meta.version + ' | Commit: ' + _meta.commit + ' | sae.fimtosoft.com', pageWidth / 2, y, { align: 'center' });
    y += 12;
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('1. Simulation Parameters', 20, y); y += 8;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    var mpr = typeof mprValue !== 'undefined' ? mprValue : 10;
    var params = [
        ['MPR (AV Penetration)', mpr + '%'],
        ['Active Corridor', (typeof currentCorridor !== 'undefined' ? currentCorridor : 'egypt').toUpperCase()],
        ['Scenario', (typeof rrScenario !== 'undefined' ? rrScenario : 'A')],
        ['Weather Condition', currentWeatherCondition],
        ['Weather Speed Factor', getWeatherFactor().toFixed(2)],
        ['Grade', countryGrade().toFixed(1) + '%']
    ];
    params.forEach(function(p) { doc.text(p[0] + ':', 25, y); doc.text(p[1], 100, y); y += 6; });
    y += 5;
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('2. Traffic Physics', 20, y); y += 8;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    var cap = compositeCapacity(mpr, countryGrade());
    var physics = [
        ['Composite Capacity', cap.C + ' veh/hr/lane'],
        ['Average PCE', cap.pceAvg.toFixed(2)],
        ['Heavy Vehicle Factor (fHV)', cap.fHV.toFixed(3)],
        ['Emissions Index', emissionsIndex(mpr, countryGrade()).toFixed(2)]
    ];
    physics.forEach(function(p) { doc.text(p[0] + ':', 25, y); doc.text(p[1], 100, y); y += 6; });
    y += 5;
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('3. Conflict Analysis', 20, y); y += 8;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    var conflicts = [
        ['Rear-end conflicts (TTC < ' + (ssamData.thresholds ? ssamData.thresholds.ttcS : 1.5) + 's)', ssamData.rearEnd == null ? 'n/a' : String(ssamData.rearEnd)],
        ['Lane-change conflicts (PET < ' + (ssamData.thresholds ? ssamData.thresholds.petS : 3.0) + 's)', ssamData.laneChange == null ? 'n/a' : String(ssamData.laneChange)],
        ['Source', ssamData.source === 'engine' ? ssamData.runId + ' (seed ' + ssamData.seed + ')' : 'illustrative formula (no engine run)']
    ];
    conflicts.forEach(function(p) { doc.text(p[0] + ':', 25, y); doc.text(p[1], 100, y); y += 6; });
    y += 5;
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('4. Economic Analysis', 20, y); y += 8;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    var co2 = document.getElementById('cc-co2');
    var val = document.getElementById('cc-value');
    var net = document.getElementById('cc-net');
    var econ = [
        ['CO2 Reduced', co2 ? co2.textContent : '--'],
        ['Carbon Credit Value', val ? val.textContent : '--'],
        ['Net Annual Benefit', net ? net.textContent : '--']
    ];
    econ.forEach(function(p) { doc.text(p[0] + ':', 25, y); doc.text(p[1], 100, y); y += 6; });
    y += 10;
    // V75b/V75d: run metadata + single-seed note (no bare undefined `ssam`).
    var runIdTxt = (typeof _rpState !== 'undefined' && _rpState && _rpState.lastRun && _rpState.lastRun.runId) ? _rpState.lastRun.runId : 'n/a';
    var seedTxt = (typeof _rpState !== 'undefined' && _rpState && _rpState.lastRun && _rpState.lastRun.seed != null) ? String(_rpState.lastRun.seed) : 'n/a';
    var calTxt = (typeof _calActive !== 'undefined' && _calActive) ? ('calibrated (user file): ' + _calActive.name) : 'not calibrated';
    doc.setFontSize(10);
    doc.text('Run ID: ' + runIdTxt, 20, y); y += 6;
    doc.text('Seed: ' + seedTxt + ' (single fixed seed, 81 s window). Differences are not statistically meaningful.', 20, y); y += 6;
    doc.text('Calibration: ' + calTxt + '.', 20, y); y += 6;
    // V75d: PDF charts — same 6 Charts-tab charts + change vs 0%, with axis titles/units/value captions.
    var pdfCharts = _rpPdfChartDescriptors();
    if (pdfCharts && pdfCharts.length) {
      doc.addPage(); y = 20;
      doc.setFontSize(12); doc.setFont(undefined, 'bold');
      doc.text('Charts (from 9-preset run)', pageWidth / 2, y, { align: 'center' }); y += 8;
      doc.setFontSize(8); doc.setFont(undefined, 'normal');
      doc.text('Single seed, 81 s window. Differences are not statistically meaningful.', pageWidth / 2, y, { align: 'center' }); y += 8;
      pdfCharts.forEach(function(ch){
        var capTxt = ch.title + '. X axis: ' + ch.xTitle + '. Y axis: ' + ch.yTitle + '. Unit: ' + ch.unit + (ch.model ? ' (model-derived)' : '') + '. ' + ch.howTo;
        var lines = doc.splitTextToSize(capTxt, pageWidth - 30);
        doc.setFontSize(8); doc.text(lines, 20, y); y += lines.length * 4;
        if (ch.canvasId) {
          var cv = document.getElementById(ch.canvasId);
          if (cv) { try { var img = cv.toDataURL('image/png'); var cw = 180; var chgt = Math.min(90, (cv.height / cv.width) * cw); if (y + chgt + 14 > 297) { doc.addPage(); y = 20; } doc.addImage(img, 'PNG', 15, y, cw, chgt); y += chgt + 8; } catch(e2) {} }
        }
        y += 2;
      });
    }
    if (y > 280) { doc.addPage(); y = 20; }
    doc.setFontSize(8);
    doc.setTextColor(120);
    doc.text('Reference (illustrative): SAE J3016, HCM 6th Ed., Wiedemann 99, FHWA Road Weather Mgmt / HCM weather factors, USDOT BCA (2022)', 20, y);
    var _m = (typeof a7Meta==='function') ? a7Meta() : {version:'1.0.0',buildDate:'2026-12-08',commit:getCommitId(),license:'ISC',repo:'https://github.com/engahmedabdoualyan-max/SAE'};
    doc.text('Open Research Platform. Code under ' + _m.license + ' licence. ' + _m.version + ' (' + _m.buildDate + ', ' + _m.commit + ') ' + _m.repo, pageWidth / 2, y + 5, { align: 'center' });
    doc.save('SAE_AutoSim_Report_mpr' + mpr + '_' + ((typeof ssamData !== 'undefined' && ssamData && ssamData.runId) ? ssamData.runId : _m.commit) + '.pdf');
    showToast('PDF report downloaded successfully');
}

// ══════════════════════════════════════════════════════════
// CONFLICT ANALYSIS (SSAM SURROGATES) — TTC / PET ESTIMATION
// Primary source: trajectory sampling in the seeded engine run (A8/A9).
// The closed-form branch is only a labelled fallback while a run is queued.
// ══════════════════════════════════════════════════════════
function computeConflictAnalysis(mpr) {
    // Single SSAM source: the seeded engine run (A8/A9) or its labelled
    // illustrative fallback. Kept as a named entry point for updateAllModules.
    computeSSAMMetrics(mpr);
}

// ══════════════════════════════════════════════════════════
// UNIFIED UPDATE FUNCTION — CASCADING ALL MODULES
// ══════════════════════════════════════════════════════════
function updateAllModules(mpr) {
    updatePhysicsBox(mpr);
    updateEnvTracker(mpr);
    updateWeatherImpact();
    computeConflictAnalysis(mpr);
    computeCarbonCredits(mpr);
    updatePlatooning(mpr);
    computeCrashPrediction(mpr);
    updateNightSurface();
    updateIntersectionWorkzone(mpr);
    captureReplayFrame(mpr);
    if (typeof renderConflictChart === 'function') renderConflictChart();
    if (typeof renderForecastChart === 'function') renderForecastChart();
}

// ══════════════════════════════════════════════════════════
// NIGHT-TIME DRIVING & ROAD SURFACE MODELING
// ══════════════════════════════════════════════════════════
var NIGHT_SURFACE = (function () {
    var n = SAE_K && SAE_K.nightSurface;
    if (!n) return {
        headlightRange: 80, laneDetection: 0.92, nightSpeedReduction: 0.15,
        crashRiskMultiplier: 2.1,
        friction: { dry: 0.70, wet: 0.45, icy: 0.20, snow: 0.30 },
        brakingFactor: { dry: 1.0, wet: 1.56, icy: 3.5, snow: 2.33 }
    };
    return {
        headlightRange: n.headlightRange.value,
        laneDetection: n.laneDetection.value,
        nightSpeedReduction: n.nightSpeedReduction.value,
        crashRiskMultiplier: n.crashRiskMultiplier.value,
        friction: { dry: n.friction.dry.value, wet: n.friction.wet.value, icy: n.friction.icy.value, snow: n.friction.snow.value },
        brakingFactor: { dry: n.brakingFactor.dry.value, wet: n.brakingFactor.wet.value, icy: n.brakingFactor.icy.value, snow: n.brakingFactor.snow.value }
    };
})();
var NIGHT_CRASH = { wet: SAE_K ? SAE_K.nightSurface.wetCrashMultiplier.value : 1.3,
                    icy: SAE_K ? SAE_K.nightSurface.icyCrashMultiplier.value : 1.8 };
var isNightTime = false;
var currentSurface = 'dry';
function updateNightSurface() {
    var hour = new Date().getHours();
    isNightTime = (hour < 6 || hour > 20);
    var weather = (simulatedTraffic && simulatedTraffic.weather) ? simulatedTraffic.weather.toLowerCase() : '';
    if (weather.indexOf('rain') !== -1 || weather.indexOf('shower') !== -1) currentSurface = 'wet';
    else if (weather.indexOf('snow') !== -1 || weather.indexOf('sleet') !== -1) currentSurface = 'snow';
    else if (weather.indexOf('ice') !== -1 || weather.indexOf('freez') !== -1) currentSurface = 'icy';
    else currentSurface = 'dry';
    var friction = NIGHT_SURFACE.friction[currentSurface] || 0.70;
    var braking = NIGHT_SURFACE.brakingFactor[currentSurface] || 1.0;
    var nightMod = isNightTime ? NIGHT_SURFACE.nightSpeedReduction : 0;
    var laneDet = isNightTime ? NIGHT_SURFACE.laneDetection : 0.98;
    var crashRisk = isNightTime ? NIGHT_SURFACE.crashRiskMultiplier : 1.0;
    crashRisk *= (currentSurface === 'icy' ? NIGHT_CRASH.icy : currentSurface === 'wet' ? NIGHT_CRASH.wet : 1.0);
    var condLabel = currentSurface.charAt(0).toUpperCase() + currentSurface.slice(1);
    var gripLabel = friction >= 0.6 ? 'Optimal' : friction >= 0.35 ? 'Reduced' : 'Critical';
    var gripColor = friction >= 0.6 ? 'text-green-400' : friction >= 0.35 ? 'text-yellow-400' : 'text-red-400';
    var el;
    el = document.getElementById('ns-headlight'); if (el) el.textContent = (isNightTime ? NIGHT_SURFACE.headlightRange : '--') + (isNightTime ? 'm' : '');
    el = document.getElementById('ns-lane-det'); if (el) el.textContent = Math.round(laneDet * 100) + '%';
    el = document.getElementById('ns-speed-red'); if (el) el.textContent = isNightTime ? '-' + Math.round(nightMod * 100) + '%' : '0%';
    el = document.getElementById('ns-crash-risk'); if (el) el.textContent = crashRisk.toFixed(1) + 'x';
    el = document.getElementById('ns-friction'); if (el) el.textContent = friction.toFixed(2);
    el = document.getElementById('ns-braking'); if (el) el.textContent = braking.toFixed(1) + 'x';
    el = document.getElementById('ns-condition'); if (el) { el.textContent = condLabel; el.className = 'font-mono ' + (currentSurface === 'dry' ? 'text-green-400' : 'text-orange-400'); }
    el = document.getElementById('ns-grip'); if (el) { el.textContent = gripLabel; el.className = 'font-mono ' + gripColor; }
}

// ══════════════════════════════════════════════════════════
// INTERSECTION & WORK ZONE ANALYSIS
// ══════════════════════════════════════════════════════════
var INTERSECTION = { cycleLength: 90, greenRatio: 0.45, satFlow: 1800 }; // assumed HCM-like defaults, not field-measured
var WORKZONE = { laneClosure: 1, totalLanes: 3, speedLimit: 50, queueBase: 0.8 };
var CLIMBING = { grade: 4.5, hvSpeed: 35, overtakesPerHr: 12 };
function updateIntersectionWorkzone(mpr) {
    var m = mpr / 100;
    var capacity = Math.round(INTERSECTION.satFlow * INTERSECTION.greenRatio * (1 - m * 0.1));
    var delay = Math.round(35 * (1 + m * 0.2));
    var queueLen = (WORKZONE.queueBase * (1 - m * 0.3)).toFixed(1);
    var ttc = (3.2 * (1 - m * 0.4)).toFixed(1);
    var hvSpeed = Math.round(CLIMBING.hvSpeed * (1 + m * 0.3));
    var overtakes = Math.round(CLIMBING.overtakesPerHr * (1 - m * 0.5));
    var laneNeed = CLIMBING.grade > 3.0 ? 'Yes' : 'No';
    var el;
    el = document.getElementById('iw-cycle'); if (el) el.textContent = INTERSECTION.cycleLength + 's';
    el = document.getElementById('iw-green'); if (el) el.textContent = INTERSECTION.greenRatio.toFixed(2);
    el = document.getElementById('iw-capacity'); if (el) el.textContent = capacity.toLocaleString() + ' veh/h (assumed)';
    el = document.getElementById('iw-delay'); if (el) el.textContent = delay + 's';
    el = document.getElementById('iw-lane-closure'); if (el) el.textContent = WORKZONE.laneClosure + ' of ' + WORKZONE.totalLanes;
    el = document.getElementById('iw-queue'); if (el) el.textContent = queueLen + ' km';
    el = document.getElementById('iw-speed-wz'); if (el) el.textContent = WORKZONE.speedLimit + ' km/h';
    el = document.getElementById('iw-ttc-wz'); if (el) el.textContent = ttc + 's';
    el = document.getElementById('iw-grade-seg'); if (el) el.textContent = '+' + CLIMBING.grade + '%';
    el = document.getElementById('iw-hv-speed'); if (el) el.textContent = hvSpeed + ' km/h';
    el = document.getElementById('iw-overtake'); if (el) el.textContent = overtakes + '/hr';
    el = document.getElementById('iw-lane-need'); if (el) { el.textContent = laneNeed; el.className = 'font-mono ' + (laneNeed === 'Yes' ? 'text-green-500' : 'text-slate-500'); }
}

// ══════════════════════════════════════════════════════════
// SIMULATION REPLAY / RECORDING SYSTEM
// ══════════════════════════════════════════════════════════
var replayState = { recording: false, frames: [], frameIdx: 0, playing: false, interval: null };
function startRecording() {
    replayState.recording = true;
    replayState.frames = [];
    document.getElementById('rec-btn').disabled = true;
    document.getElementById('stop-btn').disabled = false;
    document.getElementById('replay-status').textContent = 'Recording... (MPR changes captured)';
    document.getElementById('replay-progress').style.width = '0%';
}
function stopRecording() {
    replayState.recording = false;
    document.getElementById('rec-btn').disabled = false;
    document.getElementById('stop-btn').disabled = true;
    document.getElementById('play-btn').disabled = replayState.frames.length === 0;
    document.getElementById('replay-status').textContent = 'Recorded ' + replayState.frames.length + ' frames. Ready to replay.';
}
function captureReplayFrame(mpr) {
    if (!replayState.recording) return;
    replayState.frames.push({ mpr: mpr, weather: currentWeatherCondition, surface: currentSurface, time: Date.now() });
}
function playReplay() {
    if (replayState.frames.length === 0) return;
    replayState.playing = true;
    replayState.frameIdx = 0;
    document.getElementById('play-btn').disabled = true;
    document.getElementById('replay-status').textContent = 'Playing...';
    replayState.interval = setInterval(function() {
        if (replayState.frameIdx >= replayState.frames.length) {
            clearInterval(replayState.interval);
            replayState.playing = false;
            document.getElementById('play-btn').disabled = false;
            document.getElementById('replay-status').textContent = 'Replay complete.';
            return;
        }
        var frame = replayState.frames[replayState.frameIdx];
        var slider = document.getElementById('mpr-slider');
        if (slider) { slider.value = frame.mpr; updateMPR(frame.mpr); }
        var pct = (replayState.frameIdx / replayState.frames.length * 100).toFixed(0);
        document.getElementById('replay-progress').style.width = pct + '%';
        document.getElementById('replay-status').textContent = 'Frame ' + (replayState.frameIdx + 1) + '/' + replayState.frames.length + ' — MPR: ' + frame.mpr + '%';
        replayState.frameIdx++;
    }, 500);
}

    

// ═══════════ CONSOLIDATED ENGINES (post-e132 rebuild) ═══════════

// ─── 0. EVENT DELEGATION (CSP-friendly, zero inline handlers) ───
function saeScroll(id) { var el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth' }); }
function saeCloseSandboxOnOverlay(e, el) {
    el = el || this;
    if (e && el && e.target === el) closeSandbox();
}
// Close the sandbox when the dark backdrop itself is clicked (event is not
// passed through the generic data-call-click delegation).
(function () {
    function wire() {
        var ov = document.getElementById('sandbox-modal');
        if (ov && !ov.__saeOverlayWired) {
            ov.__saeOverlayWired = true;
            ov.addEventListener('click', function (e) { if (e.target === ov) closeSandbox(); });
        }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
    else wire();
})();
(function () {
    function argsOf(el) {
        var raw = el.getAttribute('data-args');
        if (!raw) return [];
        try { return JSON.parse(raw); } catch (err) { return []; }
    }
    ['click', 'change', 'input'].forEach(function (evt) {
        document.addEventListener(evt, function (e) {
            var attr = 'data-call-' + evt;
            var el = e.target.closest ? e.target.closest('[' + attr + ']') : null;
            if (!el) return;
            var fnName = el.getAttribute(attr);
            var fn = window[fnName];
            if (typeof fn !== 'function') { console.warn('[delegation] missing:', fnName); return; }
            var args;
            if (el.hasAttribute('data-pass-event') || (el.tagName === 'INPUT' && el.type === 'file')) {
                args = [e];
            } else if (el.hasAttribute('data-pass-value')) {
                args = [el.value];
            } else {
                args = argsOf(el);
            }
            fn.apply(el, args);
        });
    });
})();

// ─── 1. VIEW SWITCHER ───
function applyView(v) {
    v = (v === 'case' || v === 'route') ? v : 'main';
    document.body.classList.toggle('view-case', v === 'case');
    document.body.classList.toggle('view-route', v === 'route');
    var tm = document.getElementById('tab-main'), tc = document.getElementById('tab-case'), tr = document.getElementById('tab-route');
    // Route Planner = primary highlighted button
    if (tr) tr.className = 'px-3 py-2 rounded-lg text-sm font-extrabold inline-flex items-center gap-1.5 border shadow-sm transition whitespace-nowrap ' + (v === 'route' ? 'bg-cyan-700 text-white border-cyan-800' : 'bg-cyan-600 text-white border-cyan-700 hover:bg-cyan-700');
    // Tools menu items
    var itemBase = 'w-full text-left px-4 py-2 text-sm hover:bg-slate-50 flex items-center gap-2 ';
    if (tm) tm.className = itemBase + (v === 'main' ? 'text-cyan-700 font-semibold bg-cyan-50' : 'text-slate-700');
    if (tc) tc.className = itemBase + (v === 'case' ? 'text-cyan-700 font-semibold bg-cyan-50' : 'text-slate-700');
    var toolsMenu = document.getElementById('tools-menu'); if (toolsMenu) toolsMenu.classList.add('hidden');
    try { localStorage.setItem('sae-view', v); } catch (e) {}
}
function setView(v) {
    applyView(v);
    if (v === 'case') {
        setTimeout(function () {
            var t = document.getElementById('ringroad');
            if (t) t.scrollIntoView({ behavior: 'smooth' });
            // Leaflet needs a size refresh when the case view becomes visible.
            try { if (rrMap && typeof rrMap.invalidateSize === 'function') rrMap.invalidateSize(); } catch (e) {}
        }, 150);
    } else if (v === 'route') {
        setTimeout(function () {
            var t = document.getElementById('route-planner');
            if (t) t.scrollIntoView({ behavior: 'smooth' });
            try { if (typeof rpEnsureMap === 'function') rpEnsureMap(); } catch (e) {}
            try { if (window._rpMap && typeof window._rpMap.invalidateSize === 'function') window._rpMap.invalidateSize(); } catch (e) {}
        }, 150);
    } else { window.scrollTo({ top: 0, behavior: 'smooth' }); }
    updateURL();
}
function openCaseStudy() { setView('case'); }
(function () {
    var q = new URLSearchParams(location.search);
    var v = q.get('view') || 'main';
    if (v !== 'case' && v !== 'route') v = 'main';
    document.addEventListener('DOMContentLoaded', function () { applyView(v); });
})();


// ─── Route Planner (Part B) ───

var _rpState = {
  route:null, corridor:null, result:null, lastGeocodeAt:0,
  map:null, line:null, markers:[], // legacy
  tool:'origin', layers:{}, activeLayer:'osm',
  origin:null, destination:null, waypoints:[], // {lat,lng,marker}
  measure:{points:[], markers:[], line:null},
  draw:{points:[], markers:[], lines:[], current:null},
  selected:null
};
var RP_PRESETS_DEFAULT = [
  { id:'p0',  name:'P0  (MPR 0%)',  mpr:0,  l1:20,l2:20,l3:20,l4:20,l5:20, note:'assumed scenario input' },
  { id:'p10', name:'P10 (MPR 10%)', mpr:10, l1:40,l2:30,l3:20,l4:10,l5:0,  note:'assumed scenario input' },
  { id:'p20', name:'P20 (MPR 20%)', mpr:20, l1:30,l2:30,l3:20,l4:15,l5:5,  note:'assumed scenario input' },
  { id:'p30', name:'P30 (MPR 30%)', mpr:30, l1:20,l2:30,l3:25,l4:15,l5:10, note:'assumed scenario input' },
  { id:'p40', name:'P40 (MPR 40%)', mpr:40, l1:15,l2:25,l3:25,l4:20,l5:15, note:'assumed scenario input' },
  { id:'p50', name:'P50 (MPR 50%)', mpr:50, l1:10,l2:20,l3:25,l4:25,l5:20, note:'assumed scenario input' },
  { id:'p65', name:'P65 (MPR 65%)', mpr:65, l1:5, l2:15,l3:25,l4:30,l5:25, note:'assumed scenario input' },
  { id:'p80', name:'P80 (MPR 80%)', mpr:80, l1:0, l2:10,l3:20,l4:35,l5:35, note:'assumed scenario input' },
  { id:'p95', name:'P95 (MPR 95%)', mpr:95, l1:0, l2:5, l3:10,l4:35,l5:50, note:'assumed scenario input' }
];
var RP_PRESETS = JSON.parse(JSON.stringify(RP_PRESETS_DEFAULT));
function _rpEsc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function rpSetStatus(msg, isErr){ var el=document.getElementById('rp-status'); if(el){ el.textContent=msg||''; el.className='text-xs min-h-[1.25rem] '+(isErr?'text-red-600':'text-slate-500'); } }

async function _rpFetchWithTimeout(url, opts, ms){
  var ctrl = (typeof AbortController!=='undefined') ? new AbortController() : null;
  var timer = setTimeout(function(){ try{ if(ctrl) ctrl.abort(); }catch(e){} }, ms||10000);
  try{
    var o = Object.assign({}, opts||{});
    if(ctrl) o.signal = ctrl.signal;
    return await fetch(url, o);
  } finally { clearTimeout(timer); }
}
async function _rpGeocode(q){
  // G1/G1b: cache + rate limit + Photon fallback + timeout + failed-cache + short retry.
  _rpState.geoCache = _rpState.geoCache || {};
  var raw = String(q||'').trim();
  if(!raw) throw new Error('Empty place name');
  var key = raw.toLowerCase();
  var now0 = Date.now();
  var cached = _rpState.geoCache[key];
  if(cached){
    if(cached.__miss){ if((now0 - cached.ts) < 60000) throw new Error('Not found: try a shorter name or tap the map'); }
    else return cached;
  }

  async function tryOnce(query){
    var now=Date.now();
    var wait=1000 - (now - (_rpState.lastGeocodeAt||0));
    if(wait>0) await new Promise(function(res){ setTimeout(res, wait); });
    _rpState.lastGeocodeAt=Date.now();
    var headers = {'Accept':'application/json','Accept-Language': (document.documentElement.lang||'en')};
    // Nominatim
    try{
      var url='https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q='+encodeURIComponent(query);
      var resp=await _rpFetchWithTimeout(url,{headers:headers}, 6000);
      if(resp && resp.ok){
        var arr=await resp.json();
        if(arr && arr.length){
          return { lat:+arr[0].lat, lon:+arr[0].lon, display:arr[0].display_name||query, source:'Nominatim/OSM' };
        }
      }
    }catch(e){ console.warn('Nominatim failed/timeout, trying Photon', e); }
    // Photon fallback
    try{
      var purl='https://photon.komoot.io/api/?limit=1&q='+encodeURIComponent(query);
      var presp=await _rpFetchWithTimeout(purl,{headers:{'Accept':'application/json'}}, 6000);
      if(presp && presp.ok){
        var pj=await presp.json();
        var feat=pj && pj.features && pj.features[0];
        if(feat && feat.geometry && feat.geometry.coordinates){
          var props=feat.properties||{};
          var display=[props.name,props.city,props.state,props.country].filter(Boolean).join(', ') || query;
          return { lat:+feat.geometry.coordinates[1], lon:+feat.geometry.coordinates[0], display:display, source:'Photon/OSM' };
        }
      }
    }catch(e){ console.warn('Photon failed/timeout', e); }
    return null;
  }

  var out = await tryOnce(raw);
  if(!out && raw.indexOf(',') !== -1){
    var shorter = raw.split(',')[0].trim();
    if(shorter && shorter.toLowerCase() !== key){
      out = await tryOnce(shorter);
    }
  }
  if(out){
    _rpState.geoCache[key]=out;
    return out;
  }
  _rpState.geoCache[key] = { __miss:true, ts: Date.now() };
  throw new Error('Not found: try a shorter name or tap the map');
}
async function _rpFetchOsmTags(latlngs){
  // Best-effort: read OSM tags (lanes/maxspeed) near middle of route via Overpass.
  // Never blocks routing; caller should also try/catch.
  try{
    if(!latlngs || latlngs.length<2) return null;
    var mid = latlngs[Math.floor(latlngs.length/2)];
    var lat=mid[0], lon=mid[1];
    var q = '[out:json][timeout:10];way(around:80,'+lat+','+lon+')[highway];out tags 1;';
    var resp = await fetch('https://overpass-api.de/api/interpreter', {method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:'data='+encodeURIComponent(q)});
    if(!resp.ok) return null;
    var j = await resp.json();
    var els = (j && j.elements) || [];
    var best=null;
    for(var i=0;i<els.length;i++){
      var t=(els[i].tags)||{};
      if(t.lanes || t.maxspeed){ best=t; break; }
      if(!best && t.highway) best=t;
    }
    if(!best) return null;
    var lanes = null, maxspeed=null;
    if(best.lanes){ var ln=parseInt(String(best.lanes).replace(/[^0-9]/g,''),10); if(isFinite(ln)&&ln>0&&ln<=10) lanes=ln; }
    if(best.maxspeed){
      var ms=parseInt(String(best.maxspeed).replace(/[^0-9]/g,''),10);
      if(isFinite(ms)&&ms>=20&&ms<=140) maxspeed=ms;
    }
    if(lanes==null && maxspeed==null) return null;
    return {lanes:lanes, maxspeed:maxspeed, source:'OSM tags (Overpass, best-effort)', raw:best};
  }catch(e){ console.warn('OSM tag fetch failed (fallback to assumed)', e); return null; }
}

function _rpUpdateHint(){
  var el=document.getElementById('rp-map-hint'); if(!el) return;
  var t=_rpState.tool;
  if(t==='origin') el.textContent='Choose Origin, then tap the map.';
  else if(t==='destination') el.textContent='Choose Destination, then tap the map.';
  else if(t==='waypoint') el.textContent='Waypoint mode: tap the map to add via points (orange).';
  else if(t==='measure') el.textContent='Measure mode: tap points to measure distance. Tap Select/Clear to reset.';
  else if(t==='draw') el.textContent='Draw mode: tap to add points to a free polyline.';
  else if(t==='select') el.textContent='Select mode: tap a marker or drawn line to remove it.';
  else el.textContent='Tap the map to set start, tap again to set end.';
}
function _rpToolBtnClass(active, kind){
  var base='px-2 py-1.5 rounded border text-xs font-bold ';
  if(active){
    if(kind==='origin') return base+'bg-emerald-100 border-emerald-400 text-emerald-900';
    if(kind==='destination') return base+'bg-red-100 border-red-400 text-red-900';
    if(kind==='waypoint') return base+'bg-amber-100 border-amber-400 text-amber-900';
    if(kind==='measure') return base+'bg-indigo-100 border-indigo-400 text-indigo-900';
    if(kind==='draw') return base+'bg-violet-100 border-violet-400 text-violet-900';
    if(kind==='select') return base+'bg-slate-200 border-slate-500 text-slate-900';
    return base+'bg-cyan-50 border-cyan-300 text-cyan-800';
  }
  return base+'bg-white border-slate-200 text-slate-700';
}
function _rpLayerBtnClass(active){ return 'px-2 py-1.5 rounded border text-xs font-bold '+(active?'bg-cyan-50 border-cyan-300 text-cyan-800':'bg-white border-slate-200 text-slate-700'); }
function rpSetTool(tool){
  _rpState.tool=tool;
  ['origin','destination','waypoint','measure','draw','select'].forEach(function(k){ var b=document.getElementById('rp-tool-'+k); if(b) b.className=_rpToolBtnClass(tool===k,k); });
  _rpUpdateHint();
}
function rpSetLayer(name){
  rpEnsureMap(); if(!_rpState.map) return;
  ['osm','satellite','dark'].forEach(function(k){
    var l=_rpState.layers[k]; if(!l) return;
    if(k===name){ if(!_rpState.map.hasLayer(l)) l.addTo(_rpState.map); }
    else { if(_rpState.map.hasLayer(l)) _rpState.map.removeLayer(l); }
    var b=document.getElementById('rp-layer-'+k); if(b) b.className=_rpLayerBtnClass(k===name);
  });
  _rpState.activeLayer=name;
  var attr=document.getElementById('rp-map-attr');
  if(attr){
    if(name==='satellite') attr.textContent='Map: © Esri World Imagery (satellite). Markers/route: © OpenStreetMap contributors.';
    else if(name==='dark') attr.textContent='Map: © CARTO / OpenStreetMap contributors. Route geometry: OSRM (when available).';
    else attr.textContent='Map: © OpenStreetMap contributors (Leaflet). Route geometry: OSRM (when available).';
  }
}
function rpEnsureMap(){
  if (_rpState.map || typeof L==='undefined') return _rpState.map;
  var el=document.getElementById('rp-map'); if(!el) return null;
  _rpState.map = L.map(el,{zoomControl:true}).setView([30.0444,31.2357], 7);
  _rpState.layers.osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19, attribution:'&copy; OpenStreetMap contributors'});
  _rpState.layers.satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:19, attribution:'Tiles &copy; Esri'});
  _rpState.layers.dark = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',{maxZoom:20, attribution:'&copy; OpenStreetMap contributors &copy; CARTO'});
  _rpState.layers.osm.addTo(_rpState.map);
  _rpState.activeLayer='osm';
  try { L.control.scale({metric:true, imperial:false}).addTo(_rpState.map); } catch(e) {}
  _rpState.map.on('click', function(e){ rpHandleMapClick(e.latlng); });
  setTimeout(function(){ try{ _rpState.map.invalidateSize(); }catch(e){} }, 100);
  return _rpState.map;
}
async function rpSearchPlace(){
  try{
    rpEnsureMap();
    var q=(document.getElementById('rp-map-search')||{}).value||'';
    q=q.trim(); if(!q){ rpSetStatus('Type a place to search.', true); return; }
    rpSetStatus('Searching place (Nominatim)...');
    var p=await _rpGeocode(q); // rate-limited, no origin set
    if(_rpState.map) _rpState.map.setView([p.lat,p.lon], 13);
    rpSetStatus('Map moved to: '+p.display);
  }catch(e){ var msg=(e&&e.message)?e.message:String(e); rpSetStatus(msg.indexOf('Not found')===0 ? msg : ('Search failed: '+msg), true); }
}
function rpToggleMap(){
  var el=document.getElementById('rp-map'); var btn=document.getElementById('rp-toggle-map');
  if(!el) return;
  var hidden = el.style.display === 'none';
  el.style.display = hidden ? '' : 'none';
  if(btn) btn.textContent = hidden ? 'Hide map' : 'Show map';
  if(hidden) setTimeout(function(){ try{ if(_rpState.map) _rpState.map.invalidateSize(); }catch(e){} }, 100);
}
function rpFitRoute(){
  rpEnsureMap(); if(!_rpState.map) return;
  var bounds=null;
  if(_rpState.line && _rpState.line.getBounds){ bounds=_rpState.line.getBounds(); }
  var pts=[];
  if(_rpState.origin) pts.push([_rpState.origin.lat,_rpState.origin.lng]);
  (_rpState.waypoints||[]).forEach(function(w){ pts.push([w.lat,w.lng]); });
  if(_rpState.destination) pts.push([_rpState.destination.lat,_rpState.destination.lng]);
  if(!bounds && pts.length>0) bounds=L.latLngBounds(pts);
  if(bounds && bounds.isValid()) _rpState.map.fitBounds(bounds,{padding:[20,20]});
  else rpSetStatus('No route or points to fit.', true);
}
function rpLocateMe(){
  if(!navigator.geolocation){ rpSetStatus('Geolocation not supported.', true); return; }
  rpEnsureMap();
  rpSetStatus('Locating...');
  navigator.geolocation.getCurrentPosition(function(pos){
    var lat=pos.coords.latitude, lon=pos.coords.longitude;
    if(_rpState.map) _rpState.map.setView([lat,lon], 14);
    rpSetStatus('Located: '+lat.toFixed(5)+', '+lon.toFixed(5));
  }, function(err){ rpSetStatus('Locate failed: '+(err&&err.message?err.message:'permission denied'), true); }, {enableHighAccuracy:true, timeout:10000});
}
function rpFullscreen(){
  var el=document.getElementById('rp-map'); if(!el) return;
  var target=el.parentElement || el;
  if(!document.fullscreenElement){ (target.requestFullscreen||target.webkitRequestFullscreen||function(){}).call(target); }
  else { (document.exitFullscreen||document.webkitExitFullscreen||function(){}).call(document); }
  setTimeout(function(){ try{ if(_rpState.map) _rpState.map.invalidateSize(); }catch(e){} }, 200);
}
function _rpPointLabel(ll){ return (+ll.lat).toFixed(5)+', '+(+ll.lng).toFixed(5); }
function _rpMakeMarker(latlng, role, color){
  var m=L.marker(latlng,{draggable:true});
  m.__rpRole=role; m.__rpColor=color;
  m.on('dragend', function(){ rpOnMarkerDrag(); });
  m.on('click', function(ev){ if(_rpState.tool==='select'){ L.DomEvent.stopPropagation(ev); rpDeleteMarker(m); } });
  m.addTo(_rpState.map);
  return m;
}
function rpDeleteMarker(m){
  if(!m) return;
  if(_rpState.origin && _rpState.origin.marker===m){ _rpState.map.removeLayer(m); _rpState.origin=null; }
  else if(_rpState.destination && _rpState.destination.marker===m){ _rpState.map.removeLayer(m); _rpState.destination=null; }
  else {
    var idx=_rpState.waypoints.findIndex(function(w){return w.marker===m;});
    if(idx>=0){ try{_rpState.map.removeLayer(m);}catch(e){} _rpState.waypoints.splice(idx,1); }
  }
  rpSyncPointFields();
  rpMaybeAutoRoute();
}
function rpOnMarkerDrag(){
  rpSyncPointFields();
  rpMaybeAutoRoute();
}
function rpSyncPointFields(){
  var s=document.getElementById('rp-start');
  var e=document.getElementById('rp-end');
  if(s) s.value = _rpState.origin ? _rpPointLabel(_rpState.origin) : (s.value||'');
  if(e) e.value = _rpState.destination ? _rpPointLabel(_rpState.destination) : (e.value||'');
  if(_rpState.origin && _rpState.origin.marker) _rpState.origin.marker.bindPopup('Start: '+_rpPointLabel(_rpState.origin));
  if(_rpState.destination && _rpState.destination.marker) _rpState.destination.marker.bindPopup('End: '+_rpPointLabel(_rpState.destination));
}
function rpHandleMapClick(latlng){
  rpEnsureMap();
  var tool=_rpState.tool||'origin';
  if(tool==='origin') rpSetOrigin(latlng);
  else if(tool==='destination') rpSetDestination(latlng);
  else if(tool==='waypoint') rpAddWaypoint(latlng);
  else if(tool==='measure') rpMeasureClick(latlng);
  else if(tool==='draw') rpDrawClick(latlng);
  else if(tool==='select') rpSelectClick(latlng);
}
function rpSetOrigin(latlng){
  if(_rpState.origin && _rpState.origin.marker) try{_rpState.map.removeLayer(_rpState.origin.marker);}catch(e){}
  var snapped = (typeof rpMaybeSnap==='function') ? rpMaybeSnap(latlng,'origin') : {lat:latlng.lat,lng:latlng.lng,snap:null};
  var use = {lat:snapped.lat,lng:snapped.lng};
  var m=_rpMakeMarker(use,'origin','#22c55e');
  _rpState.origin={lat:use.lat,lng:use.lng,marker:m,display:_rpPointLabel(use), snap: snapped.snap||null};
  rpSyncPointFields();
  if(!(snapped.snap)) rpSetStatus('Origin set: '+_rpPointLabel(use));
  if(!_rpState.destination) rpSetTool('destination');
  rpMaybeAutoRoute();
}
function rpSetDestination(latlng){
  if(_rpState.destination && _rpState.destination.marker) try{_rpState.map.removeLayer(_rpState.destination.marker);}catch(e){}
  var snapped = (typeof rpMaybeSnap==='function') ? rpMaybeSnap(latlng,'destination') : {lat:latlng.lat,lng:latlng.lng,snap:null};
  var use = {lat:snapped.lat,lng:snapped.lng};
  var m=_rpMakeMarker(use,'destination','#ef4444');
  _rpState.destination={lat:use.lat,lng:use.lng,marker:m,display:_rpPointLabel(use), snap: snapped.snap||null};
  rpSyncPointFields();
  if(!(snapped.snap)) rpSetStatus('Destination set: '+_rpPointLabel(use));
  rpMaybeAutoRoute();
}
function rpAddWaypoint(latlng){
  var m=_rpMakeMarker(latlng,'waypoint','#f59e0b');
  _rpState.waypoints.push({lat:latlng.lat,lng:latlng.lng,marker:m,display:_rpPointLabel(latlng)});
  rpSetStatus('Waypoint added: '+_rpPointLabel(latlng)+' ('+_rpState.waypoints.length+')');
  rpMaybeAutoRoute();
}
function rpMeasureClick(latlng){
  _rpState.measure.points.push(latlng);
  var mk=L.circleMarker(latlng,{radius:5,color:'#6366f1',fillColor:'#6366f1',fillOpacity:0.9}).addTo(_rpState.map);
  mk.__rpMeasure=true; mk.on('click', function(ev){ if(_rpState.tool==='select'){ L.DomEvent.stopPropagation(ev); _rpState.map.removeLayer(mk);} });
  _rpState.measure.markers.push(mk);
  if(_rpState.measure.line){ try{_rpState.map.removeLayer(_rpState.measure.line);}catch(e){} }
  _rpState.measure.line=L.polyline(_rpState.measure.points,{color:'#6366f1',weight:3,dashArray:'6,4'}).addTo(_rpState.map);
  var dist=0; for(var i=1;i<_rpState.measure.points.length;i++) dist+=_rpHaversineM(_rpState.measure.points[i-1].lat,_rpState.measure.points[i-1].lng,_rpState.measure.points[i].lat,_rpState.measure.points[i].lng);
  rpSetStatus('Measure: '+dist.toFixed(1)+' m ('+(dist/1000).toFixed(3)+' km), '+_rpState.measure.points.length+' points.');
}
function rpDrawClick(latlng){
  _rpState.draw.points.push(latlng);
  if(_rpState.draw.current){ try{_rpState.map.removeLayer(_rpState.draw.current);}catch(e){} }
  _rpState.draw.current=L.polyline(_rpState.draw.points,{color:'#8b5cf6',weight:4}).addTo(_rpState.map);
  _rpState.draw.current.__rpDraw=true;
  _rpState.draw.current.on('click', function(ev){ if(_rpState.tool==='select'){ L.DomEvent.stopPropagation(ev); try{_rpState.map.removeLayer(ev.target);}catch(e){} _rpState.draw.lines=_rpState.draw.lines.filter(function(x){return x!==ev.target;}); rpSetStatus('Drawn line removed.'); }});
  rpSetStatus('Draw: '+_rpState.draw.points.length+' points. (Use Select to remove line)');
}
function rpSelectClick(latlng){
  // selection is handled by marker/line click handlers
  rpSetStatus('Select mode: tap a marker or drawn line to remove it.');
}
function rpMaybeAutoRoute(){
  if(_rpState.origin && _rpState.destination){
    rpRouteFromPoints().catch(function(e){ rpSetStatus('Routing failed: '+(e&&e.message?e.message:e), true); });
  }
}
function _rpCurrentPoints(){
  var pts=[];
  if(_rpState.origin) pts.push({lat:_rpState.origin.lat, lon:_rpState.origin.lng, display:_rpState.origin.display||_rpPointLabel(_rpState.origin)});
  (_rpState.waypoints||[]).forEach(function(w){ pts.push({lat:w.lat, lon:w.lng, display:w.display||_rpPointLabel(w)}); });
  if(_rpState.destination) pts.push({lat:_rpState.destination.lat, lon:_rpState.destination.lng, display:_rpState.destination.display||_rpPointLabel(_rpState.destination)});
  return pts;
}
async function rpRouteFromPoints(){
  var pts=_rpCurrentPoints();
  if(pts.length<2) { rpSetStatus('Set origin and destination first.', true); return; }
  rpSetStatus('Routing (OSRM)...');
  var coordStr=pts.map(function(p){ return p.lon+','+p.lat; }).join(';');
  var rurl='https://router.project-osrm.org/route/v1/driving/'+coordStr+'?overview=full&geometries=geojson&steps=false';
  var rresp=await fetch(rurl,{headers:{'Accept':'application/json'}});
  if(!rresp.ok) throw new Error('OSRM HTTP '+rresp.status);
  var rj=await rresp.json();
  if(!rj || rj.code!=='Ok' || !rj.routes || !rj.routes[0]) throw new Error('OSRM could not route these points. ('+_rpEsc(rj && rj.code)+')');
  var route=rj.routes[0];
  var coords=(route.geometry && route.geometry.coordinates)||[];
  if(coords.length<2) throw new Error('Route geometry missing.');
  var latlngs=coords.map(function(c){ return [c[1], c[0]]; });
  var geomM=0; for(var i=1;i<latlngs.length;i++){ geomM+=haversineM({lat:latlngs[i-1][0],lng:latlngs[i-1][1]},{lat:latlngs[i][0],lng:latlngs[i][1]}); }
  var a=pts[0], b=pts[pts.length-1];
  _rpState.route={ start:a, end:b, waypoints:pts.slice(1,-1), latlngs:latlngs, osrmDistanceM:route.distance, osrmDurationS:route.duration, geomDistanceM:geomM, osmTags:null };
  rpRenderRoute();
  rpSetStatus('Route ready. Reading OSM tags (lanes/maxspeed)...');
  var tags = null;
  try { tags = await _rpFetchOsmTags(latlngs); } catch(e){ console.warn('tag fetch failed',e); tags=null; }
  if(tags){
    _rpState.route.osmTags = tags;
    if(tags.lanes!=null){ var le=document.getElementById('rp-lanes'); if(le) le.value=String(tags.lanes); }
    if(tags.maxspeed!=null){ var se=document.getElementById('rp-speed'); if(se) se.value=String(tags.maxspeed); }
    var rtInfer=_rpRoadTypeFromTag(tags.raw||tags);
    if(rtInfer){ var rtsel=document.getElementById('rp-roadtype'); if(rtsel) rtsel.value=rtInfer; }
  }
  rpBuildCorridor();
  rpSetStatus('Route ready. Distance/duration from OSRM; length from geometry.' + (tags ? ' OSM tags applied where available.' : ' OSM tags unavailable; fallback assumptions used.'));
}

async function rpPlanRoute(){
  try{
    rpEnsureMap();
    var start=(document.getElementById('rp-start')||{}).value||'';
    var end=(document.getElementById('rp-end')||{}).value||'';
    start=start.trim(); end=end.trim();
    // If fields look like coordinates, use them directly
    var coordRe=/^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/;
    var sm=start.match(coordRe), em=end.match(coordRe);
    var a,b;
    if(sm){ a={lat:+sm[1],lon:+sm[2],display:_rpPointLabel({lat:+sm[1],lng:+sm[2]})}; }
    else {
      if(!start) { rpSetStatus('Enter start place or pick Origin on map.', true); return; }
      rpSetStatus('Searching start place (Nominatim)...');
      a=await _rpGeocode(start);
    }
    if(em){ b={lat:+em[1],lon:+em[2],display:_rpPointLabel({lat:+em[1],lng:+em[2]})}; }
    else {
      if(!end) { rpSetStatus('Enter end place or pick Destination on map.', true); return; }
      rpSetStatus('Searching end place (Nominatim)...');
      b=await _rpGeocode(end);
    }
    // set markers
    if(_rpState.origin && _rpState.origin.marker) try{_rpState.map.removeLayer(_rpState.origin.marker);}catch(e){}
    if(_rpState.destination && _rpState.destination.marker) try{_rpState.map.removeLayer(_rpState.destination.marker);}catch(e){}
    _rpState.origin={lat:a.lat,lng:a.lon,display:a.display||_rpPointLabel(a),marker:_rpMakeMarker({lat:a.lat,lng:a.lon},'origin','#22c55e')};
    _rpState.destination={lat:b.lat,lng:b.lon,display:b.display||_rpPointLabel(b),marker:_rpMakeMarker({lat:b.lat,lng:b.lon},'destination','#ef4444')};
    rpSyncPointFields();
    await rpRouteFromPoints();
  }catch(e){
    console.warn('rpPlanRoute', e);
    rpSetStatus('Route failed: '+(e && e.message ? e.message : e)+'. Public servers may be slow or unavailable.', true);
  }
}
function rpRenderRoute(){
  rpEnsureMap(); if(!_rpState.map || !_rpState.route) return;
  if(_rpState.line){ try{_rpState.map.removeLayer(_rpState.line);}catch(e){} }
  var rt=_rpState.route;
  _rpState.line=L.polyline(rt.latlngs,{color:'#0ea5e9',weight:5,opacity:0.85}).addTo(_rpState.map);
  try{ _rpState.map.fitBounds(_rpState.line.getBounds(),{padding:[20,20]}); }catch(e){}
}

function rpClear(){
  _rpState.route=null; _rpState.corridor=null; _rpState.result=null; _rpState.lastRun=null; _rpState.routeGeometry=null; _rpState.standardRingRoad=false;
  if(_rpState.line && _rpState.map){ try{_rpState.map.removeLayer(_rpState.line);}catch(e){} _rpState.line=null; }
  (_rpState.markers||[]).forEach(function(m){ try{_rpState.map.removeLayer(m);}catch(e){} }); _rpState.markers=[];
  // R1: clear origin/destination/waypoints/measure/draw
  ['origin','destination'].forEach(function(k){ var p=_rpState[k]; if(p && p.marker && _rpState.map){ try{_rpState.map.removeLayer(p.marker);}catch(e){} } _rpState[k]=null; });
  (_rpState.waypoints||[]).forEach(function(w){ if(w.marker && _rpState.map){ try{_rpState.map.removeLayer(w.marker);}catch(e){} } }); _rpState.waypoints=[];
  if(_rpState.measure){
    (_rpState.measure.markers||[]).forEach(function(m){ try{_rpState.map.removeLayer(m);}catch(e){} });
    if(_rpState.measure.line && _rpState.map){ try{_rpState.map.removeLayer(_rpState.measure.line);}catch(e){} }
    _rpState.measure={points:[],markers:[],line:null};
  }
  if(_rpState.draw){
    (_rpState.draw.lines||[]).forEach(function(l){ try{_rpState.map.removeLayer(l);}catch(e){} });
    if(_rpState.draw.current && _rpState.map){ try{_rpState.map.removeLayer(_rpState.draw.current);}catch(e){} }
    _rpState.draw={points:[],markers:[],lines:[],current:null};
  }
  var s=document.getElementById('rp-start'); if(s) s.value='';
  var e=document.getElementById('rp-end'); if(e) e.value='';
  var c=document.getElementById('rp-corridor'); if(c) c.innerHTML='<div class="text-slate-400 text-xs">No route yet.</div>';
  var r=document.getElementById('rp-results'); if(r) r.innerHTML='<div class="text-slate-400 text-xs">No route run yet. Run the engine on a route to see traced results.</div>';
  var t=document.getElementById('rp-trace'); if(t) t.textContent='';
  rpSetStatus('Cleared.');
  try{ rpUpdateStepNav(); }catch(e){}
}
function _rpRoadTypeFromTag(tags){
  if(!tags || !tags.highway) return null;
  var h=String(tags.highway).toLowerCase();
  if(['motorway','trunk','primary','secondary','motorway_link','trunk_link','primary_link','secondary_link'].indexOf(h)>=0) return 'highway';
  if(['tertiary','unclassified','residential','living_street','service'].indexOf(h)>=0) return 'urban';
  return 'rural';
}
function rpUseStandardRingRoad(){
  // Standard Ring Road scenario (traceable constants). No route geometry required.
  var rr = (window.SAE_CONSTANTS && SAE_CONSTANTS.ringRoad && SAE_CONSTANTS.ringRoad.geometry_km_per_direction) ? +SAE_CONSTANTS.ringRoad.geometry_km_per_direction.value : 19.99;
  var lanes = (window.SAE_CONSTANTS && SAE_CONSTANTS.ringRoad && SAE_CONSTANTS.ringRoad.lanes_per_direction) ? +SAE_CONSTANTS.ringRoad.lanes_per_direction.value : 4;
  var speedKmh = 100;
  _rpState.standardRingRoad = true;
  _rpState.route = _rpState.route || { name:'Standard Ring Road scenario', start:{display:'Ring Road (standard)',lat:30.05,lon:31.25}, end:{display:'Ring Road (standard)',lat:30.05,lon:31.25}, waypoints:[], osrmDistanceM: rr*1000, osrmDurationS: (rr/speedKmh)*3600, geomDistanceM: rr*1000, osmTags:null, osrmSteps:[] };
  _rpState.routeGeometry = _rpState.routeGeometry || {latlngs:[[30.05,31.25],[30.06,31.26]], source:'Standard Ring Road scenario (no OSRM geometry)'};
  _rpState.corridor = {
    name:'Standard Ring Road scenario (no custom route)',
    lengthKm:+rr.toFixed(3),
    osrmDistanceKm:+rr.toFixed(3),
    osrmDurationMin:+((rr/speedKmh)*60).toFixed(2),
    lanes:lanes,
    speedKmh:speedKmh,
    roadType:'highway',
    direction:'one-way',
    weather:(((document.getElementById('rp-weather')||{}).value)||'clear'),
    gradePct:0,
    ringNetwork:{used:false},
    assumptions:[
      {field:'lanes', value:lanes, unit:'lanes/dir', status:'from ring constants (assumed default)', source:'SAE_CONSTANTS.ringRoad.lanes_per_direction'},
      {field:'speed_limit', value:speedKmh, unit:'km/h', status:'assumed default (user can edit)', source:'default'},
      {field:'road_type', value:'highway', unit:'', status:'assumed default', source:'default'},
      {field:'direction', value:'one-way', unit:'', status:'default', source:'default'},
      {field:'weather', value:(((document.getElementById('rp-weather')||{}).value)||'clear'), unit:'', status:'user input', source:'user input'},
      {field:'grade', value:0, unit:'%', status:'assumed (no elevation profile)', source:'fallback/default'}
    ],
    source:{geometry:'Standard Ring Road constant length (no custom route)', routing:'not used (standard scenario)', geocoding:'not used (standard scenario)', ringNetwork:'not used'}
  };
  rpRenderCorridor();
  rpSetStatus('Standard Ring Road scenario selected (length/lanes/speed only; engine remains standard Ring Road scenario).');
  try{ rpUpdateStepNav(); }catch(e){}
}

function rpBuildCorridor(){
  var rt=_rpState.route; if(!rt) return;
  var lanes=+((document.getElementById('rp-lanes')||{}).value||2);
  var speedKmh=+((document.getElementById('rp-speed')||{}).value||60);
  if(!isFinite(lanes)||lanes<1) lanes=2; if(!isFinite(speedKmh)||speedKmh<20) speedKmh=60;
  var roadType=((document.getElementById('rp-roadtype')||{}).value)||'urban';
  var direction=((document.getElementById('rp-direction')||{}).value)||'two-way';
  var weather=((document.getElementById('rp-weather')||{}).value)||'clear';
  var lenKm=rt.geomDistanceM/1000;
  var tags = rt.osmTags || null;
  // R3 fix: default road type from OSM highway tag, else infer from OSRM avg speed (assumed), not always urban.
  if(!tags || !tags.highway){
    var inferred = null;
    var osrmAvg = (rt.osrmDurationS>0) ? (rt.osrmDistanceM/1000) / (rt.osrmDurationS/3600) : null; // km/h
    if(osrmAvg!=null && isFinite(osrmAvg)){
      if(osrmAvg >= 80) inferred = 'highway';
      else if(osrmAvg >= 55) inferred = 'rural';
      else inferred = 'urban';
    }
    if(inferred && !((tags && tags.highway))){
      // only set if user hasn't explicitly changed from previous auto? keep simple: set when building corridor and no OSM tag
      var sel=document.getElementById('rp-roadtype');
      if(sel && (sel.dataset.autoSet!=='user')){
        roadType = inferred;
        sel.value = inferred;
        sel.dataset.autoSet = 'auto';
      }
    }
  }
  var lanesSrc = (tags && tags.lanes!=null) ? 'OSM tag (Overpass, best-effort)' : 'fallback/default';
  var lanesStatus = (tags && tags.lanes!=null) ? 'from OSM tag (best-effort; verify)' : 'assumed (user fallback; OSM tag not available)';
  var speedSrc = (tags && tags.maxspeed!=null) ? 'OSM tag (Overpass, best-effort)' : 'fallback/default';
  var speedStatus = (tags && tags.maxspeed!=null) ? 'from OSM tag (best-effort; verify)' : 'assumed (user fallback; OSM tag not available)';
  // G2: if route snapped to Ring network, prefer network edge properties
  var snapA = _rpState.origin && _rpState.origin.snap;
  var snapB = _rpState.destination && _rpState.destination.snap;
  var ringEdge = (snapA && snapA.edge) ? snapA.edge : ((snapB && snapB.edge) ? snapB.edge : null);
  var onRing = !!(snapA && snapB && ringEdge);
  if(onRing){
    if(ringEdge.lanes!=null && isFinite(+ringEdge.lanes)){ lanes = +ringEdge.lanes; lanesSrc='SUMO ring network (ring.json)'; lanesStatus='from ring network (SUMO export)'; var le=document.getElementById('rp-lanes'); if(le) le.value=String(lanes); }
    if(ringEdge.speed_kmh!=null && isFinite(+ringEdge.speed_kmh)){ speedKmh = +ringEdge.speed_kmh; speedSrc='SUMO ring network (ring.json)'; speedStatus='from ring network (SUMO export)'; var se=document.getElementById('rp-speed'); if(se) se.value=String(speedKmh); }
  }
  var osrmAvg = (rt && rt.osrmDurationS>0) ? (rt.osrmDistanceM/1000) / (rt.osrmDurationS/3600) : null;
  var roadTypeSrc = (tags && tags.highway) ? 'derived from OSM highway tag ('+tags.highway+')' : (osrmAvg!=null ? 'derived from OSRM avg speed ('+osrmAvg.toFixed(1)+' km/h, assumed)' : 'assumed (user/default)');
  var roadTypeStatus = (tags && tags.highway) ? 'derived (OSM)' : (osrmAvg!=null ? 'derived (OSRM speed, assumed)' : 'assumed');
  var assumptions=[
    {field:'lanes', value:lanes, unit:'lanes/dir', status:lanesStatus, source:lanesSrc},
    {field:'speed_limit', value:speedKmh, unit:'km/h', status:speedStatus, source:speedSrc},
    {field:'road_type', value:roadType, unit:'', status:roadTypeStatus, source:roadTypeSrc},
    {field:'direction', value:direction, unit:'', status:'user input / default', source:'user input'},
    {field:'weather', value:weather, unit:'', status:'user input', source:'user input'},
    {field:'grade', value:0, unit:'%', status:'assumed (no elevation profile)', source:'fallback/default'}
  ];
  _rpState.corridor={
    name:'Route corridor (OSRM/OSM)',
    lengthKm:+lenKm.toFixed(3),
    osrmDistanceKm:+(rt.osrmDistanceM/1000).toFixed(3),
    osrmDurationMin:+(rt.osrmDurationS/60).toFixed(2),
    lanes:lanes,
    speedKmh:speedKmh,
    roadType:roadType,
    direction:direction,
    weather:weather,
    gradePct:0,
    ringNetwork: onRing ? {used:true, edgeId:(ringEdge&&ringEdge.id)||null, direction:(ringEdge&&ringEdge.direction)||null, kind:(ringEdge&&ringEdge.kind)||null, source:'SUMO ring network (ring.json)'} : {used:false},
    assumptions:assumptions,
    source:{geometry:'OSRM route geometry + haversine length', routing:'OSRM public demo', geocoding:'Nominatim/OpenStreetMap', ringNetwork: onRing?'SUMO ring network export (ring.json)':'not used (OSM/OSRM fallback)'}
  };
  rpRenderCorridor();
  if(_rpTrafficMode()==='auto') rpDeriveTrafficDefaults(); else rpRenderBaselineSummary();
  rpRenderRefs();
  try{ rpUpdateStepNav(); }catch(e){}
}
function rpRenderCorridor(){
  var c=_rpState.corridor, el=document.getElementById('rp-corridor');
  if(!c||!el){ return; }
  var laneA = (c.assumptions&&c.assumptions[0])?c.assumptions[0]:{};
  var spA = (c.assumptions&&c.assumptions[1])?c.assumptions[1]:{};
  var rtA = (c.assumptions&&c.assumptions[2])?c.assumptions[2]:{};
  var dirA = (c.assumptions&&c.assumptions[3])?c.assumptions[3]:{};
  var wA = (c.assumptions&&c.assumptions[4])?c.assumptions[4]:{};
  function badge(a){ return (a.status && String(a.status).indexOf('assumed')>=0) ? '<span class="text-amber-600">(assumed)</span>' : '<span class="text-emerald-700">('+_rpEsc(a.status||'OSM')+')</span>'; }
  function srcLabel(a){ return _rpEsc(a.source||'assumed'); }
  el.innerHTML = ''
    + '<div><span class="text-slate-500">Length (geometry):</span> <b>'+c.lengthKm.toFixed(3)+' km</b> <span class="text-slate-400">(OSRM distance '+c.osrmDistanceKm.toFixed(3)+' km, duration '+c.osrmDurationMin.toFixed(2)+' min)</span></div>'
    + '<div><span class="text-slate-500">Lanes (per direction):</span> <b>'+c.lanes+'</b> '+badge(laneA)+' <span class="text-[10px] text-slate-400">'+srcLabel(laneA)+'</span></div>'
    + '<div><span class="text-slate-500">Speed limit:</span> <b>'+c.speedKmh+' km/h</b> '+badge(spA)+' <span class="text-[10px] text-slate-400">'+srcLabel(spA)+'</span></div>'
    + '<div><span class="text-slate-500">Road type:</span> <b>'+_rpEsc(c.roadType||'urban')+'</b> <span class="text-[10px] text-slate-400">'+srcLabel(rtA)+'</span></div>'
    + '<div><span class="text-slate-500">Direction:</span> <b>'+_rpEsc(c.direction||'two-way')+'</b> <span class="text-[10px] text-slate-400">'+srcLabel(dirA)+'</span></div>'
    + '<div><span class="text-slate-500">Weather:</span> <b>'+_rpEsc(c.weather||'clear')+'</b> <span class="text-[10px] text-slate-400">'+srcLabel(wA)+'</span></div>'
    + '<div><span class="text-slate-500">Grade:</span> <b>'+c.gradePct+' %</b> <span class="text-amber-600">(assumed; no elevation data)</span></div>'
    + ((c.ringNetwork&&c.ringNetwork.used)?('<div><span class="text-slate-500">Ring network:</span> <b>'+_rpEsc(c.ringNetwork.edgeId||'matched')+'</b> <span class="text-emerald-700">(SUMO ring.json, no elevation)</span></div>'):'')
    + '<div class="text-[11px] text-slate-400 mt-1">Source: geometry '+_rpEsc(c.source.geometry)+'; routing '+_rpEsc(c.source.routing)+'; geocoding '+_rpEsc(c.source.geocoding)+'; ring='+_rpEsc((c.source&&c.source.ringNetwork)||'not used')+'.</div>';
}

// ─── G2: Real Ring Road network (SUMO export) ───
function _rpRingNormalize(raw){
  // Accept GeoJSON FeatureCollection or {edges:[...]} / array.
  var feats = [];
  if(!raw) return feats;
  if(raw.type==='FeatureCollection' && Array.isArray(raw.features)){
    feats = raw.features.map(function(f){
      var p=f.properties||{};
      var g=f.geometry||{};
      var coords = [];
      if(g.type==='LineString') coords = g.coordinates||[];
      else if(g.type==='MultiLineString') coords = (g.coordinates&&g.coordinates[0])||[];
      return {
        id: p.id || p.edge_id || p.name || '',
        direction: p.direction || p.dir || '',
        kind: p.kind || p.type || 'mainline',
        lanes: (p.lanes!=null?+p.lanes:null),
        length_m: (p.length_m!=null?+p.length_m:(p.length!=null?+p.length:null)),
        speed_kmh: (p.speed_kmh!=null?+p.speed_kmh:(p.speed!=null?+p.speed:(p.speed_mps!=null?+p.speed_mps*3.6:null))),
        from: p.from || '',
        to: p.to || '',
        curvature: p.curvature,
        coords: coords.map(function(c){ return [c[1],c[0]]; }) // [lat,lng]
      };
    });
  } else {
    var edges = Array.isArray(raw) ? raw : (raw.edges || raw.segments || []);
    feats = edges.map(function(p){
      var coords = p.shape || p.coords || p.geometry || [];
      if(coords.length && typeof coords[0]==='object' && !Array.isArray(coords[0])){
        coords = coords.map(function(pt){ return [pt.lon!=null?pt.lon:pt.x, pt.lat!=null?pt.lat:pt.y]; });
      }
      // coords may be [lat,lng] or [lon,lat]; heuristic: Egypt lat ~30, lon ~31
      var norm = coords.map(function(c){
        if(!Array.isArray(c)||c.length<2) return null;
        var a=+c[0], b=+c[1];
        if(Math.abs(a)<=90 && Math.abs(b)>90) return [a,b];
        if(Math.abs(a)>90 && Math.abs(b)<=90) return [b,a]; // [lon,lat]
        // both plausible: assume [lon,lat] (GeoJSON)
        return [b,a];
      }).filter(Boolean);
      return {
        id: p.id || p.edge_id || '',
        direction: p.direction || p.dir || '',
        kind: p.kind || p.type || 'mainline',
        lanes: (p.lanes!=null?+p.lanes:null),
        length_m: (p.length_m!=null?+p.length_m:(p.length!=null?+p.length:null)),
        speed_kmh: (p.speed_kmh!=null?+p.speed_kmh:(p.speed!=null?+p.speed:(p.speed_mps!=null?+p.speed_mps*3.6:null))),
        from: p.from || '', to: p.to || '', curvature: p.curvature,
        coords: norm
      };
    });
  }
  return feats.filter(function(e){ return e.coords && e.coords.length>=2; });
}
async function rpLoadRingNetwork(){
  if(_rpState.ringNetwork && _rpState.ringNetwork.edges && _rpState.ringNetwork.edges.length){
    rpRenderRingNetwork();
    rpSetStatus('Ring network already loaded ('+_rpState.ringNetwork.edges.length+' edges).');
    return _rpState.ringNetwork;
  }
  rpSetStatus('Loading Ring Road network (static asset)...');
  var urls = ['/assets/data/ring.json', '/assets/data/ring.geojson'];
  var raw=null, used=null;
  for(var i=0;i<urls.length;i++){
    try{
      var resp = await fetch(urls[i], {cache:'no-store'});
      if(!resp.ok) continue;
      raw = await resp.json(); used = urls[i]; break;
    }catch(e){ /* try next */ }
  }
  if(!raw){
    rpSetStatus('Ring network asset not found (assets/data/ring.json). Overpass/OSM fallback remains active.', true);
    return null;
  }
  var edges = _rpRingNormalize(raw);
  _rpState.ringNetwork = { edges: edges, source: used, rawKind: raw.type || (Array.isArray(raw)?'array':'object') };
  rpRenderRingNetwork();
  rpSetStatus('Ring network loaded: '+edges.length+' edges ('+used+'). No elevation/grades.');
  return _rpState.ringNetwork;
}
function rpToggleBrt(){ rpRenderRingNetwork(); }
function rpRenderRingNetwork(){
  rpEnsureMap(); if(!_rpState.map) return;
  var net=_rpState.ringNetwork;
  if(!_rpState.ringLayers) _rpState.ringLayers=[];
  _rpState.ringLayers.forEach(function(l){ try{ _rpState.map.removeLayer(l); }catch(e){} });
  _rpState.ringLayers=[];
  if(!net || !net.edges || !net.edges.length) return;
  var showBrt = !!(document.getElementById('rp-show-brt') && document.getElementById('rp-show-brt').checked);
  net.edges.forEach(function(edge){
    var kind = String(edge.kind||'mainline').toLowerCase();
    if(kind==='brt_lane' && !showBrt) return;
    var color = '#16a34a'; // mainline
    if(kind==='on-ramp' || kind==='on_ramp' || kind==='onramp') color='#2563eb';
    if(kind==='off-ramp' || kind==='off_ramp' || kind==='offramp') color='#ea580c';
    if(kind==='brt_lane') color='#9333ea';
    var line = L.polyline(edge.coords, {color:color, weight: kind==='brt_lane'?3:4, opacity:0.8});
    line.__rpEdge = edge;
    line.on('click', function(ev){
      var e=edge;
      var html = '<div style="font-size:12px;line-height:1.4">'
        +'<b>Edge</b>: '+_rpEsc(e.id||'-')+'<br>'
        +'<b>Direction</b>: '+_rpEsc(e.direction||'-')+'<br>'
        +'<b>Kind</b>: '+_rpEsc(e.kind||'-')+'<br>'
        +'<b>Lanes</b>: '+_rpEsc(e.lanes!=null?e.lanes:'n/a')+'<br>'
        +'<b>Length</b>: '+_rpEsc(e.length_m!=null?(+e.length_m).toFixed(1)+' m':'n/a')+'<br>'
        +'<b>Speed</b>: '+_rpEsc(e.speed_kmh!=null?(+e.speed_kmh).toFixed(1)+' km/h':'n/a')+'<br>'
        +'<b>From/To</b>: '+_rpEsc((e.from||'-')+' → '+(e.to||'-'))+'<br>'
        +'<span style="color:#64748b">Source: SUMO network export (ring.json). No elevation.</span></div>';
      L.popup().setLatLng(ev.latlng).setContent(html).openOn(_rpState.map);
    });
    line.addTo(_rpState.map);
    _rpState.ringLayers.push(line);
  });
}
function _rpSnapToRing(latlng){
  var net=_rpState.ringNetwork;
  if(!net || !net.edges || !net.edges.length || !latlng) return null;
  var best=null, bestD=Infinity, bestEdge=null;
  for(var i=0;i<net.edges.length;i++){
    var e=net.edges[i]; var cs=e.coords;
    for(var j=0;j<cs.length-1;j++){
      var p=_rpClosestPointOnSeg(latlng, {lat:cs[j][0],lng:cs[j][1]}, {lat:cs[j+1][0],lng:cs[j+1][1]});
      var d=_rpHaversineM(latlng.lat,latlng.lng,p.lat,p.lng);
      if(d<bestD){ bestD=d; best=p; bestEdge=e; }
    }
  }
  // threshold 250m
  if(best && bestD<=250) return {lat:best.lat,lng:best.lng, distM:bestD, edge:bestEdge, snapped:true};
  return null;
}
function _rpClosestPointOnSeg(p,a,b){
  // approximate in local meters
  var lat=p.lat*Math.PI/180;
  var kx=111320*Math.cos(lat), ky=110540;
  var ax=a.lng*kx, ay=a.lat*ky, bx=b.lng*kx, by=b.lat*ky, px=p.lng*kx, py=p.lat*ky;
  var dx=bx-ax, dy=by-ay, len2=dx*dx+dy*dy;
  var t=len2?((px-ax)*dx+(py-ay)*dy)/len2:0;
  t=Math.max(0,Math.min(1,t));
  return {lat:a.lat + (b.lat-a.lat)*t, lng:a.lng + (b.lng-a.lng)*t};
}
function rpMaybeSnap(latlng, role){
  var snap=_rpSnapToRing(latlng);
  if(snap){
    rpSetStatus((role==='origin'?'Origin':'Destination')+' snapped to Ring network ('+snap.distM.toFixed(0)+' m, edge '+(snap.edge.id||'-')+').');
    return {lat:snap.lat, lng:snap.lng, snap:snap};
  }
  return {lat:latlng.lat, lng:latlng.lng, snap:null};
}

function rpBuildOsmXmlFromRoute(){
  var rt=_rpState.route, c=_rpState.corridor; if(!rt||!c) return null;
  // Build a minimal OSM XML so we can feed the corridor to the existing OSM import (imports/osm.js).
  var latlngs = (rt && Array.isArray(rt.latlngs) && rt.latlngs.length>=2) ? rt.latlngs
    : (_rpState && _rpState.routeGeometry && Array.isArray(_rpState.routeGeometry.latlngs) && _rpState.routeGeometry.latlngs.length>=2 ? _rpState.routeGeometry.latlngs : null);
  if(!latlngs || latlngs.length < 2) return null;
  // downsample to avoid huge XML
  var maxN=120;
  var step=Math.max(1, Math.floor(latlngs.length/maxN));
  var pts=[]; for(var i=0;i<latlngs.length;i+=step) pts.push(latlngs[i]);
  var last=latlngs[latlngs.length-1];
  var lp=pts[pts.length-1]; if(!lp || lp[0]!==last[0] || lp[1]!==last[1]) pts.push(last);
  var xml='<?xml version="1.0" encoding="UTF-8"?><osm version="0.6" generator="sae-autosim-route-planner">';
  for(var n=0;n<pts.length;n++){
    xml+='<node id="'+(100000+n)+'" lat="'+pts[n][0]+'" lon="'+pts[n][1]+'"/>';
  }
  xml+='<way id="200000"><nd ref="100000"/>';
  for(var n2=1;n2<pts.length;n2++) xml+='<nd ref="'+(100000+n2)+'"/>';
  xml+='<tag k="highway" v="primary"/>';
  xml+='<tag k="name" v="Route corridor (assumed classification)"/>';
  xml+='<tag k="lanes" v="'+String(Math.max(1,Math.round(c.lanes)))+'"/>';
  xml+='<tag k="maxspeed" v="'+String(Math.max(20,Math.round(c.speedKmh)))+'"/>';
  xml+='<tag k="oneway" v="yes"/>';
  xml+='</way></osm>';
  return xml;
}

function _rpHaversineM(lat1,lon1,lat2,lon2){
  var R=6371000, toRad=Math.PI/180;
  var dLat=(lat2-lat1)*toRad, dLon=(lon2-lon1)*toRad;
  var a=Math.sin(dLat/2)*Math.sin(dLat/2)+Math.cos(lat1*toRad)*Math.cos(lat2*toRad)*Math.sin(dLon/2)*Math.sin(dLon/2);
  return 2*R*Math.asin(Math.min(1,Math.sqrt(a)));
}
// override local haversineM use in rpPlanRoute by defining global-like helper
function haversineM(a,b){ return _rpHaversineM(a.lat,a.lng,b.lat,b.lng); }

function rpInitPresets(){
  var sel=document.getElementById('rp-preset'); if(!sel) return;
  sel.innerHTML = RP_PRESETS.map(function(p){ return '<option value="'+_rpEsc(p.id)+'">'+_rpEsc(p.name)+'</option>'; }).join('');
  rpRenderPresetTable();
  rpRenderRefs();
  try{ rpUpdateStepNav(); }catch(e){}
}
function rpSelectedPreset(){
  var id=((document.getElementById('rp-preset')||{}).value)||RP_PRESETS[0].id;
  return RP_PRESETS.find(function(p){return p.id===id;}) || RP_PRESETS[0];
}
function rpSetMpr(v){
  var n = Math.max(0, Math.min(100, +v||0));
  var el=document.getElementById('rp-mpr'); if(el) el.value=String(n);
  var out=document.getElementById('rp-mpr-val'); if(out) out.textContent=n+'%';
  // sync main slider/state if present
  try{ if(typeof setMprValue==='function') setMprValue(n); else { if(typeof mprValue!=='undefined') mprValue=n; var sl=document.getElementById('mpr-slider'); if(sl) sl.value=String(n); } }catch(e){}
  try{ window._rpChosenMpr = n; }catch(e){}
  try{ rpUpdateStepNav(); }catch(e){}
}
function rpGetChosenMpr(){
  var el=document.getElementById('rp-mpr');
  if(el && el.value!=='') { var n=+el.value; if(isFinite(n)) return Math.max(0,Math.min(100,n)); }
  if(typeof window!=='undefined' && isFinite(+window._rpChosenMpr)) return +window._rpChosenMpr;
  return null;
}
function _rpPresetSum(p){ return (+p.l1||0)+(+p.l2||0)+(+p.l3||0)+(+p.l4||0)+(+p.l5||0); }
function rpRenderPresetTable(){
  var body=document.getElementById('rp-preset-body'); if(!body) return;
  body.innerHTML = RP_PRESETS.map(function(p, idx){
    var sum=_rpPresetSum(p);
    var ok=Math.abs(sum-100) < 0.01;
    function n(k){ return '<input data-rp-idx="'+idx+'" data-rp-k="'+k+'" type="number" step="1" min="0" max="100" value="'+p[k]+'" class="w-14 border border-slate-200 rounded px-1 py-0.5 text-xs">'; }
    return '<tr class="border-b border-slate-100">'
      +'<td class="py-1">'+n('mpr')+'</td>'
      +'<td>'+n('l1')+'</td><td>'+n('l2')+'</td><td>'+n('l3')+'</td><td>'+n('l4')+'</td><td>'+n('l5')+'</td>'
      +'<td class="text-[10px] '+(ok?'text-emerald-700':'text-amber-700')+'">sum '+sum.toFixed(1)+'% '+(ok?'✓':'(not 100)')+' <button type="button" data-rp-fix="'+idx+'" class="ml-1 underline">Auto-adjust</button></td>'
      +'</tr>';
  }).join('');
  var sumEl=document.getElementById('rp-preset-sum');
  if(sumEl){
    var bad = RP_PRESETS.filter(function(p){ return Math.abs(_rpPresetSum(p)-100)>=0.01; }).length;
    sumEl.innerHTML = bad?('<span class="text-amber-700">'+bad+' preset(s) have split sum != 100%. Use Auto-adjust.</span>'):'<span class="text-emerald-700">All preset splits sum to 100%.</span>';
  }
  body.querySelectorAll('input[data-rp-idx]').forEach(function(inp){
    inp.addEventListener('change', function(){
      var i=+inp.getAttribute('data-rp-idx'); var k=inp.getAttribute('data-rp-k');
      if(!RP_PRESETS[i]) return;
      var v=+inp.value; if(!isFinite(v)) return;
      if(k==='mpr'){ v=Math.max(0,Math.min(100,v)); RP_PRESETS[i].mpr=v; RP_PRESETS[i].name='P'+v+' (MPR '+v+'%)'; RP_PRESETS[i].id='p'+v+'_'+i; }
      else { v=Math.max(0,Math.min(100,v)); RP_PRESETS[i][k]=v; }
      RP_PRESETS[i].note='assumed scenario input (edited)';
      rpInitPresets();
      var sel=document.getElementById('rp-preset'); if(sel) sel.value=RP_PRESETS[i].id;
    });
  });
  body.querySelectorAll('button[data-rp-fix]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var i=+btn.getAttribute('data-rp-fix'); if(!RP_PRESETS[i]) return;
      var p=RP_PRESETS[i]; var sum=_rpPresetSum(p);
      if(sum>0){ ['l1','l2','l3','l4','l5'].forEach(function(kk){ p[kk]= +(p[kk]/sum*100).toFixed(2); }); }
      else { p.l1=20;p.l2=20;p.l3=20;p.l4=20;p.l5=20; }
      p.note='assumed scenario input (auto-adjusted)';
      rpInitPresets();
      var sel=document.getElementById('rp-preset'); if(sel) sel.value=p.id;
    });
  });
}
function rpResetPresets(){
  RP_PRESETS = JSON.parse(JSON.stringify(RP_PRESETS_DEFAULT));
  rpInitPresets();
  rpSetStatus('Presets reset to defaults (assumed scenario inputs).');
}
function rpQuickApplyMpr(mpr){
  mpr = Math.max(0, Math.min(100, +mpr||0));
  // find closest preset by mpr
  var best=RP_PRESETS[0], bestD=Infinity;
  RP_PRESETS.forEach(function(p){ var d=Math.abs((+p.mpr)-mpr); if(d<bestD){bestD=d; best=p;} });
  var sel=document.getElementById('rp-preset'); if(sel) sel.value=best.id;
  rpApplyPreset(best.id);
  try{ rpSetMpr(mpr); }catch(e){}
}
function rpApplyPreset(id){
  var p=RP_PRESETS.find(function(x){return x.id===id;}) || RP_PRESETS[0];
  // apply to main model MPR/mix so the same engine/config is used
  try{ if(typeof setMprValue==='function') setMprValue(p.mpr); else { mprValue=p.mpr; var sl=document.getElementById('mpr-slider'); if(sl) sl.value=String(p.mpr); } }catch(e){}
  try{ var rps=document.getElementById('rp-mpr'); if(rps) rps.value=String(p.mpr); var rpo=document.getElementById('rp-mpr-val'); if(rpo) rpo.textContent=(+p.mpr)+'%'; }catch(e){}
  try{
    saeMix={l1:+p.l1,l2:+p.l2,l3:+p.l3,l4:+p.l4,l5:+p.l5};
    ['l1','l2','l3','l4','l5'].forEach(function(k){ var el=document.getElementById('mix-'+k); if(el) el.value=String(saeMix[k]); });
    if(typeof updateSaeMixTotal==='function') updateSaeMixTotal();
    if(typeof renderAVList==='function') renderAVList(mprValue);
  }catch(e){}
  rpSetStatus('Preset applied: '+p.name+' (assumed scenario input). MPR='+p.mpr+'% exact.');
  try{ rpUpdateStepNav(); }catch(e){}
}
function rpExportPresets(){
  var payload={schema:'sae.route-presets.v1', exportedAt:new Date().toISOString(), note:'Assumed scenario inputs. Editable. No rounding.', presets:RP_PRESETS};
  var blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
  var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='sae_route_presets_assumed.json'; a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); }, 1000);
}
function rpImportPresets(ev){
  var file=ev && ev.target && ev.target.files && ev.target.files[0];
  if(!file) return;
  var reader=new FileReader();
  reader.onload=function(){
    try{
      var obj=JSON.parse(String(reader.result||''));
      var arr=Array.isArray(obj) ? obj : obj.presets;
      if(!Array.isArray(arr) || !arr.length) throw new Error('No presets array found.');
      var cleaned=arr.map(function(p,i){
        var m=+p.mpr; if(!isFinite(m)||m<0||m>100) throw new Error('Preset '+(i+1)+': mpr must be 0-100');
        var l1=+p.l1,l2=+p.l2,l3=+p.l3,l4=+p.l4,l5=+p.l5;
        var sum=l1+l2+l3+l4+l5; if(!isFinite(sum)||sum<=0) throw new Error('Preset '+(i+1)+': SAE split sum must be > 0');
        // keep exact values; normalize to 100 for safety
        l1=l1/sum*100; l2=l2/sum*100; l3=l3/sum*100; l4=l4/sum*100; l5=l5/sum*100;
        return {id:String(p.id||('p'+m+'_'+i)), name:String(p.name||('MPR '+m+'%')), mpr:m, l1:+l1.toFixed(2),l2:+l2.toFixed(2),l3:+l3.toFixed(2),l4:+l4.toFixed(2),l5:+l5.toFixed(2), note:String(p.note||'assumed scenario input (imported)')};
      });
      RP_PRESETS=cleaned;
      rpInitPresets();
      rpSetStatus('Imported '+cleaned.length+' presets (assumed scenario inputs).');
    }catch(e){ rpSetStatus('Preset import failed: '+(e&&e.message?e.message:e), true); }
  };
  reader.readAsText(file);
  ev.target.value='';
}

function _rpGetEngineNetworkFromRoute(){
  var xml=rpBuildOsmXmlFromRoute();
  if(!xml) return null;
  // Feed the corridor to the existing OSM import (imports/osm.js)
  var osm = window.SAE_OSM;
  if(osm && typeof osm.parseOSM==='function'){
    return osm.parseOSM(xml, { maxWays: 20 });
  }
  return null;
}
function _rpRunEngineOnCorridor(){
  var c=_rpState.corridor; var rt=_rpState.route;
  if(!c||!rt) throw new Error('No route/corridor. Build a route first.');
  var preset=rpSelectedPreset();
  // S2: main AV share selector (step-based). Run/export use chosen share; preset provides L1-L5 mix.
  var chosen = (typeof rpGetChosenMpr==='function') ? rpGetChosenMpr() : null;
  var mpr = (chosen!=null && isFinite(+chosen)) ? +chosen : +preset.mpr;
  if(!isFinite(mpr)) mpr = (typeof mprValue!=='undefined')?+mprValue:0;
  mpr = Math.max(0, Math.min(100, mpr));
  var mix={l1:+preset.l1,l2:+preset.l2,l3:+preset.l3,l4:+preset.l4,l5:+preset.l5};
  // apply preset to global state so UI/engine agree
  try{ if(typeof setMprValue==='function') setMprValue(mpr); else { if(typeof mprValue!=='undefined') mprValue=mpr; } }catch(e){}
  try{
    if(typeof saeMix!=='undefined'){ saeMix.l1=mix.l1; saeMix.l2=mix.l2; saeMix.l3=mix.l3; saeMix.l4=mix.l4; saeMix.l5=mix.l5; }
    ['l1','l2','l3','l4','l5'].forEach(function(k){ var el=document.getElementById('mix-'+k); if(el) el.value=String(mix[k]); });
    if(typeof updateSaeMixTotal==='function') updateSaeMixTotal();
    if(typeof renderAVList==='function') renderAVList(mpr);
  }catch(e){}

  var net=_rpGetEngineNetworkFromRoute();
  var usedOsmImport=!!(net && net.edges && net.edges.length);
  if(!usedOsmImport){
    var pts = (rt && Array.isArray(rt.latlngs) && rt.latlngs.length>=2) ? rt.latlngs
      : (_rpState && _rpState.routeGeometry && Array.isArray(_rpState.routeGeometry.latlngs) && _rpState.routeGeometry.latlngs.length>=2 ? _rpState.routeGeometry.latlngs
      : [[30.05,31.25],[30.06,31.26]]);
    var distM = (rt && isFinite(+rt.geomDistanceM) && +rt.geomDistanceM>0) ? +rt.geomDistanceM
      : (c && isFinite(+c.lengthKm) && +c.lengthKm>0 ? +c.lengthKm*1000 : 1000);
    net={nodes:[{id:'n0',lat:pts[0][0],lng:pts[0][1],type:'intersection'},{id:'n1',lat:pts[pts.length-1][0],lng:pts[pts.length-1][1],type:'intersection'}],
         edges:[{id:'e0',from:'n0',to:'n1',length:Math.max(50,distM),lanes:Math.max(1,Math.round((c&&c.lanes)||2)),speed:Math.max(5,(((c&&c.speedKmh)||60)/3.6)),name:'Route corridor (fallback, assumed)'}]};
  }

  // Run real engine via SAE_EngineRuns (same engine as Part A). Use preset MPR+mix.
  var seed = (window.SAE_CONSTANTS && SAE_CONSTANTS.engineRuns && SAE_CONSTANTS.engineRuns.baseSeed) ? +SAE_CONSTANTS.engineRuns.baseSeed.value : 20260824;
  var prevMix = (typeof getSaeMix==='function') ? getSaeMix() : null;
  var run = null;
  try {
    if(typeof SAE_MIX !== 'undefined' && SAE_MIX){ SAE_MIX.L1=mix.l1; SAE_MIX.L2=mix.l2; SAE_MIX.L3=mix.l3; SAE_MIX.L4=mix.l4; SAE_MIX.L5=mix.l5; }
  } catch(e){}
  try {
    if (window.SAE_EngineRuns && typeof window.SAE_EngineRuns.run === 'function') {
      run = window.SAE_EngineRuns.run(mpr, seed, { force: true, mix: {L1:mix.l1,L2:mix.l2,L3:mix.l3,L4:mix.l4,L5:mix.l5}, weather: c.weather || null });
    }
  } catch(e) {
    console.warn('SAE_EngineRuns.run failed', e);
  }
  // restore global mix
  try {
    if(prevMix && typeof SAE_MIX !== 'undefined' && SAE_MIX){ SAE_MIX.L1=prevMix.L1; SAE_MIX.L2=prevMix.L2; SAE_MIX.L3=prevMix.L3; SAE_MIX.L4=prevMix.L4; SAE_MIX.L5=prevMix.L5; }
  } catch(e){}
  // Fallback to cached/step engine run so speed/flow/vehicles are not n/a
  if(!run){
    try{ if(window.SAE_EngineRuns && typeof window.SAE_EngineRuns.get==='function') run = window.SAE_EngineRuns.get(mpr, seed, {L1:mix.l1,L2:mix.l2,L3:mix.l3,L4:mix.l4,L5:mix.l5}, c.weather||null) || window.SAE_EngineRuns.get(mpr, seed) || window.SAE_EngineRuns.get((typeof engineStep==='function')?engineStep(mpr):mpr); }catch(e){}
  }

  // Route-shape metrics from corridor geometry (traceable)
  var cap = (typeof capacityFor==='function') ? capacityFor(mpr) : {C:null};
  var em = (typeof emissionsIndex==='function') ? emissionsIndex(mpr, c.gradePct) : null;
  var avgSpeed = run && run.speed ? run.speed.mean : null;
  var flow = run && run.flow ? run.flow.mean : null;
  var density = (flow!=null && avgSpeed>5) ? (flow/avgSpeed) : null; // veh/km per lane (approx)
  // H2: use real SAE_EngineRuns field names (speed/flow are numbers; vehicles count; safety.rearEndPerHour).
  var avgSpeedVal = (run && isFinite(+run.speed)) ? +run.speed : (run && run.speed && isFinite(+run.speed.mean) ? +run.speed.mean : ((run && run.summary && isFinite(+run.summary.speedKmhMean)) ? +run.summary.speedKmhMean : null));
  var flowVal = (run && isFinite(+run.flow)) ? +run.flow : (run && run.flow && isFinite(+run.flow.mean) ? +run.flow.mean : ((run && run.summary && isFinite(+run.summary.flowVehPerHourLaneMean)) ? +run.summary.flowVehPerHourLaneMean : null));
  var vehCount = (run && isFinite(+run.vehicles)) ? +run.vehicles : (run && isFinite(+run.vehicleCount) ? +run.vehicleCount : (run && run.diagnostics && isFinite(+run.diagnostics.meanVehicleCount) ? +run.diagnostics.meanVehicleCount : null));
  var rearEndRate = (run && run.safety && isFinite(+run.safety.rearEndPerHour)) ? +run.safety.rearEndPerHour : null;
  var laneChangeRate = (run && run.safety && isFinite(+run.safety.laneChangePerHour)) ? +run.safety.laneChangePerHour : null;
  var conflictRate = rearEndRate != null ? rearEndRate : ((run && run.safety && isFinite(+run.safety.conflictRatePerHour)) ? +run.safety.conflictRatePerHour : ((run && run.summary && isFinite(+run.summary.conflictsPerHourMean)) ? +run.summary.conflictsPerHourMean : null));
  var ttcMin = (run && run.safety && isFinite(+run.safety.ttcMin)) ? +run.safety.ttcMin : null;
  var missingReason = !run ? 'Engine unavailable (SAE_EngineRuns not loaded)' : null;
  var traffic = (typeof _rpTrafficData==='function') ? _rpTrafficData() : null;
  var engineMpr = run ? run.mpr : mpr;
  var result = {
    runId: run ? run.runId : ('route-seed'+seed+'-mpr'+mpr),
    seed: seed,
    mpr: mpr,
    requestedMpr: mpr,
    engineMpr: engineMpr,
    mixSource: ((+preset.mpr===+mpr) ? ('preset:' + preset.id) : ('custom AV share ' + mpr + '% (AV selector)')),
    preset:{id:preset.id,name:((+preset.mpr===+mpr)?preset.name:('Custom (MPR '+mpr+'%)')),mix:mix,note:preset.note,selectedPreset:preset.name},
    corridor:c,
    inputs:{ roadType:c.roadType, direction:c.direction, weather:c.weather, lanes:c.lanes, speedKmh:c.speedKmh, sourceLabels:{roadType:(c.assumptions[2]||{}).source, direction:(c.assumptions[3]||{}).source, weather:(c.assumptions[4]||{}).source, lanes:(c.assumptions[0]||{}).source, speed:(c.assumptions[1]||{}).source} },
    traffic: traffic,
    usedOsmImport:usedOsmImport,
    engine:{
      source: run ? 'SAE_EngineRuns (fullIntegration IDM engine)' : missingReason,
      steps: run ? (run.meta ? (run.meta.warmupSteps+run.meta.measureSteps) : null) : null,
      dt: run && run.meta ? run.meta.dt : null,
      weather:(c && c.weather) ? c.weather : ((typeof currentWeatherCondition!=='undefined'?currentWeatherCondition:'clear')),
      weatherSource:(c && c.weather) ? 'route input (user)' : 'global setting',
      weatherNote:'recorded as input; engine uses standard Ring Road scenario (no weather physics model)',
      routeShape:'Engine run is the standard Ring Road scenario. The route supplies length, lanes and speed limit only.'
    },
    results:{
      avgSpeedKmh: avgSpeedVal,
      vehicleCount: vehCount,
      flowVehH: flowVal,
      densityVehKm: density,
      capacityVehHPerLane: cap && isFinite(+cap.C)?+cap.C:null,
      emissionsIndex: em,
      conflictRatePerHour: conflictRate,
      rearEndPerHour: rearEndRate,
      laneChangePerHour: laneChangeRate,
      ttcMinS: ttcMin
    },
    engineRun: run ? { runId: run.runId, seed: run.seed, mpr: run.mpr, safety: run.safety, speed: run.speed, flow: run.flow, diagnostics: run.diagnostics } : null,
    missingReason: missingReason
  };
  _rpState.result = result;
  return result;
}

function _rpRunIndicator(on, text){
  var ind=document.getElementById('rp-run-indicator');
  var prog=document.getElementById('rp-run-progress');
  var txt=document.getElementById('rp-run-indicator-text');
  if(ind){ ind.classList.toggle('hidden', !on); ind.classList.toggle('inline-flex', !!on); }
  if(prog){ prog.classList.toggle('hidden', !on); }
  if(txt && text) txt.textContent = text;
}
function rpRunEngine(){
  try{
    rpBuildCorridor();
    var st=document.getElementById('rp-run-status'); if(st) st.textContent='Running...';
    _rpRunIndicator(true, 'Running engine (single fixed seed, 81 s window)...');
    // small timeout to let UI update
    setTimeout(function(){
      try{
        var run=_rpRunEngineOnCorridor();
        _rpState.lastRun = run;
        rpRenderResults(run);
        rpRenderTrace(run);
        rpRenderRefs(run);
        var vc = (run && run.results && run.results.vehicleCount!=null && isFinite(+run.results.vehicleCount)) ? (' Vehicles: '+(+run.results.vehicleCount).toFixed(1)+'.') : '';
        var mixStr=[run.preset.mix.l1,run.preset.mix.l2,run.preset.mix.l3,run.preset.mix.l4,run.preset.mix.l5].map(function(x){return (+x).toFixed(2);}).join('/');
        var st2=document.getElementById('rp-run-status'); if(st2) st2.textContent='Done. runId='+run.runId+' mix(L1-L5)='+mixStr+'% avShare='+run.mpr+'% mixSource='+(run.mixSource||'') + vc + (run.missingReason ? ' ('+run.missingReason+')' : '');
        rpSetStatus('Engine run complete (deterministic).');
        try{ rpRenderReportPage(); }catch(e){}
        try{ rpUpdateStepNav(); }catch(e){}
        _rpRunIndicator(false);
      }catch(e){
        _rpRunIndicator(false);
        var st3=document.getElementById('rp-run-status'); if(st3) st3.textContent='';
        rpSetStatus('Engine run failed: '+(e&&e.message?e.message:e), true);
        _rpStepMsg('Engine run failed: '+(e&&e.message?e.message:e), true);
      }
    }, 30);
  }catch(e){ _rpRunIndicator(false); rpSetStatus('Engine run failed: '+(e&&e.message?e.message:e), true); _rpStepMsg('Engine run failed: '+(e&&e.message?e.message:e), true); }
}
function rpRenderResults(run){
  var el=document.getElementById('rp-results'); if(!el||!run) return;
  var r=run.results;
  function fmt(v, d, reason){ return (v==null||!isFinite(+v)) ? ('missing: '+(reason||'not available from engine run')) : (+v).toFixed(d==null?2:d); }
  function fmtN(v,d,reason){ return (v==null||!isFinite(+v)) ? ('missing: '+(reason||'not available')) : String((+v).toFixed(d==null?0:d)); }
  var reason = run.missingReason || 'engine value missing';
  el.innerHTML = '<div class="grid grid-cols-2 gap-2">'
    +'<div class="p-2 bg-slate-50 rounded border"><div class="text-slate-500 text-xs">Run / seed</div><div class="font-mono">'+_rpEsc(run.runId)+'</div></div>'
    +'<div class="p-2 bg-slate-50 rounded border"><div class="text-slate-500 text-xs">MPR (selected)</div><div class="font-mono">'+run.mpr+'%'+((run.engineMpr!=null && +run.engineMpr!==+run.mpr)?' <span class="text-amber-700 text-[10px]">(engine run MPR '+run.engineMpr+'%, 10% step)</span>':'')+'</div></div>'
    +'<div class="p-2 bg-slate-50 rounded border"><div class="text-slate-500 text-xs">Avg speed (engine)</div><div class="font-mono">'+fmt(r.avgSpeedKmh,2,reason)+' km/h</div></div>'
    +'<div class="p-2 bg-slate-50 rounded border"><div class="text-slate-500 text-xs">Flow (engine)</div><div class="font-mono">'+fmt(r.flowVehH,1,reason)+' veh/h</div></div>'
    +'<div class="p-2 bg-slate-50 rounded border"><div class="text-slate-500 text-xs">Vehicles (engine)</div><div class="font-mono">'+_rpEsc(fmtN(r.vehicleCount,1,reason))+'</div><div class="text-[10px] text-amber-700 mt-1">Short engine window, not a rate estimate</div></div>'
    +'<div class="p-2 bg-slate-50 rounded border"><div class="text-slate-500 text-xs">Capacity (headway model, A1)</div><div class="font-mono">'+fmt(r.capacityVehHPerLane,0,'capacity model unavailable')+' veh/h/lane</div></div>'
    +'<div class="p-2 bg-slate-50 rounded border"><div class="text-slate-500 text-xs">Rear-end conflict rate (engine)</div><div class="font-mono">'+fmt(r.rearEndPerHour!=null?r.rearEndPerHour:r.conflictRatePerHour,1,reason)+' /h</div><div class="text-[10px] text-amber-700 mt-1">Short engine window, not a rate estimate</div></div>'
    +'<div class="p-2 bg-slate-50 rounded border"><div class="text-slate-500 text-xs">Min TTC (engine)</div><div class="font-mono">'+fmt(r.ttcMinS,2,reason)+' s</div></div>'
    +'<div class="p-2 bg-slate-50 rounded border"><div class="text-slate-500 text-xs">Emissions index (assumed model)</div><div class="font-mono">'+fmt(r.emissionsIndex,3,'model unavailable')+'</div></div>'
    +'<div class="p-2 bg-slate-50 rounded border"><div class="text-slate-500 text-xs">Corridor length (geometry)</div><div class="font-mono">'+fmt(run.corridor.lengthKm,3,'geometry missing')+' km</div></div>'
    +'</div>'
    +'<div class="text-[11px] text-amber-700 bg-amber-50 border border-amber-200 rounded p-2 mt-2"><b>Simulation limit (explicit):</b> Engine run is the standard Ring Road scenario. The route supplies length, lanes and speed limit only.</div>'
    +'<div class="text-[11px] text-slate-400 mt-2">Source: SAE_EngineRuns (IDM engine) for speed/flow/count/conflicts; headway formula for capacity; emissionsIndex() for emissions index (assumed). OSM import used: '+(run.usedOsmImport?'yes':'no (fallback)')+'.</div>'
    +'<div class="text-[11px] text-slate-500 mt-2">Vehicle mix used: L1-L5 = '+[run.preset.mix.l1,run.preset.mix.l2,run.preset.mix.l3,run.preset.mix.l4,run.preset.mix.l5].map(function(x){return (+x).toFixed(2)+'%';}).join(' / ')+' (selected AV share '+run.mpr+'%, '+(run.mixSource||'')+'. Run ID: '+_rpEsc(run.runId)+'.</div>';
}
function rpRenderTrace(run){
  var el=document.getElementById('rp-trace'); if(!el||!run) return;
  var c=run.corridor, r=run.results;
  var lines=[];
  function vOrReason(v, d, reason){ return (v==null||!isFinite(+v)) ? ('MISSING ('+(reason||'not available from engine run')+')') : (+v).toFixed(d==null?4:d); }
  lines.push('TRACE (produced from the real run values)');
  lines.push('runId = '+run.runId+' | seed='+run.seed+' | mpr='+run.mpr+'% (exact)');
  lines.push('preset = '+run.preset.name+' | mix L1-L5='+[run.preset.mix.l1,run.preset.mix.l2,run.preset.mix.l3,run.preset.mix.l4,run.preset.mix.l5].map(function(x){return (+x).toFixed(2);}).join('/')+' (assumed scenario input)');
  lines.push('av_share_selector = '+run.mpr+'% (main step selector, exact)');
  lines.push('corridor.length_km = geometry = '+c.lengthKm.toFixed(3)+' km (OSRM distance '+c.osrmDistanceKm.toFixed(3)+' km, OSRM duration '+c.osrmDurationMin.toFixed(2)+' min)');
  lines.push('corridor.lanes = '+c.lanes+' lanes/dir ('+((c.assumptions&&c.assumptions[0]&&c.assumptions[0].status)||'assumed')+')');
  lines.push('corridor.speed_limit = '+c.speedKmh+' km/h ('+((c.assumptions&&c.assumptions[1]&&c.assumptions[1].status)||'assumed')+')');
  lines.push('corridor.roadType = '+_rpEsc(c.roadType||'urban')+' ['+((c.assumptions&&c.assumptions[2]&&c.assumptions[2].source)||'assumed')+']');
  lines.push('corridor.direction = '+_rpEsc(c.direction||'two-way')+' ['+((c.assumptions&&c.assumptions[3]&&c.assumptions[3].source)||'user input')+']');
  lines.push('corridor.weather = '+_rpEsc(c.weather||'clear')+' ['+((c.assumptions&&c.assumptions[4]&&c.assumptions[4].source)||'user input')+'] (recorded as input; engine uses standard Ring Road scenario, no weather model)');
  lines.push('corridor.grade = '+c.gradePct+' % (assumed)');
  lines.push('SIMULATION LIMIT: Engine run is the standard Ring Road scenario. The route supplies length, lanes and speed limit only.');
  lines.push('engine.source = '+(run.engine && run.engine.source ? run.engine.source : 'unknown'));
  lines.push('engine.steps = '+(run.engine && run.engine.steps!=null ? run.engine.steps : 'MISSING (engine run did not report steps)'));
  lines.push('engine.dt_s = '+(run.engine && run.engine.dt!=null ? run.engine.dt : 'MISSING (engine run did not report dt)'));
  lines.push('engine.weather = '+((run.engine && run.engine.weather) || (c.weather||'unknown'))+' (input recorded; engine scenario unchanged)');
  lines.push('osm_import_used = '+(run.usedOsmImport?'yes (parseOSM on route XML)':'no (synthetic fallback network)'));
  lines.push('result.avgSpeedKmh = '+vOrReason(r.avgSpeedKmh,4,run.missingReason)+' (engine KPI)');
  lines.push('result.flowVehH = '+vOrReason(r.flowVehH,4,run.missingReason)+' (engine detector stats)');
  lines.push('result.vehicleCount = '+vOrReason(r.vehicleCount,2,run.missingReason)+' (engine)');
  lines.push('result.rearEndPerHour = '+vOrReason(r.rearEndPerHour!=null?r.rearEndPerHour:r.conflictRatePerHour,4,run.missingReason)+' (engine safety, same field as Ring Road PDF)');
  lines.push('result.laneChangePerHour = '+vOrReason(r.laneChangePerHour,4,run.missingReason)+' (engine safety)');
  lines.push('result.ttcMinS = '+vOrReason(r.ttcMinS,4,run.missingReason)+' (engine safety)');
  lines.push('result.capacityVehHPerLane = '+vOrReason(r.capacityVehHPerLane,4,'capacity model unavailable')+' (headway model, A1; traceable)');
  lines.push('result.emissionsIndex = '+vOrReason(r.emissionsIndex,6,'emissions model unavailable')+' (emissionsIndex() assumed model)');
  lines.push('NOTE: no emission-factor formula is printed unless used by emissionsIndex(). Values marked assumed have no field measurement.');
  el.textContent = lines.join('\n');
}


function _rpTrafficMode(){
  var el=document.querySelector('input[name="rp-traffic-mode"]:checked');
  return el ? el.value : 'auto';
}
function rpTrafficModeChanged(){
  var mode=_rpTrafficMode();
  var ids=['rp-density','rp-volume','rp-avg-speed','rp-travel-time','rp-accident','rp-co2','rp-fuel'];
  ids.forEach(function(id){ var el=document.getElementById(id); if(el){ el.readOnly = (mode==='auto'); el.classList.toggle('bg-slate-50', mode==='auto'); } });
  var src=document.getElementById('rp-traffic-source');
  if(src) src.textContent = mode==='manual' ? 'Source: user input (manual). Values will be exported as user input.' : 'Source: assumed (derived from road type/lanes/speed) — not measured.';
  if(mode==='auto') rpDeriveTrafficDefaults();
  else rpRenderBaselineSummary();
}
function rpDeriveTrafficDefaults(){
  var mode=_rpTrafficMode();
  var c=_rpState.corridor || {};
  var roadType=(c.roadType)||((document.getElementById('rp-roadtype')||{}).value)||'urban';
  var lanes = isFinite(+c.lanes) ? +c.lanes : (+((document.getElementById('rp-lanes')||{}).value)||2);
  var speed = isFinite(+c.speedKmh) ? +c.speedKmh : (+((document.getElementById('rp-speed')||{}).value)||60);
  var lenKm = (c && isFinite(+c.lengthKm)) ? +c.lengthKm : null;
  // Assumed defaults (no local measurement). Clearly labeled.
  var densityByRoad = { highway:18, urban:25, rural:12 }; // assumed veh/km/lane
  var accByRoad = { highway:0.20, urban:0.60, rural:0.40 }; // assumed per million veh-km (placeholder, no local data)
  var co2ByRoad = { highway:170, urban:220, rural:180 }; // assumed g/km (placeholder)
  var fuelByRoad = { highway:7.2, urban:9.5, rural:7.8 }; // assumed L/100km (placeholder)
  var density = densityByRoad[roadType] != null ? densityByRoad[roadType] : 20;
  var avgSpeed = Math.max(5, speed * 0.85); // assumed derived factor
  var volume = Math.round(density * avgSpeed * Math.max(1,lanes)); // derived q=k*v*lanes (approx)
  var travelTime = (lenKm!=null && avgSpeed>0) ? (lenKm/avgSpeed*60) : null;
  var accident = accByRoad[roadType] != null ? accByRoad[roadType] : 0.3;
  var co2 = co2ByRoad[roadType] != null ? co2ByRoad[roadType] : 190;
  var fuel = fuelByRoad[roadType] != null ? fuelByRoad[roadType] : 8.0;
  var setV = function(id,v){ var el=document.getElementById(id); if(!el) return; if(mode==='manual') return; el.value = (v==null||!isFinite(+v)) ? '' : (Math.round(+v*100)/100); };
  setV('rp-density', density);
  setV('rp-volume', volume);
  setV('rp-avg-speed', avgSpeed);
  setV('rp-travel-time', travelTime);
  setV('rp-accident', accident);
  setV('rp-co2', co2);
  setV('rp-fuel', fuel);
  rpRenderBaselineSummary();
}
function _rpTrafficData(){
  var mode=_rpTrafficMode();
  function g(id){ var el=document.getElementById(id); var v=el?parseFloat(el.value):NaN; return isFinite(v)?v:null; }
  return {
    mode: mode,
    source: mode==='manual' ? 'user input' : 'assumed (derived/default; not measured)',
    densityVehKmLane: g('rp-density'),
    peakHourVolumeVehH: g('rp-volume'),
    avgSpeedKmh: g('rp-avg-speed'),
    travelTimeMin: g('rp-travel-time'),
    accidentRatePerMillionKm: g('rp-accident'),
    co2gPerKm: g('rp-co2'),
    fuelLPer100km: g('rp-fuel')
  };
}
function rpRenderBaselineSummary(){
  var t=_rpTrafficData();
  var el=document.getElementById('rp-baseline-summary');
  if(!el) return;
  function f(v,u){ return (v==null||!isFinite(+v)) ? 'missing' : ((+v).toFixed(2)+' '+u); }
  el.innerHTML = '<b>Baseline Summary (0% AV)</b> <span class="text-slate-400">['+_rpEsc(t.source)+']</span><br>'
    + 'Travel time: <b>'+f(t.travelTimeMin,'min')+'</b> · '
    + 'Speed: <b>'+f(t.avgSpeedKmh,'km/h')+'</b> · '
    + 'Accident rate: <b>'+f(t.accidentRatePerMillionKm,'/million km')+'</b> · '
    + 'CO2: <b>'+f(t.co2gPerKm,'g/km')+'</b> · '
    + 'Fuel: <b>'+f(t.fuelLPer100km,'L/100km')+'</b>';
}

function rpRenderRefs(run){
  var body=document.getElementById('rp-refs-body'); if(!body) return;
  var c = run && run.corridor ? run.corridor : (_rpState.corridor||null);
  var laneA = c && c.assumptions && c.assumptions[0] ? c.assumptions[0] : null;
  var spA = c && c.assumptions && c.assumptions[1] ? c.assumptions[1] : null;
  var rtA = c && c.assumptions && c.assumptions[2] ? c.assumptions[2] : null;
  var dirA = c && c.assumptions && c.assumptions[3] ? c.assumptions[3] : null;
  var wA = c && c.assumptions && c.assumptions[4] ? c.assumptions[4] : null;
  var rows=[
    {value:'Route geometry / length', source:'OSRM route geometry + haversine (computed)', status:'computed'},
    {value:'Route distance/duration', source:'OSRM public demo response', status:'external (OSRM)'},
    {value:'Geocoding', source:'Nominatim / OpenStreetMap', status:'external (OSM)'},
    {value:'Lanes per direction', source: laneA?laneA.source:'User fallback', status: laneA?laneA.status:'assumed'},
    {value:'Speed limit', source: spA?spA.source:'User fallback', status: spA?spA.status:'assumed'},
    {value:'Road type', source: rtA?rtA.source:'derived/assumed', status: rtA?rtA.status:'assumed'},
    {value:'Direction', source: dirA?dirA.source:'user input', status: dirA?dirA.status:'user input'},
    {value:'Weather', source: (wA?wA.source:'user input')+' (recorded; not modeled by engine)', status: wA?wA.status:'user input'},
    {value:'Grade', source:'No elevation profile', status:'assumed'},
    {value:'Scenario presets (MPR/SAE split)', source:'Editable preset table', status:'assumed scenario input'},
    {value:'Capacity', source:'Headway model (A1) in app constants', status:'model (assumed params where marked)'},
    {value:'Emissions index', source:'emissionsIndex() model', status:'assumed model'},
    {value:'Engine speed/flow/count', source:'SAE_Sim engine run (seeded)', status: run ? 'run-derived' : 'no run yet'}
  ];
  body.innerHTML = rows.map(function(x){
    return '<tr class="border-b border-slate-100"><td class="py-1 pr-2">'+_rpEsc(x.value)+'</td><td class="py-1 pr-2 text-slate-500">'+_rpEsc(x.source)+'</td><td class="py-1">'+_rpEsc(x.status)+'</td></tr>';
  }).join('');
}


var _rpBatchWatchdog = null;
function _rpBatchWatchdogStop(){ if(_rpBatchWatchdog){ clearTimeout(_rpBatchWatchdog); _rpBatchWatchdog = null; } }
function _rpBatchWatchdog(){ _rpBatchWatchdog = null; _rpRunIndicator(false); rpSetStatus('Run all presets watchdog timeout (engine batch did not complete in time).', true); try{ rpUpdateStepNav(); }catch(e){} console.warn('[rp] batch watchdog fired'); }

function rpRunAllPresets(){
  try{
    _rpBatchWatchdogStop();
    _rpBatchWatchdog = setTimeout(_rpBatchWatchdog, 150000);
    rpBuildCorridor();
    var st=document.getElementById('rp-run-status'); if(st) st.textContent='Running all presets...';
    _rpRunIndicator(true, 'Running all 9 presets...');
    setTimeout(function(){
      try{
        var prevChosen = (typeof rpGetChosenMpr==='function') ? rpGetChosenMpr() : null;
        var rows = RP_PRESETS.map(function(preset){
          // run using this preset (temporarily select it)
          var prev = (document.getElementById('rp-preset')||{}).value;
          var sel=document.getElementById('rp-preset'); if(sel) sel.value=preset.id;
          if(typeof rpSetMpr==='function') rpSetMpr(preset.mpr);
          var run = _rpRunEngineOnCorridor();
          // restore selection
          if(sel && prev) sel.value=prev;
          var r = run.results || {};
          return {
            presetId: preset.id,
            name: preset.name,
            mpr: preset.mpr,
            mix: preset.l1+'/'+preset.l2+'/'+preset.l3+'/'+preset.l4+'/'+preset.l5,
            speedKmh: r.avgSpeedKmh,
            flowVehH: r.flowVehH,
            vehicles: r.vehicleCount,
            rearEndPerHour: r.rearEndPerHour != null ? r.rearEndPerHour : r.conflictRatePerHour,
            minTTCs: r.ttcMinS,
            capacityVehHPerLane: r.capacityVehHPerLane,
            emissionsIndex: r.emissionsIndex,
            source: {speed:'engine',flow:'engine',vehicles:'engine',rearEnd:'engine',minTTC:'engine',capacity:'model (A1)',emissions:'model (assumed)'}
          };
        });
        if(prevChosen!=null && typeof rpSetMpr==='function') rpSetMpr(prevChosen);
        _rpState.compare = { rows: rows, baselineId: (RP_PRESETS[0]&&RP_PRESETS[0].id)||null, ts: new Date().toISOString() };
        // Mark run complete for N2 gating (use selected/current preset result when available).
        var selM = (typeof rpGetChosenMpr==='function') ? rpGetChosenMpr() : null;
        var chosenRow = rows.filter(function(r){ return selM!=null && +r.mpr===+selM; })[0] || rows[rows.length-1] || rows[0];
        var batchSeed = (window.SAE_CONSTANTS && SAE_CONSTANTS.engine && SAE_CONSTANTS.engine.baseSeed) ? +SAE_CONSTANTS.engine.baseSeed.value : 20260824;
        var mixSig = rows.map(function(r){ return r.mpr+':'+(r.mix||''); }).join('|');
        var batchHash = (typeof hashString==='function') ? hashString(mixSig).slice(0,6) : String(Math.abs(mixSig.split('').reduce(function(a,c){a=((a<<5)-a)+c.charCodeAt(0);return a|0;},0)).toString(16)).slice(0,6);
        var batchRunId = 'IDM-BATCH-' + batchHash;
        _rpState.lastRun = _rpState.lastRun || { runId: batchRunId, seed: batchSeed, mpr: chosenRow?chosenRow.mpr:null, engineMpr: chosenRow?chosenRow.mpr:null, results: chosenRow ? { avgSpeedKmh: chosenRow.speedKmh, flowVehH: chosenRow.flowVehH, vehicleCount: chosenRow.vehicles, rearEndPerHour: chosenRow.rearEndPerHour, ttcMinS: chosenRow.minTTCs, capacityVehHPerLane: chosenRow.capacityVehHPerLane, emissionsIndex: chosenRow.emissionsIndex } : {}, corridor: (_rpState.corridor||{}), missingReason:null, calibration:null, isBatch:true };
        rpRenderComparison();
        try{ rpRenderReportPage(); }catch(e){}
        var st2=document.getElementById('rp-run-status'); if(st2) st2.textContent='All 9 presets done.';
        rpSetStatus('Comparison ready (9 presets).');
        try{ rpUpdateStepNav(); }catch(e){}
        _rpRunIndicator(false);
        _rpBatchWatchdogStop();
      }catch(e){ _rpBatchWatchdogStop(); _rpRunIndicator(false); rpSetStatus('Run all presets failed: '+(e&&e.message?e.message:e), true); _rpStepMsg('Run all presets failed: '+(e&&e.message?e.message:e), true); var rst2=document.getElementById('rp-run-status'); if(rst2) rst2.textContent='Run all presets failed. Press Run again to retry.'; }
    }, 30);
  }catch(e){ _rpBatchWatchdogStop(); _rpRunIndicator(false); rpSetStatus('Run all presets failed: '+(e&&e.message?e.message:e), true); _rpStepMsg('Run all presets failed: '+(e&&e.message?e.message:e), true); var rst3=document.getElementById('rp-run-status'); if(rst3) rst3.textContent='Run all presets failed. Press Run again to retry.'; }
}
function rpReportTab(tab){
  tab = tab || 'overview';
  var hasRun = !!((_rpState && (_rpState.lastRun || _rpState.result) && ((_rpState.lastRun||_rpState.result).runId || (_rpState.lastRun||_rpState.result).results)) || (_rpState && _rpState.compare && _rpState.compare.rows && _rpState.compare.rows.length));
  if(!hasRun && tab !== 'overview') tab = 'overview';
  var tabs = ['overview','charts','compare','details','method','refs'];
  tabs.forEach(function(t){
    var btn = document.querySelector('.rp-report-tab[data-rp-tab="'+t+'"]');
    var panel = document.getElementById('rp-report-panel-'+t);
    var on = (t===tab);
    if(btn){ btn.className = 'rp-report-tab px-3 py-2 text-sm font-semibold border-b-2 ' + (on?'border-cyan-600 text-cyan-700':'border-transparent text-slate-500 hover:text-slate-700'); btn.setAttribute('aria-selected', on?'true':'false'); }
    if(panel) panel.classList.toggle('hidden', !on);
  });
  if(tab==='charts') { try{ rpRenderReportCharts(); }catch(e){} }
}
window.rpReportTab = rpReportTab;

function _rpReportFmt(v,d){ return (v==null||!isFinite(+v)) ? 'missing' : (+v).toFixed(d==null?2:d); }
function _rpReportDelta(v,b,d,better){
  // better: 'higher' or 'lower' or null
  if(v==null||!isFinite(+v)||b==null||!isFinite(+b)) return {text:'—', cls:'text-slate-400'};
  var delta = (+v) - (+b);
  var sign = delta>0?'+':'';
  var text = sign + delta.toFixed(d==null?2:d);
  var good = null;
  if(better==='higher') good = delta>0 ? true : (delta<0 ? false : null);
  if(better==='lower') good = delta<0 ? true : (delta>0 ? false : null);
  var cls = good===true ? 'text-emerald-700' : (good===false ? 'text-red-600' : 'text-slate-500');
  return {text:text, cls:cls};
}

function rpRenderReportPage(){
  var cmp = _rpState.compare;
  var run = _rpState.lastRun || _rpState.result;
  var header = document.getElementById('rp-report-header');
  var kpis = document.getElementById('rp-report-kpis');
  var overview = document.getElementById('rp-report-overview');
  var details = document.getElementById('rp-report-details');
  var tabsWrap = document.getElementById('rp-report-tabs-wrap');
  var panels = ['overview','charts','compare','details','method','refs'];
  if(!header || !kpis) return;
  var isAr = (typeof currentLang!=='undefined' && currentLang==='ar');
  var hasRun = !!(run && (run.runId || run.results)) || !!(cmp && cmp.rows && cmp.rows.length);
  var emptyMsg = isAr ? 'شغّل "Run all 9 presets" لعرض التقرير.' : 'Run all 9 presets to see the report.';
  // hide header/kpis/tabs until a run exists
  header.classList.toggle('hidden', !hasRun);
  kpis.classList.toggle('hidden', !hasRun);
  if(tabsWrap) tabsWrap.classList.toggle('hidden', !hasRun);
  if(!hasRun){
    panels.forEach(function(pn){ var p=document.getElementById('rp-report-panel-'+pn); if(p) p.classList.toggle('hidden', pn!=='overview'); });
    if(overview) overview.innerHTML = '<div class="text-sm text-slate-500 py-2">'+emptyMsg+'</div>';
    return;
  }
  if(tabsWrap) tabsWrap.classList.remove('hidden');
  var activeTab = (document.querySelector('.rp-report-tab[aria-selected="true"]')||{}).getAttribute ? document.querySelector('.rp-report-tab[aria-selected="true"]').getAttribute('data-rp-tab') : 'overview';
  panels.forEach(function(pn){ var p=document.getElementById('rp-report-panel-'+pn); if(p) p.classList.toggle('hidden', pn!==(activeTab||'overview')); });

  var c = (_rpState.corridor) || (run && run.corridor) || {};
  var cal = (run && run.calibration) ? run.calibration : (typeof _rpCalibrationActive!=='undefined' && _rpCalibrationActive ? {status:'calibrated (user file)'} : {status:'not calibrated'});
  var seed = (run && run.seed!=null) ? run.seed : ((window.SAE_CONSTANTS && SAE_CONSTANTS.engineRuns && SAE_CONSTANTS.engineRuns.baseSeed) ? SAE_CONSTANTS.engineRuns.baseSeed.value : ((window.SAE_CONSTANTS && SAE_CONSTANTS.engine && SAE_CONSTANTS.engine.seed) ? SAE_CONSTANTS.engine.seed.value : null));
  var seedLabel = (seed!=null && seed!=='') ? (_rpEsc(String(seed)) + (isAr ? ' (بذرة ثابتة واحدة)' : ' (single fixed seed)')) : (isAr ? 'بذرة ثابتة واحدة (انظر الثوابت)' : 'single fixed seed (see constants)');
  var mprStep = (window.SAE_CONSTANTS && SAE_CONSTANTS.engine && SAE_CONSTANTS.engine.mprStep) ? SAE_CONSTANTS.engine.mprStep.value : 10;
  var runIdLabel = (run && run.runId && String(run.runId)!=='9-preset-batch') ? _rpEsc(run.runId) : ((run && run.runId) ? _rpEsc(run.runId) : (isAr?'غير متوفر':'missing'));
  var missing = isAr ? 'غير متوفر' : 'missing';
  header.innerHTML = [
    [isAr?'طول المسار':'Route length', (c.lengthKm!=null? (+c.lengthKm).toFixed(3)+' km':missing)],
    [isAr?'الحارات':'Lanes', (c.lanes!=null? c.lanes+(isAr?' / اتجاه':' / dir'):missing)],
    [isAr?'حد السرعة':'Speed limit', (c.speedKmh!=null? c.speedKmh+' km/h':missing)],
    [isAr?'معرّف التشغيل':'Run ID', runIdLabel],
    [isAr?'البذرة':'Seed', seedLabel],
    [isAr?'خطوة MPR':'MPR step', _rpEsc(String(mprStep)) + '%'],
    [isAr?'المعايرة':'Calibration', _rpEsc(cal.status || (cal.active?'calibrated (user file)':'not calibrated'))],
    [isAr?'ملاحظة التقرير':'Report note', isAr?'بذرة واحدة، نافذة 81 ثانية':'single seed, 81 s window']
  ].map(function(p){ return '<div class="p-2 bg-slate-50 border border-slate-200 rounded min-w-0"><div class="text-slate-500">'+p[0]+'</div><div class="font-semibold text-slate-800 break-words">'+p[1]+'</div></div>'; }).join('');

  var base = cmp && cmp.rows && cmp.rows.length ? cmp.rows[0] : null;
  var selMpr = (typeof rpGetChosenMpr==='function') ? rpGetChosenMpr() : (run?run.mpr:null);
  var sel = null;
  if(cmp && cmp.rows){ sel = cmp.rows.filter(function(r){ return selMpr!=null && +r.mpr===+selMpr; })[0] || cmp.rows[cmp.rows.length-1]; }
  // V74b: KPI baseline/selected strictly from the 9-preset batch rows (0% baseline, slider row). No last-run fallback.


  function kpi(title, val, baseVal, unit, d, better){
    var delta = _rpReportDelta(val, baseVal, d, better);
    var baseTxt = (isAr ? 'الأساس (0%): ' : 'Baseline (0%): ') + _rpReportFmt(baseVal,d) + ' ' + unit;
    var deltaTxt = (isAr ? 'الفرق مقابل 0%: ' : 'Delta vs 0%: ') + delta.text + ' ' + unit;
    var evTxt = isAr ? 'قيمة المحرك، بذرة واحدة' : 'engine value, single seed';
    return '<div class="p-3 rounded-xl border border-slate-200 bg-white">'
      +'<div class="text-xs text-slate-500 mb-1">'+title+'</div>'
      +'<div class="text-2xl font-extrabold text-slate-800">'+_rpReportFmt(val,d)+' <span class="text-sm font-semibold text-slate-500">'+unit+'</span></div>'
      +'<div class="text-xs text-slate-500 mt-1">'+baseTxt+'</div>'
      +'<div class="text-xs mt-1 '+delta.cls+'">'+deltaTxt+'</div>'
      +'<div class="text-[10px] text-slate-400 mt-2">'+evTxt+'</div>'
      +'</div>';
  }
  if(sel && base){
    var presetName = (sel && (sel.name || sel.presetId)) ? String(sel.name || sel.presetId).replace(/\s*\(MPR.*?\)\s*/i,'').trim() : ('P'+(sel?sel.mpr:''));
    var mprLabel = (sel && sel.mpr!=null) ? (sel.mpr+'% MPR') : '';
    function kTitle(en, ar){ return (isAr ? ar : en) + ' ' + (isAr ? ('عند ' + (sel?sel.mpr:'') + '% MPR ('+_rpEsc(presetName)+')') : ('at '+(sel?sel.mpr:'')+'% MPR ('+_rpEsc(presetName)+')')); }
    kpis.innerHTML = ''
      + kpi(kTitle('Avg speed','متوسط السرعة'), sel.speedKmh, base.speedKmh, 'km/h', 2, 'higher')
      + kpi(kTitle('Flow','التدفق'), sel.flowVehH, base.flowVehH, 'veh/h', 1, 'higher')
      + kpi(kTitle('Capacity per lane','السعة لكل حارة'), sel.capacityVehHPerLane, base.capacityVehHPerLane, 'veh/h/lane', 0, 'higher')
      + kpi(kTitle('Min TTC','أقل TTC'), sel.minTTCs, base.minTTCs, 's', 2, 'higher');
  } else {
    kpis.innerHTML = '<div class="text-sm text-slate-500">Run "Run all 9 presets" to populate KPI cards.</div>';
  }

  if(overview){
    var notCal = (!cal || cal.status==='not calibrated' || cal.active===false);
    var warn = notCal
      ? '<div class="mt-3 p-2 rounded border border-amber-300 bg-amber-50 text-amber-800 text-xs">'+(isAr ? 'تحذير: النتائج ليست صالحة بالكامل (100%) بدون معايرة سلوك السائق من بياناتك الخاصة. يمكنك أخذ معاملات السلوك من Vissim أو SUMO أو بيانات ميدانية.' : 'Warning: Results are not fully valid (100%) without calibrated driver behavior from your own data. You can take the behavior parameters from Vissim, SUMO or field data.')+'</div>'
      : '<div class="mt-3 p-2 rounded border border-emerald-300 bg-emerald-50 text-emerald-800 text-xs">'+(isAr ? 'المعايرة: معايرة (ملف مستخدم)، مقدمة من المستخدم ولم تتحقق المنصة منها.' : 'Calibration: calibrated (user file), user supplied, not verified by the platform.')+'</div>';
    overview.innerHTML = '<div class="text-sm text-slate-700">'+(isAr ? 'يعرض التقرير فقط القيم التي أرجعها محرك/نموذج المنصة لهذا التشغيل (بذرة واحدة، نافذة 81 ثانية). الفروق ليست ذات دلالة إحصائية.' : 'Report uses only values returned by the hub engine/model for this run (single seed, 81 s window). Differences are not statistically meaningful.')+'</div>'
      + warn
      + '<div class="mt-3 text-xs text-slate-500">'+(isAr?'MPR المختار: ':'Selected MPR: ')+_rpEsc(String(selMpr!=null?selMpr:(run?run.mpr:missing)))+'% | '+(isAr?'معرّف التشغيل: ':'Run ID: ')+_rpEsc(String(run&&run.runId?run.runId:missing))+'</div>';
  }

  if(details){
    if(cmp && cmp.rows && cmp.rows.length){
      details.innerHTML = '<div class="overflow-x-auto max-w-full"><table class="min-w-[520px] w-full text-xs border-collapse"><thead><tr class="border-b text-slate-500"><th class="py-1 pr-2 text-left">'+(isAr?'الإعداد':'Preset')+'</th><th class="py-1 pr-2 text-left">MPR</th><th class="py-1 pr-2 text-left">'+(isAr?'مزيج L1-L5':'L1-L5 mix')+'</th><th class="py-1 pr-2 text-left">'+(isAr?'المصدر':'Source')+'</th></tr></thead><tbody>'
        + cmp.rows.map(function(r){ return '<tr class="border-b border-slate-100"><td class="py-1 pr-2">'+_rpEsc(r.name||r.presetId||'')+'</td><td class="py-1 pr-2">'+_rpEsc(String(r.mpr))+'%</td><td class="py-1 pr-2 font-mono">'+_rpEsc(String(r.mix||''))+'</td><td class="py-1 pr-2">'+(isAr?'مدخل سيناريو (مفترض)':'scenario input (assumed)')+'</td></tr>'; }).join('')
        + '</tbody></table></div>';
    } else {
      details.innerHTML = '<div class="text-sm text-slate-500">'+(isAr?'لا توجد تفاصيل سيناريو بعد. شغّل الإعدادات المسبقة للتعبئة.':'No scenario details yet. Run presets to populate.')+'</div>';
    }
  }

  // comparison tab table
  var cmpEl = document.getElementById('rp-report-compare');
  if(cmpEl && cmp && cmp.rows && cmp.rows.length){
    var cols = [
      ['MPR','mpr',0,''], ['Speed km/h','speedKmh',2,'higher'], ['Flow veh/h','flowVehH',1,'higher'], ['Vehicles','vehicles',0,'higher'],
      ['Rear-end/h','rearEndPerHour',1,'lower'], ['Min TTC s','minTTCs',2,'higher'], ['Capacity/lane','capacityVehHPerLane',0,'higher'], ['Emissions idx','emissionsIndex',3,'lower']
    ];
    var html = '<div class="overflow-x-auto max-w-full"><table class="min-w-[980px] w-full text-[11px] border-collapse"><thead><tr class="border-b text-slate-500">';
    cols.forEach(function(c,i){ html += '<th class="py-1 pr-2 text-left '+(i===0?'sticky left-0 bg-white z-10':'')+'">'+c[0]+'</th>'; });
    cols.slice(1).forEach(function(c){ html += '<th class="py-1 pr-2 text-left">'+(isAr?'Δ ':'Δ ')+c[0]+' '+(isAr?'مقابل 0%':'vs 0%')+'</th>'; });
    html += '</tr></thead><tbody>';
    cmp.rows.forEach(function(r){
      html += '<tr class="border-b border-slate-100'+(r===base?' bg-slate-50':'')+'">';
      cols.forEach(function(c,i){ var v=r[c[1]]; html += '<td class="py-1 pr-2 '+(i===0?'sticky left-0 '+(r===base?'bg-slate-50':'bg-white')+' z-10':'')+'">'+(c[1]==='mpr'? (v+'%') : _rpReportFmt(v,c[2]))+'</td>'; });
      cols.slice(1).forEach(function(c){ var d=_rpReportDelta(r[c[1]], base[c[1]], c[2], c[3]); var chip = d.cls.indexOf('emerald')>=0 ? 'bg-emerald-50 text-emerald-700' : (d.cls.indexOf('red')>=0 ? 'bg-red-50 text-red-700' : 'bg-slate-50 text-slate-500'); html += '<td class="py-1 pr-2"><span class="px-1.5 py-0.5 rounded '+chip+'">'+d.text+'</span></td>'; });
      html += '</tr>';
    });
    html += '</tbody></table></div><div class="text-[10px] text-slate-400 mt-2">'+(isAr?'قيم من مخرجات المحرك/النموذج (بذرة واحدة، نافذة 81 ثانية). اللون ليس الإشارة الوحيدة (يُعرض فرق مُوقّع).':'Values from engine/model outputs (single seed, 81 s window). Colour is not the only signal (signed delta shown).')+'</div>';
    cmpEl.innerHTML = html;
  } else if(cmpEl) {
    cmpEl.innerHTML = '<div class="text-sm text-slate-500">'+(isAr?'لا توجد مقارنة بعد. شغّل "تشغيل كل الـ9 presets".':'No comparison yet. Run "Run all 9 presets".')+'</div>';
  }

  try{ rpReportTab('overview'); }catch(e){}
}

var _rpReportCharts = [];
function _rpDestroyReportCharts(){ (_rpReportCharts||[]).forEach(function(ch){ try{ ch.destroy(); }catch(e){} }); _rpReportCharts=[]; }
function rpRenderReportCharts(){
  var cmp=_rpState.compare;
  var box=document.getElementById('rp-report-charts');
  if(!box) return;
  if(!cmp || !cmp.rows || !cmp.rows.length){ box.innerHTML='<div class="text-sm text-slate-500">Run "Run all 9 presets" to render charts.</div>'; return; }
  if(typeof Chart === 'undefined'){ box.innerHTML='<div class="text-sm text-slate-500">Chart library not available.</div>'; return; }
  _rpDestroyReportCharts();
  var isAr = (typeof currentLang!=='undefined' && currentLang==='ar');
  var labels = cmp.rows.map(function(r){ return String(r.mpr)+'%'; });
  var colors = ['#94a3b8','#86b7a6','#6bb89f','#4fb78f','#36b37e','#22a06a','#1a8d5a','#147a4a','#0f663d'];
  var defs = [
    {key:'speedKmh', label: isAr?'متوسط السرعة (كم/س)':'Avg speed (km/h)', unit:isAr?'كم/س':'km/h', better:'higher'},
    {key:'flowVehH', label: isAr?'التدفق (مركبة/ساعة)':'Flow (veh/h)', unit:isAr?'مركبة/ساعة':'veh/h', better:'higher'},
    {key:'vehicles', label: isAr?'عدد المركبات':'Vehicles (count)', unit:isAr?'عدد':'count', better:'higher'},
    {key:'capacityVehHPerLane', label: isAr?'السعة (مركبة/ساعة/حارة)':'Capacity (veh/h/lane)', unit:isAr?'مركبة/ساعة/حارة':'veh/h/lane', better:'higher'},
    {key:'minTTCs', label: isAr?'أقل TTC (ثانية)':'Min TTC (s)', unit:isAr?'ثانية':'s', better:'higher'},
    {key:'emissionsIndex', label: isAr?'مؤشر الانبعاثات':'Emissions index', unit:isAr?'مؤشر':'index', better:'lower'}
  ];
  var caveat = isAr ? 'بذرة واحدة، نافذة 81 ثانية. الفروق ليست ذات دلالة إحصائية.' : 'Single seed, 81 s window. Differences are not statistically meaningful.';
  box.innerHTML = '';
  defs.forEach(function(def, idx){
    var wrap=document.createElement('div');
    wrap.className='border border-slate-200 rounded-xl p-3 bg-white min-w-0';
    wrap.innerHTML='<div class="flex items-center justify-between gap-2 mb-2"><div class="text-sm font-semibold text-slate-700">'+def.label+'</div><button type="button" class="text-[11px] px-2 py-1 border border-slate-200 rounded hover:bg-slate-50" data-rp-chart-dl="'+idx+'">PNG</button></div>'
      +'<div class="relative" style="height:220px"><canvas id="rp-chart-'+idx+'"></canvas></div>'
      +'<div class="text-[10px] text-slate-400 mt-2">'+caveat+'</div>';
    box.appendChild(wrap);
    var ctx = wrap.querySelector('canvas').getContext('2d');
    var data = cmp.rows.map(function(r){ var v=r[def.key]; return (v==null||!isFinite(+v))?null:+v; });
    var ch = new Chart(ctx, {
      type:'bar',
      data:{ labels:labels, datasets:[{ label:def.label, data:data, backgroundColor: colors, borderColor: colors, borderWidth:1 }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{display:false}, tooltip:{callbacks:{label:function(c){ return (c.parsed.y==null?'missing':c.parsed.y+' '+def.unit); }}} },
        scales:{ x:{ title:{display:true,text:(isAr?'نسبة AV (MPR %)':'MPR (%)')} }, y:{ title:{display:true,text:def.unit}, beginAtZero:true } }
      }
    });
    _rpReportCharts.push(ch);
    var btn = wrap.querySelector('[data-rp-chart-dl="'+idx+'"]');
    if(btn) btn.addEventListener('click', function(){ try{ var a=document.createElement('a'); a.href=ch.toBase64Image(); a.download='sae-report-'+def.key+'.png'; a.click(); }catch(e){} });
  });

  // Change vs 0% chart
  var base = cmp.rows[0];
  var wrap2=document.createElement('div');
  wrap2.className='border border-slate-200 rounded-xl p-3 bg-white min-w-0 md:col-span-2';
  wrap2.innerHTML='<div class="flex items-center justify-between gap-2 mb-2"><div class="text-sm font-semibold text-slate-700">'+(isAr?'التغير مقابل 0% (مؤشرات مختارة)':'Change versus 0% (selected metrics)')+'</div><button type="button" class="text-[11px] px-2 py-1 border border-slate-200 rounded hover:bg-slate-50" id="rp-chart-dl-delta">PNG</button></div>'
    +'<div class="relative" style="height:260px"><canvas id="rp-chart-delta"></canvas></div>'
    +'<div class="text-[10px] text-slate-400 mt-2">'+caveat+'</div>';
  box.appendChild(wrap2);
  var ctx2 = wrap2.querySelector('canvas').getContext('2d');
  var metrics = [defs[0], defs[1], defs[4]]; // speed, flow, minTTC
  var datasets = metrics.map(function(def,mi){
    var d = cmp.rows.map(function(r){ var v=r[def.key], b=base[def.key]; if(v==null||b==null||!isFinite(+v)||!isFinite(+b)) return null; return +(+v - +b).toFixed(3); });
    var c = ['#0f766e','#2563eb','#d97706'][mi] || '#64748b';
    return {label:def.label+' (delta)', data:d, backgroundColor:c, borderColor:c, borderWidth:1};
  });
  var ch2 = new Chart(ctx2,{type:'bar', data:{labels:labels,datasets:datasets}, options:{responsive:true,maintainAspectRatio:false, plugins:{legend:{display:true}}, scales:{x:{title:{display:true,text:(isAr?'نسبة AV (MPR %)':'MPR (%)')}}, y:{title:{display:true,text:(isAr?'التغير مقابل 0% (بالوحدات الأصلية)':'Delta vs 0% (native units)')}}}}});
  _rpReportCharts.push(ch2);
  var bdl=wrap2.querySelector('#rp-chart-dl-delta'); if(bdl) bdl.addEventListener('click', function(){ try{ var a=document.createElement('a'); a.href=ch2.toBase64Image(); a.download='sae-report-delta-vs-0.png'; a.click(); }catch(e){} });
}

function rpRenderComparison(){
  var el=document.getElementById('rp-compare'); if(!el) return;
  var cmp=_rpState.compare;
  if(!cmp || !cmp.rows || !cmp.rows.length){ el.innerHTML='No comparison yet.'; return; }
  var isAr = (typeof currentLang!=='undefined' && currentLang==='ar');
  var showBaseline = !(document.getElementById('rp-show-baseline')) || document.getElementById('rp-show-baseline').checked;
  var base = cmp.rows[0];
  function fmt(v,d){ return (v==null||!isFinite(+v)) ? 'missing' : (+v).toFixed(d==null?2:d); }
  function diff(v,b){ if(v==null||!isFinite(+v)||b==null||!isFinite(+b)||b===0) return '—'; var pct=((+v - +b)/Math.abs(+b))*100; return (pct>=0?'+':'')+pct.toFixed(1)+'%'; }
  var cols = [
    ['MPR','mpr',0],['Speed km/h','speedKmh',2],['Flow veh/h','flowVehH',1],['Vehicles','vehicles',1],
    ['Rear-end/h','rearEndPerHour',1],['Min TTC s','minTTCs',2],['Capacity/lane','capacityVehHPerLane',1],['Emissions idx','emissionsIndex',4]
  ];
  var rows = cmp.rows.filter(function(r){ return showBaseline || r !== base; });
  var html = '<div class="overflow-x-auto max-w-full" style="-webkit-overflow-scrolling:touch"><table class="min-w-[720px] w-full text-[11px] border-collapse"><thead><tr class="border-b text-slate-500">';
  cols.forEach(function(c){ html += '<th class="py-1 pr-2 text-left">'+c[0]+'</th>'; });
  cols.slice(1).forEach(function(c){ html += '<th class="py-1 pr-2 text-left">'+(isAr?'Δ ':'Δ ')+c[0]+' '+(isAr?'مقابل 0%':'vs 0%')+'</th>'; });
  html += '</tr></thead><tbody>';
  rows.forEach(function(r){
    html += '<tr class="border-b border-slate-100'+(r===base?' bg-slate-50':'')+'">';
    cols.forEach(function(c){ var v=r[c[1]]; html += '<td class="py-1 pr-2">'+(c[1]==='mpr'? (v+'%') : fmt(v,c[2]))+'</td>'; });
    cols.slice(1).forEach(function(c){ html += '<td class="py-1 pr-2">'+(r===base?'baseline':diff(r[c[1]], base[c[1]]))+'</td>'; });
    html += '</tr>';
  });
  html += '</tbody></table></div>';
  html += '<div class="mt-1 text-[10px] text-slate-400">'+(isAr?'قيم المحرك من SAE_EngineRuns (السرعة/التدفق/المركبات/تصادم خلفي/أقل TTC). السعة/الانبعاثات مشتقة من النموذج (مُسمّاة). "missing" = قيمة محرك غير متاحة. الأساس = أول إعداد (P0).':'Engine values from SAE_EngineRuns (speed/flow/vehicles/rear-end/min TTC). Capacity/emissions are model-derived (labeled). "missing" = engine value unavailable. Baseline = first preset (P0).')+'</div>';
  html += '<div class="mt-1 text-[10px] text-amber-700">'+(isAr?'بذرة واحدة، نافذة 81 ثانية: الفروق بين الإعدادات ليست ذات دلالة إحصائية.':'Single seed, 81 s window: differences between presets are not statistically meaningful.')+'</div>';
  el.innerHTML = html;
}

function rpExportResult(){
  var run=_rpState.result;
  if(!run){ rpSetStatus('No run result to export.', true); return; }
  var meta=(typeof a7Meta==='function')?a7Meta():{};
  var routeInfo = _rpState.route ? { start:_rpState.route.start, end:_rpState.route.end, waypoints:_rpState.route.waypoints||[], origin:{lat:_rpState.route.start.lat,lng:_rpState.route.start.lon,display:_rpState.route.start.display}, destination:{lat:_rpState.route.end.lat,lng:_rpState.route.end.lon,display:_rpState.route.end.display} } : null;
  var cal = _calActive ? {status:'calibrated (user file)', file:_calActive.name, tool:_calActive.tool, toolVersion:_calActive.toolVersion, date:_calActive.date, note:'user supplied, not verified by the platform'} : {status:'not calibrated', warning:'Results are not fully valid (100%) without calibrated driver behavior from your own data. You can take the behavior parameters from Vissim, SUMO or field data.'};
  var requestedMpr = run && run.requestedMpr != null ? run.requestedMpr : (run?run.mpr:null);
  var payload={schema:'sae.route-run.v1', meta:meta, disclaimer:(typeof a7Disclaimer==='function'?a7Disclaimer():''), simulationLimit:'Engine run is the standard Ring Road scenario. The route supplies length, lanes and speed limit only.', calibration: cal, requestedMpr: requestedMpr, engineRunMpr: run?run.engineMpr:null, route: routeInfo, run:run, comparison: _rpState.compare||null};
  var blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
  var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=(run.runId||'route_run')+'.json'; a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); }, 1000);
}

function _rpSummaryCards(){
  var cmp=_rpState.compare; if(!cmp||!cmp.rows||!cmp.rows.length) return [];
  var base=cmp.rows[0];
  var rows=[
    {label:'Baseline speed (0% MPR)', value: (base.speedKmh!=null? (+base.speedKmh).toFixed(3):'missing')+' km/h'},
    {label:'Baseline flow (0% MPR)', value: (base.flowVehH!=null? (+base.flowVehH).toFixed(3):'missing')+' veh/h'},
    {label:'Baseline rear-end rate (0% MPR)', value: (base.rearEndPerHour!=null? (+base.rearEndPerHour).toFixed(2):'missing')+' /h'},
    {label:'Baseline min TTC (0% MPR)', value: (base.minTTCs!=null? (+base.minTTCs).toFixed(3):'missing')+' s'},
    {label:'Baseline capacity per lane (0% MPR)', value: (base.capacityVehHPerLane!=null? (+base.capacityVehHPerLane).toFixed(2):'missing')+' veh/h/lane'},
    {label:'Baseline emissions index (0% MPR)', value: (base.emissionsIndex!=null? (+base.emissionsIndex).toFixed(4):'missing')}
  ];
  return rows;
}

function rpDownloadPDF(){
  try{
    var run=_rpState.result; var c=_rpState.corridor; var rt=_rpState.route;
    if(!run||!c){ rpSetStatus('Run the engine on a route first.', true); return; }
    if(!window.jspdf || !window.jspdf.jsPDF){ rpSetStatus('PDF library not loaded.', true); return; }
    var doc = new window.jspdf.jsPDF({unit:'pt', format:'a4'});
    var meta=(typeof a7Meta==='function')?a7Meta():{};
    var disc=(typeof a7Disclaimer==='function')?a7Disclaimer():'Simulation model. Parameters are assumed unless a source is shown. Not field-validated.';
    var y=40;
    doc.setFontSize(14); doc.text('SAE AutoSim Hub — Route Planner Report', 40, y); y+=18;
    doc.setFontSize(9);
    doc.text('Version '+(meta.version||'')+' | Build '+(meta.buildDate||'')+' | Commit '+((typeof getCommitId==='function')?getCommitId():(meta.commit||'unknown')), 40, y); y+=12;
    doc.text('Date: '+new Date().toISOString().slice(0,10)+' | Repo: '+(meta.repo||''), 40, y); y+=14;
    doc.setFontSize(8); var discLines=doc.splitTextToSize('DISCLAIMER: '+disc, 515); doc.text(discLines,40,y); y+=discLines.length*10+6;
    var calText = _calActive ? ('Calibration: calibrated (user file) — '+(_calActive.name||'file')+' (user supplied, not verified).') : 'Warning: Results are not fully valid (100%) without calibrated driver behavior from your own data. You can take the behavior parameters from Vissim, SUMO or field data.';
    var calLines=doc.splitTextToSize(calText,515); doc.setTextColor(_calActive?0:160, _calActive?100:80, _calActive?0:0); doc.text(calLines,40,y); doc.setTextColor(0,0,0); y+=calLines.length*10+4;
    doc.setFontSize(9);
    doc.text('Route: '+(rt.start.display)+' -> '+(rt.end.display), 40, y); y+=12;
    doc.text('Origin: '+rt.start.lat+', '+rt.start.lon+' | Destination: '+rt.end.lat+', '+rt.end.lon, 40, y); y+=12;
    doc.text('Length: '+c.lengthKm.toFixed(3)+' km | Lanes: '+c.lanes+' | Speed: '+c.speedKmh+' km/h | Road: '+(c.roadType||'')+' | Dir: '+(c.direction||'')+' | Weather: '+(c.weather||''), 40, y); y+=12;
    doc.text('Simulation limit: Engine run is the standard Ring Road scenario. Route supplies length, lanes and speed limit only.', 40, y); y+=14;

    // Inputs table
    var rows = [
      ['Run ID', run.runId],['MPR (preset, exact)', run.mpr+'%'+((run.engineMpr!=null && +run.engineMpr!==+run.mpr)?' (engine run MPR '+run.engineMpr+'%, 10% step)':'')],['Preset', run.preset.name],
      ['Lanes', c.lanes+' ('+((c.assumptions&&c.assumptions[0]&&c.assumptions[0].source)||'assumed')+')'],
      ['Speed limit', c.speedKmh+' km/h ('+((c.assumptions&&c.assumptions[1]&&c.assumptions[1].source)||'assumed')+')'],
      ['Road type', (c.roadType||'')+' ('+((c.assumptions&&c.assumptions[2]&&c.assumptions[2].source)||'assumed')+')'],
      ['Weather', (c.weather||'')+' (user input; engine scenario unchanged)'],
      ['Avg speed (engine)', run.results.avgSpeedKmh==null?'MISSING':(+run.results.avgSpeedKmh).toFixed(3)+' km/h'],
      ['Flow (engine)', run.results.flowVehH==null?'MISSING':(+run.results.flowVehH).toFixed(3)+' veh/h'],
      ['Vehicles (engine)', run.results.vehicleCount==null?'MISSING':(+run.results.vehicleCount).toFixed(1)],
      ['Rear-end/h (engine)', (run.results.rearEndPerHour!=null? (+run.results.rearEndPerHour).toFixed(2) : (run.results.conflictRatePerHour==null?'MISSING':(+run.results.conflictRatePerHour).toFixed(2)))+' (short window)'],
      ['Min TTC (engine)', run.results.ttcMinS==null?'MISSING':(+run.results.ttcMinS).toFixed(3)+' s'],
      ['Capacity (model)', run.results.capacityVehHPerLane==null?'MISSING':(+run.results.capacityVehHPerLane).toFixed(2)+' veh/h/lane'],
      ['Emissions idx (model)', run.results.emissionsIndex==null?'MISSING':(+run.results.emissionsIndex).toFixed(4)]
    ];
    if(doc.autoTable){ doc.autoTable({startY:y, head:[['Field','Value']], body:rows, styles:{fontSize:8}, headStyles:{fillColor:[15,23,42]}}); y = doc.lastAutoTable.finalY + 10; }
    else { rows.forEach(function(rw){ doc.text(rw[0]+': '+rw[1], 40, y); y+=10; }); }

    // Summary cards
    var cards=_rpSummaryCards();
    if(cards.length){
      doc.setFontSize(10); doc.text('Summary cards (computed from comparison)', 40, y); y+=12; doc.setFontSize(8);
      cards.slice(0,6).forEach(function(ca){ var t='- '+ca.label+': '+ca.value; var lines=doc.splitTextToSize(t,515); doc.text(lines,40,y); y+=lines.length*9; });
      y+=4;
    }

    // Comparison table
    var cmp=_rpState.compare;
    if(cmp && cmp.rows && cmp.rows.length && doc.autoTable){
      if(y>700){ doc.addPage(); y=40; }
      doc.setFontSize(10); doc.text('Scenario comparison (R5)',40,y); y+=10;
      var base=cmp.rows[0];
      function fmt(v,d){ return (v==null||!isFinite(+v)) ? 'missing' : (+v).toFixed(d==null?2:d); }
      function diff(v,b){ if(v==null||!isFinite(+v)||b==null||!isFinite(+b)||b===0) return '—'; var pct=((+v - +b)/Math.abs(+b))*100; return (pct>=0?'+':'')+pct.toFixed(1)+'%'; }
      var head=[['MPR','Speed','Flow','Vehicles','Rear-end/h','Min TTC','Capacity','Emiss idx']];
      var body=cmp.rows.map(function(r){ return [r.mpr+'%', fmt(r.speedKmh,2), fmt(r.flowVehH,1), fmt(r.vehicles,1), fmt(r.rearEndPerHour,1), fmt(r.minTTCs,2), fmt(r.capacityVehHPerLane,1), fmt(r.emissionsIndex,4)]; });
      doc.autoTable({startY:y, head:head, body:body, styles:{fontSize:7}, headStyles:{fillColor:[30,41,59]}});
      y = doc.lastAutoTable.finalY + 8;
      doc.setFontSize(7); doc.text('Capacity/emissions are model-derived (labeled). Engine values: speed/flow/vehicles/rear-end/min TTC.',40,y); y+=12;
      // simple chart: speed & rear-end by MPR
      if(y>620){ doc.addPage(); y=40; }
      doc.setFontSize(10); doc.text('Chart: speed and rear-end rate by MPR (from table)',40,y); y+=10;
      var chartX=50, chartY=y+110, chartW=480, chartH=100;
      doc.setDrawColor(150); doc.rect(chartX, chartY-chartH, chartW, chartH);
      var maxSpeed=0, maxRE=0;
      cmp.rows.forEach(function(r){ if(isFinite(+r.speedKmh)) maxSpeed=Math.max(maxSpeed,+r.speedKmh); if(isFinite(+r.rearEndPerHour)) maxRE=Math.max(maxRE,+r.rearEndPerHour); });
      maxSpeed=maxSpeed||1; maxRE=maxRE||1;
      cmp.rows.forEach(function(r,i){
        var x=chartX + 10 + i*(chartW-20)/Math.max(1,cmp.rows.length-1);
        if(isFinite(+r.speedKmh)){
          var ys=chartY - ((+r.speedKmh)/maxSpeed)*chartH;
          doc.setFillColor(14,165,233); doc.circle(x, ys, 2, 'F');
          if(i>0){ var pr=cmp.rows[i-1]; if(isFinite(+pr.speedKmh)){ var x0=chartX+10+(i-1)*(chartW-20)/Math.max(1,cmp.rows.length-1); var y0=chartY-((+pr.speedKmh)/maxSpeed)*chartH; doc.setDrawColor(14,165,233); doc.line(x0,y0,x,ys);} }
        }
        if(isFinite(+r.rearEndPerHour)){
          var yr=chartY - ((+r.rearEndPerHour)/maxRE)*chartH;
          doc.setFillColor(239,68,68); doc.rect(x-1.5, yr-1.5, 3, 3, 'F');
          if(i>0){ var pr2=cmp.rows[i-1]; if(isFinite(+pr2.rearEndPerHour)){ var x02=chartX+10+(i-1)*(chartW-20)/Math.max(1,cmp.rows.length-1); var y02=chartY-((+pr2.rearEndPerHour)/maxRE)*chartH; doc.setDrawColor(239,68,68); doc.line(x02,y02,x,yr);} }
        }
        doc.setFontSize(6); doc.setTextColor(80); doc.text(String(r.mpr), x-4, chartY+10);
      });
      doc.setTextColor(0); doc.setFontSize(7); doc.text('Blue=speed (km/h), Red=rear-end/h (engine). Values match table.',40, chartY+24);
      y = chartY + 36;
    }

    // Chart images (V4 P0.3)
    try{
      var canvases = Array.prototype.slice.call(document.querySelectorAll('#rp-report-charts canvas'));
      if(canvases.length){
        doc.addPage(); y=40;
        doc.setFontSize(10); doc.text('Charts (from 9-preset run)',40,y); y+=12;
        doc.setFontSize(8); doc.text('Single seed, 81 s window. Differences are not statistically meaningful.',40,y); y+=10;
        canvases.forEach(function(cv, i){
          try{
            var img = cv.toDataURL('image/png');
            var w = 515, h = Math.min(220, (cv.height/cv.width)*w);
            if(y + h + 20 > 780){ doc.addPage(); y=40; }
            doc.addImage(img, 'PNG', 40, y, w, h);
            y += h + 12;
          }catch(e){}
        });
      }
    }catch(e){}

    if(y>700){ doc.addPage(); y=40; }
    doc.setFontSize(10); doc.text('Assumptions / References',40,y); y+=12; doc.setFontSize(7);
    doc.text('Run ID: '+(run.runId||'')+' | Seed: '+(run.seed!=null?run.seed:'')+' | Date: '+new Date().toISOString().slice(0,10)+' | Calibration: '+(_calActive?'calibrated (user file)':'not calibrated'),40,y); y+=10;
    doc.text('Single seed, 81 s window. Differences are not statistically meaningful.',40,y); y+=10;
    (c.assumptions||[]).forEach(function(a){ var line='- '+a.field+': '+a.value+' '+(a.unit||'')+' ['+a.status+'] source='+a.source; var lines=doc.splitTextToSize(line,515); doc.text(lines,40,y); y+=lines.length*9; if(y>760){doc.addPage(); y=40;} });
    y+=4;
    var refs=['OSRM routing/geometry','Nominatim/OSM geocoding','SAE_EngineRuns (IDM/MOBIL, seeded) - engine values','A1 headway capacity model (assumed constants)','Emissions index (assumed model)'];
    refs.forEach(function(rf){ doc.text('- '+rf,40,y); y+=9; if(y>760){doc.addPage(); y=40;} });
    doc.save((run.runId||'route_report')+'.pdf');
    rpSetStatus('PDF downloaded.');
  }catch(e){ console.warn(e); rpSetStatus('PDF failed: '+(e&&e.message?e.message:e), true); }
}

function rpPrintReport(){
  var run=_rpState.result; var c=_rpState.corridor; var rt=_rpState.route;
  if(!run||!c){ rpSetStatus('Run the engine on a route first.', true); return; }
  var meta=(typeof a7Meta==='function')?a7Meta():{};
  var disc=(typeof a7Disclaimer==='function')?a7Disclaimer():'Simulation model. Parameters are assumed unless a source is shown. Not field-validated.';
  var chartImgs = [];
  try{ Array.prototype.slice.call(document.querySelectorAll('#rp-report-charts canvas')).forEach(function(cv){ try{ chartImgs.push(cv.toDataURL('image/png')); }catch(e){} }); }catch(e){}
  var chartImgsHtml = chartImgs.length ? ('<h3>Charts (from 9-preset run)</h3><div class="muted">Single seed, 81 s window. Differences are not statistically meaningful.</div>' + chartImgs.map(function(src){ return '<div style="margin:8px 0;page-break-inside:avoid"><img src="'+src+'" style="width:100%;max-width:720px;border:1px solid #ddd"/></div>'; }).join('')) : '';
  var w=window.open('','_blank');
  if(!w){ rpSetStatus('Popup blocked. Allow popups to print report.', true); return; }
  var rows = [
    ['Run ID', run.runId],['Seed', run.seed],['MPR (preset, exact)', run.mpr+'%'+((run.engineMpr!=null && +run.engineMpr!==+run.mpr)?' (engine run MPR '+run.engineMpr+'%, 10% step)':'')],['Preset', run.preset.name],
    ['SAE mix L1-L5', [run.preset.mix.l1,run.preset.mix.l2,run.preset.mix.l3,run.preset.mix.l4,run.preset.mix.l5].map(function(x){return (+x).toFixed(2)+'%';}).join(' / ')],
    ['Corridor length (geometry)', c.lengthKm.toFixed(3)+' km'],['OSRM distance', c.osrmDistanceKm.toFixed(3)+' km'],['OSRM duration', c.osrmDurationMin.toFixed(2)+' min'],
    ['Lanes', c.lanes+' ('+((c.assumptions&&c.assumptions[0]&&c.assumptions[0].source)||'assumed')+')'],
    ['Speed limit', c.speedKmh+' km/h ('+((c.assumptions&&c.assumptions[1]&&c.assumptions[1].source)||'assumed')+')'],
    ['Road type', (c.roadType||'urban')+' ('+((c.assumptions&&c.assumptions[2]&&c.assumptions[2].source)||'assumed')+')'],
    ['Direction', (c.direction||'two-way')+' ('+((c.assumptions&&c.assumptions[3]&&c.assumptions[3].source)||'user input')+')'],
    ['Weather', (c.weather||'clear')+' ('+((c.assumptions&&c.assumptions[4]&&c.assumptions[4].source)||'user input')+'; recorded, engine scenario unchanged)'],
    ['Grade', c.gradePct+' % (assumed)'],
    ['Traffic density', (run.traffic&&run.traffic.densityVehKmLane!=null?run.traffic.densityVehKmLane+' veh/km/lane':'MISSING')+' ['+(run.traffic?run.traffic.source:'')+']'],
    ['Peak hour volume', (run.traffic&&run.traffic.peakHourVolumeVehH!=null?run.traffic.peakHourVolumeVehH+' veh/h':'MISSING')+' ['+(run.traffic?run.traffic.source:'')+']'],
    ['Current avg speed (input)', (run.traffic&&run.traffic.avgSpeedKmh!=null?run.traffic.avgSpeedKmh+' km/h':'MISSING')+' ['+(run.traffic?run.traffic.source:'')+']'],
    ['Current travel time', (run.traffic&&run.traffic.travelTimeMin!=null?run.traffic.travelTimeMin+' min':'MISSING')+' ['+(run.traffic?run.traffic.source:'')+']'],
    ['Accident rate', (run.traffic&&run.traffic.accidentRatePerMillionKm!=null?run.traffic.accidentRatePerMillionKm+' /million km':'MISSING')+' ['+(run.traffic?run.traffic.source:'')+']'],
    ['CO2 (input)', (run.traffic&&run.traffic.co2gPerKm!=null?run.traffic.co2gPerKm+' g/km':'MISSING')+' ['+(run.traffic?run.traffic.source:'')+']'],
    ['Fuel (input)', (run.traffic&&run.traffic.fuelLPer100km!=null?run.traffic.fuelLPer100km+' L/100km':'MISSING')+' ['+(run.traffic?run.traffic.source:'')+']'],
    ['Avg speed (engine)', run.results.avgSpeedKmh==null?'MISSING (engine value unavailable)':(+run.results.avgSpeedKmh).toFixed(3)+' km/h'],
    ['Flow (engine)', run.results.flowVehH==null?'MISSING (engine value unavailable)':(+run.results.flowVehH).toFixed(3)+' veh/h'],
    ['Vehicle count (engine)', (run.results.vehicleCount==null?'MISSING (engine value unavailable)':String((+run.results.vehicleCount).toFixed ? (+run.results.vehicleCount).toFixed(1) : run.results.vehicleCount)) + ' (Short engine window, not a rate estimate)'],
    ['Rear-end conflict rate (engine)', (run.results.rearEndPerHour!=null? (+run.results.rearEndPerHour).toFixed(2)+' /h' : (run.results.conflictRatePerHour==null?'MISSING (engine value unavailable)':(+run.results.conflictRatePerHour).toFixed(2)+' /h')) + ' (Short engine window, not a rate estimate)'],
    ['Min TTC (engine)', run.results.ttcMinS==null?'MISSING (engine value unavailable)':(+run.results.ttcMinS).toFixed(3)+' s'],
    ['Capacity (A1 headway model)', run.results.capacityVehHPerLane==null?'MISSING (model unavailable)':(+run.results.capacityVehHPerLane).toFixed(2)+' veh/h/lane'],
    ['Emissions index (assumed model)', run.results.emissionsIndex==null?'MISSING (model unavailable)':(+run.results.emissionsIndex).toFixed(4)]
  ];
  var assumptions = (c.assumptions||[]).map(function(a){ return '<li>'+_rpEsc(a.field)+': '+_rpEsc(String(a.value))+' '+_rpEsc(a.unit||'')+' — '+_rpEsc(a.status)+'</li>'; }).join('');
  var cmpHtml='';
  if(_rpState.compare && _rpState.compare.rows && _rpState.compare.rows.length){
    var base=_rpState.compare.rows[0];
    function fmt(v,d){ return (v==null||!isFinite(+v)) ? 'missing' : (+v).toFixed(d==null?2:d); }
    function diff(v,b){ if(v==null||!isFinite(+v)||b==null||!isFinite(+b)||b===0) return '—'; var pct=((+v - +b)/Math.abs(+b))*100; return (pct>=0?'+':'')+pct.toFixed(1)+'%'; }
    var cols=[['MPR','mpr',0],['Speed km/h','speedKmh',2],['Flow veh/h','flowVehH',1],['Vehicles','vehicles',1],['Rear-end/h','rearEndPerHour',1],['Min TTC s','minTTCs',2],['Capacity/lane','capacityVehHPerLane',1],['Emissions idx','emissionsIndex',4]];
    cmpHtml = '<h3>Scenario comparison (R5)</h3><table><thead><tr>'+cols.map(function(cc){return '<th>'+_rpEsc(cc[0])+'</th>';}).join('')+cols.slice(1).map(function(cc){return '<th>Δ '+_rpEsc(cc[0])+'</th>';}).join('')+'</tr></thead><tbody>'
      + _rpState.compare.rows.map(function(r){ return '<tr>'+cols.map(function(cc){ var v=r[cc[1]]; return '<td>'+_rpEsc(cc[1]==='mpr'?(v+'%'):fmt(v,cc[2]))+'</td>'; }).join('')+cols.slice(1).map(function(cc){ return '<td>'+_rpEsc(r===base?'baseline':diff(r[cc[1]],base[cc[1]]))+'</td>'; }).join('')+'</tr>'; }).join('')
      + '</tbody></table><div class="muted">Engine values from SAE_EngineRuns (speed/flow/vehicles/rear-end/min TTC). Capacity/emissions are model-derived (labeled). missing = engine value unavailable.</div>';
  }
  var calHtml = _calActive ? ('<div class="box" style="border-color:#16a34a;background:#f0fdf4"><b>Calibration:</b> calibrated (user file) — '+_rpEsc(_calActive.name||'file')+' (user supplied, not verified by the platform).</div>') : ('<div class="box" style="border-color:#d97706;background:#fffbeb"><b>Warning:</b> Results are not fully valid (100%) without calibrated driver behavior from your own data. You can take the behavior parameters from Vissim, SUMO or field data.</div>');
  var html='<!doctype html><html><head><meta charset="utf-8"><title>SAE Route Report</title>'
    +'<style>body{font-family:Arial,sans-serif;margin:24px;color:#111}h1{font-size:20px}table{border-collapse:collapse;width:100%;margin-top:12px}td,th{border:1px solid #ccc;padding:6px;font-size:12px;text-align:left} .muted{color:#555;font-size:12px}.box{border:1px solid #999;padding:10px;margin:10px 0;background:#fafafa}</style></head><body>'
    +'<h1>SAE AutoSim Hub — Route Planner Report</h1>'
    +'<div class="box"><b>DISCLAIMER:</b> '+_rpEsc(disc)+'</div>'
    +calHtml
    +'<div class="muted">Version '+_rpEsc(meta.version||'')+' | Build '+_rpEsc(meta.buildDate||'')+' | Commit '+_rpEsc((typeof getCommitId==='function')?getCommitId():(meta.commit||'unknown'))+' | '+_rpEsc(meta.repo||'')+'</div>'
    +'<div class="muted">Route: '+_rpEsc(rt.start.display)+' → '+_rpEsc(rt.end.display)+'</div>'
    +'<div class="muted">Origin: '+_rpEsc(String(rt.start.lat))+', '+_rpEsc(String(rt.start.lon))+' | Destination: '+_rpEsc(String(rt.end.lat))+', '+_rpEsc(String(rt.end.lon)) + ((rt.waypoints&&rt.waypoints.length)?' | Waypoints: '+rt.waypoints.map(function(w){return _rpEsc(w.lat+','+w.lon);}).join(' ; '):'') + '</div>'
    +'<div class="box" style="border-color:#d97706;background:#fffbeb"><b>Simulation limit (explicit):</b> Engine run is the standard Ring Road scenario. The route supplies length, lanes and speed limit only.</div>'
    +'<table><tbody>'+rows.map(function(rw){return '<tr><th>'+_rpEsc(rw[0])+'</th><td>'+_rpEsc(String(rw[1]))+'</td></tr>';}).join('')+'</tbody></table>'
    +cmpHtml
    +chartImgsHtml
    +'<h3>Assumptions</h3><ul>'+assumptions+'</ul>'
    +'<h3>Calculation trace</h3><pre style="white-space:pre-wrap;font-size:11px;border:1px solid #ddd;padding:8px">'+_rpEsc((document.getElementById('rp-trace')||{}).textContent||'')+'</pre>'
    +'<p class="muted">Run ID: '+_rpEsc(String(run.runId||''))+' | Seed: '+_rpEsc(String(run.seed!=null?run.seed:''))+' | Date: '+_rpEsc(new Date().toISOString().slice(0,10))+' | Calibration: '+_rpEsc(_calActive?('calibrated (user file) - '+(_calActive.name||'file')):'not calibrated')+'</p>'
    +'<p class="muted">Single seed, 81 s window. Differences are not statistically meaningful.</p>'
    +'<p class="muted">Sources: geocoding Nominatim/OSM; routing OSRM; map © OpenStreetMap contributors. Engine: SAE_Sim (seeded). Capacity: A1 headway model. Emissions index: assumed model.</p>'
    +'<script>window.onload=function(){window.print();}</script></body></html>';
  w.document.open(); w.document.write(html); w.document.close();
}


// R8 Step bar + N2 bottom navigation
var _rpStepOrder = ['route','scenarios','run','report'];
var _rpCurrentStep = 'route';
function _rpRouteComplete(){
  return !!((_rpState && _rpState.corridor && isFinite(+_rpState.corridor.lengthKm) && +_rpState.corridor.lengthKm>0)
    || (_rpState && _rpState.routeGeometry && _rpState.routeGeometry.latlngs && _rpState.routeGeometry.latlngs.length>1)
    || (_rpState && _rpState.standardRingRoad));
}
function _rpScenariosComplete(){
  try {
    var m = (typeof rpGetChosenMpr==='function') ? rpGetChosenMpr() : NaN;
    var p = (typeof rpSelectedPreset==='function') ? rpSelectedPreset() : null;
    return (isFinite(+m) && +m>=0 && +m<=100) || !!p;
  } catch(e){ return true; }
}
function _rpRunComplete(){
  return !!(_rpState && _rpState.lastRun && _rpState.lastRun.runId);
}
function _rpStepComplete(step){
  if(step==='route') return _rpRouteComplete();
  if(step==='scenarios') return _rpScenariosComplete();
  if(step==='run') return _rpRunComplete();
  if(step==='report') return true;
  return false;
}
function _rpStepHint(step){
  var isAr = (typeof currentLang!=='undefined' && currentLang==='ar');
  if(step==='route') return _rpRouteComplete() ? '' : (isAr ? 'أكمل المسار أولاً (خطط مسارًا أو استخدم سيناريو الطريق الدائري القياسي).' : 'Finish the route first (plan a route or use the standard Ring Road scenario).');
  if(step==='scenarios') return _rpScenariosComplete() ? '' : (isAr ? 'اختر نسبة AV أو preset أولاً.' : 'Choose an AV share or preset first.');
  if(step==='run') return _rpRunComplete() ? '' : (isAr ? 'شغّل المحرك أولاً لإنشاء النتائج.' : 'Run the engine first to generate results.');
  if(step==='report') return _rpRunComplete() ? '' : (isAr ? 'شغّل جميع الـ9 presets أولاً.' : 'Run all 9 presets first.');
  return '';
}
function rpUpdateStepNav(){
  _rpStepOrder.forEach(function(step, idx){
    var nextBtn = document.getElementById('rp-next-'+step);
    var hint = document.getElementById('rp-next-hint-'+step);
    var complete = _rpStepComplete(step);
    if(nextBtn){
      var isLast = (idx === _rpStepOrder.length - 1);
      if(!isLast){
        nextBtn.disabled = !complete;
        nextBtn.setAttribute('aria-disabled', (!complete)?'true':'false');
      }
    }
    if(hint){
      if(!complete && idx < _rpStepOrder.length - 1){
        var isAr = (typeof currentLang!=='undefined' && currentLang==='ar');
        var msg = _rpStepHint(step);
        var action = '';
        if(step==='run'){
          action = ' <button type="button" data-call-click="rpRunEngine" class="ml-2 underline font-semibold">'+(isAr?'شغّل المحرك الآن':'Run engine now')+'</button>'
                 + ' <button type="button" data-call-click="rpRunAllPresets" class="ml-2 underline font-semibold">'+(isAr?'شغّل الـ9 presets الآن':'Run all 9 presets now')+'</button>';
        } else if(step==='route'){
          action = ' <button type="button" data-call-click="rpUseStandardRingRoad" class="ml-2 underline font-semibold">'+(isAr?'استخدم الطريق الدائري القياسي':'Use standard Ring Road scenario')+'</button>';
        }
        hint.innerHTML = '<span>'+msg+'</span>' + action;
      } else {
        hint.textContent = '';
      }
    }
  });
}
function _rpStepMsg(msg, isErr){
  var el=document.getElementById('rp-step-msg');
  if(el){ el.textContent = msg||''; el.className = 'text-xs mt-2 min-h-[1rem] ' + (isErr?'text-red-600':'text-slate-500'); }
  if(msg && isErr){ try{ console.error('[RP step]', msg); }catch(e){} }
}
function _rpSetStepProgress(){
  var i = _rpStepOrder.indexOf(_rpCurrentStep); if(i<0) i=0;
  var pct = ((i+1) / _rpStepOrder.length) * 100;
  var bar = document.getElementById('rp-step-progress-bar');
  if(bar) bar.style.width = pct + '%';
  var txt = document.getElementById('rp-step-progress-text');
  var isAr = (typeof currentLang!=='undefined' && currentLang==='ar');
  if(txt) txt.textContent = (isAr ? ('الخطوة ' + (i+1) + ' / ' + _rpStepOrder.length) : ('Step ' + (i+1) + ' / ' + _rpStepOrder.length));
}
function _rpApplyStepView(){
  var step = _rpCurrentStep || 'route';
  // views
  var viewMap = {route:['rp-view-route'], scenarios:['rp-view-scenarios'], run:['rp-view-run'], report:['rp-sec-report']};
  ['route','scenarios','run','report'].forEach(function(s){
    var ids = viewMap[s] || [];
    ids.forEach(function(id){
      var el=document.getElementById(id);
      if(el){
        var active = (s===step);
        el.classList.toggle('hidden', !active);
        // force visibility for active view (guard against stuck hidden attr/style)
        if(active){ el.style.removeProperty('display'); el.removeAttribute('hidden'); }
      }
    });
  });
  // nav bars
  document.querySelectorAll('[data-rp-stage-nav]').forEach(function(el){
    var s = el.getAttribute('data-rp-stage-nav');
    var active = (s===step);
    el.classList.toggle('hidden', !active);
    if(active){ el.style.removeProperty('display'); el.removeAttribute('hidden'); }
  });
  // extra blocks (e.g. calibration) shown on selected step(s), hidden on report
  document.querySelectorAll('[data-rp-view-extra]').forEach(function(el){
    var s = el.getAttribute('data-rp-view-extra');
    var active = (s===step);
    el.classList.toggle('hidden', !active);
    if(active){ el.style.removeProperty('display'); el.removeAttribute('hidden'); }
  });
}
function rpGoStep(step){
  try{
    _rpCurrentStep = step || 'route';
    var map = {route:'rp-stepbar', scenarios:'rp-sec-scenarios', run:'rp-sec-run', report:'rp-sec-report'};
    _rpStepOrder.forEach(function(s){
      var b=document.getElementById('rp-step-'+s);
      if(b) b.className = 'px-3 py-1.5 rounded-full border ' + (s===_rpCurrentStep ? 'bg-cyan-50 border-cyan-300 font-bold' : 'bg-white border-slate-200');
    });
    _rpApplyStepView();
    var target = document.getElementById('rp-stepbar');
    if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
    if(_rpCurrentStep==='report'){ try{ rpRenderReportPage(); }catch(e){} }
    _rpSetStepProgress();
    _rpStepMsg('', false);
    rpUpdateStepNav();
  }catch(e){
    var msg = 'Navigation failed: ' + (e && e.message ? e.message : e);
    _rpStepMsg(msg, true);
    try{ console.error(msg, e); }catch(_){}
  }
}
function rpStepNext(){
  try{
    var i=_rpStepOrder.indexOf(_rpCurrentStep); if(i<0) i=0;
    var cur = _rpStepOrder[i];
    if(cur && !_rpStepComplete(cur)) {
      rpUpdateStepNav();
      var reason = _rpStepHint(cur) || 'Complete this step first.';
      _rpStepMsg(reason, true);
      return;
    }
    var next = _rpStepOrder[Math.min(_rpStepOrder.length-1, i+1)];
    rpGoStep(next);
  }catch(e){
    var msg = 'Next failed: ' + (e && e.message ? e.message : e);
    _rpStepMsg(msg, true);
    try{ console.error(msg, e); }catch(_){}
  }
}
function rpStepBack(){
  try{
    var i=_rpStepOrder.indexOf(_rpCurrentStep); if(i<0) i=0;
    rpGoStep(_rpStepOrder[Math.max(0, i-1)]);
  }catch(e){
    var msg = 'Back failed: ' + (e && e.message ? e.message : e);
    _rpStepMsg(msg, true);
    try{ console.error(msg, e); }catch(_){}
  }
}
function rpStartNewSimulation(){
  try{ rpClear(); }catch(e){}
  // clear traffic inputs to defaults
  ['rp-density','rp-volume','rp-avg-speed','rp-travel-time','rp-accident','rp-co2','rp-fuel'].forEach(function(id){ var el=document.getElementById(id); if(el) el.value=''; });
  _rpState.compare=null;
  _rpState.lastRun=null;
  rpRenderComparison();
  var b=document.getElementById('rp-baseline-summary'); if(b) b.innerHTML='Baseline Summary (0% AV): —';
  try{ rpRenderBaselineSummary(); }catch(e){}
  rpSetStatus('New simulation started. Route and inputs cleared.');
  rpGoStep('route');
  try{ rpUpdateStepNav(); }catch(e){}
}

// R7 Help dialogs
var _rpHelp = { lang:'en', kind:'howto' };
function rpHelpLang(lang){ _rpHelp.lang=lang; rpShowHelp(_rpHelp.kind); }
function rpCloseHelp(){ var m=document.getElementById('rp-help-modal'); if(m) m.classList.add('hidden'); }
function rpShowHelp(kind){
  var _tm=document.getElementById('tools-menu'); if(_tm) _tm.classList.add('hidden');
  _rpHelp.kind = kind || _rpHelp.kind || 'howto';
  var lang=_rpHelp.lang||'en';
  var title=document.getElementById('rp-help-title');
  var body=document.getElementById('rp-help-body');
  var modal=document.getElementById('rp-help-modal');
  if(!body||!modal) return;
  var howto = {
    en: {
      title:'How to Use (Route Planner)',
      html:'<ol class="list-decimal pl-5 space-y-2">'
        +'<li><b>Route:</b> Pick Origin/Destination on the map (or search by name), add waypoints if needed. Confirm length/lanes/speed and road inputs. Sources are labeled (OSM/OSRM/derived/assumed/user input).</li>'
        +'<li><b>Traffic data:</b> Choose Automatic (derived, assumed) or Manual (user input) for density, volume, speed, travel time, accident rate, CO2, fuel. Baseline summary updates from inputs.</li>'
        +'<li><b>Scenarios:</b> Edit presets (MPR and L1-L5 split). Check sum=100% or use Auto-adjust. Use Quick Apply (0/30/65) or select a preset.</li>'
        +'<li><b>Run & export:</b> Click "Run engine on route" for one preset, or "Run all 9 presets" for comparison. Export JSON or Download PDF. Engine is the standard Ring Road scenario; route supplies length/lanes/speed only.</li>'
        +'</ol>'
        +'<div class="mt-4 p-3 bg-amber-50 border border-amber-200 rounded text-xs"><b>Honesty note:</b> No unsourced numbers. Values are labeled as engine/model/derived/assumed/user input. No elevation/grades claimed.</div>'
    },
    ar: {
      title:'كيفية الاستخدام (مخطط المسار)',
      html:'<ol class="list-decimal pr-5 space-y-2" dir="rtl">'
        +'<li><b>المسار:</b> اختر نقطة البداية والنهاية على الخريطة (أو ابحث بالاسم)، وأضف Waypoints عند الحاجة. راجع الطول/الحارات/السرعة ومدخلات الطريق. المصادر مُعلّمة (OSM/OSRM/مشتق/افتراضي/إدخال مستخدم).</li>'
        +'<li><b>بيانات المرور:</b> اختر تلقائي (مشتق/افتراضي) أو يدوي (إدخال مستخدم) للكثافة والحجم والسرعة وزمن الرحلة ومعدل الحوادث وCO2 والوقود. ملخص خط الأساس يُحسب من المدخلات.</li>'
        +'<li><b>السيناريوهات:</b> عدّل presets (MPR وتقسيم L1-L5). تأكد أن المجموع 100% أو استخدم Auto-adjust. استخدم Quick Apply (0/30/65).</li>'
        +'<li><b>التشغيل والتصدير:</b> اضغط Run engine on route أو Run all 9 presets للمقارنة. صدّر JSON أو PDF. المحرك هو سيناريو Ring Road القياسي؛ المسار يزوّد الطول/الحارات/السرعة فقط.</li>'
        +'</ol>'
        +'<div class="mt-4 p-3 bg-amber-50 border border-amber-200 rounded text-xs" dir="rtl"><b>ملاحظة أمانة:</b> لا أرقام بدون مصدر. القيم مُعلّمة (محرك/نموذج/مشتق/افتراضي/إدخال مستخدم). لا يوجد ادعاء للارتفاعات/الميول.</div>'
    }
  };
  var code = {
    en: {
      title:'Code Explanation (from actual code)',
      html:'<div class="space-y-3">'
        +'<div><b>Capacity (A1, headway model):</b> <code>C = 3600 / (tau + (len+gap)/v) * fHV</code> (veh/h/lane). Source: <code>assets/constants.js</code> / capacity functions. Parameters labeled assumed unless calibrated.</div>'
        +'<div><b>Engine run (SAE_EngineRuns):</b> seeded IDM/MOBIL simulation (fullIntegration.js). MPR sets AV share; AV types L1-L5 chosen by preset mix. Outputs used: speed, flow, vehicle count, rear-end/hour, min TTC (engine safety). Standard Ring Road scenario (route supplies length/lanes/speed only).</div>'
        +'<div><b>Routing/geometry:</b> OSRM route geometry + haversine length. Geocoding: Nominatim/Photon (OSM). OSM tags via Overpass (best-effort).</div>'
        +'<div><b>Emissions index:</b> model function <code>emissionsIndex()</code> (assumed model), not a field-measured emission factor unless stated.</div>'
        +'<div><b>Conflict metrics:</b> TTC/PET from engine trajectories (SSAM-style), rear-end per hour from engine safety output. Short window not a rate estimate.</div>'
        +'<h4 class="font-bold mt-2">References (groups)</h4>'
        +'<ul class="list-disc pl-5 text-xs space-y-1">'
        +'<li><b>Impact/capacity:</b> headway-based capacity model (A1) parameters in constants (assumed unless calibrated).</li>'
        +'<li><b>Safety:</b> SSAM TTC/PET thresholds (TTC &lt; 1.5s, PET &lt; 3.0s) — assumed thresholds in code.</li>'
        +'<li><b>Emissions:</b> emissionsIndex() assumed model; COPERT factors used in engine runs where available (labeled).</li>'
        +'<li><b>Standards/data:</b> SAE J3016 levels (L1-L5) for scenario naming; OSM/OSRM/Nominatim/Photon data sources (attributed).</li>'
        +'</ul></div>'
    },
    ar: {
      title:'شرح الكود (من الكود والمعادلات الفعلية)',
      html:'<div class="space-y-3" dir="rtl">'
        +'<div><b>السعة (A1 نموذج headway):</b> <code>C = 3600 / (tau + (len+gap)/v) * fHV</code> (مركبة/ساعة/حارة). المصدر: <code>assets/constants.js</code>. المعاملات افتراضية ما لم تُعاير.</div>'
        +'<div><b>تشغيل المحرك (SAE_EngineRuns):</b> محاكاة IDM/MOBIL ببذرة ثابتة. MPR تحدد نسبة AV وأنواع L1-L5 حسب preset. المخرجات المستخدمة: السرعة، التدفق، عدد المركبات، rear-end/h، min TTC. سيناريو Ring Road القياسي (المسار يزوّد الطول/الحارات/السرعة فقط).</div>'
        +'<div><b>المسار/الهندسة:</b> هندسة OSRM + طول haversine. Geocoding: Nominatim/Photon. وسوم OSM عبر Overpass (best-effort).</div>'
        +'<div><b>مؤشر الانبعاثات:</b> دالة <code>emissionsIndex()</code> (نموذج افتراضي) وليست معامل انبعاث ميداني إلا إذا ذُكر.</div>'
        +'<div><b>مقاييس التعارض:</b> TTC/PET من مسارات المحرك (نمط SSAM). نافذة قصيرة ليست تقدير معدل.</div>'
        +'<h4 class="font-bold mt-2">المراجع (مجموعات)</h4>'
        +'<ul class="list-disc pr-5 text-xs space-y-1">'
        +'<li><b>الأثر/السعة:</b> نموذج سعة headway (A1) بمعاملات ثابتة (افتراضية ما لم تُعاير).</li>'
        +'<li><b>السلامة:</b> عتبات SSAM (TTC &lt; 1.5s, PET &lt; 3.0s) — افتراضية في الكود.</li>'
        +'<li><b>الانبعاثات:</b> emissionsIndex() نموذج افتراضي؛ معاملات COPERT في تشغيل المحرك حيثما توفرت (موسومة).</li>'
        +'<li><b>المعايير/البيانات:</b> SAE J3016 لمستويات L1-L5؛ مصادر بيانات OSM/OSRM/Nominatim/Photon.</li>'
        +'</ul></div>'
    }
  };
  var content = (kind==='code'?code:howto)[lang] || (kind==='code'?code:howto).en;
  title.textContent = content.title;
  body.innerHTML = content.html;
  modal.classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', function(){
  try{ rpInitPresets(); }catch(e){}
  try{ rpRenderRefs(null); }catch(e){}
  try{ rpSetMpr((typeof mprValue!=='undefined'&&isFinite(+mprValue))?+mprValue:30); }catch(e){}
  // build corridor when lane/speed changed
  ['rp-lanes','rp-speed'].forEach(function(id){ var el=document.getElementById(id); if(el) el.addEventListener('change', function(){ if(_rpState.route) rpBuildCorridor(); }); });
});

// ─── Part C: Calibration upload (optional) ───
var _calActive = null; // {name,tool,toolVersion,date,author,source,status,country,raw}
var _calSkipped = false;
function _calWarningText(){
  if(_calActive){
    return 'Calibration: calibrated (user file) — '+(_calActive.name||'file')+' (user supplied, not verified by the platform).';
  }
  return 'Warning: Results are not fully valid (100%) without calibrated driver behavior from your own data. You can take the behavior parameters from Vissim, SUMO or field data.';
}
function _calRenderWarning(){
  var el=document.getElementById('cal-warning'); if(!el) return;
  var t=_calWarningText();
  el.textContent = t;
  el.className = 'mt-2 text-xs p-2 rounded border ' + (_calActive ? 'border-emerald-300 bg-emerald-50 text-emerald-800' : 'border-amber-300 bg-amber-50 text-amber-800');
}
function rpSkipCalibration(){
  _calSkipped = true;
  _calRenderWarning();
  _calSetStatus('Calibration skipped (optional). You can continue; results are not fully calibrated.');
  rpStepNext();
}

window.rpSkipCalibration = rpSkipCalibration;
function _calSetStatus(msg, isErr){
  var el=document.getElementById('cal-status'); if(!el) return;
  var isAr=(typeof currentLang!=='undefined' && currentLang==='ar');
  var text = msg;
  if(/Calibration skipped/.test(msg||'')) text = isAr ? 'تم تخطي المعايرة (اختياري). يمكنك المتابعة؛ النتائج غير معايرة.' : 'Calibration skipped (optional). You can continue; results are not fully calibrated.';
  if(/Reset to built-in/.test(msg||'')) text = isAr ? 'تمت إعادة القيم الافتراضية.' : 'Reset to built-in values (assumed).';
  if(/File too large/.test(msg||'')) text = isAr ? 'الملف كبير جدًا (الحد الأقصى 1 م.ب).' : 'File too large (max 1 MB).';
  if(/Calibration loaded/.test(msg||'')) text = isAr ? 'تم تحميل المعايرة (ملف مستخدم): '+(msg.replace(/^Calibration loaded \(user file\):\s*/,'')) : msg;
  if(/^Calibration rejected/.test(msg||'')) text = isAr ? 'رفضت المعايرة: '+(msg.replace(/^Calibration rejected:\s*/,'')) : msg;
  el.textContent=text; el.className='mt-3 text-xs '+(isErr?'text-red-600':'text-slate-600');
}
function _calRenderActive(){
  var el=document.getElementById('cal-active');
  var label = _calActive
    ? ('Active set: User upload: '+_calActive.name+' ('+_calActive.tool+' '+_calActive.toolVersion+', '+_calActive.date+') — user supplied, not verified by the platform')
    : 'Active set: Built-in, assumed';
  if(el) el.textContent=label;
  _calRenderWarning();
  // also show in open-data meta/footer by refreshing
  try{ if(typeof renderOpenDataMeta==='function') renderOpenDataMeta(); }catch(e){}
}
function _calRefreshUI(){
  var m=(typeof mprValue!=='undefined')?mprValue:((typeof rrMPR!=='undefined')?rrMPR:0);
  try{ if(typeof updateMPR==='function') updateMPR(m); else if(typeof updateAllModules==='function') updateAllModules(m); }catch(e){ try{ if(typeof updateAllModules==='function') updateAllModules(m); }catch(e2){} }
  try{ if(typeof updatePhysicsBox==='function') updatePhysicsBox(m); }catch(e){}
  try{ if(typeof renderCapacity==='function') renderCapacity(); }catch(e){}
  try{ if(typeof renderSankey==='function') renderSankey(); }catch(e){}
  try{ if(typeof rpRenderRefs==='function') rpRenderRefs(_rpState?_rpState.result:null); }catch(e){}
}
function calibrationReset(){
  _calActive=null;
  _calSkipped=false;
  _calSetStatus('Reset to built-in values (assumed).');
  _calRenderActive();
  _calRefreshUI();
}
function _calNum(v, name, min, max){
  if(typeof v!=='number' || !isFinite(v)) throw new Error(name+': must be a number');
  if(v<min||v>max) throw new Error(name+': out of range ['+min+', '+max+']');
  return v;
}
function _calStr(v, name){
  if(typeof v!=='string' || !v.trim()) throw new Error(name+': required string');
  return v.trim();
}
function validateCalibration(obj){
  if(!obj || typeof obj!=='object' || Array.isArray(obj)) throw new Error('root: must be a JSON object');
  if(obj.schema!=='sae-calibration-v1') throw new Error('schema: must be "sae-calibration-v1"');
  _calStr(obj.name,'name'); _calStr(obj.country,'country'); _calStr(obj.tool,'tool'); _calStr(obj.toolVersion,'toolVersion'); _calStr(obj.date,'date'); _calStr(obj.author,'author');
  if(!obj.road || typeof obj.road!=='object') throw new Error('road: required object');
  _calNum(obj.road.speedLimit_kmh,'road.speedLimit_kmh',5,200);
  _calNum(obj.road.lanes,'road.lanes',1,10);
  _calNum(obj.road.grade_pct,'road.grade_pct',-15,15);
  if(obj.road.capacityPerLane_vph!=null) _calNum(obj.road.capacityPerLane_vph,'road.capacityPerLane_vph',100,5000);
  if(obj.road.reactionFactor!=null) _calNum(obj.road.reactionFactor,'road.reactionFactor',0.1,3);
  _calStr(obj.road.source,'road.source'); _calStr(obj.road.status,'road.status');
  if(!obj.saeLevels || typeof obj.saeLevels!=='object') throw new Error('saeLevels: required object');
  ['L1','L2','L3','L4','L5'].forEach(function(k){
    var s=obj.saeLevels[k]; if(!s||typeof s!=='object') throw new Error('saeLevels.'+k+': required object');
    _calNum(s.reaction_s,'saeLevels.'+k+'.reaction_s',0,10);
    _calNum(s.minGap_m,'saeLevels.'+k+'.minGap_m',0,20);
    _calNum(s.accel_mps2,'saeLevels.'+k+'.accel_mps2',0,10);
    _calNum(s.decel_mps2,'saeLevels.'+k+'.decel_mps2',0,15);
    _calNum(s.sigma,'saeLevels.'+k+'.sigma',0,2);
    _calNum(s.desiredSpeed_mps,'saeLevels.'+k+'.desiredSpeed_mps',0,60);
    _calStr(s.source,'saeLevels.'+k+'.source'); _calStr(s.status,'saeLevels.'+k+'.status');
  });
  if(!obj.profiles || typeof obj.profiles!=='object' || Array.isArray(obj.profiles)) throw new Error('profiles: required object');
  Object.keys(obj.profiles).forEach(function(pk){
    var p=obj.profiles[pk]; if(!p||typeof p!=='object') throw new Error('profiles.'+pk+': required object');
    _calNum(p.reaction_s,'profiles.'+pk+'.reaction_s',0,10);
    _calNum(p.minGap_m,'profiles.'+pk+'.minGap_m',0,20);
    _calNum(p.accel_mps2,'profiles.'+pk+'.accel_mps2',0,10);
    _calNum(p.decel_mps2,'profiles.'+pk+'.decel_mps2',0,15);
    _calNum(p.sigma,'profiles.'+pk+'.sigma',0,2);
    _calNum(p.desiredSpeed_mps,'profiles.'+pk+'.desiredSpeed_mps',0,60);
    _calNum(p.length_m,'profiles.'+pk+'.length_m',1,30);
    _calStr(p.source,'profiles.'+pk+'.source'); _calStr(p.status,'profiles.'+pk+'.status');
  });
  return obj;
}
function calibrationUpload(ev){
  var file=ev && ev.target && ev.target.files && ev.target.files[0];
  if(!file) return;
  if(file.size > 1024*1024){ _calSetStatus('File too large (max 1 MB).', true); ev.target.value=''; return; }
  var reader=new FileReader();
  reader.onload=function(){
    try{
      var obj=JSON.parse(String(reader.result||''));
      validateCalibration(obj);
      _calActive = { name:obj.name, tool:obj.tool, toolVersion:obj.toolVersion, date:obj.date, author:obj.author, source:obj.source||'', country:obj.country, raw:obj };
      _calSkipped = false;
      _calSetStatus('Calibration loaded (user file): '+obj.name+' ['+obj.tool+' '+obj.toolVersion+'] — user supplied, not verified by the platform.');
      _calRenderActive();
      _calRefreshUI();
    }catch(e){
      _calSetStatus('Calibration rejected: '+(e&&e.message?e.message:e), true);
    }
  };
  reader.readAsText(file);
  ev.target.value='';
}
function getActiveCalibration(){ return _calActive; }
// ─── 2. MORE MENU ───
function toggleMoreMenu() {
    var m = document.getElementById('more-menu');
    if (m) m.classList.toggle('hidden');
    var t = document.getElementById('tools-menu'); if(t) t.classList.add('hidden');
}
function toggleToolsMenu() {
    var m = document.getElementById('tools-menu');
    if (m) m.classList.toggle('hidden');
    var more = document.getElementById('more-menu'); if(more) more.classList.add('hidden');
}
document.addEventListener('click', function(e){
  var toolsBtn=document.getElementById('tools-btn');
  var toolsMenu=document.getElementById('tools-menu');
  if(toolsMenu && toolsBtn && !toolsBtn.contains(e.target) && !toolsMenu.contains(e.target)) toolsMenu.classList.add('hidden');
  var moreBtn=document.getElementById('more-btn');
  var moreMenu=document.getElementById('more-menu');
  if(moreMenu && moreBtn && !moreBtn.contains(e.target) && !moreMenu.contains(e.target)) moreMenu.classList.add('hidden');
});

// ─── 2b. MOBILE NAVIGATION DRAWER ───
function toggleMobileNav() {
    var drawer = document.getElementById('mobile-nav-drawer');
    var backdrop = document.getElementById('mobile-nav-backdrop');
    if (!drawer || !backdrop) return;
    var isOpen = drawer.classList.contains('open');
    if (isOpen) {
        drawer.classList.remove('open');
        backdrop.classList.add('hidden');
        document.body.style.overflow = '';
    } else {
        drawer.classList.add('open');
        backdrop.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}
function menuGoMobile(href) {
    toggleMobileNav();
    var sel = href;
    if (sel && typeof sel !== 'string' && sel.getAttribute) sel = sel.getAttribute('href');
    if (!sel && this && this.getAttribute) sel = this.getAttribute('href');
    if (!sel || typeof sel !== 'string') return;
    if (/^https?:/i.test(sel) && sel.indexOf('#') >= 0) sel = sel.slice(sel.indexOf('#'));
    var el = document.querySelector(sel);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}
document.addEventListener('click', function (e) {
    var more = document.getElementById('more-menu');
    if (!more || more.classList.contains('hidden')) return;
    if (!e.target.closest('#more-menu') && !e.target.closest('#more-btn')) more.classList.add('hidden');
});
function _go(sel, caseV) {
    if (caseV && !document.body.classList.contains('view-case')) setView('case');
    var el = document.querySelector(sel);
    if (el) setTimeout(function () { el.scrollIntoView({ behavior: 'smooth' }); }, 160);
}
function menuGo(el) { el = el || this; if (!el || !el.getAttribute) return; _go(el.getAttribute('href'), false); }
function menuGoCase(el) { el = el || this; if (!el || !el.getAttribute) return; _go(el.getAttribute('href'), true); }

// ─── 3. THEME ENGINE ───
function applyTheme(theme) {
    document.documentElement.classList.toggle('sae-dark', theme === 'dark');
    var ic = document.getElementById('theme-icon');
    if (ic) ic.textContent = theme === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19';
    document.querySelectorAll('.theme-icon-mirror').forEach(function(el){ el.textContent = ic ? ic.textContent : (theme==='dark'?'☀️':'🌙'); });
    try { localStorage.setItem('sae-theme', theme); } catch (e) {}
    if (typeof Chart !== 'undefined') {
        Chart.defaults.color = theme === 'dark' ? '#cbd5e1' : '#334155';
        Chart.defaults.borderColor = theme === 'dark' ? '#24344f' : '#e2e8f0';
        Chart.defaults.font.family = "'Inter', sans-serif";
    }
    setTimeout(function () {
        ['renderSSAMChart', 'renderForecastChart'].forEach(function (fn) {
            try { if (typeof window[fn] === 'function') window[fn](); } catch (err) {}
        });
        if (fleetChartA) { fleetChartA.options.scales.x.ticks.color = theme === 'dark' ? '#cbd5e1' : '#334155'; fleetChartA.options.scales.y.ticks.color = theme === 'dark' ? '#cbd5e1' : '#334155'; fleetChartA.options.scales.x.grid.color = theme === 'dark' ? '#24344f' : '#e2e8f0'; fleetChartA.options.scales.y.grid.color = theme === 'dark' ? '#24344f' : '#e2e8f0'; fleetChartA.update(); }
        if (fleetChartB) { fleetChartB.options.scales.x.ticks.color = theme === 'dark' ? '#cbd5e1' : '#334155'; fleetChartB.options.scales.y.ticks.color = theme === 'dark' ? '#cbd5e1' : '#334155'; fleetChartB.options.scales.x.grid.color = theme === 'dark' ? '#24344f' : '#e2e8f0'; fleetChartB.options.scales.y.grid.color = theme === 'dark' ? '#24344f' : '#e2e8f0'; fleetChartB.update(); }
    }, 60);
}
function toggleTheme() {
    var dark = document.documentElement.classList.toggle('sae-dark');
    applyTheme(dark ? 'dark' : 'light');
    updateURL();
}
document.addEventListener('DOMContentLoaded', function () {
    applyTheme(document.documentElement.classList.contains('sae-dark') ? 'dark' : 'light');
});

// ─── 4. UNITS ENGINE ───
function getUnits() {
    try { return localStorage.getItem('sae-units') || 'metric'; } catch (e) { return 'metric'; }
}
function fmtKmh(v) {
    v = +v;
    return getUnits() === 'imp' ? (v * 0.621371).toFixed(0) + ' mph' : v + ' km/h';
}
function toggleUnits() {
    var next = getUnits() === 'imp' ? 'metric' : 'imp';
    try { localStorage.setItem('sae-units', next); } catch (e) {}
    refreshUnits(); updateURL();
}
function refreshUnits() {
    var btn = document.getElementById('unit-toggle');
    if (btn) btn.textContent = getUnits() === 'imp' ? 'mph' : 'km/h';
    if (typeof WORKZONE !== 'undefined' && document.getElementById('iw-speed-wz'))
        document.getElementById('iw-speed-wz').textContent = fmtKmh(WORKZONE.speedLimit);
    if (window._lastHV && document.getElementById('iw-hv-speed'))
        document.getElementById('iw-hv-speed').textContent = fmtKmh(window._lastHV);
}

// ─── 3c. CORRIDOR LENGTH (A5, computed from geometry; one value) ───
var _corridorLengthKm = null;
function corridorLengthKm() {
    if (_corridorLengthKm != null) return _corridorLengthKm;
    var pts = (typeof RING_CENTERLINE_REAL !== 'undefined' && RING_CENTERLINE_REAL && RING_CENTERLINE_REAL.length > 10)
        ? RING_CENTERLINE_REAL
        : ((typeof RING_ROAD_COORDS !== 'undefined' && RING_ROAD_COORDS) ? RING_ROAD_COORDS.map(function (p) { return [p.lat, p.lng]; }) : []);
    var toR = Math.PI / 180, R = 6371.0088, oneWay = 0;
    for (var i = 1; i < pts.length; i++) {
        var a = pts[i - 1], b = pts[i];
        var dLat = (b[0] - a[0]) * toR, dLng = (b[1] - a[1]) * toR;
        var s = Math.sin(dLat / 2) * Math.sin(dLat / 2)
              + Math.cos(a[0] * toR) * Math.cos(b[0] * toR) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
        oneWay += 2 * R * Math.asin(Math.sqrt(s));
    }
    _corridorLengthKm = Math.round(oneWay * 2 * 100) / 100;
    return _corridorLengthKm;
}
function corridorLengthPerDirectionKm() {
    return Math.round((corridorLengthKm() / 2) * 100) / 100;
}
function corridorLengthLabel() {
    var perDir = corridorLengthPerDirectionKm().toFixed(2);
    var total = corridorLengthKm().toFixed(2);
    var per = (typeof t === 'function') ? t('corridor_per_dir') : 'per direction';
    var tot = (typeof t === 'function') ? t('corridor_total') : 'total two-way';
    return perDir + ' km ' + per + ' (' + total + ' km ' + tot + ')';
}
function renderCorridorLength() {
    var label = corridorLengthLabel();
    document.querySelectorAll('.corridor-length').forEach(function (el) { el.textContent = label; });
}

// ─── 4a. OPEN DATA META (A3/A12, generated from assets/constants.js) ───
function renderOpenDataMeta() {
    var el = document.getElementById('open-data-meta');
    if (!el || !SAE_K || !SAE_K.meta) return;
    var m = SAE_K.meta;
    var commit = (typeof _saeCommitId !== 'undefined' && _saeCommitId) ? _saeCommitId : (m.commit || 'unknown');
    el.innerHTML = t('od_version') + ' ' + m.version + ' · ' + m.buildDate + ' · '
        + t('od_commit') + ' ' + commit + ' · '
        + t('od_license') + ' ' + m.license + ' · '
        + t('od_repo') + ': <a class="underline text-cyan-300" href="' + m.repo + '" target="_blank" rel="noopener">'
        + m.repo.replace(/^https?:\/\//, '') + '</a>';
    var cal = (typeof getActiveCalibration === 'function') ? getActiveCalibration() : null;
    var calLabel = cal ? ('User upload: ' + cal.name + ' [' + cal.tool + ' ' + cal.toolVersion + ', ' + cal.date + '] — user supplied, not verified') : 'Built-in, assumed';
    var calEl = document.getElementById('cal-active'); if (calEl) calEl.textContent = 'Active set: ' + calLabel;
    var footer = document.getElementById('footer-build-meta');
    if (footer) footer.textContent = 'v' + m.version + ' · ' + m.buildDate + ' · ' + commit + ' · ' + m.license + ' · ' + calLabel;
}

// ─── 4b. PARAMETER REGISTER (A2, generated from assets/constants.js) ───
function renderParameterRegister() {
    var host = document.getElementById('param-register');
    if (!host || !SAE_K || typeof SAE_K.register !== 'function') return;
    var rows = SAE_K.register();
    var h = '<h3 class="text-xl font-bold text-slate-800 mb-2">' + t('pref_title') + '</h3>'
          + '<p class="text-slate-600 text-sm mb-4">' + t('pref_desc') + '</p>'
          + '<div class="overflow-x-auto rounded-xl border border-slate-200">'
          + '<table class="w-full text-xs md:text-sm text-left">'
          + '<thead class="bg-slate-100 text-slate-700"><tr>'
          + '<th class="px-3 py-2">' + t('pref_col_param') + '</th>'
          + '<th class="px-3 py-2">' + t('pref_col_value') + '</th>'
          + '<th class="px-3 py-2">' + t('pref_col_unit') + '</th>'
          + '<th class="px-3 py-2">' + t('pref_col_source') + '</th>'
          + '<th class="px-3 py-2">' + t('pref_col_status') + '</th>'
          + '</tr></thead><tbody>';
    rows.forEach(function (r, i) {
        var statusTxt = r.status === 'derived' ? t('pref_status_derived') : t('pref_status_assumed');
        var statusCls = r.status === 'derived' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800';
        h += '<tr class="' + (i % 2 ? 'bg-slate-50' : 'bg-white') + ' border-t border-slate-200">'
           + '<td class="px-3 py-2 font-mono text-slate-800">' + r.group + '.' + r.key + '</td>'
           + '<td class="px-3 py-2 font-mono">' + r.value + '</td>'
           + '<td class="px-3 py-2 text-slate-600">' + r.unit + '</td>'
           + '<td class="px-3 py-2 text-slate-600">' + r.source + '</td>'
           + '<td class="px-3 py-2"><span class="inline-block text-[10px] px-2 py-0.5 rounded ' + statusCls + '">' + statusTxt + '</span></td>'
           + '</tr>';
    });
    h += '</tbody></table></div>';
    host.innerHTML = h;
}

// ─── 5. CAPACITY (single headway-based function, A1) ───
function capacityAtMPR(mpr) {
    // Delegates to capacityFor(): C = 3600 / (tau + (len+gap)/v) * fHV.
    // 1,800 / 3,200 are reference bands only (assumed), not the model.
    return capacityFor(mpr).C;
}

// ─── 6. SHARE STATE ───
// ─── 7. FIELD-DATA RENDERERS ───
var RING_CENTERLINE_REAL = [[30.14948, 31.417706], [30.149493, 31.417037], [30.150132, 31.416036], [30.15074, 31.415007], [30.151348, 31.413978], [30.152005, 31.412982], [30.152671, 31.412], [30.153348, 31.411028], [30.154025, 31.410056], [30.154711, 31.409093], [30.1554, 31.40813], [30.156131, 31.407208], [30.156899, 31.406327], [30.157675, 31.405459], [30.158419, 31.404561], [30.159059, 31.403566], [30.159586, 31.402486], [30.159991, 31.401338], [30.160351, 31.400163], [30.160758, 31.399005], [30.161222, 31.397878], [30.161698, 31.396761], [30.162164, 31.395636], [30.162614, 31.394505], [30.163022, 31.393353], [30.163401, 31.392187], [30.163757, 31.391012], [30.164111, 31.389835], [30.164434, 31.388648], [30.164719, 31.387449], [30.164999, 31.386244], [30.165262, 31.385037], [30.165496, 31.383822], [30.165706, 31.382602], [30.165895, 31.381376], [30.166061, 31.380146], [30.166204, 31.378912], [30.166328, 31.377676], [30.16643, 31.376436], [30.166494, 31.375194], [30.16655, 31.373951], [30.166583, 31.372707], [30.166607, 31.371462], [30.166594, 31.370218], [30.166559, 31.368974], [30.166501, 31.367733], [30.166419, 31.366494], [30.166315, 31.365253], [30.166189, 31.364017], [30.166039, 31.362784], [30.165877, 31.361553], [30.165715, 31.360321], [30.165552, 31.359089], [30.165389, 31.357856], [30.165217, 31.356628], [30.165054, 31.355395], [30.164902, 31.35416], [30.16474, 31.352929], [30.164578, 31.351698], [30.164416, 31.350466], [30.164237, 31.349238], [30.164075, 31.348006], [30.163918, 31.346772], [30.163766, 31.34554], [30.163604, 31.344309], [30.163447, 31.343075], [30.163307, 31.341839], [30.163185, 31.340601], [30.16308, 31.33936], [30.162983, 31.33812], [30.162905, 31.336876], [30.162838, 31.335634], [30.162806, 31.334386], [30.162767, 31.333141], [30.162747, 31.331894], [30.162757, 31.330647], [30.162782, 31.329401], [30.162836, 31.328156], [30.162889, 31.326912], [30.162953, 31.32567], [30.163017, 31.324424], [30.163082, 31.323181], [30.163146, 31.321937], [30.163211, 31.320694], [30.163275, 31.31945], [30.163313, 31.318208], [30.163282, 31.316966], [30.163203, 31.315725], [30.163124, 31.314482], [30.163031, 31.313241], [30.162951, 31.311999], [30.162872, 31.310756], [30.162804, 31.309513], [30.16272, 31.308273], [30.162544, 31.307048], [30.162516, 31.305793], [30.162815, 31.304587], [30.16324, 31.303439], [30.163663, 31.302293], [30.164087, 31.301146], [30.164511, 31.3], [30.164935, 31.298854], [30.165273, 31.29768], [30.165446, 31.29646], [30.165449, 31.295224], [30.165297, 31.293998], [30.164985, 31.292814], [30.164533, 31.291692], [30.163926, 31.290672], [30.163179, 31.289786], [30.162358, 31.288973], [30.161541, 31.288156], [30.160731, 31.287326], [30.16001, 31.28639], [30.159385, 31.285366], [30.158848, 31.284282], [30.158317, 31.283196], [30.157786, 31.282111], [30.157255, 31.281025], [30.156724, 31.27994], [30.156192, 31.278855], [30.155662, 31.277771], [30.15513, 31.276684], [30.154599, 31.275599], [30.154053, 31.274523], [30.153522, 31.273438], [30.15299, 31.272353], [30.152474, 31.271258], [30.151943, 31.270175], [30.151419, 31.269085], [30.150928, 31.267971], [30.150512, 31.266817], [30.150157, 31.265637], [30.149881, 31.26443], [30.149649, 31.26321], [30.149481, 31.261977], [30.149377, 31.260735], [30.149336, 31.259486], [30.149337, 31.258239], [30.149337, 31.256996], [30.149337, 31.255747], [30.14932, 31.254503], [30.149393, 31.253257], [30.149426, 31.252016], [30.149443, 31.250771], [30.14946, 31.249525], [30.149478, 31.248281], [30.1495, 31.247035], [30.149499, 31.245789], [30.149516, 31.244544], [30.149548, 31.243299], [30.149565, 31.242054], [30.149583, 31.240808], [30.149591, 31.239565], [30.149557, 31.238322], [30.149502, 31.237077], [30.149454, 31.235833], [30.149368, 31.234593], [30.149265, 31.233354], [30.14916, 31.232114], [30.149048, 31.230876], [30.148936, 31.229637], [30.148848, 31.228394], [30.148796, 31.227148], [30.14877, 31.225902], [30.148744, 31.224657], [30.148718, 31.223412], [30.148693, 31.222167], [30.149032, 31.221982]];
var BLACKSPOTS = [{"n": "تبادل مؤسسة الزكاة", "en": "El-Zakat Foundation Interchange", "frac": 0.33, "imp": -0.65, "cause": "عبور مشاة عشوائي + تجمعات ميكروباص قرب مداخل المرج"}, {"n": "محور الرشاحة (الخصوص)", "en": "El-Rashah Axis (El-Khosous)", "frac": 0.45, "imp": -0.75, "cause": "سلوك الميكروباص يقلل سعة الحارة اليمنى حتى 40%"}, {"n": "كبري المسترود", "en": "Mostorod Bridge", "frac": 0.8, "imp": -0.5, "cause": "اندماج شاحنات ثقيلة من طريق الإسماعيلية القنوية"}, {"n": "مخرج المرج الجديد", "en": "New El-Marg Exit", "frac": 0.38, "imp": -0.8, "cause": "تشبع توكتوك وميكروباص مع تراجع طابور حتى 3 كم على الدائري"}, {"n": "تبادل القليوبية", "en": "Qalyub Interchange (Alex Agri Rd)", "frac": 1.0, "imp": -0.6, "cause": "اختناق إنشائي عند الدمج مع طريق الإسكندرية الزراعي"}];
var BASSOU_COUNTS = [["ملاكي", 1.0, 814, 586], ["ميكروباص", 1.5, 306, 284], ["أتوبيس", 2.5, 57, 65], ["ربع نقل", 2.0, 344, 312], ["نصف نقل", 2.5, 204, 141], ["موتوسيكل وأخرى", 0.33, 150, 153]];
var SIM_TRAVELTIME = [["Conventional (SAE 0)", 1155, 503.4, 2.93], ["L1 Assist", 188, 384.6, 4.17], ["L2 Partial", 142, 360.6, 5.89], ["L3 Conditional", 158, 309.8, 7.07], ["L4 High", 163, 282.7, 7.5], ["L5 Full", 156, 314.1, 7.5]];
var FEATURES = [{"no": 1, "feat": "Forward Collision Avoidance", "desc": "Intervenes with automatic braking faster than human reaction.", "level": "2--5", "tech": "AEB & Radar"}, {"no": 2, "feat": "Thermal Night Vision", "desc": "Detects objects in total darkness via thermal emissions.", "level": "3--5", "tech": "FIR Sensors"}, {"no": 3, "feat": "Platooning", "desc": "Vehicles traveling in a synchronized convoy to reduce drag.", "level": "4--5", "tech": "V2V Comms"}, {"no": 4, "feat": "Surround Laser Scanning", "desc": "Real-time 3D mapping of the environment with precision.", "level": "3--5", "tech": "LiDAR 3D"}, {"no": 5, "feat": "Dynamic Energy Efficiency", "desc": "Path and speed optimization based on road topography.", "level": "4--5", "tech": "Eco-Routing"}, {"no": 6, "feat": "Full Automated Valet Parking", "desc": "Vehicle searches for a spot and parks without passengers.", "level": "4", "tech": "Ultrasonic"}, {"no": 7, "feat": "Human Behavior Prediction", "desc": "Predicts pedestrian intent to cross before the action begins.", "level": "4--5", "tech": "Deep Learning"}, {"no": 8, "feat": "Over-the-Air (OTA) Updates", "desc": "Cloud-based software upgrades without physical maintenance.", "level": "2--5", "tech": "OTA / Cloud"}, {"no": 9, "feat": "Disability Independence", "desc": "Enables blind individuals to commute without a human escort.", "level": "5", "tech": "HMI AI"}, {"no": 10, "feat": "Smart Intersection Management", "desc": "Coordination with traffic lights to cross without stopping.", "level": "5", "tech": "V2X Protocols"}, {"no": 11, "feat": "Headway Distance Reduction", "desc": "Increases road capacity by minimizing gaps between vehicles.", "level": "4--5", "tech": "mmWave Radar"}, {"no": 12, "feat": "Live HD Mapping", "desc": "Maps that update instantly to include roadworks and hazards.", "level": "3--4", "tech": "HD Mapping"}, {"no": 13, "feat": "Vital Signs Monitoring", "desc": "Re-routes to a hospital upon detecting a heart attack.", "level": "4--5", "tech": "Bio-Sensors"}, {"no": 14, "feat": "Urban Space Reclamation", "desc": "Converting parking lots into green community spaces.", "level": "4--5", "tech": "Fleet AI"}, {"no": 15, "feat": "Mobile Office Concept", "desc": "Rotating seats and removing controls for a productive cabin.", "level": "4--5", "tech": "Modular Design"}, {"no": 16, "feat": "Fog Penetration Vision", "desc": "Radar waves to provide digital visibility in dense fog.", "level": "4--5", "tech": "GPR / Radar"}, {"no": 17, "feat": "Emergency Vehicle Detection", "desc": "Identifies sirens and clears the path immediately.", "level": "4--5", "tech": "Audio Pattern"}, {"no": 18, "feat": "Intelligent Regen-Braking", "desc": "Captures kinetic energy to charge batteries during slowing.", "level": "4--5", "tech": "Energy Recovery"}, {"no": 19, "feat": "Pedestrian Intent Analysis", "desc": "Reads body language to determine intent to cross.", "level": "4--5", "tech": "Computer Vision"}, {"no": 20, "feat": "Real-time Path Planning", "desc": "Calculates safest path during sudden obstacles instantly.", "level": "4--5", "tech": "Path Planning"}, {"no": 21, "feat": "Insurance Premium Reduction", "desc": "Lower insurance costs due to reliance on reliable software.", "level": "5", "tech": "Actuarial AI"}, {"no": 22, "feat": "Automated Self-Charging", "desc": "Vehicle re-routes to a dock and plugs in robotically.", "level": "4--5", "tech": "Robotic Plug"}, {"no": 23, "feat": "Speed Synchronization", "desc": "Synchronizing fleet speeds to prevent traffic waves.", "level": "3--5", "tech": "Edge Computing"}, {"no": 24, "feat": "Drive-by-Wire Systems", "desc": "Replacing mechanical links with full electronic controls.", "level": "5", "tech": "Drive-by-Wire"}, {"no": 25, "feat": "Autonomous Delivery (Robo-van)", "desc": "Last-mile delivery bots for automated doorstep service.", "level": "4--5", "tech": "Last-mile AI"}, {"no": 26, "feat": "Tire Longevity Optimization", "desc": "Precise torque distribution to prevent uneven wear.", "level": "4--5", "tech": "Torque Vectoring"}, {"no": 27, "feat": "Immersive In-car Entertainment", "desc": "Converting windows into smart AR/VR interactive displays.", "level": "4--5", "tech": "In-car AR/VR"}, {"no": 28, "feat": "Predictive Diagnostics", "desc": "Automated maintenance requests before mechanical failure.", "level": "2--5", "tech": "Predictive Maint"}, {"no": 29, "feat": "Cyber Encryption", "desc": "Protecting passenger data and travel routes from hacking.", "level": "4--5", "tech": "Cybersecurity"}, {"no": 30, "feat": "Moral Logic Algorithms", "desc": "Programmed fair decision-making in moral dilemmas.", "level": "5", "tech": "Moral Logic"}, {"no": 31, "feat": "Travel Time Reduction", "desc": "Illustrative claim: travel-time reduction via dynamic routing (not measured on this corridor).", "level": "4--5", "tech": "Dynamic Routing"}, {"no": 32, "feat": "Rear-End Collision Zeroing", "desc": "Eliminating serial crashes via digital coordination.", "level": "3--5", "tech": "V2V Comms"}, {"no": 33, "feat": "Road Capacity Expansion", "desc": "Illustrative claim: higher lane capacity by reducing digital buffers (not measured on this corridor).", "level": "5", "tech": "CACC Tech"}, {"no": 34, "feat": "Congestion Dissipation", "desc": "Preventing \"phantom traffic\" via steady-flow speeds.", "level": "4--5", "tech": "Flow Control AI"}, {"no": 35, "feat": "Wait Time Reduction", "desc": "Proactive vehicle distribution in high-demand zones.", "level": "5", "tech": "Demand Prediction"}, {"no": 36, "feat": "Carbon Footprint Mitigation", "desc": "Illustrative claim: emission reduction via electric fleet optimization (not measured on this corridor).", "level": "4--5", "tech": "Eco-Driving"}, {"no": 37, "feat": "Intersection Delay Efficiency", "desc": "Illustrative claim: delay reduction via stop-free coordination (not measured on this corridor).", "level": "5", "tech": "V2I Intersection"}, {"no": 38, "feat": "Brake & Tire Emission Savings", "desc": "Reducing particles via smooth electromagnetic braking.", "level": "4--5", "tech": "Regen-Braking"}, {"no": 39, "feat": "\"Dead Space\" Reclamation", "desc": "Converting parking surfaces to green belts.", "level": "5", "tech": "Fleet Management"}, {"no": 40, "feat": "Transit Flow Integration", "desc": "Syncing AV buses with private cars to prevent overlap.", "level": "4--5", "tech": "Multi-Modal Sync"}];

function renderTravelTimes() {
    var el = document.getElementById('fd-sim-table'); if (!el) return;
    var distKm = 3.05; // segment distance used for this table (km)
    var base = SIM_TRAVELTIME[0][2], h = '';
    SIM_TRAVELTIME.forEach(function (r) {
        var save = (base - r[2]) / base * 100;
        var col = save >= 38 ? '#22c55e' : save >= 25 ? '#84cc16' : save > 0 ? '#eab308' : '#ef4444';
        // Recompute speed from distance and time (not stored m/s) to avoid stale/wrong column values.
        var speedKmh = distKm / (r[2] / 3600);
        h += '<tr class="border-b border-slate-700"><td class="py-1.5">' + r[0] + '</td>'
          + '<td class="text-center font-mono">' + r[1] + '</td>'
          + '<td class="text-center font-mono">' + r[2].toFixed(0) + 's</td>'
          + '<td class="text-center font-mono">' + speedKmh.toFixed(1) + '</td>'
          + '<td class="text-center font-bold" style="color:' + col + '">' + (r[0].indexOf('Conventional')>=0 ? '—' : (save>0?'-':'+' ) + Math.abs(save).toFixed(1) + '%') + '</td></tr>';
    });
    el.innerHTML = h;
    var best = Math.min.apply(null, SIM_TRAVELTIME.slice(1).map(function (r) { return r[2]; }));
    var kEl = document.getElementById('fd-sector-kpi');
    if (kEl) kEl.textContent = '-' + (base - best).toFixed(0) + 's (' + ((base - best) / base * 100).toFixed(1) + '%)';
}
function renderBlackSpots() {
    var el = document.getElementById('fd-blackspots'); if (!el) return;
    var h = '';
    BLACKSPOTS.forEach(function (b, i) {
        var sev = b.imp <= -0.75 ? 'bg-red-500' : b.imp <= -0.6 ? 'bg-orange-500' : 'bg-yellow-500';
        h += "<div class='flex items-start gap-3 p-2 rounded-lg bg-slate-800/70 mb-2 cursor-pointer hover:ring-1 ring-orange-500/50 transition' data-call-click='focusBlackSpot' data-args='" + JSON.stringify([i]) + "'>"
          + '<span class="' + sev + ' text-white text-xs font-bold px-2 py-1 rounded shrink-0" dir="ltr">' + b.imp.toFixed(2) + '</span>'
          + '<div><div class="font-semibold text-sm">' + b.n
          + ' <span class="text-xs text-slate-400" dir="ltr">' + b.en + '</span></div>'
          + '<div class="text-xs text-slate-300 mt-0.5">' + b.cause + '</div></div></div>';
    });
    el.innerHTML = h;
}
function renderCounts() {
    var el = document.getElementById('fd-counts'); if (!el) return;
    var tot = 0, pcu = 0, tot2 = 0, pcu2 = 0, h = '';
    BASSOU_COUNTS.forEach(function (r) {
        tot += r[2]; pcu += r[2] * r[1]; tot2 += r[3]; pcu2 += r[3] * r[1];
        h += '<tr class="border-b border-slate-700"><td class="py-1.5">' + r[0] + '</td>'
          + '<td class="text-center font-mono">' + r[1].toFixed(2) + '</td>'
          + '<td class="text-center font-mono text-cyan-400">' + r[2] + '</td>'
          + '<td class="text-center font-mono">' + (r[2] * r[1]).toFixed(0) + '</td>'
          + '<td class="text-center font-mono text-cyan-400">' + r[3] + '</td></tr>';
    });
    h += '<tr class="border-t-2 border-slate-500 font-bold"><td class="py-2">الإجمالي</td><td></td>'
      + '<td class="text-center font-mono">' + tot + '</td>'
      + '<td class="text-center font-mono text-green-400">' + pcu.toFixed(0) + '</td>'
      + '<td class="text-center font-mono">' + tot2 + '</td></tr>'
      + '<tr class="text-xs text-slate-400"><td colspan="5">معدل بالساعة (×4): عدلي منصور '
      + Math.round(pcu * 4) + ' PCU/h | 6 أكتوبر ' + Math.round(pcu2 * 4)
      + ' PCU/h — محطة باسوس، نافذة 30 دقيقة واحدة (10:00–10:30)، الاتجاهان: عدلي منصور / 6 أكتوبر، التاريخ/عدد الحارات: غير مُسجّل في المصدر</td></tr>';
    el.innerHTML = h;
}
function renderKPI() {
    var el = document.getElementById('fd-kpi'); if (!el) return;
    var cards = [
        ['Conventional 2024', '#ef4444', '1,800–2,000 veh/h/l (illustrative, not simulated; assumed ref.)', '140–180 min / 100km (illustrative, not simulated; assumed)', 'الحالة الراهنة'],
        ['Mixed L2/L3', '#f59e0b', '2,200–2,400 (+20%) (illustrative, not simulated; assumed)', '110–130 min (+25%) (illustrative, not simulated; assumed)', 'مختلط'],
        ['Full Auto L4/L5', '#22c55e', '3,060–3,200 (+70–78%) (illustrative, not simulated; assumed ref.)', '60–75 min (أسرع 55%) (illustrative, not simulated; assumed)', 'المستقبل']
    ];
    var h = '<div class="grid grid-cols-1 md:grid-cols-3 gap-3">';
    cards.forEach(function (cd) {
        h += '<div class="bg-slate-800 rounded-xl p-4 border-t-4" style="border-color:' + cd[1] + '">'
          + '<div class="text-xs text-slate-400 mb-1">' + cd[4] + ' <span dir="ltr" class="font-semibold" style="color:' + cd[1] + '">' + cd[0] + '</span></div>'
          + '<div class="font-mono text-sm">السعة: <b>' + cd[2] + '</b></div>'
          + '<div class="font-mono text-sm mt-1">زمن اللوب: <b>' + cd[3] + '</b></div></div>';
    });
    h += '</div><p class="text-[11px] text-slate-500 mt-2">التوسعة القومية 4←8 حارات + ITS/V2I — تقدير توضيحي مضاعف للأثر (MoT 2023 / GARBLT 2024)، ليس نتيجة قياس</p>';
    el.innerHTML = h;
}
function renderFeatures(q) {
    var el = document.getElementById('feat-table'); if (!el) return;
    q = (q || '').toLowerCase();
    var h = '';
    FEATURES.forEach(function (f) {
        var blob = (f.feat + ' ' + f.desc + ' ' + f.level + ' ' + f.tech).toLowerCase();
        if (q && blob.indexOf(q) === -1) return;
        h += '<tr class="border-b border-slate-700 hover:bg-slate-800/60">'
          + '<td class="py-1.5 px-1 font-mono text-slate-500">' + f.no + '</td>'
          + '<td class="py-1.5 font-medium">' + f.feat
          + '<div class="text-[10px] text-slate-400 font-normal">' + f.desc + '</div></td>'
          + '<td class="text-center"><span class="text-[10px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.5 rounded" dir="ltr">' + f.level + '</span></td>'
          + '<td class="text-center text-xs text-emerald-300">' + f.tech + '</td></tr>';
    });
    el.innerHTML = h || '<tr><td colspan="4" class="text-center text-slate-500 py-3">لا نتائج</td></tr>';
}

// ─── 8. BLACKSPOT → MAP FOCUS ───
var _bsMarker = null, _bsIW = null;
function focusBlackSpot(i) {
    var b = BLACKSPOTS[i]; if (!b || b.frac == null || typeof rrMap === 'undefined' || !rrMap) return;
    var p = RING_CENTERLINE_REAL[Math.min(RING_CENTERLINE_REAL.length - 1,
            Math.round(b.frac * (RING_CENTERLINE_REAL.length - 1)))];
    var latlng = [p[0], p[1]];
    var content = '<div style="min-width:220px;font-family:Tahoma"><b>' + b.n + '</b><br>'
        + '<small style="color:#555" dir="ltr">' + b.en + '</small><hr style="margin:4px 0">'
        + '<span style="font-size:12px">' + b.cause + '</span><br>'
        + '<span style="color:#ea580c;font-weight:bold">Speed impact: ' + b.imp.toFixed(2) + '</span></div>';
    // Leaflet / OpenStreetMap path
    if (typeof L !== 'undefined' && rrMap && typeof rrMap.setView === 'function') {
        if (!_bsMarker) {
            _bsMarker = L.circleMarker(latlng, { radius: 10, color: '#fff', weight: 3, fillColor: '#f97316', fillOpacity: 0.95 }).addTo(rrMap);
            _bsIW = null;
        } else {
            _bsMarker.setLatLng(latlng);
        }
        _bsMarker.bindPopup(content).openPopup();
        rrMap.setView(latlng, Math.max(rrMap.getZoom ? rrMap.getZoom() : 12, 13));
        return;
    }
    // No map fallback: Leaflet/OSM is the only supported map runtime.
}

// ─── 9. CASE INTERCHANGES + LEGEND ───
var CASE_IC = [
    { frac: 0.00, ar: 'موقف السلام / عدلي منصور', en: 'Salam Terminal', type: 'terminal', icon: '🚏' },
    { frac: 0.33, ar: 'تبادل مؤسسة الزكاة', en: 'El-Zakat Interchange', type: 'interchange', icon: '🔄' },
    { frac: 0.38, ar: 'مخرج المرج الجديد', en: 'New El-Marg Exit', type: 'exit', icon: '↗' },
    { frac: 0.45, ar: 'محور الرشاحة (الخصوص)', en: 'El-Rashah Axis', type: 'conflict', icon: '⚠' },
    { frac: 0.80, ar: 'كبري المسترود (+3.5%)', en: 'Mostorod Bridge', type: 'bridge', icon: '🌉' },
    { frac: 0.93, ar: 'ملتقى الإسكندرية الزراعي', en: 'Alex Agri Rd Merge', type: 'merge', icon: '⇄' },
    { frac: 1.00, ar: 'نزلة القليوب', en: 'Nazlet Qalyub', type: 'terminal', icon: '🏁' }
];
var IC_COLORS = { terminal: '#06b6d4', interchange: '#8b5cf6', exit: '#10b981',
                  conflict: '#f97316', bridge: '#ef4444', merge: '#eab308' };
function icChainage(frac) {
    var v = Math.round(45708 + frac * (65722 - 45708));
    return Math.floor(v / 1000) + '+' + String(v % 1000).padStart(3, '0');
}
var _icMarkers = [];
function clearCaseInterchanges() {
    _icMarkers.forEach(function (m) {
        try { if (m && m.setMap) m.setMap(null); } catch(e) {}
        try { if (m && m.remove) m.remove(); } catch(e) {}
    });
    _icMarkers = [];
    var lg = document.getElementById('case-legend'); if (lg) lg.remove();
}
function drawCaseInterchanges() {
    clearCaseInterchanges();
    if (currentCorridor !== 'egypt' || !RING_CENTERLINE_REAL.length || !rrMap || typeof L === 'undefined') return;
    CASE_IC.forEach(function (ic, i) {
        var p = RING_CENTERLINE_REAL[Math.min(RING_CENTERLINE_REAL.length - 1,
                Math.round(ic.frac * (RING_CENTERLINE_REAL.length - 1)))];
        var m = L.circleMarker([p[0], p[1]], {
            radius: 8, color: '#fff', weight: 2,
            fillColor: IC_COLORS[ic.type] || '#8b5cf6', fillOpacity: 0.95
        }).addTo(rrMap);
        var content = '<div style="min-width:230px;font-family:Tahoma">'
            + '<div style="font-weight:bold;font-size:13px">' + ic.icon + ' ' + (i + 1) + '. ' + ic.ar + '</div>'
            + '<div style="color:#555;font-size:11px" dir="ltr">' + ic.en + '</div>'
            + '<div style="margin-top:4px;font-size:11px">المساحة: <b dir="ltr">' + icChainage(ic.frac) + '</b></div></div>';
        m.bindPopup(content);
        _icMarkers.push(m);
    });
    var host = document.getElementById('ringroad-map');
    if (host && host.parentNode) {
        var d = document.createElement('div');
        d.id = 'case-legend';
        d.style.cssText = 'position:absolute;bottom:10px;left:10px;z-index:20;background:rgba(15,23,42,.88);color:#e2e8f0;padding:8px 12px;border-radius:10px;font-size:11px;line-height:1.7;direction:rtl';
        d.innerHTML = '<div><span style="display:inline-block;width:18px;height:4px;background:#06b6d4;border-radius:2px;vertical-align:middle;margin-left:6px"></span> المسار المساحي الرئيسي</div>'
            + '<div><span style="display:inline-block;width:10px;height:10px;background:#f97316;border-radius:50%;vertical-align:middle;margin-left:6px"></span> نقاط تصادم مرصودة: 5</div>'
            + '<div><span style="display:inline-block;width:10px;height:10px;background:#8b5cf6;border-radius:50%;vertical-align:middle;margin-left:6px"></span> تقاطعات/مخارج: 7 (①–⑦)</div>'
            + '<div style="margin-top:2px;color:#94a3b8">اضغط على أي علامة للتفاصيل</div>';
        host.parentNode.style.position = 'relative';
        host.parentNode.appendChild(d);
    }
}

// ─── 10. REALISTIC TRAFFIC MOVEMENT ───
var TYPE_SPEED = { microbus: [38, 52], tuktuk: [28, 40], mlaiky: [35, 50], noss_naql: [45, 60],
                   rob_naql: [48, 62], naql_taqeel: [50, 65], motorcycle: [55, 75], bicycle: [15, 22],
                   sedan: [70, 95], suv: [70, 95], truck: [55, 70], bus: [50, 65], taxi: [60, 85],
                   luxury: [80, 100], av: [85, 105] };
function pathLengths(path) {
    if (path._cum) return path._cum;
    var cum = [0];
    for (var i = 1; i < path.length; i++) {
        var dx = (path[i].lng - path[i - 1].lng) * 93000 * Math.cos(path[i].lat * Math.PI / 180);
        var dy = (path[i].lat - path[i - 1].lat) * 111000;
        cum.push(cum[i - 1] + Math.sqrt(dx * dx + dy * dy));
    }
    path._cum = cum; return cum;
}
function pointAtDist(path, dist) {
    var cum = pathLengths(path), L = cum[cum.length - 1];
    dist = ((dist % L) + L) % L;
    var lo = 0, hi = cum.length - 1;
    while (lo < hi - 1) { var mid = (lo + hi) >> 1; if (cum[mid] <= dist) lo = mid; else hi = mid; }
    var t = (dist - cum[lo]) / Math.max(0.001, cum[hi] - cum[lo]);
    return { lat: path[lo].lat + (path[hi].lat - path[lo].lat) * t,
             lng: path[lo].lng + (path[hi].lng - path[lo].lng) * t,
             hdg: Math.atan2(path[hi].lat - path[lo].lat, path[hi].lng - path[lo].lng) };
}
function targetSpeed(v, mprFrac) {
    var band = TYPE_SPEED[v.type] || [60, 85];
    var base = band[0] + (band[1] - band[0]) * v.rng;
    var lift = mprFrac * 18;
    return (base + lift * (v.dir === 'B' ? 1 : 0.6)) / 3.6;
}
Object.assign(RingRoadOverlay.prototype, {
    initVehicles: function () {
        this.vehicles_ = [];
        var cor = CORRIDORS[currentCorridor] || CORRIDORS.egypt;
        var types = cor.vehicleTypes;
        var nA = 10 + Math.round(rrMPR / 12);
        for (var i = 0; i < nA; i++) {
            var ty = types[i % types.length];
            this.vehicles_.push({ dir: 'A', dist: Math.random() * 20014, spd: 15, type: ty,
                rng: Math.random(), weave: (ty === 'microbus' || ty === 'tuktuk'),
                phase: Math.random() * 6.28, dwell: 0 });
        }
        var nB = 7 + Math.round(rrMPR / 14);
        for (var j = 0; j < nB; j++) {
            this.vehicles_.push({ dir: 'B', dist: Math.random() * 20014, spd: 22,
                type: (rrScenario === 'B' ? 'av' : 'sedan'), rng: Math.random(),
                weave: false, phase: Math.random() * 6.28, dwell: 0 });
        }
    },
    tick: function (dt) {
        var B = (rrScenario === 'B'), mprFrac = rrMPR / 100, TL = 6;
        var vs = this.vehicles_;
        vs.forEach(function (v) {
            if (v.dwell > 0) { v.dwell -= dt; return; }
            var tv = targetSpeed(v, mprFrac);
            if (!B && v.weave) tv *= (0.55 + 0.25 * Math.sin(v.phase));
            if (B && v.type === 'av') tv *= 1.05;
            v.spd += (tv - v.spd) * Math.min(1, dt * 0.8);
            if (currentCorridor === 'egypt' && v.weave) {
                for (var k = 0; k < BLACKSPOTS.length; k++) {
                    var bk = BLACKSPOTS[k];
                    if (bk._d == null) bk._d = (bk.frac == null ? [0.33, 0.45, 0.80, 0.38][k % 4] : bk.frac) * 20014;
                    if (Math.abs(v.dist - bk._d) < 90 && Math.random() < 0.010) { v.dwell = 1.6 + Math.random() * 1.2; break; }
                }
            }
            v.dist += v.spd * dt * TL;
        });
        ['A', 'B'].forEach(function (dir) {
            var lane = vs.filter(function (v) { return v.dir === dir; })
                         .sort(function (x, y) { return x.dist - y.dist; });
            for (var i = 1; i < lane.length; i++) {
                var gap = lane[i].dist - lane[i - 1].dist;
                var mg = (B && lane[i].type === 'av') ? 14 : 22;
                if (gap < mg) { lane[i].dist = lane[i - 1].dist + mg; lane[i].spd = Math.min(lane[i].spd, lane[i - 1].spd); }
            }
            if (lane.length > 1) {
                var gw = (lane[0].dist + 20014) - lane[lane.length - 1].dist;
                if (gw < mg2(lane)) lane[0].dist = lane[lane.length - 1].dist + mg2(lane) - 20014;
            }
            function mg2(ln2) { return (B && ln2[0] && ln2[0].type === 'av') ? 14 : 22; }
        });
    },
    drawVehicles: function () {
        if (!this.canvas_ || !this.proj_) return;
        var c = this.canvas_.getContext('2d');
        c.clearRect(0, 0, this.canvas_.width, this.canvas_.height);
        var proj = this.proj_, B = (rrScenario === 'B');
        var useReal = currentCorridor === 'egypt' && RING_CENTERLINE_REAL.length > 50;
        var cor = CORRIDORS[currentCorridor] || CORRIDORS.egypt;
        var pathA = useReal ? RING_CENTERLINE_REAL.map(function (p) { return { lat: p[0], lng: p[1] }; }) : cor.coords;
        var pathB = (rrSnappedPathB && rrSnappedPathB.length > 2) ? rrSnappedPathB
                  : (useReal ? RING_CENTERLINE_REAL.map(function (p) { return { lat: p[0] - 0.00035, lng: p[1] - 0.00035 }; })
                             : offsetPath(cor.coords, 0.006, 0.006));
        this.vehicles_.forEach(function (v) {
            var pt = pointAtDist(v.dir === 'B' ? pathB : pathA, v.dist);
            if (!proj || typeof proj.fromLatLngToDivPixel !== 'function') return;
            var px = proj.fromLatLngToDivPixel({ lat: function(){return pt.lat;}, lng: function(){return pt.lng;} });
            if (!px) return;
            var isAV = (B && v.dir === 'B') || v.type === 'av';
            var w = 13, hh = 6.5;
            if (v.type === 'bus' || v.type === 'naql_taqeel') { w = 17; hh = 8; }
            if (v.type === 'tuktuk' || v.type === 'bicycle') { w = 9; hh = 5; }
            c.save(); c.translate(px.x, px.y); c.rotate(-pt.hdg);
            c.fillStyle = isAV ? '#34d399'
                        : v.type === 'microbus' ? '#ef4444'
                        : v.type === 'tuktuk' ? '#f59e0b'
                        : (v.type === 'naql_taqeel' || v.type === 'truck') ? '#94a3b8' : '#60a5fa';
            if (v.dwell > 0) c.globalAlpha = 0.45;
            c.fillRect(-w / 2, -hh / 2, w, hh);
            c.fillStyle = 'rgba(15,23,42,.85)';
            c.fillRect(w * 0.12, -hh / 2 + 1, 2.5, hh - 2);
            if (v.dwell > 0) {
                c.globalAlpha = 1;
                c.fillStyle = Math.floor(Date.now() / 250) % 2 ? '#fbbf24' : 'transparent';
                c.fillRect(-w / 2, -hh / 2 - 3, 3, 2); c.fillRect(w / 2 - 3, hh / 2 + 1, 3, 2);
            }
            c.restore();
        });
    }
});
function respacePlatoon() {
    if (!rrOverlay || !rrOverlay.vehicles_) return;
    var avs = rrOverlay.vehicles_.filter(function (v) { return v.dir === 'B'; });
    avs.forEach(function (v, idx) { v.dist = idx * 260; v.spd = 24; v.weave = false; v.dwell = 0; });
}

// ─── 11. CORRIDOR COMPARE ENGINE ───
var cmpMaps = { A: null, B: null };
var cmpState = { A: { poly: null, markers: [] }, B: { poly: null, markers: [] } };
var cmpSel = { A: 'egypt', B: 'ksa' };
var cmpInited = false;
function cmpDraw(side) {
    var key = cmpSel[side], cor = CORRIDORS[key], st = cmpState[side];
    var map = cmpMaps[side];
    if (!map || !cor) return;
    if (st.poly) { try { if (st.poly.remove) st.poly.remove(); } catch (e) {} st.poly = null; }
    st.markers.forEach(function (m) { try { if (m && m.remove) m.remove(); } catch (e) {} });
    st.markers = [];
    var pts = cor.coords.map(function (p) { return [p.lat, p.lng]; });
    st.poly = L.polyline(pts, {
        color: ringRoadColorForMPR(rrMPR), weight: 6, opacity: 0.9
    }).addTo(map);
    (cor.markers || []).forEach(function (mk) {
        var m = L.circleMarker([mk.pos.lat, mk.pos.lng], {
            radius: 6, color: '#fff', weight: 2,
            fillColor: '#22d3ee', fillOpacity: 0.9
        }).addTo(map);
        m.bindPopup('<strong>' + t(mk.t) + '</strong>');
        st.markers.push(m);
    });
    try { map.fitBounds(st.poly.getBounds(), { padding: [20, 20] }); } catch (e) {}
    var road = cor.road || (typeof COUNTRY_DATA !== 'undefined' && COUNTRY_DATA[key] && COUNTRY_DATA[key].road) || {};
    var sl = document.getElementById('cmp-speed-' + side.toLowerCase());
    if (sl) sl.textContent = road.speedLimit ? fmtKmh(road.speedLimit) : '—';
    var cap = document.getElementById('cmp-cap-' + side.toLowerCase());
    if (cap) cap.textContent = capacityAtMPR(rrMPR) + ' v/h/l';
    var av = document.getElementById('cmp-av-' + side.toLowerCase());
    if (av) { try { av.textContent = Math.round((COUNTRY_DATA[key].fleet.av || 0) * 100) + '%'; } catch (e) {} }
}
function setCmpSide(side, val) {
    // Dropdowns call this via data-call-change with the side in data-args and
    // the chosen corridor as this.value (no data-pass-value), so read `this`.
    if (val == null && this && this.value != null) val = this.value;
    if (!val) return;
    cmpSel[side] = val;
    cmpDraw(side);
}
function initCompareMaps() {
    if (cmpInited || typeof L === 'undefined') return;
    cmpInited = true;
    ['A', 'B'].forEach(function (side) {
        var el = document.getElementById('cmp-map-' + side.toLowerCase());
        if (!el) return;
        var cor = CORRIDORS[cmpSel[side]] || CORRIDORS.egypt;
        cmpMaps[side] = L.map(el, { zoomControl: true })
            .setView([cor.center.lat, cor.center.lng], cor.zoom || 10);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors (no API key/billing)'
        }).addTo(cmpMaps[side]);
    });
    setTimeout(function () {
        ['A', 'B'].forEach(function (side) {
            try { if (cmpMaps[side]) cmpMaps[side].invalidateSize(); } catch (e) {}
        });
        cmpDraw('A'); cmpDraw('B');
    }, 250);
}
function refreshCompareColors(mpr) {
    ['A', 'B'].forEach(function (s) {
        if (cmpState[s].poly) {
            try {
                if (cmpState[s].poly.setStyle) cmpState[s].poly.setStyle({ color: ringRoadColorForMPR(mpr) });
                else if (cmpState[s].poly.setOptions) cmpState[s].poly.setOptions({ strokeColor: ringRoadColorForMPR(mpr) });
            } catch (e) {}
        }
        var capEl = document.getElementById('cmp-cap-' + s.toLowerCase());
        if (capEl) capEl.textContent = capacityAtMPR(mpr) + ' v/h/l';
    });
}
document.addEventListener('DOMContentLoaded', function () {
    renderKPI(); renderFeatures(''); renderTravelTimes(); renderBlackSpots(); renderCounts();
    var inp = document.getElementById('feat-search');
    if (inp) inp.addEventListener('input', function () { renderFeatures(this.value); });
    var sec = document.getElementById('compare-section');
    if (sec && 'IntersectionObserver' in window) {
        var seen = false;
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting && !seen) { seen = true; initCompareMaps(); io.disconnect(); }
            });
        }, { rootMargin: '300px' });
        io.observe(sec);
    }
    var mpr = document.getElementById('mpr-slider');
    if (mpr) mpr.addEventListener('input', function () {
        refreshCompareColors(parseInt(this.value, 10));
    });
});

function exportFleetCSV() {
    var rows = [];
    rows.push('SAE AutoSim Hub - Fleet Calibration Export');
    rows.push('Country,' + currentCorridor);
    rows.push('MPR %,' + rrMPR);
    rows.push('Scenario,' + (rrScenario === 'B' ? 'B-ManagedAV' : 'A-Baseline'));
    rows.push('Generated,' + new Date().toISOString());
    rows.push('');
    rows.push('vehicle_type,fleet_share,reaction_factor,safety_index,accel,decel,sigma');
    var cd = (typeof COUNTRY_DATA !== 'undefined' && COUNTRY_DATA[currentCountry]) ? COUNTRY_DATA[currentCountry] : null;
    // Source of truth is the FLEET profile table (same values shown on the cards).
    function cfOf(k) {
        if (k === 'av') {
            var arr = [FLEET.av_l1, FLEET.av_l2, FLEET.av_l3, FLEET.av_l4, FLEET.av_l5].filter(Boolean);
            if (!arr.length) return null;
            function avg(sel) { var s = 0; arr.forEach(function (p) { s += sel(p); }); return s / arr.length; }
            return {
                reaction: avg(function (p) { return p.cf.reaction; }),
                safety: avg(function (p) { return p.cf.safety; }),
                accel: avg(function (p) { return p.cf.accel; }),
                decel: avg(function (p) { return p.cf.decel; }),
                sigma: avg(function (p) { return p.cf.sigma; })
            };
        }
        return FLEET[k] ? FLEET[k].cf : null;
    }
    function fmt(v) { return v != null ? (Math.round(v * 100) / 100) : ''; }
    if (cd && cd.fleet) {
        Object.keys(cd.fleet).forEach(function (k) {
            var cf = cfOf(k) || {};
            rows.push([k, (cd.fleet[k] * 100).toFixed(1) + '%',
                fmt(cf.reaction), fmt(cf.safety), fmt(cf.accel), fmt(cf.decel), fmt(cf.sigma)].join(','));
        });
    }
    if (typeof computeWeightedFleet === 'function') {
        var w = computeWeightedFleet(rrMPR).weighted;
        rows.push('');
        rows.push('WEIGHTED (Wiedemann/Krauss composite)');
        rows.push('tau,' + w.tau.toFixed(3));
        rows.push('safety,' + w.safety.toFixed(3));
        rows.push('accel,' + w.accel.toFixed(3));
        rows.push('decel,' + w.decel.toFixed(3));
        rows.push('sigma,' + w.sigma.toFixed(3));
        if (w.gap != null) rows.push('gap,' + w.gap.toFixed(3));
    }
    _dl('sae_fleet_' + currentCountry + '_mpr' + rrMPR + '.csv', rows.join('\n'));
}

document.addEventListener('DOMContentLoaded', function(){ try{ _syncLangUI((typeof currentLang!=='undefined'&&currentLang)?currentLang:(document.documentElement.lang||'en')); }catch(e){} try{ rpUpdateStepNav(); _rpApplyStepView(); _rpSetStepProgress(); }catch(e){} });
