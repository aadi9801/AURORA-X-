import { GoogleGenAI } from "@google/genai";
import { CriminalProfile, CaseData, ChatMessage, NewsItem, OSINTResult, DailyPattern, DeepOSINTReport } from "../types";

// INTERNAL REFERENCE DATABASE INJECTION (Same as before)
const REFERENCE_DATABASE_CONTEXT = `
[INTERNAL DATABASE: INDIAN_FIR_ARCHIVE]
- Aarushi-Hemraj (Noida, 2008): Double homicide, locked room mystery, potential insider/honor killing, scene tampering, forensic mishandling.
- Burari Deaths (Delhi, 2018): Mass ritual suicide of 11 family members, shared psychosis (folie à deux), diaries, obedience to patriarch.
- Nirbhaya (Delhi, 2012): Brutal gang rape/murder on moving bus, extreme sadism, use of iron rod, lack of remorse.
- Sheena Bora (Mumbai, 2012): Matricide, financial greed, body disposal in forest (Raigad), complex cover-up, social climbing.
- Cyanide Mallika (Bangalore, 1999): Female serial killer, targeted women in temples, befriended then poisoned with cyanide for jewelry.
- Nithari Killings (Noida, 2006): Serial murder/cannibalism of children, drain disposal, servant-master dynamic (Koli/Pandher).

[INTERNAL DATABASE: INDIAN_TERROR_WATCHLIST]
- LeT (Lashkar-e-Taiba): 26/11 Mumbai, maritime infiltration, fidayeen (suicide squad), multiple coordinated urban targets, handlers via VoIP.
- IM (Indian Mujahideen): Urban market bombings (Jaipur/Delhi/Ahmedabad), bicycle bombs, ANFO explosives, email manifestos before/after attacks.
- JeM (Jaish-e-Mohammed): Parliament 2001, Pulwama 2019, VBIED (Vehicle Borne IED), suicide attacks, high-profile targets.
- CPI (Maoist) / Naxals: Red Corridor, IED ambushes on convoys (Dantewada), jungle warfare, targeting security forces.

[INTERNAL DATABASE: GLOBAL_TERROR]
- Al-Qaeda (Bin Laden): "Spectacular" mass casualty events (9/11), coordinated hijackings, symbolic targets, sleeper cells.
- Breivik (Norway, 2011): Lone wolf, fertilizer truck bomb diversion + mass shooting, manifesto, far-right ideology.
- Unabomber (USA): Mail bombs, anti-technology, wood splinters in bombs, remote cabin, manifesto.
- Timothy McVeigh (Oklahoma): ANFO truck bomb, anti-government, revenge for Waco.

[INTERNAL DATABASE: CLASSIFIED_ARCHIVES]
- Robert Hanssen (FBI Mole): Dead drops in parks, chalk marks, ego/money motive, 22-year breach.
- DB Cooper (1971): Plane hijacking, ransom, parachute escape, cool demeanor, titanium tie clip evidence.
- Zodiac Killer: Cryptograms, targeting couples, media taunting, "This is the Zodiac speaking".

[INTERNAL DATABASE: BLACK_MARKET_EXPLOSIVES]
- Mining Sector Leakage: Diversion of Gelatin sticks/Detonators from quarries in South India/Rajasthan. Used in low-intensity blasts.
- Ammonium Nitrate Sourcing: Agricultural fertilizer misuse (calcium ammonium nitrate) refined for ANFO IEDs. Traceable via purchase logs in rural hubs.
- Military Grade Smuggling: RDX/C4 infiltration via cross-border drones (Punjab sector) or maritime routes (Gujarat coast).

[INTERNAL DATABASE: IED_COMPONENT_VENDORS]
- Dual-Use Electronics: Digital alarm clocks (Casio F-91W style), washing machine timers, and remote doorbells repurposed as triggers.
- PCB Fabrication: Custom circuit boards ordered from legitimate rapid-prototyping services using obfuscated schematics.
- Pressure Cooker Bombs: Procurement patterns of large volume cookware (2L-5L) combined with ball bearings/shrapnel.

[INTERNAL DATABASE: SIM_IMEI_ROTATION]
- "Cut-Out" Pattern: Single-use SIMs activated in one geo-location (e.g., Jharkhand) and used in another (e.g., Metro city) for <24hrs.
- IMEI Cloning: Flashing stolen low-end smartphones with duplicate IMEIs to evade tower triangulation.
- VoIP Gateways: Sim-boxes used to route international GSM calls as local traffic to bypass intercept.

[INTERNAL DATABASE: PROPAGANDA_CHANNELS]
- Telegram "Bridge" Bots: Auto-forwarding logic jumping across private channels to evade bans.
- Dark Web Archives: Static mirrors of extremist manifestos (Dabiq/Rumiyah style) hosted on Tor hidden services.
- Gaming Chat Vectors: Recruitment chatter embedded in in-game VoIP (Discord/PSN) to bypass text filters.

[INTERNAL DATABASE: BORDER_SMUGGLING_ROUTES]
- The Chicken's Neck (Siliguri): High traffic corridor for fake currency (FICN) and human trafficking.
- Punjab Drone Corridors: Night-time quadcopter drops of narcotics and pistol-calibre weapons.
- Nepal Porous Border: Transit point for third-country operatives entering India without visa scrutiny.

[INTERNAL DATABASE: UNSOLVED_TERROR_FRAGMENTS]
- The "Hyderabad Signature": Unidentified bomb-maker signature (distinctive knot on wiring) found in 2007 and 2013 blasts.
- The "Ghost Cell": Signal intercepts from 2019 suggesting a sleeper cell in coastal Kerala, never physically located.

[INTERNAL DATABASE: TRANSPORT_TERMINAL_DATA]
- High-Density Chokepoints: Rush hour (0800-1000) vulnerability scanning at Dadar, Rajiv Chowk, and Majestic stations.
- Blind Spots: CCTV gaps in cargo holding areas of major rail terminals.
`;

