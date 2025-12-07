
import React, { useState, useEffect } from 'react';
import { ReferenceCase, CriminologyTerm } from '../types';
import { BookOpen, Globe, Search, Database, ChevronDown, ChevronUp, AlertTriangle, ShieldAlert, Crosshair, EyeOff, Lock, Play, HelpCircle, CheckCircle, XCircle, FlaskConical, Wifi, Building, Activity, LineChart, FileText, Briefcase, Landmark, Zap, Flame, Radio, Footprints, Users } from 'lucide-react';

// --- DATA SECTIONS ---

const GLOBAL_CASES: ReferenceCase[] = [
  {
    id: '1',
    name: 'Ted Bundy',
    alias: 'The Lady Killer',
    location: 'USA',
    period: '1974-1978',
    summary: 'Highly organized serial killer who used charm and feigned injury to lure victims. Demonstrated high social adaptability and extreme narcissism.',
    psychologicalMarkers: ['Narcissism', 'Necrophilia', 'High Organization', 'Manipulative Charm'],
    classification: 'Organized / Power-Control'
  },
  {
    id: '2',
    name: 'Andrei Chikatilo',
    alias: 'The Butcher of Rostov',
    location: 'USSR (Russia)',
    period: '1978-1990',
    summary: 'Prolific serial killer driven by sexual impotency. Unlike typical organized offenders, he was socially awkward but opportunistic.',
    psychologicalMarkers: ['Sexual Sadism', 'Inadequacy', 'Mixed Organization', 'Cannibalism'],
    classification: 'Disorganized / Hedonistic'
  },
  {
    id: '4',
    name: 'Jack the Ripper',
    alias: 'Whitechapel Murderer',
    location: 'United Kingdom',
    period: '1888',
    summary: 'Unidentified killer known for surgical mutilations. The archetype for "Lust Murder". Case remains the foundation of modern profiling.',
    psychologicalMarkers: ['Picquerism', 'Misogyny', 'Anatomical Knowledge', 'Escalation'],
    classification: 'Disorganized (Mental State) / Organized (Method)'
  },
  {
    id: '6',
    name: 'Harold Shipman',
    alias: 'Dr. Death',
    location: 'United Kingdom',
    period: '1975-1998',
    summary: 'GP who murdered patients via diamorphine overdose. Motivated by a "God Complex" rather than sexual gratification.',
    psychologicalMarkers: ['God Complex', 'Betrayal of Trust', 'Concealment', 'Lack of Remorse'],
    classification: 'Organized / Power-Oriented'
  },
  {
    id: '7',
    name: 'The Zodiac Killer',
    alias: 'Zodiac',
    location: 'USA (California)',
    period: '1968-1969',
    summary: 'Unidentified serial killer who taunted police with cryptograms. Known for attacking couples in secluded areas.',
    psychologicalMarkers: ['Superiority Complex', 'Attention Seeking', 'Thrill Seeking', 'Terror Inducement'],
    classification: 'Mixed / Terror-Oriented'
  }
];

const INDIAN_FIR_ARCHIVE: ReferenceCase[] = [
    {
        id: 'ind-fir-1',
        name: 'Aarushi-Hemraj Murder Case',
        alias: 'Noida Double Murder',
        location: 'Noida, UP',
        period: '2008',
        summary: 'High-profile double homicide of a 14-year-old girl and the domestic help. Scene tampering, lack of forced entry, and "honor killing" theories dominated. Classic "Locked Room" mystery elements.',
        psychologicalMarkers: ['Inside Job', 'Scene Tampering', 'Honor Killing Hypothesis', 'Forensic Contamination'],
        classification: 'Homicide / Unresolved'
    },
    {
        id: 'ind-fir-2',
        name: 'Burari Deaths',
        alias: 'House of Secrets',
        location: 'Burari, Delhi',
        period: '2018',
        summary: 'Mass ritual suicide of 11 family members. Evidence (diaries) pointed to "Shared Psychotic Disorder" (Folie à deux) driven by a dominant patriarch figure believing in salvation.',
        psychologicalMarkers: ['Shared Psychosis', 'Ritual Suicide', 'Cult Dynamics', 'Dominant Controller'],
        classification: 'Mass Suicide / Psychological'
    },
    {
        id: 'ind-fir-3',
        name: 'Nirbhaya Case',
        alias: 'Delhi Gang Rape',
        location: 'Delhi',
        period: '2012',
        summary: 'Brutal gang rape and murder on a moving bus. Offenders displayed extreme sadism and lack of remorse. Triggered massive legal reforms (J. Verma Committee).',
        psychologicalMarkers: ['Pack Mentality', 'Sexual Sadism', 'Opportunistic Predation', 'Extreme Violence'],
        classification: 'Homicide / Sexual Assault'
    },
    {
        id: 'ind-fir-4',
        name: 'Sheena Bora Murder',
        alias: 'Indrani Mukerjea Case',
        location: 'Mumbai',
        period: '2012-2015',
        summary: 'Matricide/Filicide motivated by financial greed and social status preservation. High degree of planning, concealment (body disposal in forest), and deceptive facade.',
        psychologicalMarkers: ['Machiavellianism', 'Financial Motive', 'Cold Calculation', 'Social Facade'],
        classification: 'Premeditated Murder / Family'
    },
    {
        id: 'ind-fir-5',
        name: 'Cyanide Mallika',
        alias: 'KD Kempamma',
        location: 'Bangalore',
        period: '1999-2007',
        summary: 'India\'s first convicted female serial killer. Targeted women in temples, posing as a devotee to steal jewelry after poisoning them with cyanide.',
        psychologicalMarkers: ['Financial Predation', 'Deceptive Casting', 'Poisoner Archetype', 'Religious Cover'],
        classification: 'Serial Killer / Organized'
    }
];

