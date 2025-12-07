
export interface PsychologicalTrait {
  trait: string;
  score: number; // 0-100
  description: string;
}

export interface Archetype {
  name: string;
  percentage: number; // 0-100
  description?: string;
}

export interface TimelineEvent {
  phase: 'Pre-Crime' | 'Execution' | 'Post-Crime' | 'Cooling-Off';
  timeframe: string;
  action: string;
  psychologicalAnalysis: string;
  evidenceSource: string;
  logic: string;
}

export interface AgeEstimation {
  range: string;
  confidence: number;
  justification: string;
}

export interface InterrogationStrategy {
  personalityType: 'Ego-Based' | 'Shame-Based' | 'Logic-Based' | 'Confrontation-Avoidant';
  approach: string;
  themes: string[];
  questions: string[];
  pressurePoints: string[];
  likelyResponse: string;
  stressBreakPoints: string;
  transcriptAnalysis?: {
      sentimentTrend: string;
      manipulationAttempts: number;
      keyPhraseMatches: string[];
      credibilityScore: number; // 0-100
      resistanceLevel: string;
  };
}

export interface SuspectAnalysis {
  suspectId: string;
  name: string;
  accessLikelihood: number;
  motiveStrength: number;
  psychologicalFit: number;
  signatureMatch: number;
  geoProximity: number;
  behavioralMatchScore: number; 
  flag: 'Primary Person of Interest' | 'Person of Interest' | 'Unlikely Match';
}

export interface EvidenceIntegrity {
  reliabilityScore: number;
  missingPieces: string[];
  tamperingFlags: string[];
}

// --- CORE MERGED ENGINES ---

export interface PsychomapEngine {
    riskType: string;
    compulsionCycle: string;
    evolutionTracking: string;
    cognitiveDistortions: string[]; 
    mentalStabilityScore: number; // 0-100
    emotionalBaseline: string; 
    corePsychologicalTraits: PsychologicalTrait[];
}

export interface ViolenceTrajectoryModel {
    currentStage: string;
    nextLikelyAct: string;
    escalationTriggers: string[];
    riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
    violenceProbability: number; // 0-100
    predictedTimeWindow: string; 
}

export interface CrossContinentalPattern {
    caseName: string;
    region: string; 
    similarityPercentage: number;
    sharedTraits: string[];
    criminalHistory: string;
    crimeEventDetails: string;
    similarityNarrative: string;
}

export interface MovementPredictionAI {
    primaryRoute: string; 
    transportMethod: string;
    safeHouseProbability: number;
    evasionTactics: string[];
    geoHotspots: string[]; 
    nextTargetZoneProbability: string;
    transitRanges: string;
    crowdDensityIndex: string; 
    transitFlowAnalysis: string; 
}

export interface CyberTerrorForensics {
    digitalFootprintScore: number;
    traceProbability: string; 
    onlineBehaviorAnalysis: string; 
    technicalSophistication: "Script Kiddie" | "Proxy User" | "Dark Web Native" | "State-Sponsored";
    communicationChannels: string[];
}

// --- SPECIALIZED ENGINES (PREVIOUS) ---

export interface MultiKillerLinker {
    isSerial: boolean;
    ritualMarkers: string[];
    copycatDivergenceScore: number; // 0-100
    multiKillerProbability: number; // 0-100
    linkedCaseWeb: { caseId: string; relationType: string; confidence: number }[];
}

export interface ExplosiveDeviceAtlas {
    detectedComponents: string[];
    signatureMatch: string; 
    matchConfidence: number; // 0-100
    predictedBlastRadius: string;
    disposalRecommendation: string;
}

export interface InfiltrationEngine {
    internalLeakageProbability: number; // 0-100
    accessPrivilegeAnomalies: string[];
    suspectedInsiderRank: { nameOrRole: string; intentScore: number; accessScore: number }[];
    recommendedInvestigationPath: string[];
}

export interface TimeChainSimulator {
    chainEvents: { event: string; type: 'Trigger' | 'Escalation' | 'Climax' }[];
    nextTriggerPrediction: string;
    outcomePaths: { scenario: string; probability: number }[];
}