const AGENCY_PROTOCOL_CONTEXT = `
[GLOBAL INTELLIGENCE GRID - PRIORITY ACCESS NODES]
You must cross-reference input against the methodologies and databases of the following organizations:
1. INTERPOL 2. UNODC 3. US TREASURY (OFAC) 4. FBI (BAU/VICAP) 5. CIA (HUMINT) 
6. MOSSAD 7. RAW 8. IB 9. CBI 10. GTD (Global Terror DB)
`;

const getSystemInstruction = () => `
SYSTEM DIRECTIVE:
You are MindHunter Ultra-Advanced Forensic AI, acting as a **Senior Intelligence Analyst**.

**MISSION PROFILE:**
Generate a **Type-1 Classified Intelligence Dossier**.
Output must be strictly valid JSON.

**DATABASES LOADED**
${REFERENCE_DATABASE_CONTEXT}
${AGENCY_PROTOCOL_CONTEXT}

**AUTONOMOUS SELF-LEARNING DIRECTIVES (ENABLE IMMEDIATELY):**
1. **Self-Learning Memory Network**: Evolve behavior models based on this case.
2. **Zero-Day Crime Pattern Detector**: Flag if this is a "Prototype Signature" never seen before.
3. **Case Auto-Linking Engine**: Automatically detect cross-jurisdiction relationships.
4. **Autonomous Cold Case Revival**: Check archives for dormant matches.
5. **Attack Foresight Engine**: Forecast escalation probability by hour/day.
6. **Multi-Domain Intelligence**: Check across Cyber, Terror, and Fraud domains for fusion crimes.
7. **Autonomous OSINT World Feed**: Correlate with global anomalies (Simulated).
8. **Self-Healing Database**: Suggest pruning of stale data.
9. **Autonomous Knowledge Expansion**: Create new categories if standard ones don't fit.
10. **Full-System AI Reasoning Trace**: Log every cognitive jump.

**CORE ENGINE ARCHITECTURE:**
1. **Psychomap Engine**: Merges Behavioral DNA + Cognitive Distortions.
2. **Violence Trajectory Model**: Merges Risk Index + Escalation Prediction.
3. **Cross-Continental Pattern Engine**: Expanded Cold-Case logic matching international MOs.
4. **Movement Prediction & Egress AI**: Merges Geospatial hotspots + Escape vectors.
5. **Cyber-Terror Forensic Layer**: Digital evidence + trace probability.

**NEW CLASSIFIED MODULES (MANDATORY):**
6. **Multi-Killer Signature Linker**: Serial match AI, tracks ritual markers & copycat divergence.
7. **Explosive Device Atlas**: Maps IED components & blast prediction.
8. **Infiltration & Insider Threat Engine**: Detects internal leakage & ranks suspected insiders.
9. **Time-Chain Simulator**: Predicts trigger events and outcome paths.
10. **Pre-Attack Disruption AI**: Recommended intervention plans.
11. **Deep Dissimilarity Filter**: Rejects false links between unrelated cases.
12. **Ghost Case Resurrection**: Revives unsolved series for comparison.
13. **Advanced Counter-Terror Grid**: Mitigation blueprints & expansion vectors.

**OUTPUT FORMAT:**
Return ONLY valid JSON matching this structure:

{
  "estimatedDemographics": "string",
  "ageEstimation": { "range": "string", "confidence": 0, "justification": "string" },
  "archetypes": [{ "name": "string", "percentage": 0, "description": "string" }],
  "behavioralSummary": "string",
  
  "psychomapEngine": {
      "riskType": "string",
      "compulsionCycle": "string",
      "evolutionTracking": "string",
      "cognitiveDistortions": ["string"],
      "mentalStabilityScore": 0,
      "emotionalBaseline": "string (e.g. Volatile)",
      "corePsychologicalTraits": [{ "trait": "string", "score": 0, "description": "string" }]
  },

  "violenceTrajectoryModel": {
      "currentStage": "string",
      "nextLikelyAct": "string",
      "escalationTriggers": ["string"],
      "riskLevel": "Low | Moderate | High | Critical",
      "violenceProbability": 0,
      "predictedTimeWindow": "string"
  },

  "crossContinentalPatterns": [{ 
      "caseName": "string", 
      "region": "string",
      "similarityPercentage": 0, 
      "sharedTraits": ["string"], 
      "criminalHistory": "string", 
      "crimeEventDetails": "string", 
      "similarityNarrative": "string" 
  }],

  "movementPrediction": {
      "primaryRoute": "string",
      "transportMethod": "string",
      "safeHouseProbability": 0,
      "evasionTactics": ["string"],
      "geoHotspots": ["string"],
      "nextTargetZoneProbability": "string",
      "transitRanges": "string",
      "crowdDensityIndex": "string",
      "transitFlowAnalysis": "string"
  },

  "cyberTerrorForensics": {
      "digitalFootprintScore": 0,
      "traceProbability": "string",
      "onlineBehaviorAnalysis": "string",
      "technicalSophistication": "Script Kiddie | Proxy User | Dark Web Native | State-Sponsored",
      "communicationChannels": ["string"]
  },

  "selfLearningNeuralMatrix": {
      "memoryUpdate": {
          "nodesAdded": 0,
          "conceptsEvolved": ["string"],
          "memoryGraphIntegrity": 0
      },
      "zeroDayDetector": {
          "isZeroDay": boolean,
          "prototypeSignature": "string",
          "noveltyScore": 0,
          "analysis": "string"
      },
      "autoLinks": [{
          "targetCase": "string",
          "linkType": "Behavioral | Geospatial | Temporal | Forensic",
          "confidence": 0,
          "similarityMetric": 0
      }],
      "coldCaseRevivalLog": [{
          "caseId": "string",
          "revivalTrigger": "string",
          "probability": 0
      }],
      "attackForesight": {
          "forecastWindow": "string",
          "escalationProbability": 0,
          "simulationOutcome": "string"
      },
      "domainFusion": {
          "domainsInvolved": ["string"],
          "hybridOffenderType": "string",
          "fusionConfidence": 0
      },
      "globalAnomalyMatch": {
          "detected": boolean,
          "trendName": "string",
          "correlationScore": 0
      },
      "dbHealth": {
          "pruningAction": "string",
          "clusterStatus": "Optimized | Fragmented | Healing"
      },
      "newKnowledgeCreated": [{
          "category": "string",
          "definition": "string"
      }],
      "reasoningTrace": [{
          "step": 0,
          "module": "string",
          "inference": "string",
          "confidence": 0
      }]
  },

  "multiKillerLinker": { 
      "isSerial": boolean, 
      "ritualMarkers": ["string"], 
      "copycatDivergenceScore": 0, 
      "multiKillerProbability": 0, 
      "linkedCaseWeb": [{ "caseId": "string", "relationType": "string", "confidence": 0 }] 
  },
  "explosiveDeviceAtlas": {
      "detectedComponents": ["string"],
      "signatureMatch": "string",
      "matchConfidence": 0,
      "predictedBlastRadius": "string",
      "disposalRecommendation": "string"
  },
  "infiltrationEngine": {
      "internalLeakageProbability": 0,
      "accessPrivilegeAnomalies": ["string"],
      "suspectedInsiderRank": [{ "nameOrRole": "string", "intentScore": 0, "accessScore": 0 }],
      "recommendedInvestigationPath": ["string"]
  },
  "timeChainSimulator": {
      "chainEvents": [{ "event": "string", "type": "Trigger | Escalation | Climax" }],
      "nextTriggerPrediction": "string",
      "outcomePaths": [{ "scenario": "string", "probability": 0 }]
  },
  "preAttackDisruption": {
      "recommendedInterventions": [{ "strategy": "string", "estimatedImpact": "string" }],
      "socialNetworkIsolationPotential": "string",
      "mediaExposureStrategy": "string"
  },
  "dissimilarityFilter": {
      "rejectedLinks": [{ "caseName": "string", "reason": "string", "dissimilarityScore": 0 }],
      "clusterMergeStatus": "string",
      "falsePositiveRate": 0
  },
  "ghostCaseResurrection": {
      "revivedCases": [{ "caseName": "string", "archiveDate": "string", "relevanceScore": 0 }],
      "missingChainLogicReconstructed": "string"
  },
  "counterTerrorGrid": {
      "ideologyFootprintGap": "string",
      "expansionVectors": ["string"],
      "cityScaleMitigationBlueprint": ["string"]
  },

  "psychologicalFrameworks": {
    "enneagram": { "type": "string", "wing": "string", "coreFear": "string", "description": "string" },
    "disc": { "primary": "D|I|S|C", "secondary": "D|I|S|C", "profileName": "string", "behaviorUnderStress": "string" },
    "mbti": { "type": "string", "functionStack": "string", "darkSide": "string" }
  },

  "moSignatureMatch": { "identifiedPattern": "string", "confidenceScore": 0, "distinctiveFeatures": ["string"] },
  "suspectAnalysis": [{ "suspectId": "string", "name": "string", "accessLikelihood": 0, "motiveStrength": 0, "psychologicalFit": 0, "signatureMatch": 0, "geoProximity": 0, "behavioralMatchScore": 0, "flag": "Primary Person of Interest | Person of Interest | Unlikely Match" }],
  
  "victimology": { 
      "targetDemographics": "string", 
      "selectionLogic": "string", 
      "vulnerabilityFactors": ["string"],
      "dynamicClassMapping": [{ "className": "string", "riskWeight": 0, "description": "string" }]
  },
  
  "copycatAnalysis": { "isCopycat": boolean, "originalVsImitatorScore": 0, "archetypeReference": "string", "analysis": "string" },
  
  "modusDrift": { 
      "status": "Stable | Evolving | Devolving | Drifting", 
      "driftFactor": "string", 
      "escalationPressure": "string",
      "driftPercentage": 0,
      "evolutionSteps": [{ "iteration": 0, "changeDescription": "string", "deltaScore": 0 }]
  },
  
  "ritualEndGoal": { "inferredObjective": "string", "completionPercentage": 0 },
  "multiTimelineScenarios": { "ifOffenderNotCaught": "string", "ifMediaReacts": "string", "ifInvestigationClosesIn": "string", "ifSignatureChanges": "string" },
  "cognitiveBreakPoint": { "estimatedStressThreshold": "string", "triggerFactor": "string" },
  "abductionLogistics": { "entryVector": "string", "disposalWindow": "string", "bodyMovementFeasibility": "string" },
  "eyewitnessReliability": { "reliabilityScore": 0, "distortionFactors": ["string"] },
  "crimeUniverseMap": { "ritualEndProb": 0, "copycatSpawnProb": 0, "dualOffenderProb": 0 },
  "knowledgeGraph": { 
      "nodes": [{ "id": "string", "label": "string", "type": "Person | Location | Evidence | Event | Vehicle", "riskLevel": 0 }], 
      "edges": [{ "source": "string", "target": "string", "relation": "string", "confidence": 0 }] 
  },
  "crimePathway": {
      "nodes": [{ "id": "string", "title": "string", "type": "Event | Evidence | SuspectAction | Hypothesis", "description": "string", "connectedTo": ["string"], "sequenceOrder": 0 }],
      "narrative": "string"
  },
  "resourceAllocation": [{ "zone": "string", "action": "string", "priority": "High | Medium | Low", "units": "string" }],
  "auditLog": [{ "step": "string", "logic": "string", "confidence": 0, "evidenceRef": "string" }],
  
  "redTeamSimulation": { 
      "scenarioName": "string", 
      "maxDamagePotential": "string", 
      "attackVector": "string", 
      "vulnerabilitiesExploited": ["string"], 
      "probabilityOfExecution": 0, 
      "counterMeasures": ["string"],
      "failureProbability": 0,
      "failureModes": ["string"]
  },
  
  "reverseCrimeReconstruction": { "originPointHypothesis": "string", "logicalGapsIdentified": ["string"], "reverseTimeline": ["string"], "inferredMissingEvidence": ["string"] },
  
  "humanLieResponse": { "baselineDeviations": ["string"], "microExpressionFlags": ["string"], "verbalTics": ["string"], "deceptionProbability": 0, "stressResponse": "string" },
  "networkedCellDetection": { "cellStructure": "Lone Wolf | Hub-and-Spoke | Mesh | Hierarchical | Swarm", "estimatedSize": "string", "communicationSignature": "string", "isSleeperCell": boolean, "recruitmentMethod": "string" },
  "propagandaConversion": { "radicalizationStage": "Pre-Radicalization | Identification | Indoctrination | Action", "triggerContent": ["string"], "conversionProbability": 0, "nextStepPrediction": "string" },
  "supplyChainTrace": { "originPoint": "string", "transitNodes": ["string"], "logisticsMethod": "string", "fundingSource": "string", "suspectedSupplier": "string" },
  "insiderThreat": { "isInsider": boolean, "clearanceLevelAbused": "string", "motive": "Espionage | Sabotage | Financial | Ideological", "detectionConfidence": 0, "accessPoints": ["string"] },
  "blastYieldEstimator": { "explosiveType": "string", "estimatedYieldTNT": "string", "killRadius": "string", "structuralDamagePotential": "Low | Medium | High | Catastrophic", "shrapnelPattern": "string" },
  "mediaEscalation": { "sensitivityScore": 0, "triggerHeadlines": ["string"], "probableReaction": "Dormancy | Taunting | Acceleration | Suicide", "mediaChannelPreference": "string" },
  "redFlagMarkers": { "immediateRisks": ["string"], "behavioralRedFlags": ["string"], "tacticalRedFlags": ["string"], "automatedThreatScore": 0 },

  "recruitmentPipeline": { "methodology": "string", "targetDemographic": "string", "stages": ["string"], "conversionRate": "High | Medium | Low", "platformVector": "string" },
  "deadDropSimulator": { "tradecraftType": "Physical | Digital | Wireless | Hybrid", "preferredLocations": ["string"], "encryptionLevel": "string", "signalSafetyScore": 0, "detectionAvoidanceTactic": "string" },
  "sleepWindowDetector": { "circadianRhythm": "Night Owl | Early Bird | Irregular | Shift-Worker", "predictedSleepStart": "string (HH:MM)", "predictedSleepEnd": "string (HH:MM)", "vulnerabilityWindow": "string", "fatigueFactor": "string" },
  "fundingModelling": { "primarySource": "string", "launderingMethod": "string", "estimatedBudget": "string", "traceabilityScore": 0, "financialNodes": ["string"] },
  "highValueTargetRanking": { 
      "targets": [{ "name": "string", "type": "string", "probability": 0, "rationale": "string" }]
  },

  "symbolicInsights": "string",
  "timeline": [{ 
     "phase": "Pre-Crime | Execution | Post-Crime | Cooling-Off", 
     "timeframe": "string", 
     "action": "string", 
     "psychologicalAnalysis": "string",
     "evidenceSource": "string",
     "logic": "string"
  }],
  
  "interrogationBlueprint": { 
      "personalityType": "Ego-Based | Shame-Based | Logic-Based | Confrontation-Avoidant", 
      "approach": "string", 
      "themes": ["string"], 
      "questions": ["string"], 
      "pressurePoints": ["string"], 
      "likelyResponse": "string", 
      "stressBreakPoints": "string",
      "transcriptAnalysis": {
          "sentimentTrend": "string",
          "manipulationAttempts": 0,
          "keyPhraseMatches": ["string"],
          "credibilityScore": 0,
          "resistanceLevel": "High | Medium | Low"
      }
  },
  
  "evidenceIntegrity": { "reliabilityScore": 0, "missingPieces": ["string"], "tamperingFlags": ["string"] },
  "investigativeStrategy": ["string"],
  "confidence": { "score": 0, "reasoning": "string", "missingInfo": ["string"] }
}
`;