const INDIAN_TERROR_WATCHLIST: ReferenceCase[] = [
  {
    id: 'ind-t1',
    name: 'Lashkar-e-Taiba (LeT)',
    alias: 'Army of the Righteous',
    location: 'South Asia / India',
    period: '1987-Present',
    summary: 'Major Islamist militant organization responsible for the 2008 Mumbai attacks. Known for "fidayeen" (suicide squad) tactics, maritime infiltration, and coordinated multi-site urban assaults.',
    psychologicalMarkers: ['Fidayeen Tactics', 'Maritime Infiltration', 'Urban Warfare', 'Indoctrination'],
    classification: 'Terrorist Organization (UAPA Banned)'
  },
  {
    id: 'ind-t2',
    name: 'Indian Mujahideen (IM)',
    alias: 'IM',
    location: 'India (Pan-National)',
    period: '2005-Present',
    summary: 'Homegrown terror outfit known for serial urban bombings (Jaipur, Ahmedabad, Delhi 2008). Distinct signature includes using bicycle bombs, Ammonium Nitrate Fuel Oil (ANFO) IEDs, and sending email manifestos before/after attacks.',
    psychologicalMarkers: ['Urban Bombings', 'Media Manipulation', 'Cyber-Signatures', 'Sleeper Cells'],
    classification: 'Terrorist Organization (UAPA Banned)'
  },
  {
    id: 'ind-t3',
    name: 'Jaish-e-Mohammed (JeM)',
    alias: 'Army of Mohammed',
    location: 'Kashmir / India',
    period: '2000-Present',
    summary: 'Responsible for the 2001 Parliament attack and 2019 Pulwama attack. Specializes in VBIEDs (Vehicle-Borne Improvised Explosive Devices) and hijacking.',
    psychologicalMarkers: ['VBIED Specialist', 'Suicide Bombing', 'High-Value Targeting', 'Religious Extremism'],
    classification: 'Terrorist Organization (UAPA Banned)'
  },
  {
    id: 'ind-t4',
    name: 'CPI (Maoist) / Naxals',
    alias: 'Red Corridor Insurgency',
    location: 'Eastern/Central India',
    period: '1967-Present',
    summary: 'Left-wing extremist group waging guerilla warfare. Known for IED ambushes on security convoys (Dantewada), jungle warfare, and targeting infrastructure.',
    psychologicalMarkers: ['Guerilla Warfare', 'IED Ambush', 'Jungle Terrain', 'Ideological Insurgency'],
    classification: 'Terrorist Organization (UAPA Banned)'
  },
  {
    id: 'ind-t5',
    name: 'ULFA (Independent)',
    alias: 'United Liberation Front of Asom',
    location: 'Assam / Northeast',
    period: '1979-Present',
    summary: 'Separatist group involved in pipeline bombings, extortions, and kidnappings. Operates from cross-border camps.',
    psychologicalMarkers: ['Pipeline Sabotage', 'Kidnapping for Ransom', 'Cross-Border Ops', 'Separatism'],
    classification: 'Terrorist Organization (UAPA Banned)'
  },
  {
    id: 'ind-t6',
    name: 'SIMI',
    alias: 'Students Islamic Movement of India',
    location: 'India',
    period: '1977-Present',
    summary: 'Banned organization acting as a feeder for other terror groups like IM. Focuses on radicalization of youth and logistical support.',
    psychologicalMarkers: ['Radicalization', 'Logistics Support', 'Network Building', 'Ideological Feeder'],
    classification: 'Terrorist Organization (UAPA Banned)'
  }
];

const GLOBAL_TERROR_ARCHIVES: ReferenceCase[] = [
  {
    id: 'gt-1',
    name: 'Osama Bin Laden / Al-Qaeda',
    alias: 'The Emir',
    location: 'Global / Afghanistan / Pakistan',
    period: '1988-2011',
    summary: 'Mastermind of 9/11. Transitioned terrorism from tactical political leverage to "Spectacular" mass-casualty events. Used a decentralized franchise model.',
    psychologicalMarkers: ['Messianic Complex', 'Strategic Patience', 'Symbolic Targeting', 'Martyrdom Cult'],
    classification: 'Strategic Terrorism / Religious Fundamentalism'
  },
  {
    id: 'gt-2',
    name: 'Anders Behring Breivik',
    alias: 'Knight Justiciar',
    location: 'Norway',
    period: '2011',
    summary: 'Lone wolf far-right terrorist. Detonated a van bomb and committed a mass shooting at a youth camp. Left a 1,500-page manifesto.',
    psychologicalMarkers: ['Narcissistic Rage', 'Political Fanaticism', 'Lack of Empathy', 'Delusions of Grandeur'],
    classification: 'Lone Wolf / Domestic Terrorist'
  },
  {
    id: 'gt-3',
    name: 'The Unabomber',
    alias: 'Ted Kaczynski',
    location: 'USA',
    period: '1978-1995',
    summary: 'Math prodigy turned domestic terrorist. Sent mail bombs to universities and airlines to fight industrialization. Lived in total isolation.',
    psychologicalMarkers: ['High IQ', 'Anti-Technology Ideology', 'Social Isolation', 'Calculated Revenge'],
    classification: 'Domestic Terrorist / Mission-Oriented'
  },
  {
    id: 'gt-4',
    name: 'Timothy McVeigh',
    alias: 'Oklahoma City Bomber',
    location: 'USA',
    period: '1995',
    summary: 'Perpetrator of the deadliest act of domestic terrorism in US history prior to 9/11. Motivated by anti-government rage and the Waco siege.',
    psychologicalMarkers: ['Anti-Government Paranoia', 'Retaliatory Aggression', 'Military Training', 'Collateral Indifference'],
    classification: 'Domestic Terrorist / Mass Murderer'
  }
];