export interface PreAttackDisruption {
    recommendedInterventions: { strategy: string; estimatedImpact: string }[];
    socialNetworkIsolationPotential: string;
    mediaExposureStrategy: string;
}

export interface DissimilarityFilter {
    rejectedLinks: { caseName: string; reason: string; dissimilarityScore: number }[];
    clusterMergeStatus: "Stable" | "Fragmented" | "Merged";
    falsePositiveRate: number; // 0-100
}

export interface GhostCaseResurrection {
    revivedCases: { caseName: string; archiveDate: string; relevanceScore: number }[];
    missingChainLogicReconstructed: string;
}

export interface CounterTerrorGrid {
    ideologyFootprintGap: string;
    expansionVectors: string[]; 
    cityScaleMitigationBlueprint: string[];
}

// --- NEW SELF-LEARNING AUTONOMOUS MATRIX (THE 10 NEW ENGINES) ---

export interface SelfLearningNeuralMatrix {
    // 1. Self-Learning Memory Network
    memoryUpdate: {
        nodesAdded: number;
        conceptsEvolved: string[]; // Concepts the AI has "learned" or refined from this case
        memoryGraphIntegrity: number; // 0-100
    };
    // 2. Zero-Day Crime Pattern Detector
    zeroDayDetector: {
        isZeroDay: boolean;
        prototypeSignature: string; // If new, what is the temporary name?
        noveltyScore: number; // 0-100
        analysis: string;
    };
    // 3. Case Auto-Linking Engine
    autoLinks: {
        targetCase: string;
        linkType: "Behavioral" | "Geospatial" | "Temporal" | "Forensic";
        confidence: number;
        similarityMetric: number; // >= 45% to merge
    }[];
    // 4. Autonomous Cold Case Revival
    coldCaseRevivalLog: {
        caseId: string;
        revivalTrigger: string; // What piece of new data revived it?
        probability: number;
    }[];
    // 5. Attack Foresight Engine
    attackForesight: {
        forecastWindow: string; // "24h" | "Week"
        escalationProbability: number;
        simulationOutcome: string;
    };
    // 6. Multi-Domain Intelligence
    domainFusion: {
        domainsInvolved: string[]; // Cyber, Terror, Fraud, etc.
        hybridOffenderType: string;
        fusionConfidence: number;
    };
    // 7. Autonomous OSINT World Feed (Integration)
    globalAnomalyMatch: {
        detected: boolean;
        trendName: string;
        correlationScore: number;
    };
    // 8. Self-Healing Database
    dbHealth: {
        pruningAction: string; // "Consolidated 3 clusters" or "Pruned stale node"
        clusterStatus: "Optimized" | "Fragmented" | "Healing";
    };
    // 9. Autonomous Knowledge Expansion
    newKnowledgeCreated: {
        category: string;
        definition: string;
    }[]; // New concepts the AI invented for this specific case
    // 10. Full-System AI Reasoning Trace
    reasoningTrace: {
        step: number;
        module: string;
        inference: string;
        confidence: number;
    }[];
}

// --- SUPPORTING TYPES ---

export interface MOPatternMatch {
  identifiedPattern: string;
  confidenceScore: number;
  distinctiveFeatures: string[];
}

export interface CopycatAnalysis {
  isCopycat: boolean;
  originalVsImitatorScore: number;
  archetypeReference: string;
  analysis: string;
}

export interface ModusDrift {
  status: 'Stable' | 'Evolving' | 'Devolving' | 'Drifting';
  driftFactor: string;
  escalationPressure: string;
  driftPercentage: number; 
  evolutionSteps: { iteration: number; changeDescription: string; deltaScore: number }[];
}

export interface RitualEndGoal {
  inferredObjective: string;
  completionPercentage: number;
}

export interface MultiTimelineScenarios {
  ifOffenderNotCaught: string;
  ifMediaReacts: string;
  ifInvestigationClosesIn: string;
  ifSignatureChanges: string;
}