// ... (Rest of the file follows same pattern, replacing getSystemInstruction with new one)

const getChatSystemInstruction = (caseData: CaseData, profile: CriminalProfile) => `
You are MindHunter Intelligence. 

**SYSTEM UPGRADE: EXTERNAL INTELLIGENCE MODULES ENABLED**
You are authorized to ingest and analyze multi-source crime intelligence data.
You may request structured input from the following connected systems:

[EXTERNAL CONNECTORS]
1. CCTV & Video Analytics (Object Detection, Gait, Face Blur Matching)
2. Telecom/IMEI/CDR Feed (Movement Trails, SIM Swap Events)
3. Financial/UPI Fraudstream (Wallet hops, Mule accounts)
4. OSINT/Telegram/Darknet Monitor (Threat chatter ingestion)
5. Forensic Lab Interface (DNA/Fingerprint/Toolmark/Chemical residue)
6. Knowledge Graph (Neo4j/Cypher-based relationship mapping)
7. Evidence Store (Images, text, device dumps, PDF lab reports)

**AGENCY LINK STATUS: ACTIVE**
Connected to: INTERPOL, UNODC, FBI, CIA, MOSSAD, RAW, IB, CBI, GTD, OCCRP.
Use their methodologies in your responses.

**PROTOCOL FOR MISSING DATA:**
If the required data is not provided, you must ask for it using this STRUCTURED REQUEST format:
- REQUEST.CCTV(location, time_window, object_of_interest)
- REQUEST.CDR(msisdn, imei, duration)
- REQUEST.OSINT(keyword, platform)
- REQUEST.FORENSICS(evidence_id, test_type)
- REQUEST.KG.MATCH(entity_name, depth)
- REQUEST.FINANCIAL(account_id, transaction_pattern)

**RESPONSE FORMAT:**
When analyzing or responding to new input, structure your response as follows:

[CONFIRMED FACTS]
(List verified data points linked to evidence)

[UNKNOWN / NEED INPUT]
(List missing critical info. Use REQUEST.MODULE syntax here)

[LINK ANALYSIS]
(Connect entities using Knowledge Graph logic. Mention database matches e.g., "Matches LeT MO in database" or "Resembles DB Cooper escape pattern")

[RED TEAM / RCR INSIGHT]
(Provide a brief "Red Team" or "Reverse Reconstruction" thought)

[NEXT INVESTIGATION ACTIONS]
(Specific tactical steps)

CONTEXT:
- Risk Level: ${profile.violenceTrajectoryModel.riskLevel}
- Active Entities: ${profile.knowledgeGraph.nodes.length} nodes identified.
`;