const CLASSIFIED_ARCHIVES: ReferenceCase[] = [
  {
    id: 'cl-1',
    name: 'Robert Hanssen',
    alias: 'FBI Mole',
    location: 'USA / Russia',
    period: '1979-2001',
    summary: 'FBI agent who spied for Soviet/Russian intelligence for 22 years. Motivated not by ideology, but by ego and money. Used "dead drops" perfectly.',
    psychologicalMarkers: ['Compartmentalization', 'Ego-Driven', 'Financial Motive', 'Professional Betrayal'],
    classification: 'Espionage / Insider Threat'
  },
  {
    id: 'cl-2',
    name: 'D.B. Cooper',
    alias: 'The Skyjacker',
    location: 'Pacific Northwest',
    period: '1971',
    summary: 'Unidentified man hijacked a Boeing 727, ransomed $200,000, and parachuted into the night. Never found. The only unsolved air piracy in commercial aviation history.',
    psychologicalMarkers: ['Risk-Taking', 'Cool Under Pressure', 'Aviation Knowledge', 'Strategic Escape'],
    classification: 'Unsolved / High-Stakes Robbery'
  },
  {
    id: 'cl-3',
    name: 'Aldrich Ames',
    alias: 'Rick',
    location: 'USA / USSR',
    period: '1985-1994',
    summary: 'CIA counter-intelligence officer convicted of spying for the Soviet Union. His betrayal led to the compromise of the second-largest number of CIA assets.',
    psychologicalMarkers: ['Alcoholism', 'Financial Desperation', 'Resentment', 'Sociopathy'],
    classification: 'Espionage / Insider Threat'
  },
  {
    id: 'cl-4',
    name: 'The Monster of Florence',
    alias: 'Il Mostro',
    location: 'Florence, Italy',
    period: '1968-1985',
    summary: 'Unidentified serial killer(s) targeting couples in cars. The investigation revealed a potential "Picnic of Friends" cult/network rather than a single killer.',
    psychologicalMarkers: ['Ritualistic Mutilation', 'Voyeurism', 'Group Dynamic', 'Obsession'],
    classification: 'Unsolved / Cult-Linked Serial Murder'
  }
];

const STRATEGIC_OPS: ReferenceCase[] = [
  {
    id: 'op-1',
    name: 'Operation Black Tornado',
    alias: '26/11 Response',
    location: 'Mumbai',
    period: 'Nov 2008',
    summary: 'NSG (National Security Guard) counter-terror operation to neutralize LeT terrorists at Taj Hotel, Oberoi Trident, and Nariman House.',
    psychologicalMarkers: ['CQB', 'Hostage Rescue', 'Heliborne Assault', 'Urban CT'],
    classification: 'Counter-Terrorism Operation'
  },
  {
    id: 'op-3',
    name: 'Operation Cactus',
    alias: 'Maldives Intervention',
    location: 'Maldives',
    period: 'Nov 1988',
    summary: 'Indian Armed Forces intervention to prevent a coup d\'état in the Maldives involving PLOTE mercenaries.',
    psychologicalMarkers: ['Rapid Deployment', 'Foreign Intervention', 'Mercenary Neutralization', 'Airborne Ops'],
    classification: 'Strategic Military Operation'
  }
];

// --- NEW DATABASES ---

const FORENSICS_DB: ReferenceCase[] = [
  {
    id: 'for-1',
    name: 'Ballistic Signature: 7.62x39mm',
    alias: 'AK-47 Signature',
    location: 'Global',
    period: 'N/A',
    summary: 'Standard assault rifle round used by insurgent groups. Distinctive ejection pattern and striation marks. Often indicates organized militant involvement.',
    psychologicalMarkers: ['Military-Grade', 'Insurgent Tactic', 'High-Volume Fire', 'Intimidation'],
    classification: 'Forensic Ballistics / Weaponry'
  },
  {
    id: 'for-2',
    name: 'TATP (Triacetone Triperoxide)',
    alias: 'Mother of Satan',
    location: 'Global',
    period: 'N/A',
    summary: 'Highly unstable explosive used by terrorists due to ease of home manufacture from household chemicals. Hard to detect by dogs/scanners.',
    psychologicalMarkers: ['Improvised', 'High-Risk Handling', 'Suicide Tactic', 'Concealment'],
    classification: 'Forensic Explosives / Chemical'
  }
];

const CYBER_INTEL_DB: ReferenceCase[] = [
  {
    id: 'cyb-1',
    name: 'APT28',
    alias: 'Fancy Bear',
    location: 'Russia',
    period: '2004-Present',
    summary: 'State-sponsored cyber espionage group. Uses zero-day exploits, spear-phishing, and malware (X-Agent) to target government, military, and security organizations.',
    psychologicalMarkers: ['State-Sponsored', 'Persistent Threat', 'Disinformation', 'Political Sabotage'],
    classification: 'Cyber Espionage / APT'
  },
  {
    id: 'cyb-2',
    name: 'Lazarus Group',
    alias: 'Hidden Cobra',
    location: 'North Korea',
    period: '2009-Present',
    summary: 'Cybercrime group linked to the state. Known for the Sony hack and WannaCry ransomware. Motivated by financial theft (crypto/SWIFT) to fund regime.',
    psychologicalMarkers: ['Financial Motive', 'Destructive Malware', 'Crypto-Theft', 'State-Backed'],
    classification: 'Cybercrime / State-Sponsored'
  }
];

const INFRA_GEO_DB: ReferenceCase[] = [
  {
    id: 'inf-1',
    name: 'Urban Transit Hub Vulnerabilities',
    alias: 'Metro/Rail Analysis',
    location: 'Generic Urban',
    period: 'N/A',
    summary: 'Structural analysis of chokepoints in major metro stations. High casualty potential during rush hour at ticket counters and platform interchanges.',
    psychologicalMarkers: ['Soft Target', 'Mass Casualty', 'Chokepoint Exploitation', 'Panic Inducement'],
    classification: 'Infrastructure Vulnerability / Target Analysis'
  }
];

const HUMAN_PATTERN_DB: ReferenceCase[] = [
  {
    id: 'hum-1',
    name: 'Crowd Panic Dynamics',
    alias: 'Stampede Physics',
    location: 'High Density Events',
    period: 'N/A',
    summary: 'Behavioral analysis of how crowds react to sudden loud noises or contained threats. Predicts flow vectors and crush zones.',
    psychologicalMarkers: ['Herd Mentality', 'Flight Response', 'Compression Asphyxia', 'Chaos Theory'],
    classification: 'Behavioral Science / Crowd Control'
  }
];