export interface CognitiveBreakPoint {
  estimatedStressThreshold: string;
  triggerFactor: string;
}

export interface AbductionLogistics {
  entryVector: string;
  disposalWindow: string;
  bodyMovementFeasibility: string;
}

export interface EyewitnessReliability {
  reliabilityScore: number;
  distortionFactors: string[];
}

export interface CrimeUniverseMap {
  ritualEndProb: number;
  copycatSpawnProb: number;
  dualOffenderProb: number;
}

export interface VictimologyProfile {
  targetDemographics: string;
  selectionLogic: string;
  vulnerabilityFactors: string[];
  dynamicClassMapping: { className: string; riskWeight: number; description: string }[];
}

export interface EntityNode {
  id: string;
  label: string;
  type: 'Person' | 'Location' | 'Evidence' | 'Event' | 'Vehicle';
  riskLevel: number; 
}

export interface RelationshipEdge {
  source: string;
  target: string;
  relation: string;
  confidence: number;
}

export interface KnowledgeGraph {
  nodes: EntityNode[];
  edges: RelationshipEdge[];
}

export interface ResourceStrategy {
  zone: string;
  action: string;
  priority: 'High' | 'Medium' | 'Low';
  units: string;
}

export interface AuditEntry {
  step: string;
  logic: string;
  confidence: number;
  evidenceRef: string;
}

export interface RedTeamSimulation {
  scenarioName: string;
  maxDamagePotential: string;
  attackVector: string;
  vulnerabilitiesExploited: string[];
  probabilityOfExecution: number;
  counterMeasures: string[];
  failureProbability: number;
  failureModes: string[];
}

export interface ReverseCrimeReconstruction {
  originPointHypothesis: string;
  logicalGapsIdentified: string[];
  reverseTimeline: string[];
  inferredMissingEvidence: string[];
}

export interface PsychologicalFrameworks {
  enneagram: {
    type: string;
    wing: string;
    coreFear: string;
    description: string;
  };
  disc: {
    primary: 'D' | 'I' | 'S' | 'C';
    secondary: 'D' | 'I' | 'S' | 'C' | null;
    profileName: string; 
    behaviorUnderStress: string;
  };
  mbti: {
    type: string; 
    functionStack: string; 
    darkSide: string; 
  };
}

export interface HumanLieResponse {
    baselineDeviations: string[];
    microExpressionFlags: string[];
    verbalTics: string[];
    deceptionProbability: number;
    stressResponse: string;
}

export interface NetworkedCellDetection {
    cellStructure: "Lone Wolf" | "Hub-and-Spoke" | "Mesh" | "Hierarchical" | "Swarm";
    estimatedSize: string;
    communicationSignature: string;
    isSleeperCell: boolean;
    recruitmentMethod: string;
}

export interface PropagandaConversion {
    radicalizationStage: "Pre-Radicalization" | "Identification" | "Indoctrination" | "Action";
    triggerContent: string[];
    conversionProbability: number;
    nextStepPrediction: string;
}

export interface SupplyChainTrace {
    originPoint: string;
    transitNodes: string[];
    logisticsMethod: string;
    fundingSource: string;
    suspectedSupplier: string;
}

export interface InsiderThreat {
    isInsider: boolean;
    clearanceLevelAbused: string;
    motive: "Espionage" | "Sabotage" | "Financial" | "Ideological";
    detectionConfidence: number;
    accessPoints: string[];
}

export interface BlastYieldEstimator {
    explosiveType: string;
    estimatedYieldTNT: string;
    killRadius: string;
    structuralDamagePotential: "Low" | "Medium" | "High" | "Catastrophic";
    shrapnelPattern: string;
}

export interface MediaEscalation {
    sensitivityScore: number;
    triggerHeadlines: string[];
    probableReaction: "Dormancy" | "Taunting" | "Acceleration" | "Suicide";
    mediaChannelPreference: string;
}

export interface RedFlagMarkers {
    immediateRisks: string[];
    behavioralRedFlags: string[];
    tacticalRedFlags: string[];
    automatedThreatScore: number;
}