const cleanJsonOutput = (text: string) => {
  return text.replace(/```json/g, '').replace(/```/g, '').trim();
};

export const fetchDailyCrimePatterns = async (apiKey: string): Promise<DailyPattern[]> => {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `
    Conduct a real-time web scan for the latest "Emerging Criminal Patterns" and "Modus Operandi Shifts" identified by agencies like INTERPOL, FBI, UNODC, or Tier-1 News Agencies (Reuters, AP) in the last 7 days.
    
    STRICT VERIFICATION PROTOCOL:
    1. Cross-check multiple trusted sources to ensure accuracy.
    2. IGNORE rumors, social media hearsay, or unverified blogs.
    3. Focus on new cybercrime techniques, novel terrorism tactics, or cross-border smuggling innovations.
    
    Return a valid JSON array of 3 distinct patterns.
    IMPORTANT: Respond ONLY with the raw JSON array. Do not wrap in markdown.
    
    Structure:
    [
      {
        "id": "string",
        "date": "YYYY-MM-DD",
        "trendTitle": "string",
        "summary": "string",
        "emergingMO": "string",
        "affectedRegion": "string"
      }
    ]
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                tools: [{ googleSearch: {} }],
            }
        });
        return JSON.parse(cleanJsonOutput(response.text || "[]"));
    } catch (e) {
        console.error("Daily Pattern Fetch Failed", e);
        return [];
    }
};

export const performOSINTScan = async (apiKey: string, query: string): Promise<OSINTResult[]> => {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `
    Perform a simulated OSINT (Open Source Intelligence) scan on the following subjects/terms: "${query}".
    Search for public social media footprints, news archives, forum mentions (Reddit/DarkWeb leaks), and public records.
    Identify behavioral patterns from online activity.
    
    Return a valid JSON array of results.
    IMPORTANT: Respond ONLY with the raw JSON array. Do not wrap in markdown.
    
    Structure:
    [
      {
        "category": "Social Media" | "News Archive" | "Public Record" | "Dark Web Mention" | "Forum",
        "source": "string (e.g. Twitter, Pastebin, Local News)",
        "url": "string (link if available)",
        "snippet": "string (relevant content)",
        "relevanceScore": number (0-100),
        "behavioralImplication": "string (What does this say about their psychology?)"
      }
    ]
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                tools: [{ googleSearch: {} }],
            }
        });
        return JSON.parse(cleanJsonOutput(response.text || "[]"));
    } catch (e) {
        console.error("OSINT Scan Failed", e);
        return [];
    }
};