const PREDICTIVE_SIM_DB: ReferenceCase[] = [
  {
    id: 'sim-1',
    name: 'Scenario: Dirty Bomb in Port',
    alias: 'Radiological Dispersion',
    location: 'Maritime Hub',
    period: 'Simulation',
    summary: 'Wargame scenario involving RDD detonation in a shipping container. Projects economic fallout, panic radius, and decontamination logistics.',
    psychologicalMarkers: ['Economic Terror', 'Long-Term Denial', 'Psychological Warfare', 'CBRN'],
    classification: 'Predictive Simulation / Wargame'
  }
];

// --- NEW AGENCY DATABASE ---
const AGENCY_DB: ReferenceCase[] = [
    { id: 'ag-1', name: 'INTERPOL', alias: 'I-24/7', location: 'Lyon, France', period: 'Active', summary: 'Global police cooperation. Databases: Red Notices, SLTD (Stolen/Lost Travel Docs), Diffusions. Focus: Cross-border crime.', psychologicalMarkers: ['International', 'Fugitive Tracking', 'Red Notice'], classification: 'Global Policing' },
    { id: 'ag-2', name: 'UNODC', alias: 'United Nations Office on Drugs and Crime', location: 'Vienna', period: 'Active', summary: 'Authority on illicit drugs and international crime. Focus: Trafficking protocols, corruption, terrorism prevention.', psychologicalMarkers: ['Human Rights', 'Trafficking', 'Corruption'], classification: 'UN Agency' },
    { id: 'ag-3', name: 'US TREASURY (OFAC)', alias: 'Office of Foreign Assets Control', location: 'USA', period: 'Active', summary: 'Enforces economic sanctions. Tracks terror financing, narcotics kingpins (SDN List), and money laundering.', psychologicalMarkers: ['Financial Warfare', 'Sanctions', 'Asset Freeze'], classification: 'Financial Intelligence' },
    { id: 'ag-4', name: 'FBI', alias: 'Federal Bureau of Investigation', location: 'USA', period: 'Active', summary: 'Primary US federal law enforcement. Known for BAU (Behavioral Analysis Unit) and VICAP databases.', psychologicalMarkers: ['Profiling', 'Counter-Intel', 'Cyber'], classification: 'Domestic Intelligence / LE' },
    { id: 'ag-5', name: 'CIA', alias: 'Central Intelligence Agency', location: 'USA', period: 'Active', summary: 'Foreign intelligence. Focus on HUMINT (Human Intelligence) and geopolitical threat assessment.', psychologicalMarkers: ['Espionage', 'Covert Ops', 'Geopolitics'], classification: 'Foreign Intelligence' },
    { id: 'ag-6', name: 'MOSSAD', alias: 'Institute for Intelligence', location: 'Israel', period: 'Active', summary: 'Covert operations, counter-terrorism, and intelligence collection. Known for targeted neutralization.', psychologicalMarkers: ['Targeted Ops', 'Humint', 'Survival'], classification: 'Foreign Intelligence' },
    { id: 'ag-7', name: 'RAW', alias: 'Research and Analysis Wing', location: 'India', period: 'Active', summary: 'External intelligence agency of India. Focus on counter-terrorism and strategic interests in South Asia.', psychologicalMarkers: ['Counter-Terror', 'South Asia', 'Strategic'], classification: 'Foreign Intelligence' },
    { id: 'ag-8', name: 'GTD', alias: 'Global Terrorism Database', location: 'UMD (Academic)', period: 'Active', summary: 'Open-source database including information on terrorist events around the world since 1970.', psychologicalMarkers: ['Statistical', 'Event Tracking', 'Tactics'], classification: 'Academic / Open Source' },
    { id: 'ag-9', name: 'OCCRP', alias: 'Org Crime & Corruption Reporting', location: 'Global', period: 'Active', summary: 'Investigative reporting platform tracking global money laundering "Laundromats" and kleptocracy.', psychologicalMarkers: ['Corruption', 'Money Laundering', 'Journalism'], classification: 'Investigative NGO' },
    { id: 'ag-10', name: 'GITOC', alias: 'Global Initiative Against Transnational Crime', location: 'Global', period: 'Active', summary: 'Network of experts analyzing organized crime economies and resilience.', psychologicalMarkers: ['Resilience', 'Illicit Economy', 'Policy'], classification: 'NGO / Research' },
];

// --- 7 NEW SPECIALIZED DATABASES ---

const EXPLOSIVE_SUPPLY_DB: ReferenceCase[] = [
    { id: 'exp-1', name: 'Mining Quarry Diversion', alias: 'Gelatin Stick Leakage', location: 'South India / Rajasthan', period: 'Ongoing', summary: 'Diversion of commercial explosives from quarries. Used in low-intensity blasts (e.g. Pune 2012). Hard to track due to poor inventory controls.', psychologicalMarkers: ['Commercial Grade', 'Insider Theft', 'Low-Tech'], classification: 'Supply Chain Leak' },
    { id: 'exp-2', name: 'Ammonium Nitrate (Agricultural)', alias: 'Fertilizer Bomb', location: 'Rural India', period: 'Ongoing', summary: 'Refining calcium ammonium nitrate fertilizer into ANFO. Precursors bought in bulk by farmers. Requires detonator (usually sourced separately).', psychologicalMarkers: ['Improvised', 'Dual-Use Sourcing', 'High Yield'], classification: 'IED Precursor' },
    { id: 'exp-3', name: 'Cross-Border RDX', alias: 'Punjab Drone Drops', location: 'Indo-Pak Border', period: 'Active', summary: 'High-grade military RDX/C4 dropped by quadcopters at night. Often packaged in tiffin boxes or magnetic pods for sticky bombs.', psychologicalMarkers: ['State-Sponsored', 'High Tech Delivery', 'Military Grade'], classification: 'Smuggling Vector' }
];