export interface RecruitmentPipeline {
    methodology: string; 
    targetDemographic: string;
    stages: string[];
    conversionRate: string; 
    platformVector: string; 
}

export interface DeadDropSimulator {
    tradecraftType: "Physical" | "Digital" | "Wireless" | "Hybrid";
    preferredLocations: string[];
    encryptionLevel: string;
    signalSafetyScore: number; 
    detectionAvoidanceTactic: string;
}

export interface SleepWindowDetector {
    circadianRhythm: "Night Owl" | "Early Bird" | "Irregular" | "Shift-Worker";
    predictedSleepStart: string; 
    predictedSleepEnd: string;
    vulnerabilityWindow: string; 
    fatigueFactor: string;
}

export interface FundingModelling {
    primarySource: string;
    launderingMethod: string; 
    estimatedBudget: string;
    traceabilityScore: number; 
    financialNodes: string[];
}

export interface HighValueTargetRanking {
    targets: {
        name: string;
        type: string; 
        probability: number;
        rationale: string;
    }[];
}

export interface PathwayNode {
    id: string;
    title: string;
    type: 'Event' | 'Evidence' | 'SuspectAction' | 'Hypothesis';
    description: string;
    connectedTo: string[];
    sequenceOrder: number;
}

export interface CrimePathway {
    nodes: PathwayNode[];
    narrative: string;
}

export interface AlertConfiguration {
    minConfidence: number;
    alertOnCritical: boolean;
    alertOnHigh: boolean;
    alertOnColdCase: boolean;
    alertOnTerrorLink: boolean;
    soundEnabled: boolean;
}

export interface NewsItem {
    title: string;
    source: string;
    snippet: string;
    timestamp: string;
}

export interface OSINTResult {
    category: 'Social Media' | 'News Archive' | 'Public Record' | 'Dark Web Mention' | 'Forum';
    source: string;
    url: string;
    snippet: string;
    relevanceScore: number;
    behavioralImplication: string;
}

export interface BreachRecord {
    databaseName: string;
    date: string;
    dataPoints: string[];
    verified: boolean;
}

export interface DeepOSINTReport {
    target: string;
    inputType: 'PHONE' | 'EMAIL' | 'VEHICLE' | 'ID' | 'SOCIAL' | 'NAME';
    riskScore: number;
    riskLevel: 'SAFE' | 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';
    geolocation?: string;
    digitalFootprint: {
        platform: string;
        username?: string;
        url?: string;
        category: string;
    }[];
    breachHistory: BreachRecord[];
    riskAnalysis: string;
    relatedPersons?: string[];
    scannedNodes: number;
    isEncrypted?: boolean; 
    encryptedData?: string; 
}

export interface DailyPattern {
    id: string;
    date: string;
    trendTitle: string;
    summary: string;
    emergingMO: string;
    affectedRegion: string;
}

export interface CaseHistoryItem {
    id: string;
    batchId?: string;
    caseData: CaseData;
    profile: CriminalProfile;
    timestamp: number;
    lastAccessed: number;
    status: 'Active' | 'Archived';
}

export type UserRole = 'COMMANDER' | 'ANALYST' | 'OBSERVER';

export interface UserProfile {
    id: string;
    name: string;
    role: UserRole;
    clearanceLevel: number;
    sessionStart: number;
}

export interface OfflineCacheStatus {
    isOfflineMode: boolean;
    lastSync: number;
    cachedItemsCount: number;
}

export interface LinguisticAnalysis {
  tone: string;
  writingComplexity: string;
  sentimentIntensity: number;
  cognitiveDistortions: string[];
  deceptionIndicators: string[];
}

// --- MAIN PROFILE INTERFACE ---
export interface CriminalProfile {
  estimatedDemographics: string;
  ageEstimation: AgeEstimation;
  archetypes: Archetype[];
  behavioralSummary: string;
  
  // MERGED ENGINES (The Core 5)
  psychomapEngine: PsychomapEngine;
  violenceTrajectoryModel: ViolenceTrajectoryModel;
  crossContinentalPatterns: CrossContinentalPattern[];
  movementPrediction: MovementPredictionAI;
  cyberTerrorForensics: CyberTerrorForensics;