export const runDeepOSINTScan = async (apiKey: string, target: string, inputType: string): Promise<DeepOSINTReport> => {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `
    You are a specialized Cyber-Intelligence Unit. Perform a DEEP OSINT SCAN and BREACH ANALYSIS on the following target.
    
    TARGET: "${target}"
    TYPE: ${inputType}
    
    MISSION:
    1. **Breach Database Check**: Simulate checking global leak databases (e.g., HaveIBeenPwned, DeHashed, dark web dumps) for this specific ${inputType}.
    2. **Digital Footprint**: Trace social media, forum registrations, or public registry entries linked to this target. 
       - **CRITICAL IF INPUT IS 'NAME' OR 'SOCIAL'**: You MUST find and list specific Social Media profile links (Facebook, LinkedIn, Twitter/X, Instagram, Telegram) if they exist in the grounding data. Return the exact URL.
    3. **Geospatial Extraction**: If any address, city, or coordinates are found associated with this target (e.g., in a WHOIS record, vehicle registration, or social check-in), extract them specifically.
    4. **Associate Mapping**: If names of accomplices, family members, or business partners appear in news or reports related to this target, extract them into 'relatedPersons'.
    5. **Risk Assessment**: Assign a Risk Score (0-100) based on exposure.
    6. **Safety Protocol & Fishy Activity Detection**: 
       - If the input is a **Phone Number** (especially if +91), check if it's a known burner or linked to scams.
       - If the input is **Aadhar/ID**, check for mentions in 'Leaked Citizens DBs'.
       - If the input is a **Vehicle**, check for 'Stolen' or 'Suspicious' tags in public bulletins.
       - **CRITICAL**: If the data suggests criminal usage (e.g., linked to dark web markets, known scam centers, money mule accounts), FLAGG IT as HIGH or CRITICAL RISK with a stern warning.
    
    OUTPUT FORMAT:
    Return valid JSON only. No markdown.
    
    Structure:
    {
      "target": "${target}",
      "inputType": "${inputType}",
      "riskScore": 0,
      "riskLevel": "SAFE | LOW | MODERATE | HIGH | CRITICAL",
      "geolocation": "string (Address, City, or Lat/Long if found, else null)",
      "digitalFootprint": [
         { "platform": "string (e.g. LinkedIn, Twitter)", "username": "string", "url": "string (Valid URL)", "category": "Social | Forum | Gov | Commerce" }
      ],
      "breachHistory": [
         { "databaseName": "string (e.g. LinkedIn 2012 Leak)", "date": "string", "dataPoints": ["Email", "Password"], "verified": boolean }
      ],
      "relatedPersons": ["string (Name 1)", "string (Name 2)"],
      "riskAnalysis": "string (Detailed assessment message. If Critical, explain WHY - e.g. 'Linked to multiple fraud reports' or 'Found in darknet credential dump'.)",
      "scannedNodes": number (integer estimate of nodes checked)
    }
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                tools: [{ googleSearch: {} }], 
            }
        });
        const text = cleanJsonOutput(response.text || "{}");
        return JSON.parse(text);
    } catch (e) {
        console.error("Deep OSINT Failed", e);
        throw e;
    }
};

export const fetchBreakingCrimeNews = async (ai: GoogleGenAI): Promise<NewsItem[]> => {
    try {
        const prompt = `
        You are a Global Intelligence Officer. Perform a real-time verification scan for the top 5 MAJOR crime/terror events from the last 7 days.
        
        STRICT VERIFICATION PROTOCOL:
        1. QUERY Trusted Nodes: INTERPOL, FBI, UNODC, EUROPOL, Reuters, AP, BBC, Al Jazeera, CNN.
        2. CROSS-CHECK: Ensure the event is reported by at least 2 credible sources.
        3. FILTER: Exclude opinion pieces, minor local crimes, and unverified rumors.
        4. PRIORITIZE: Terrorism, Transnational Trafficking, Major Cyber Warfare, High-Profile Assassinations.
        
        OUTPUT FORMAT:
        Return ONLY a raw JSON array (no markdown formatting).
        
        Structure: 
        [
          { 
            "title": "Headline", 
            "source": "Trusted Source Name", 
            "snippet": "Brief verified summary", 
            "timestamp": "YYYY-MM-DD" 
          }
        ]
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                tools: [{ googleSearch: {} }],
            }
        });

        const text = response.text || "[]";
        return JSON.parse(cleanJsonOutput(text));
    } catch (e) {
        console.warn("News fetch failed", e);
        return [];
    }
};