const IED_VENDOR_DB: ReferenceCase[] = [
    { id: 'ied-1', name: 'Casio F-91W Pattern', alias: 'The Terrorist Watch', location: 'Global', period: 'Active', summary: 'Specific model of digital watch modified as a time-delay trigger. Common in Al-Qaeda and affiliate IEDs due to cheap availability and reliability.', psychologicalMarkers: ['Signature Component', 'Global Consistency', 'Low Cost'], classification: 'Trigger Mechanism' },
    { id: 'ied-2', name: 'Washing Machine Timers', alias: 'Mechanical Delay', location: 'Domestic', period: 'Historic/Active', summary: 'Robust mechanical timers scavenged from appliances. Used for longer delay periods where digital batteries might fail.', psychologicalMarkers: ['Scavenger', 'Mechanical Reliability', 'Urban Sourcing'], classification: 'Trigger Mechanism' },
    { id: 'ied-3', name: 'Custom PCB Fabrication', alias: 'Rapid Proto Abuse', location: 'Online/Shenzhen', period: 'Emerging', summary: 'Terror cells ordering custom circuit boards from legitimate rapid-prototyping services using obfuscated schematics to professionalize trigger assemblies.', psychologicalMarkers: ['Tech Savvy', 'Outsourcing', 'Professionalization'], classification: 'Component Manufacture' }
];

const COMMS_PATTERN_DB: ReferenceCase[] = [
    { id: 'com-1', name: 'Sim-Box Gateways', alias: 'VoIP Bypass', location: 'Urban Centers', period: 'Active', summary: 'Illegal telephone exchanges that route international VoIP calls through local SIM cards to bypass security intercepts and appear as local calls.', psychologicalMarkers: ['Evasion', 'Tech Infrastructure', 'Financial Fraud'], classification: 'Comms Evasion' },
    { id: 'com-2', name: 'The "Cut-Out" Method', alias: 'Geographic Separation', location: 'Pan-India', period: 'Standard Tactic', summary: 'SIM card purchased in State A (e.g. Jharkhand) using fake ID, activated in State B, used for ops in State C (Metro). Discarded after 24-48 hours.', psychologicalMarkers: ['Forensic Awareness', 'Disposable Assets', 'Decentralized'], classification: 'Operational Security' },
    { id: 'com-3', name: 'IMEI Cloning', alias: 'Phantom Handsets', location: 'Grey Market', period: 'Active', summary: 'Flashing stolen or cheap handsets with duplicate IMEIs (often all zeros or matched to a Nokia 1100) to confuse tower triangulation.', psychologicalMarkers: ['Technical Counter-Measure', 'Obfuscation', 'Black Market'], classification: 'Hardware Tampering' }
];

const PROPAGANDA_DB: ReferenceCase[] = [
    { id: 'prop-1', name: 'Telegram "Bridge" Bots', alias: 'Channel Hopping', location: 'Digital', period: 'Active', summary: 'Automated bots that forward content from banned channels to private groups, creating a resilient network that survives takedowns.', psychologicalMarkers: ['Resilience', 'Network Redundancy', 'Auto-Dissemination'], classification: 'Digital Insurgency' },
    { id: 'prop-2', name: 'Gaming Chat Embeds', alias: 'Discord/PSN Recruitment', location: 'Global Gaming Servers', period: 'Emerging', summary: 'Recruiters using in-game voice chat or closed Discord servers to groom youth, bypassing standard text-based sentiment analysis filters.', psychologicalMarkers: ['Youth Targeting', 'Under-Radar', 'Social Engineering'], classification: 'Recruitment Vector' }
];

const BORDER_ROUTE_DB: ReferenceCase[] = [
    { id: 'bord-1', name: 'Chicken\'s Neck Corridor', alias: 'Siliguri Corridor', location: 'West Bengal', period: 'Active', summary: 'Narrow strip of land connecting Northeast India. High traffic route for fake currency (FICN), human trafficking, and insurgent transit.', psychologicalMarkers: ['Chokepoint', 'Multi-Criminality', 'Transit Hub'], classification: 'Smuggling Route' },
    { id: 'bord-2', name: 'Nepal Porous Border', alias: 'Open Transit', location: 'UP/Bihar Border', period: 'Active', summary: 'Visa-free entry point exploited by third-country operatives (e.g., hijackers of IC-814) to enter India undetected.', psychologicalMarkers: ['Regulatory Gap', 'Safe Passage', 'Diplomatic Exploit'], classification: 'Infiltration Point' }
];

const UNSOLVED_FRAGMENTS_DB: ReferenceCase[] = [
    { id: 'frag-1', name: 'The Hyderabad Signature', alias: 'Unidentified Bomb Maker', location: 'Hyderabad', period: '2007-2013', summary: 'Forensic analysis of IEDs from Mecca Masjid and Dilsukhnagar blasts revealed a specific wiring knot style unique to one uncaptured master bomb-maker.', psychologicalMarkers: ['Signature Craft', 'Professional', 'At Large'], classification: 'Unidentified Subject' },
    { id: 'frag-2', name: 'The "Ghost" Cell', alias: 'Kerala Coastal Signal', location: 'Kerala', period: '2019', summary: 'Intelligence intercepts indicated a boat landing of 6 operatives. No physical trace found despite massive manhunt. Likely deep sleepers.', psychologicalMarkers: ['Deep Cover', 'Evasion Master', 'Maritime Ops'], classification: 'Sleeper Cell' }
];

const TERMINAL_DATA_DB: ReferenceCase[] = [
    { id: 'term-1', name: 'Dadar Station Footfall', alias: 'Mumbai Chokepoint', location: 'Mumbai', period: 'Daily', summary: 'Peak density: 500,000+ commuters/hr. Structural analysis reveals 3 critical bottleneck bridges susceptible to stampede or blockage tactics.', psychologicalMarkers: ['Mass Casualty', 'Critical Infrastructure', 'Panic Amplification'], classification: 'Vulnerability Assessment' },
    { id: 'term-2', name: 'Kashmere Gate Metro', alias: 'Delhi Interchange', location: 'Delhi', period: 'Daily', summary: 'Deep underground interchange. Ventilation vulnerability analysis indicates high risk for chemical agent dispersion due to closed-loop air cycling.', psychologicalMarkers: ['CBRN Vulnerability', 'Confined Space', 'High Value'], classification: 'Infrastructure Risk' }
];