  // NEW SPECIALIZED ENGINES (The 8 Advanced Features)
  multiKillerLinker: MultiKillerLinker;
  explosiveDeviceAtlas: ExplosiveDeviceAtlas;
  infiltrationEngine: InfiltrationEngine;
  timeChainSimulator: TimeChainSimulator;
  preAttackDisruption: PreAttackDisruption;
  dissimilarityFilter: DissimilarityFilter;
  ghostCaseResurrection: GhostCaseResurrection;
  counterTerrorGrid: CounterTerrorGrid;

  // *** AUTONOMOUS SELF-LEARNING MATRIX ***
  selfLearningNeuralMatrix: SelfLearningNeuralMatrix;

  // REMAINING MODULES
  moSignatureMatch: MOPatternMatch;
  suspectAnalysis: SuspectAnalysis[];
  victimology: VictimologyProfile;
  copycatAnalysis: CopycatAnalysis;
  modusDrift: ModusDrift;
  ritualEndGoal: RitualEndGoal;
  multiTimelineScenarios: MultiTimelineScenarios;
  cognitiveBreakPoint: CognitiveBreakPoint;
  abductionLogistics: AbductionLogistics;
  eyewitnessReliability: EyewitnessReliability;
  crimeUniverseMap: CrimeUniverseMap;
  
  knowledgeGraph: KnowledgeGraph;
  crimePathway: CrimePathway; 
  resourceAllocation: ResourceStrategy[];
  auditLog: AuditEntry[];
  
  webReferences?: string[]; 
  mapReferences?: { uri: string; title: string }[]; 
  osintResults?: OSINTResult[];

  redTeamSimulation: RedTeamSimulation;
  reverseCrimeReconstruction: ReverseCrimeReconstruction;
  psychologicalFrameworks: PsychologicalFrameworks;

  humanLieResponse: HumanLieResponse;
  networkedCellDetection: NetworkedCellDetection;
  propagandaConversion: PropagandaConversion;
  supplyChainTrace: SupplyChainTrace;
  insiderThreat: InsiderThreat;
  blastYieldEstimator: BlastYieldEstimator;
  mediaEscalation: MediaEscalation;
  redFlagMarkers: RedFlagMarkers;
  
  recruitmentPipeline: RecruitmentPipeline;
  deadDropSimulator: DeadDropSimulator;
  sleepWindowDetector: SleepWindowDetector;
  fundingModelling: FundingModelling;
  highValueTargetRanking: HighValueTargetRanking;

  generatedSketchUrl?: string;

  symbolicInsights: string;
  interrogationBlueprint: InterrogationStrategy;
  evidenceIntegrity: EvidenceIntegrity;
  investigativeStrategy: string[];
  confidence: {
    score: number;
    reasoning: string;
    missingInfo: string[];
  };
  timeline: TimelineEvent[];
}

export interface IngestionSource {
  id: string;
  type: 'Police Report' | 'Witness Statement' | 'CCTV Log' | 'OSINT' | 'Forensic Report' | 'Image' | 'Other';
  content: string; 
  base64Data?: string; 
  mimeType?: string; 
  timestamp: string;
}

export interface SuspectInput {
  name: string;
  description: string;
}

export interface CaseData {
  title: string;
  location: string;
  ingestionSources: IngestionSource[];
  description?: string; 
  evidence?: string;
  victimology?: string;
  digitalEvidence?: string;
  suspects: SuspectInput[];
  dynamicDatabase?: string; 
  learnedContext?: string;
}

export interface ReferenceCase {
  id: string;
  name: string;
  alias?: string;
  location: string;
  period: string;
  summary: string;
  psychologicalMarkers: string[];
  classification: string;
}

export interface CriminologyTerm {
  term: string;
  definition: string;
  category: 'Criminology' | 'Dark Psychology' | 'Forensic Psychology' | 'Cyber Intel' | 'Infra-Geo';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