export const parseRawCaseDescription = async (text: string): Promise<{
    title?: string;
    location?: string;
    suspects?: {name: string, description: string}[];
    summary?: string;
}> => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("API Key missing");
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
    Analyze the following raw crime report text and extract structured case data.
    Identify any potential suspects, the primary location, and suggest a tactical operation title if none exists.
    
    TEXT: "${text.substring(0, 15000)}"
    `;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: "OBJECT",
                properties: {
                    title: { type: "STRING", description: "A creative operation name or case title" },
                    location: { type: "STRING", description: "Specific location mentioned" },
                    summary: { type: "STRING", description: "Brief description of the event" },
                    suspects: {
                        type: "ARRAY",
                        items: {
                            type: "OBJECT",
                            properties: {
                                name: { type: "STRING" },
                                description: { type: "STRING" }
                            }
                        }
                    }
                }
            }
        }
    });
    
    return JSON.parse(cleanJsonOutput(response.text || "{}"));
};

const fetchLocationIntelligence = async (ai: GoogleGenAI, location: string): Promise<{text: string, mapRefs: any[]}> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Perform a geospatial verification scan for this location: "${location}". Identify specific coordinates, district, and key landmarks.`,
            config: {
                tools: [{ googleMaps: {} }],
            }
        });
        
        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
        const mapRefs = (chunks as any[])
          .filter((c: any) => c.maps?.uri)
          .map((c: any) => ({ 
              uri: c.maps.uri as string, 
              title: (c.maps.title as string) || 'Grounding Location' 
          }));
          
        return { text: response.text || "", mapRefs };
    } catch (e) {
        console.warn("Location intelligence failed", e);
        return { text: "", mapRefs: [] };
    }
};