const PSYCH_TERMS: CriminologyTerm[] = [
  {
    term: 'Dark Triad',
    definition: 'A constellation of three offensive personality traits: Narcissism, Machiavellianism, and Psychopathy.',
    category: 'Dark Psychology'
  },
  {
    term: 'M.O. (Modus Operandi)',
    definition: 'The method of operation. It is learned behavior and evolves.',
    category: 'Criminology'
  },
  {
    term: 'Signature',
    definition: 'Ritualistic acts done to satisfy emotional needs. It is static and stable.',
    category: 'Criminology'
  }
];

// --- INTERACTIVE CHALLENGE COMPONENT ---

const ProfilingChallenge: React.FC = () => {
  const [currentCase, setCurrentCase] = useState<ReferenceCase | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const allCases = [...GLOBAL_CASES, ...INDIAN_TERROR_WATCHLIST, ...GLOBAL_TERROR_ARCHIVES, ...CLASSIFIED_ARCHIVES];

  const startChallenge = () => {
    const randomCase = allCases[Math.floor(Math.random() * allCases.length)];
    setCurrentCase(randomCase);
    setRevealed(false);
  };

  useEffect(() => {
    startChallenge();
  }, []);

  const handleGuess = (guessedType: string) => {
    if (!currentCase) return;
    
    // Simple logic: check if the classification string contains the guess
    const isCorrect = currentCase.classification.toLowerCase().includes(guessedType.toLowerCase()) || 
                      currentCase.psychologicalMarkers.some(m => m.toLowerCase().includes(guessedType.toLowerCase()));
    
    if (isCorrect) {
      setScore(s => s + 100 + (streak * 10));
      setStreak(s => s + 1);
    } else {
      setStreak(0);
    }
    setRevealed(true);
  };

  if (!currentCase) return <div className="p-4 text-center">Loading Archives...</div>;

  return (
    <div className="bg-slate-950 p-6 rounded-lg border border-indigo-900/30 flex flex-col items-center text-center relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 animate-pulse"></div>

      <div className="flex justify-between w-full mb-6 px-4">
         <div className="text-left">
           <p className="text-[10px] text-slate-500 uppercase tracking-widest">Training Module</p>
           <h3 className="text-lg font-mono font-bold text-white">PROFILE MATCH</h3>
         </div>
         <div className="text-right">
           <p className="text-2xl font-mono font-bold text-emerald-400">{score}</p>
           <p className="text-[10px] text-slate-500 uppercase">Current Score</p>
         </div>
      </div>

      {/* The Case Card (Redacted) */}
      <div className="bg-slate-900 border border-slate-700 p-6 rounded-lg max-w-md w-full shadow-2xl relative mb-6">
         {!revealed ? (
           <div className="absolute inset-0 bg-slate-950/90 z-20 flex flex-col items-center justify-center p-6 backdrop-blur-sm">
              <Lock className="w-12 h-12 text-slate-600 mb-4" />
              <p className="text-slate-400 font-mono text-sm mb-4">CLASSIFIED SUBJECT</p>
              <div className="space-y-2 w-full">
                  <div className="h-4 bg-slate-800 rounded w-3/4 mx-auto animate-pulse"></div>
                  <div className="h-4 bg-slate-800 rounded w-1/2 mx-auto animate-pulse"></div>
              </div>
           </div>
         ) : null}

         <div className="filter blur-[2px] opacity-50 select-none">
            <h3 className="text-xl font-bold text-white mb-2">{currentCase.name}</h3>
            <p className="text-indigo-400 font-mono text-sm mb-4">{currentCase.location} | {currentCase.period}</p>
         </div>
         
         {/* Clues that are always visible or partially visible */}
         <div className="relative z-30 mt-[-40px]">
            <div className="bg-slate-800 p-4 rounded border border-slate-600 text-left">
                <h4 className="text-xs text-indigo-300 uppercase font-bold mb-2 flex items-center gap-2">
                   <Search className="w-3 h-3" /> Behavioral Evidence
                </h4>
                <div className="flex flex-wrap gap-2 mb-3">
                   {currentCase.psychologicalMarkers.map((m, i) => (
                      <span key={i} className="text-xs bg-slate-950 text-slate-300 px-2 py-1 rounded border border-slate-700">
                        {m}
                      </span>
                   ))}
                </div>
                <p className="text-sm text-slate-400 italic">"{currentCase.summary.substring(0, 60)}..."</p>
            </div>
         </div>
      </div>

      {/* Interaction Area */}
      {!revealed ? (
        <div className="space-y-4 w-full max-w-md animate-fade-in">
          <p className="text-xs text-slate-400 uppercase tracking-widest mb-2">Classify the Subject:</p>
          <div className="grid grid-cols-2 gap-3">
             <button onClick={() => handleGuess('Organized')} className="p-3 bg-slate-900 hover:bg-indigo-900 border border-slate-700 hover:border-indigo-500 rounded text-xs font-bold text-slate-300 transition-all">Organized Killer</button>
             <button onClick={() => handleGuess('Disorganized')} className="p-3 bg-slate-900 hover:bg-indigo-900 border border-slate-700 hover:border-indigo-500 rounded text-xs font-bold text-slate-300 transition-all">Disorganized Killer</button>
             <button onClick={() => handleGuess('Terrorist')} className="p-3 bg-slate-900 hover:bg-indigo-900 border border-slate-700 hover:border-indigo-500 rounded text-xs font-bold text-slate-300 transition-all">Terrorist / Extremist</button>
             <button onClick={() => handleGuess('Espionage')} className="p-3 bg-slate-900 hover:bg-indigo-900 border border-slate-700 hover:border-indigo-500 rounded text-xs font-bold text-slate-300 transition-all">Spy / Espionage</button>
          </div>
        </div>
      ) : (
        <div className="animate-fade-in w-full max-w-md">
            <div className={`p-4 rounded border mb-4 text-center ${streak > 0 ? 'bg-emerald-950/50 border-emerald-500 text-emerald-300' : 'bg-red-950/50 border-red-500 text-red-300'}`}>
                <div className="flex justify-center mb-2">
                    {streak > 0 ? <CheckCircle className="w-8 h-8" /> : <XCircle className="w-8 h-8" />}
                </div>
                <h3 className="font-bold text-lg mb-1">{streak > 0 ? 'CORRECT MATCH' : 'PROFILE MISMATCH'}</h3>
                <p className="text-sm text-white">Subject: <span className="font-mono font-bold">{currentCase.name}</span></p>
                <p className="text-xs opacity-70 mt-1">{currentCase.classification}</p>
            </div>
            <button 
                onClick={startChallenge}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2"
            >
                <Play className="w-4 h-4" /> Next Case File
            </button>
        </div>
      )}
    </div>
  );
};