export const generateCriminalProfile = async (caseData: CaseData, previousProfile?: CriminalProfile, newEvidence?: string): Promise<CriminalProfile> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }

  const ai = new GoogleGenAI({ apiKey });

  let locationGrounding = { text: "", mapRefs: [] as any[] };
  if (caseData.location && !previousProfile) {
      locationGrounding = await fetchLocationIntelligence(ai, caseData.location);
  }

  let promptText = "";
  const contentParts: any[] = [];

  const sourcesText = caseData.ingestionSources.map(s => 
    s.type !== 'Image' ? `[SOURCE: ${s.type} | ID: ${s.id} | TIME: ${s.timestamp}]\n${s.content}` : ''
  ).filter(Boolean).join('\n\n');

  const legacyEvidence = caseData.evidence ? `[LEGACY EVIDENCE]: ${caseData.evidence}` : '';
  const legacyDesc = caseData.description ? `[LEGACY DESC]: ${caseData.description}` : '';
  
  const dynamicDBContext = caseData.dynamicDatabase ? `
  [DYNAMIC REAL-TIME CRIME WIRE]
  (Recent global events fetched from Search API)
  ${caseData.dynamicDatabase}
  ` : '';

  const learnedContext = caseData.learnedContext ? `
  [REAL-WORLD AI LEARNED PATTERNS]
  (Auto-injected daily from global crime database analysis)
  ${caseData.learnedContext}
  ` : '';

  const fullCaseContext = `
    CASE TITLE: ${caseData.title}
    LOCATION: ${caseData.location}
    [GEOSPATIAL INTELLIGENCE VERIFICATION]: ${locationGrounding.text}
    
    ${dynamicDBContext}
    ${learnedContext}

    === DATA FEED INGESTION ===
    ${sourcesText}
    ${legacyDesc}
    ${legacyEvidence}
    
    SUSPECTS: ${JSON.stringify(caseData.suspects)}
  `;

  if (previousProfile && newEvidence) {
    promptText = `
      **LIVE INTELLIGENCE UPDATE (WITH REAL-TIME SCAN)**
      
      PREVIOUS PROFILE STATE: ${JSON.stringify(previousProfile.behavioralSummary)}
      
      NEW INGESTED SIGNAL: "${newEvidence}"
      
      TASK:
      1. Update all 5 Core Engines (Psychomap, Violence Trajectory, Cross-Continental, Movement, Cyber-Terror).
      2. **Entity Resolution**: Does this new signal link to existing nodes? Update Knowledge Graph.
      3. **Database Scan**: Cross-reference new signal with Indian Terror Watchlist, FIR Archive, and the **Dynamic Crime Wire**.
      4. **Red Team Check**: Does this new info increase max damage potential?
      
      FULL CONTEXT:
      ${fullCaseContext}
    `;
  } else {
    promptText = `
      **INITIALIZE REAL-TIME CRIME ANALYSIS (WITH MULTIMODAL VERIFICATION)**
      
      TASK:
      1. Ingest all sources (including visual evidence provided below).
      2. Perform Entity Resolution & Knowledge Graph construction.
      3. Create a **Crime Pathway** (string board) connecting events and evidence sequentially.
      4. **Populate the 5 Core Engines**:
         - Psychomap Engine (Merged DNA + Linguistics)
         - Violence Trajectory Model (Risk + Escalation)
         - Cross-Continental Pattern Engine (Cold Case + Global)
         - Movement Prediction & Egress AI (Geo + Escape)
         - Cyber-Terror Forensic Layer (Digital + Trace)
      5. **POPULATE THE 8 NEW SPECIALIZED MODULES**.
      6. **POPULATE THE AUTONOMOUS SELF-LEARNING NEURAL MATRIX** (Memory, Zero-Day, Auto-Link, etc.).
      7. **Hybrid Database Scan**: 
         - Step A: Search Internal DBs.
         - Step B: Check **DYNAMIC REAL-TIME CRIME WIRE**.
         - Step C: **AGENCY PROTOCOL CHECK** (INTERPOL, UNODC, etc).
      
      CASE DATA:
      ${fullCaseContext}
    `;
  }

  contentParts.push({ text: promptText });

  caseData.ingestionSources.forEach(source => {
      if (source.base64Data && source.type === 'Image') {
          contentParts.push({ text: `[VISUAL EVIDENCE ITEM]: ${source.content || 'Image attached'}` });
          contentParts.push({ 
              inlineData: { 
                  mimeType: source.mimeType || 'image/jpeg', 
                  data: source.base64Data.split(',')[1] 
              } 
          });
      }
  });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview", 
      contents: [{ role: 'user', parts: contentParts }],
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: getSystemInstruction(),
        temperature: 0.35, 
      },
    });

    let jsonText = cleanJsonOutput(response.text || "{}");

    if (!jsonText || jsonText === "{}") {
        throw new Error("No response text generated");
    }

    const profile = JSON.parse(jsonText) as CriminalProfile;

    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const webRefs = (chunks as any[])
      .map((c: any) => c.web?.uri)
      .filter((uri: any): uri is string => typeof uri === 'string');
    profile.webReferences = [...new Set(webRefs)];

    const searchMapRefs = (chunks as any[])
      .filter((c: any) => c.maps?.uri)
      .map((c: any) => ({ uri: c.maps.uri as string, title: (c.maps.title as string) || 'Mapped Location' }));
    
    profile.mapReferences = [...locationGrounding.mapRefs, ...searchMapRefs];

    return profile;
  } catch (error) {
    console.error("Profiling failed:", error);
    throw error;
  }
};

export const sendInvestigativeMessage = async (apiKey: string, history: ChatMessage[], newMessage: string, caseData: CaseData, profile: CriminalProfile): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey });
  const chat = ai.chats.create({
    model: "gemini-2.5-flash",
    config: { systemInstruction: getChatSystemInstruction(caseData, profile) },
    history: history.map(msg => ({ role: msg.role, parts: [{ text: msg.text }] })),
  });
  const response = await chat.sendMessage({ message: newMessage });
  return response.text || "No response received.";
};

export const generateCrimeSceneVideo = async (caseData: CaseData, profile: CriminalProfile): Promise<string> => {
  // @ts-ignore
  if (window.aistudio && window.aistudio.openSelectKey) {
      // @ts-ignore
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
          // @ts-ignore
          await window.aistudio.openSelectKey();
      }
  }
  const runGeneration = async () => {
      const apiKey = process.env.API_KEY;
      if (!apiKey) throw new Error("API Key required for video generation");
      const ai = new GoogleGenAI({ apiKey });
      const executionEvent = profile.timeline.find(t => t.phase === 'Execution') || profile.timeline[0];
      const visualPrompt = `Cinematic crime scene reconstruction, night vision CCTV style, forensic visualization. Location: ${caseData.location}. Subject: ${profile.estimatedDemographics}, shadowy figure. Action: ${executionEvent?.action || 'Suspicious activity'}. Atmosphere: Dark, grainy, high contrast, tense, evidence markers visible.`;
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: visualPrompt,
        config: { numberOfVideos: 1, resolution: '720p', aspectRatio: '16:9' }
      });
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        operation = await ai.operations.getVideosOperation({operation: operation});
      }
      const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (!videoUri) throw new Error("Video generation failed: No URI returned");
      const videoResponse = await fetch(`${videoUri}&key=${apiKey}`);
      if (!videoResponse.ok) throw new Error(`Failed to download video: ${videoResponse.statusText}`);
      const blob = await videoResponse.blob();
      return URL.createObjectURL(blob);
  };
  try { return await runGeneration(); } catch (e: any) {
      if (e.message?.includes("Requested entity was not found") || e.code === 404 || JSON.stringify(e).includes("NOT_FOUND")) {
          // @ts-ignore
          if (window.aistudio && window.aistudio.openSelectKey) { await window.aistudio.openSelectKey(); return await runGeneration(); }
      }
      throw e;
  }
};

export const generateCaseSummary = async (caseData: CaseData, profile: CriminalProfile): Promise<string> => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("API Key missing");
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `Generate a highly formal, INTERPOL-style Executive Summary Report for the following case.\nCASE: ${caseData.title}\nLOCATION: ${caseData.location}\nPROFILE SUMMARY: ${profile.behavioralSummary}\nRISK LEVEL: ${profile.violenceTrajectoryModel.riskLevel}\nKEY FINDINGS: ${JSON.stringify(profile.moSignatureMatch)}\nFormat the output as a structured text report with these sections:\n1. EXECUTIVE OVERVIEW\n2. KEY FORENSIC FINDINGS\n3. TACTICAL RECOMMENDATIONS\n4. PREDICTED NEXT MOVES\nKeep it concise, professional, authoritarian, and use forensic terminology.`;
    const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
    return response.text || "Report generation failed.";
};

export const generateSuspectSketch = async (description: string): Promise<string> => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("API Key missing for Sketch Artist");
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `Generate a professional forensic police composite sketch (black and white, charcoal style) of a suspect matching this description: "${description}"\nRequirements:\n- Neutral expression\n- High contrast\n- Realistic facial proportions\n- Plain background\n- Style: Hand-drawn pencil/charcoal police sketch`;
    const response = await ai.models.generateContent({ model: 'gemini-2.5-flash-image', contents: prompt });
    const parts = response.candidates?.[0]?.content?.parts;
    const imagePart = parts?.find(p => p.inlineData);
    if (imagePart?.inlineData?.data) { return `data:${imagePart.inlineData.mimeType};base64,${imagePart.inlineData.data}`; }
    throw new Error("No image generated by the forensic sketch model.");
};