// --- MAIN COMPONENT ---

const ReferenceArchives: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('agencies');
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const filterData = (data: ReferenceCase[]) => data.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.psychologicalMarkers.some(m => m.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredGlobal = filterData(GLOBAL_CASES);
  const filteredIndiaFir = filterData(INDIAN_FIR_ARCHIVE);
  const filteredIndiaTerror = filterData(INDIAN_TERROR_WATCHLIST);
  const filteredTerror = filterData(GLOBAL_TERROR_ARCHIVES);
  const filteredClassified = filterData(CLASSIFIED_ARCHIVES);
  const filteredOps = filterData(STRATEGIC_OPS);
  const filteredForensics = filterData(FORENSICS_DB);
  const filteredCyber = filterData(CYBER_INTEL_DB);
  const filteredInfra = filterData(INFRA_GEO_DB);
  const filteredHuman = filterData(HUMAN_PATTERN_DB);
  const filteredSim = filterData(PREDICTIVE_SIM_DB);
  const filteredAgencies = filterData(AGENCY_DB);
  
  // New Filters
  const filteredExplosives = filterData(EXPLOSIVE_SUPPLY_DB);
  const filteredIED = filterData(IED_VENDOR_DB);
  const filteredComms = filterData(COMMS_PATTERN_DB);
  const filteredPropaganda = filterData(PROPAGANDA_DB);
  const filteredBorder = filterData(BORDER_ROUTE_DB);
  const filteredFragments = filterData(UNSOLVED_FRAGMENTS_DB);
  const filteredTerminal = filterData(TERMINAL_DATA_DB);
  
  const filteredTerms = PSYCH_TERMS.filter(t => 
    t.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="border border-slate-800 rounded-xl bg-slate-900 overflow-hidden shadow-2xl mt-8">
      <div 
        className="p-4 bg-slate-950 flex items-center justify-between cursor-pointer hover:bg-slate-900 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-800 rounded-lg">
                <Database className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
                <h2 className="text-lg font-mono font-bold text-slate-200">INTELLIGENCE DATABASES & TRAINING</h2>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Access Level: 5 (Top Secret)</p>
            </div>
        </div>
        {isOpen ? <ChevronUp className="text-slate-500" /> : <ChevronDown className="text-slate-500" />}
      </div>

      {isOpen && (
        <div className="p-6 border-t border-slate-800 animate-fade-in">
            {/* Controls */}
            <div className="flex flex-col xl:flex-row gap-4 mb-6">
                <div className="flex flex-wrap bg-slate-950 rounded-lg p-1 border border-slate-800 shrink-0 gap-1 overflow-x-auto">
                     <button 
                        onClick={() => setActiveTab('agencies')}
                        className={`px-3 py-2 rounded-md text-[10px] font-mono uppercase tracking-wide transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'agencies' ? 'bg-blue-700 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200 bg-slate-900'}`}
                    >
                        <Globe className="w-3 h-3" /> Global Agencies
                    </button>
                     <button 
                        onClick={() => setActiveTab('india_watch')}
                        className={`px-3 py-2 rounded-md text-[10px] font-mono uppercase tracking-wide transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'india_watch' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200 bg-slate-900'}`}
                    >
                        <ShieldAlert className="w-3 h-3" /> India Terror
                    </button>
                    <button 
                        onClick={() => setActiveTab('india_fir')}
                        className={`px-3 py-2 rounded-md text-[10px] font-mono uppercase tracking-wide transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'india_fir' ? 'bg-orange-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200 bg-slate-900'}`}
                    >
                        <FileText className="w-3 h-3" /> Indian FIRs
                    </button>
                    
                    {/* NEW: Explosives & IED */}
                    <button 
                        onClick={() => setActiveTab('explosives')}
                        className={`px-3 py-2 rounded-md text-[10px] font-mono uppercase tracking-wide transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'explosives' ? 'bg-red-700 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200 bg-slate-900'}`}
                    >
                        <Flame className="w-3 h-3" /> Explosives DB
                    </button>
                    <button 
                        onClick={() => setActiveTab('ied')}
                        className={`px-3 py-2 rounded-md text-[10px] font-mono uppercase tracking-wide transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'ied' ? 'bg-amber-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200 bg-slate-900'}`}
                    >
                        <Zap className="w-3 h-3" /> IED Registry
                    </button>

                    {/* NEW: Comms */}
                    <button 
                        onClick={() => setActiveTab('comms')}
                        className={`px-3 py-2 rounded-md text-[10px] font-mono uppercase tracking-wide transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'comms' ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200 bg-slate-900'}`}
                    >
                        <Radio className="w-3 h-3" /> SIM/IMEI
                    </button>

                    <button 
                        onClick={() => setActiveTab('global_terror')}
                        className={`px-3 py-2 rounded-md text-[10px] font-mono uppercase tracking-wide transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'global_terror' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200 bg-slate-900'}`}
                    >
                        <AlertTriangle className="w-3 h-3" /> Global Terror
                    </button>
                    
                    {/* NEW: Border */}
                    <button 
                        onClick={() => setActiveTab('border')}
                        className={`px-3 py-2 rounded-md text-[10px] font-mono uppercase tracking-wide transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'border' ? 'bg-emerald-700 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200 bg-slate-900'}`}
                    >
                        <Footprints className="w-3 h-3" /> Smuggling Routes
                    </button>

                    <button 
                        onClick={() => setActiveTab('forensics')}
                        className={`px-3 py-2 rounded-md text-[10px] font-mono uppercase tracking-wide transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'forensics' ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200 bg-slate-900'}`}
                    >
                        <FlaskConical className="w-3 h-3" /> Forensics
                    </button>
                    <button 
                        onClick={() => setActiveTab('cyber')}
                        className={`px-3 py-2 rounded-md text-[10px] font-mono uppercase tracking-wide transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'cyber' ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200 bg-slate-900'}`}
                    >
                        <Wifi className="w-3 h-3" /> Cyber Intel
                    </button>
                    
                    {/* NEW: Terminal */}
                    <button 
                        onClick={() => setActiveTab('transport')}
                        className={`px-3 py-2 rounded-md text-[10px] font-mono uppercase tracking-wide transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'transport' ? 'bg-slate-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200 bg-slate-900'}`}
                    >
                        <Users className="w-3 h-3" /> Terminal Data
                    </button>

                    <button 
                        onClick={() => setActiveTab('classified')}
                        className={`px-3 py-2 rounded-md text-[10px] font-mono uppercase tracking-wide transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'classified' ? 'bg-slate-700 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200 bg-slate-900'}`}
                    >
                        <EyeOff className="w-3 h-3" /> Classified
                    </button>
                    <button 
                        onClick={() => setActiveTab('training')}
                        className={`px-3 py-2 rounded-md text-[10px] font-mono uppercase tracking-wide transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'training' ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200 bg-slate-900'}`}
                    >
                        <HelpCircle className="w-3 h-3" /> Training Sim
                    </button>
                </div>
                
                {activeTab !== 'training' && (
                    <div className="relative flex-grow">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input 
                            type="text" 
                            placeholder="Search intelligence archives..."
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-2.5 text-slate-200 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none font-mono"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                )}
            </div>

            {/* Content Area */}
            {activeTab === 'training' ? (
                <ProfilingChallenge />
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    {activeTab === 'terms' ? (
                        filteredTerms.map((t, i) => (
                            <div key={i} className="bg-slate-950 border border-slate-800 rounded-lg p-4 hover:border-emerald-500/30 transition-colors">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-bold text-emerald-500 font-mono text-sm">{t.term}</h3>
                                    <span className="text-[10px] px-2 py-0.5 bg-slate-900 border border-slate-700 rounded text-slate-500">{t.category}</span>
                                </div>
                                <p className="text-sm text-slate-300 leading-relaxed">{t.definition}</p>
                            </div>
                        ))
                    ) : (
                        // Generic Case Card Renderer
                        (() => {
                            let data = filteredGlobal;
                            if (activeTab === 'agencies') data = filteredAgencies;
                            if (activeTab === 'india_watch') data = filteredIndiaTerror;
                            if (activeTab === 'india_fir') data = filteredIndiaFir;
                            if (activeTab === 'global_terror') data = filteredTerror;
                            if (activeTab === 'classified') data = filteredClassified;
                            if (activeTab === 'ops') data = filteredOps;
                            if (activeTab === 'forensics') data = filteredForensics;
                            if (activeTab === 'cyber') data = filteredCyber;
                            if (activeTab === 'infra') data = filteredInfra;
                            if (activeTab === 'human') data = filteredHuman;
                            if (activeTab === 'sim') data = filteredSim;
                            
                            // New Categories
                            if (activeTab === 'explosives') data = filteredExplosives;
                            if (activeTab === 'ied') data = filteredIED;
                            if (activeTab === 'comms') data = filteredComms;
                            if (activeTab === 'propaganda') data = filteredPropaganda;
                            if (activeTab === 'border') data = filteredBorder;
                            if (activeTab === 'fragments') data = filteredFragments;
                            if (activeTab === 'transport') data = filteredTerminal;

                            return data.map(c => (
                                <div key={c.id} className="bg-slate-900 border border-slate-800 rounded-lg p-4 hover:border-indigo-500/50 transition-colors group relative overflow-hidden">
                                    {/* Watermarks */}
                                    {activeTab === 'ops' && <div className="absolute top-0 right-0 p-1 opacity-5"><Crosshair className="w-24 h-24" /></div>}
                                    {activeTab === 'classified' && <div className="absolute top-0 right-0 p-1 opacity-5"><EyeOff className="w-24 h-24" /></div>}
                                    {activeTab === 'agencies' && <div className="absolute top-0 right-0 p-1 opacity-5"><Briefcase className="w-24 h-24" /></div>}
                                    
                                    <div className="flex justify-between items-start mb-2 relative z-10">
                                        <h3 className="font-bold text-slate-200 group-hover:text-indigo-400 transition-colors">{c.name}</h3>
                                        <span className="text-[10px] px-2 py-0.5 bg-slate-900 border border-slate-700 rounded text-slate-400 font-mono">{c.location}</span>
                                    </div>
                                    {c.alias && <p className="text-xs text-indigo-500/80 mb-2 font-mono relative z-10">"{c.alias}"</p>}
                                    <p className="text-xs text-slate-500 mb-3 relative z-10">{c.period}</p>
                                    <p className="text-sm text-slate-400 mb-4 line-clamp-3 relative z-10">{c.summary}</p>
                                    
                                    <div className="space-y-2 relative z-10">
                                        <div className="flex flex-wrap gap-1">
                                            {c.psychologicalMarkers.slice(0, 3).map((m, i) => (
                                                <span key={i} className="text-[10px] bg-slate-950 text-slate-500 px-2 py-1 rounded border border-slate-800">{m}</span>
                                            ))}
                                        </div>
                                        <div className="pt-2 border-t border-slate-900 flex items-center gap-1.5 text-xs text-slate-500">
                                            {activeTab === 'agencies' ? <Landmark className="w-3 h-3" /> : activeTab === 'ops' ? <ShieldAlert className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                                            <span className="truncate">{c.classification}</span>
                                        </div>
                                    </div>
                                </div>
                            ));
                        })()
                    )}
                </div>
            )}
        </div>
      )}
    </div>
  );
};

export default ReferenceArchives;
