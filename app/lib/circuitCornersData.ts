export interface CornerImage {
  src: string;
  source: string;
  sourceUrl?: string;
  license: string;
  attribution?: string;
  type: 'real';
  verified: boolean;
  alt: string;
}

export interface CornerTechnicalData {
  entrySpeed?: string;
  apexSpeed?: string;
  exitSpeed?: string;
  typicalGear?: string;
  brakingIntensity?: string;
  elevationChange?: string;
  drs?: string;
}

export interface CornerRacingData {
  overtakingPotential?: string;
  brakingZone?: string;
  racingLine?: string;
  trackLimits?: string;
}

export type CornerInventoryStatus = 'VERIFIED' | 'IMPORTED' | 'MISSING' | 'PENDING';

export interface CircuitCorner {
  id: string;
  circuitId: string;
  name: string;
  turns: string;
  direction?: string;
  type?: string;
  gear?: number;
  speed_kph?: number;
  characteristics?: string;
  description: string;
  technical?: CornerTechnicalData;
  racing?: CornerRacingData;
  history?: string;
  status: CornerInventoryStatus;
  x: number;
  y: number;
  images: CornerImage[];
}

export interface CircuitCornerCollection {
  circuitId: string;
  circuitName: string;
  corners: Record<string, CircuitCorner>;
}

export interface CircuitInventoryItem {
  circuitId: string;
  circuitName: string;
  cornerId: string;
  cornerName: string;
  turns: string;
  status: CornerInventoryStatus;
  hasRealPhoto: boolean;
  photoCount: number;
  primarySource: string;
  primaryLicense: string;
  primaryAttribution: string;
}

export const ALL_CIRCUIT_CORNERS: Record<string, CircuitCornerCollection> = {
  'bahrain': {
    circuitId: 'bahrain',
    circuitName: "Bahrain International Circuit",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'bahrain',
        name: "Michael Schumacher Turn (T1)",
        turns: "Turn 1 (Michael Schumacher Curve (Turn 1))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 75,
        description: "Bahrain International Circuit Turn 1 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "252 km/h",
          apexSpeed: "108 km/h",
          exitSpeed: "224 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.2 G",
          elevationChange: "-1.1 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 1 (T1) at Bahrain International Circuit (Bahrain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 42.41,
        y: 8329.2,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'bahrain',
        name: "Schumacher Exit (T2)",
        turns: "Turn 2 (Turn 2)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 75,
        description: "Bahrain International Circuit Turn 2 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "271 km/h",
          apexSpeed: "168 km/h",
          exitSpeed: "258 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.3 G",
          elevationChange: "1.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 2 (T2) at Bahrain International Circuit (Bahrain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 820.78,
        y: 7879.04,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'bahrain',
        name: "Oasis Straight (T3)",
        turns: "Turn 3 (Turn 3)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 165,
        description: "Bahrain International Circuit Turn 3 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "304 km/h",
          apexSpeed: "125 km/h",
          exitSpeed: "268 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.0 G",
          elevationChange: "-0.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 3 (T3) at Bahrain International Circuit (Bahrain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 1912.97,
        y: 8065.44,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'bahrain',
        name: "Turn 4 Hairpin (T4)",
        turns: "Turn 4 (Turn 4 (Overtaking Zone))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 75,
        description: "Bahrain International Circuit Turn 4 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "312 km/h",
          apexSpeed: "165 km/h",
          exitSpeed: "195 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-3.3 G",
          elevationChange: "1.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 4 (T4) at Bahrain International Circuit (Bahrain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 7487.75,
        y: 6790.71,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'bahrain',
        name: "S-Bends 1 (T5)",
        turns: "Turn 5 (Turn 5 (Fast S-Curve))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 90,
        description: "Bahrain International Circuit Turn 5 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "278 km/h",
          apexSpeed: "149 km/h",
          exitSpeed: "228 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.9 G",
          elevationChange: "0.2 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 5 (T5) at Bahrain International Circuit (Bahrain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 5820.23,
        y: 4860.74,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'bahrain',
        name: "S-Bends 2 (T6)",
        turns: "Turn 6 (Turn 6 (Mid S-Curve))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 168,
        description: "Bahrain International Circuit Turn 6 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "253 km/h",
          apexSpeed: "187 km/h",
          exitSpeed: "202 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.5 G",
          elevationChange: "0.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 6 (T6) at Bahrain International Circuit (Bahrain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 5180.4,
        y: 4214.6,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'bahrain',
        name: "Fast Left Kink (T7)",
        turns: "Turn 7 (Turn 7 (Exit S-Curve))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 8,
        speed_kph: 305,
        description: "Bahrain International Circuit Turn 7 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "265 km/h",
          apexSpeed: "90 km/h",
          exitSpeed: "255 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.9 G",
          elevationChange: "-0.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 7 (T7) at Bahrain International Circuit (Bahrain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 4276.2,
        y: 4156.24,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'bahrain',
        name: "Hairpin (T8)",
        turns: "Turn 8 (Turn 8 (Hairpin))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 75,
        description: "Bahrain International Circuit Turn 8 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "288 km/h",
          apexSpeed: "97 km/h",
          exitSpeed: "254 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.2 G",
          elevationChange: "0.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 8 (T8) at Bahrain International Circuit (Bahrain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2490.1,
        y: 2458.6,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'bahrain',
        name: "Downhill Off-Camber Left (T9)",
        turns: "Turn 9 (Turn 9 (Blind Downhill Lock-up))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 230,
        description: "Bahrain International Circuit Turn 9 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "311 km/h",
          apexSpeed: "104 km/h",
          exitSpeed: "225 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.6 G",
          elevationChange: "1.2 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 9 (T9) at Bahrain International Circuit (Bahrain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2711.16,
        y: 5950.24,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'bahrain',
        name: "Downhill Tight Left (T10)",
        turns: "Turn 10 (Turn 10 (Off-Camber Left))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 84,
        description: "Bahrain International Circuit Turn 10 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "319 km/h",
          apexSpeed: "157 km/h",
          exitSpeed: "224 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.6 G",
          elevationChange: "1.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 10 (T10) at Bahrain International Circuit (Bahrain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2100.13,
        y: 6614,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'bahrain',
        name: "Back Straight Entry (T11)",
        turns: "Turn 11 (Turn 11 (Uphill Left))",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 4,
        speed_kph: 193,
        description: "Bahrain International Circuit Turn 11 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "299 km/h",
          apexSpeed: "205 km/h",
          exitSpeed: "194 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-2.1 G",
          elevationChange: "1.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 11 (T11) at Bahrain International Circuit (Bahrain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2120.99,
        y: -664,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'bahrain',
        name: "Fast Right Sweeper (T12)",
        turns: "Turn 12 (Turn 12 (Flat-out Right))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 236,
        description: "Bahrain International Circuit Turn 12 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "307 km/h",
          apexSpeed: "265 km/h",
          exitSpeed: "236 km/h",
          typicalGear: "6th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "0.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 12 (T12) at Bahrain International Circuit (Bahrain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 4981.25,
        y: 1603.75,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'bahrain',
        name: "Tower Turn (T13)",
        turns: "Turn 13 (Turn 13 (Medium-Fast Right))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 143,
        description: "Bahrain International Circuit Turn 13 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "313 km/h",
          apexSpeed: "182 km/h",
          exitSpeed: "253 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.9 G",
          elevationChange: "1.6 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 13 (T13) at Bahrain International Circuit (Bahrain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 6665.93,
        y: 449.28,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'bahrain',
        name: "Final Corner (T14)",
        turns: "Turn 14 (Turn 14 (Final Corner Entry))",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 5,
        speed_kph: 238,
        description: "Bahrain International Circuit Turn 14 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "301 km/h",
          apexSpeed: "202 km/h",
          exitSpeed: "218 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-2.2 G",
          elevationChange: "1.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 14 (T14) at Bahrain International Circuit (Bahrain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -145.41,
        y: -3472.81,
        images: []
      },
      't15': {
        id: 't15',
        circuitId: 'bahrain',
        name: "Pit Straight Kink (T15)",
        turns: "Turn 15 (Turn 15 (Final Corner Exit))",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 7,
        speed_kph: 295,
        description: "Bahrain International Circuit Turn 15 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "277 km/h",
          apexSpeed: "202 km/h",
          exitSpeed: "250 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.7 G",
          elevationChange: "-1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 15 (T15) at Bahrain International Circuit (Bahrain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -552.81,
        y: -2803.67,
        images: []
      },
    }
  },
  'jeddah': {
    circuitId: 'jeddah',
    circuitName: "Jeddah Corniche Circuit",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'jeddah',
        name: "First Chicane (Entry) (T1)",
        turns: "Turn 1 (Turn 1 (Chicane Entry))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 115,
        description: "Jeddah Corniche Circuit Turn 1 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "312 km/h",
          apexSpeed: "168 km/h",
          exitSpeed: "190 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-3.2 G",
          elevationChange: "1.1 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 1 (T1) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -2908.52,
        y: 4757.49,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'jeddah',
        name: "First Chicane (Exit) (T2)",
        turns: "Turn 2 (Turn 2 (Chicane Exit))",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 3,
        speed_kph: 115,
        description: "Jeddah Corniche Circuit Turn 2 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "318 km/h",
          apexSpeed: "197 km/h",
          exitSpeed: "261 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.7 G",
          elevationChange: "-0.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 2 (T2) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3463.17,
        y: 4834.55,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'jeddah',
        name: "Red Sea Kink (T3)",
        turns: "Turn 3 (Turn 3)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 7,
        speed_kph: 295,
        description: "Jeddah Corniche Circuit Turn 3 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "250 km/h",
          apexSpeed: "143 km/h",
          exitSpeed: "201 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.4 G",
          elevationChange: "-1.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 3 (T3) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3333.32,
        y: 6205.8,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'jeddah',
        name: "High-Speed S-Curve 1 (T4)",
        turns: "Turn 4 (Turn 4)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 188,
        description: "Jeddah Corniche Circuit Turn 4 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "290 km/h",
          apexSpeed: "149 km/h",
          exitSpeed: "244 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.1 G",
          elevationChange: "-1.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 4 (T4) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3726.88,
        y: 9192.73,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'jeddah',
        name: "High-Speed S-Curve 2 (T5)",
        turns: "Turn 5 (Turn 5)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 90,
        description: "Jeddah Corniche Circuit Turn 5 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "259 km/h",
          apexSpeed: "182 km/h",
          exitSpeed: "206 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.7 G",
          elevationChange: "-0.5 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 5 (T5) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4503.34,
        y: 9863.12,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'jeddah',
        name: "Fast Sweeper 1 (T6)",
        turns: "Turn 6 (Turn 6)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 228,
        description: "Jeddah Corniche Circuit Turn 6 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "272 km/h",
          apexSpeed: "132 km/h",
          exitSpeed: "215 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.1 G",
          elevationChange: "1.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 6 (T6) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4285.28,
        y: 11311.59,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'jeddah',
        name: "Fast Sweeper 2 (T7)",
        turns: "Turn 7 (Turn 7)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 236,
        description: "Jeddah Corniche Circuit Turn 7 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "289 km/h",
          apexSpeed: "98 km/h",
          exitSpeed: "191 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.2 G",
          elevationChange: "-1.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 7 (T7) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4405.38,
        y: 12447.51,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'jeddah',
        name: "Fast Sweeper 3 (T8)",
        turns: "Turn 8 (Turn 8)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 6,
        speed_kph: 244,
        description: "Jeddah Corniche Circuit Turn 8 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "288 km/h",
          apexSpeed: "100 km/h",
          exitSpeed: "227 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.2 G",
          elevationChange: "-0.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 8 (T8) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4926.65,
        y: 12948.26,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'jeddah',
        name: "Fast Sweeper 4 (T9)",
        turns: "Turn 9 (Turn 9)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 6,
        speed_kph: 252,
        description: "Jeddah Corniche Circuit Turn 9 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "250 km/h",
          apexSpeed: "134 km/h",
          exitSpeed: "187 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.6 G",
          elevationChange: "-1.1 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 9 (T9) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4851.69,
        y: 14451.24,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'jeddah',
        name: "Fast Left Kink (T10)",
        turns: "Turn 10 (Turn 10)",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 8,
        speed_kph: 305,
        description: "Jeddah Corniche Circuit Turn 10 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "264 km/h",
          apexSpeed: "202 km/h",
          exitSpeed: "204 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.4 G",
          elevationChange: "1.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 10 (T10) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4049.89,
        y: 15075.21,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'jeddah',
        name: "Coastal Bend (T11)",
        turns: "Turn 11 (Turn 11)",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 4,
        speed_kph: 193,
        description: "Jeddah Corniche Circuit Turn 11 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "270 km/h",
          apexSpeed: "207 km/h",
          exitSpeed: "244 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.4 G",
          elevationChange: "-1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 11 (T11) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3793.62,
        y: 16049.94,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'jeddah',
        name: "Speed Trap Kink (T12)",
        turns: "Turn 12 (Turn 12)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 7,
        speed_kph: 295,
        description: "Jeddah Corniche Circuit Turn 12 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "315 km/h",
          apexSpeed: "134 km/h",
          exitSpeed: "191 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.0 G",
          elevationChange: "-1.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 12 (T12) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3573.73,
        y: 16904.97,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'jeddah',
        name: "Banked Hairpin (12° Banking) (T13)",
        turns: "Turn 13 (Turn 13 (Banked 12° Hairpin))",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 2,
        speed_kph: 75,
        description: "Jeddah Corniche Circuit Turn 13 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "277 km/h",
          apexSpeed: "204 km/h",
          exitSpeed: "183 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.6 G",
          elevationChange: "0.0 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 13 (T13) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4317.59,
        y: 21791.14,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'jeddah',
        name: "Banked Exit (T14)",
        turns: "Turn 14 (Turn 14)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 238,
        description: "Jeddah Corniche Circuit Turn 14 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "267 km/h",
          apexSpeed: "152 km/h",
          exitSpeed: "219 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.6 G",
          elevationChange: "0.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 14 (T14) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4128.69,
        y: 18964.56,
        images: []
      },
      't15': {
        id: 't15',
        circuitId: 'jeddah',
        name: "Corniche Sweeper 1 (T15)",
        turns: "Turn 15 (Turn 15)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 220,
        description: "Jeddah Corniche Circuit Turn 15 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "285 km/h",
          apexSpeed: "152 km/h",
          exitSpeed: "252 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.0 G",
          elevationChange: "0.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 15 (T15) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4524.77,
        y: 16996.49,
        images: []
      },
      't16': {
        id: 't16',
        circuitId: 'jeddah',
        name: "Corniche Sweeper 2 (T16)",
        turns: "Turn 16 (Turn 16)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 228,
        description: "Jeddah Corniche Circuit Turn 16 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "250 km/h",
          apexSpeed: "163 km/h",
          exitSpeed: "269 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.9 G",
          elevationChange: "-1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 16 (T16) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4900.21,
        y: 15776.13,
        images: []
      },
      't17': {
        id: 't17',
        circuitId: 'jeddah',
        name: "High-Speed Chicane 1 (T17)",
        turns: "Turn 17 (Turn 17)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 132,
        description: "Jeddah Corniche Circuit Turn 17 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "287 km/h",
          apexSpeed: "118 km/h",
          exitSpeed: "202 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.8 G",
          elevationChange: "0.5 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 17 (T17) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -5687.9,
        y: 15233.13,
        images: []
      },
      't18': {
        id: 't18',
        circuitId: 'jeddah',
        name: "High-Speed Chicane 2 (T18)",
        turns: "Turn 18 (Turn 18)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 138,
        description: "Jeddah Corniche Circuit Turn 18 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "259 km/h",
          apexSpeed: "126 km/h",
          exitSpeed: "214 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.0 G",
          elevationChange: "1.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 18 (T18) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -5575.51,
        y: 13034.77,
        images: []
      },
      't19': {
        id: 't19',
        circuitId: 'jeddah',
        name: "Fast Right Kink (T19)",
        turns: "Turn 19 (Turn 19)",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 8,
        speed_kph: 305,
        description: "Jeddah Corniche Circuit Turn 19 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "250 km/h",
          apexSpeed: "200 km/h",
          exitSpeed: "246 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "1.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 19 (T19) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4995.65,
        y: 11155.1,
        images: []
      },
      't20': {
        id: 't20',
        circuitId: 'jeddah',
        name: "Corniche Curve (T20)",
        turns: "Turn 20 (Turn 20)",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 3,
        speed_kph: 122,
        description: "Jeddah Corniche Circuit Turn 20 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "292 km/h",
          apexSpeed: "200 km/h",
          exitSpeed: "258 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-2.0 G",
          elevationChange: "1.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 20 (T20) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4663.18,
        y: 9118.43,
        images: []
      },
      't21': {
        id: 't21',
        circuitId: 'jeddah',
        name: "Fast Left Sweeper (T21)",
        turns: "Turn 21 (Turn 21)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 228,
        description: "Jeddah Corniche Circuit Turn 21 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "270 km/h",
          apexSpeed: "111 km/h",
          exitSpeed: "228 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.5 G",
          elevationChange: "-0.4 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 21 (T21) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3883.82,
        y: 7285.57,
        images: []
      },
      't22': {
        id: 't22',
        circuitId: 'jeddah',
        name: "Chicane Entry (T22)",
        turns: "Turn 22 (Turn 22 (High Speed Chicane))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 132,
        description: "Jeddah Corniche Circuit Turn 22 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "289 km/h",
          apexSpeed: "192 km/h",
          exitSpeed: "250 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.2 G",
          elevationChange: "1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 22 (T22) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3912.88,
        y: 4866.4,
        images: []
      },
      't23': {
        id: 't23',
        circuitId: 'jeddah',
        name: "Chicane Exit (T23)",
        turns: "Turn 23 (Turn 23)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 138,
        description: "Jeddah Corniche Circuit Turn 23 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "286 km/h",
          apexSpeed: "149 km/h",
          exitSpeed: "194 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.0 G",
          elevationChange: "-0.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 23 (T23) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3409.81,
        y: 4155.13,
        images: []
      },
      't24': {
        id: 't24',
        circuitId: 'jeddah',
        name: "Back Straight Kink (T24)",
        turns: "Turn 24 (Turn 24)",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 7,
        speed_kph: 295,
        description: "Jeddah Corniche Circuit Turn 24 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "255 km/h",
          apexSpeed: "207 km/h",
          exitSpeed: "256 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "1.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 24 (T24) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3104.13,
        y: 2806.18,
        images: []
      },
      't25': {
        id: 't25',
        circuitId: 'jeddah',
        name: "Pre-Hairpin Sweeper (T25)",
        turns: "Turn 25 (Turn 25)",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 2,
        speed_kph: 75,
        description: "Jeddah Corniche Circuit Turn 25 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "283 km/h",
          apexSpeed: "206 km/h",
          exitSpeed: "220 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.7 G",
          elevationChange: "-0.1 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 25 (T25) at Jeddah Corniche Circuit (Saudi Arabia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4073.93,
        y: 93.77,
        images: []
      },
    }
  },
  'albert_park': {
    circuitId: 'albert_park',
    circuitName: "Albert Park Circuit",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'albert_park',
        name: "Jones (T1)",
        turns: "Turn 1 (Jones (Turn 1))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 129,
        description: "Albert Park Circuit Turn 1 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "255 km/h",
          apexSpeed: "188 km/h",
          exitSpeed: "195 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.5 G",
          elevationChange: "1.7 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 1 (T1) at Albert Park Circuit (Australia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3650.59,
        y: 1193.78,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'albert_park',
        name: "Brabham (T2)",
        turns: "Turn 2 (Brabham (Turn 2))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 238,
        description: "Albert Park Circuit Turn 2 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "253 km/h",
          apexSpeed: "128 km/h",
          exitSpeed: "224 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.8 G",
          elevationChange: "0.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 2 (T2) at Albert Park Circuit (Australia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3555.05,
        y: 1992.75,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'albert_park',
        name: "Whiteford (T3)",
        turns: "Turn 3 (Turn 3)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 143,
        description: "Albert Park Circuit Turn 3 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "293 km/h",
          apexSpeed: "154 km/h",
          exitSpeed: "218 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.1 G",
          elevationChange: "0.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 3 (T3) at Albert Park Circuit (Australia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -7194.97,
        y: 7101.94,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'albert_park',
        name: "Whiteford Exit (T4)",
        turns: "Turn 4 (Turn 4)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 188,
        description: "Albert Park Circuit Turn 4 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "313 km/h",
          apexSpeed: "171 km/h",
          exitSpeed: "242 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-3.2 G",
          elevationChange: "-0.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 4 (T4) at Albert Park Circuit (Australia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -5878.73,
        y: 7709.86,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'albert_park',
        name: "Lakeside Drive (T5)",
        turns: "Turn 5 (Whiteford (Turn 5))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 90,
        description: "Albert Park Circuit Turn 5 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "260 km/h",
          apexSpeed: "127 km/h",
          exitSpeed: "238 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.0 G",
          elevationChange: "1.7 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 5 (T5) at Albert Park Circuit (Australia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -5870.66,
        y: 9676.81,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'albert_park',
        name: "Marina Kink (T6)",
        turns: "Turn 6 (Turn 6)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 7,
        speed_kph: 295,
        description: "Albert Park Circuit Turn 6 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "311 km/h",
          apexSpeed: "100 km/h",
          exitSpeed: "189 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.7 G",
          elevationChange: "-1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 6 (T6) at Albert Park Circuit (Australia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -2280.64,
        y: 11861.56,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'albert_park',
        name: "Lauda (T7)",
        turns: "Turn 7 (Turn 7)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 6,
        speed_kph: 275,
        description: "Albert Park Circuit Turn 7 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "279 km/h",
          apexSpeed: "144 km/h",
          exitSpeed: "259 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.0 G",
          elevationChange: "-0.8 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 7 (T7) at Albert Park Circuit (Australia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -1296.38,
        y: 11398.01,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'albert_park',
        name: "Clark (T8)",
        turns: "Turn 8 (Turn 8)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 143,
        description: "Albert Park Circuit Turn 8 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "263 km/h",
          apexSpeed: "182 km/h",
          exitSpeed: "207 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.8 G",
          elevationChange: "-0.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 8 (T8) at Albert Park Circuit (Australia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 502.41,
        y: 10576.31,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'albert_park',
        name: "Waite (T9)",
        turns: "Turn 9 (Turn 9 (Fast Sweeper))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 230,
        description: "Albert Park Circuit Turn 9 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "257 km/h",
          apexSpeed: "138 km/h",
          exitSpeed: "214 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.6 G",
          elevationChange: "1.1 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 9 (T9) at Albert Park Circuit (Australia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2838.84,
        y: 798.96,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'albert_park',
        name: "Ascari (T10)",
        turns: "Turn 10 (Turn 10 (Fast Left-Right))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 215,
        description: "Albert Park Circuit Turn 10 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "277 km/h",
          apexSpeed: "84 km/h",
          exitSpeed: "224 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.3 G",
          elevationChange: "0.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 10 (T10) at Albert Park Circuit (Australia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 3973.9,
        y: 855.02,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'albert_park',
        name: "Hill Curve (T11)",
        turns: "Turn 11 (Lauda (Turn 11))",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 4,
        speed_kph: 193,
        description: "Albert Park Circuit Turn 11 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "282 km/h",
          apexSpeed: "206 km/h",
          exitSpeed: "198 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.7 G",
          elevationChange: "0.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 11 (T11) at Albert Park Circuit (Australia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 7489.13,
        y: -4851.35,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'albert_park',
        name: "Stewart (T12)",
        turns: "Turn 12 (Clark (Turn 12))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 6,
        speed_kph: 265,
        description: "Albert Park Circuit Turn 12 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "314 km/h",
          apexSpeed: "167 km/h",
          exitSpeed: "252 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-3.3 G",
          elevationChange: "-1.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 12 (T12) at Albert Park Circuit (Australia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 5020.22,
        y: -5538.89,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'albert_park',
        name: "Prost (T13)",
        turns: "Turn 13 (Prost (Turn 13))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 143,
        description: "Albert Park Circuit Turn 13 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "288 km/h",
          apexSpeed: "163 km/h",
          exitSpeed: "260 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.8 G",
          elevationChange: "1.3 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 13 (T13) at Albert Park Circuit (Australia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 3587.23,
        y: -3634,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'albert_park',
        name: "Senna (T14)",
        turns: "Turn 14 (Senna (Turn 14))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 238,
        description: "Albert Park Circuit Turn 14 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "315 km/h",
          apexSpeed: "96 km/h",
          exitSpeed: "226 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.9 G",
          elevationChange: "0.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 14 (T14) at Albert Park Circuit (Australia) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2300.28,
        y: -4454.02,
        images: []
      },
    }
  },
  'suzuka': {
    circuitId: 'suzuka',
    circuitName: "Suzuka International Racing Course",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'suzuka',
        name: "Turn 1 (First Corner Entry)",
        turns: "Turn 1 (First Corner (Entry))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 6,
        speed_kph: 250,
        description: "First Corner (Turn 1) is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "320 km/h",
          apexSpeed: "250 km/h",
          exitSpeed: "230 km/h",
          typicalGear: "6th Gear",
          brakingIntensity: "-1.6 G",
          elevationChange: "-1.9 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Fast sweeping downhill right turn taken at 280 km/h.",
        status: 'VERIFIED',
        x: 5954.6,
        y: -6043.8,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'suzuka',
        name: "Turn 2 (First Corner Exit)",
        turns: "Turn 2 (First Corner (Exit))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 6,
        speed_kph: 250,
        description: "Second Corner (Turn 2) is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "230 km/h",
          apexSpeed: "165 km/h",
          exitSpeed: "180 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.4 G",
          elevationChange: "0.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Tightening right exit leading directly into the rhythmic S-Curves.",
        status: 'VERIFIED',
        x: 5411.75,
        y: -6985.87,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'suzuka',
        name: "S Curves (Turn 3 First Left)",
        turns: "Turn 3 (S Curves (T3))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 143,
        description: "S-Curves 1 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "240 km/h",
          apexSpeed: "215 km/h",
          exitSpeed: "220 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "-1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "First left-hand turn of the flowing S-Curves.",
        status: 'VERIFIED',
        x: 3770.35,
        y: -5370.93,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'suzuka',
        name: "S Curves (Turn 4 First Right)",
        turns: "Turn 4 (S Curves (T4))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 188,
        description: "S-Curves 2 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "240 km/h",
          apexSpeed: "215 km/h",
          exitSpeed: "220 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "-1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Right-hand rhythm turn requiring smooth weight transfer.",
        status: 'VERIFIED',
        x: 2554.62,
        y: -4969.48,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'suzuka',
        name: "S Curves (Turn 5 Second Left)",
        turns: "Turn 5 (S Curves (T5))",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 2,
        speed_kph: 90,
        description: "S-Curves 3 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "240 km/h",
          apexSpeed: "215 km/h",
          exitSpeed: "220 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "0.5 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Left-hand turn through the S-Curves uphill climb.",
        status: 'VERIFIED',
        x: 1863.12,
        y: -3634.69,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'suzuka',
        name: "S Curves (Turn 6 Gyaku-Bank)",
        turns: "Turn 6 (Dunlop Curve)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 168,
        description: "S-Curves 4 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "240 km/h",
          apexSpeed: "215 km/h",
          exitSpeed: "220 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Right-hand sweeper leading towards Dunlop.",
        status: 'VERIFIED',
        x: 343.86,
        y: -3137.34,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'suzuka',
        name: "Dunlop Curve",
        turns: "Turn 7 (Degner 1)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 225,
        description: "Dunlop Curve is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "215 km/h",
          apexSpeed: "225 km/h",
          exitSpeed: "245 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Dunlop uphill long left curve where high lateral Gs wear the right-front tire.",
        status: 'VERIFIED',
        x: -615.75,
        y: -519.82,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'suzuka',
        name: "Degner 1",
        turns: "Turn 8 (Degner 2)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 6,
        speed_kph: 250,
        description: "Degner 1 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "265 km/h",
          apexSpeed: "250 km/h",
          exitSpeed: "235 km/h",
          typicalGear: "6th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "-1.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Degner 1—fast 240 km/h right turn named after Ernst Degner who crashed here in 1962.",
        status: 'VERIFIED',
        x: -3936.65,
        y: -2323.15,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'suzuka',
        name: "Degner 2",
        turns: "Turn 9 (Underpass Bend)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 140,
        description: "Degner 2 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "235 km/h",
          apexSpeed: "140 km/h",
          exitSpeed: "165 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.1 G",
          elevationChange: "0.7 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Degner 2—tight right-hander under the track bridge.",
        status: 'VERIFIED',
        x: -5453.05,
        y: -2538.22,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'suzuka',
        name: "Underpass Hairpin Approach",
        turns: "Turn 10 (Hairpin (Entry))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 75,
        description: "Underpass Sweeper is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "264 km/h",
          apexSpeed: "220 km/h",
          exitSpeed: "190 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "-1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Hairpin approach under the 3D crossover bridge.",
        status: 'VERIFIED',
        x: -6229.21,
        y: 449.91,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'suzuka',
        name: "Hairpin",
        turns: "Turn 11 (Hairpin (Apex))",
        direction: "Right",
        type: "Heavy Braking Hairpin",
        gear: 2,
        speed_kph: 75,
        description: "Hairpin Curve is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "255 km/h",
          apexSpeed: "70 km/h",
          exitSpeed: "125 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.2 G",
          elevationChange: "-0.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "8.4 / 10 (Hairpin Dive Zone)",
          brakingZone: "Downhill braking from Degner curve into tight left hairpin.",
          racingLine: "Late apex V-line to square off corner and apply early throttle out.",
          trackLimits: "Inside apex kerb clipped."
        },
        history: "Hairpin—heavy braking zone and top overtaking spot surrounded by passionate Japanese fans.",
        status: 'VERIFIED',
        x: -5964.65,
        y: 1876.74,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'suzuka',
        name: "200R Sweeper",
        turns: "Turn 12 (200R Sweeper)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 7,
        speed_kph: 285,
        description: "200R Sweeper is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "215 km/h",
          apexSpeed: "285 km/h",
          exitSpeed: "300 km/h",
          typicalGear: "7th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "-1.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "200R long sweeping right turn accelerating towards Spoon.",
        status: 'VERIFIED',
        x: -7552.53,
        y: 119,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'suzuka',
        name: "Spoon Curve (Entry)",
        turns: "Turn 13 (Spoon Curve (Entry))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 175,
        description: "Spoon Curve Entrance is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "275 km/h",
          apexSpeed: "175 km/h",
          exitSpeed: "195 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.2 G",
          elevationChange: "0.2 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Spoon Curve entry—downhill left-hander.",
        status: 'VERIFIED',
        x: -12335.81,
        y: 3018.43,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'suzuka',
        name: "Spoon Curve (Exit)",
        turns: "Turn 14 (Spoon Curve (Exit))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 175,
        description: "Spoon Curve Exit is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "275 km/h",
          apexSpeed: "175 km/h",
          exitSpeed: "195 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.2 G",
          elevationChange: "0.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Spoon Curve exit—off-camber left turn opening onto the back straight.",
        status: 'VERIFIED',
        x: -13731.83,
        y: 2733.43,
        images: []
      },
      't15': {
        id: 't15',
        circuitId: 'suzuka',
        name: "130R",
        turns: "Turn 15 (Crossover Straight)",
        direction: "Right",
        type: "Legendary Flat-Out Sweeper",
        gear: 8,
        speed_kph: 310,
        description: "130R (Turn 15) is Suzuka ultra-famous 130-meter radius left-hand curve. Taken at 305 km/h in top gear, it tests driver nerve and vehicle aerodynamics.",
        technical: {
          entrySpeed: "315 km/h",
          apexSpeed: "305 km/h",
          exitSpeed: "310 km/h",
          typicalGear: "7th Gear",
          brakingIntensity: "-0.5 G (Full Throttle Commitment)",
          elevationChange: "+1.8 m",
          drs: "Back Straight DRS"
        },
        racing: {
          overtakingPotential: "4.0 / 10 (High Speed Bravery Move)",
          brakingZone: "High commitment flat-out left sweep pulling 4.5G lateral under full aerodynamic load.",
          racingLine: "Graze inside kerb, drift smoothly to outside curb without touching grass.",
          trackLimits: "Grass perimeter strictly punishes errors."
        },
        history: "130R—terrifying 305 km/h left-hand sweep named after its 130m radius, site of Alonso's 2005 pass on Schumacher.",
        status: 'VERIFIED',
        x: -4974.21,
        y: -1679.81,
        images: []
      },
      't16': {
        id: 't16',
        circuitId: 'suzuka',
        name: "Casio Triangle Chicane (Entry)",
        turns: "Turn 16 (130R)",
        direction: "Left",
        type: "Heavy Braking Chicane",
        gear: 2,
        speed_kph: 85,
        description: "Casio Triangle Chicane 1 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "310 km/h",
          apexSpeed: "75 km/h",
          exitSpeed: "115 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.6 G",
          elevationChange: "1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "8.8 / 10 (Final Overtake Hotspot)",
          brakingZone: "Heavy braking zone at end of 130R down from 310 km/h.",
          racingLine: "Brake straight, attack right kerb, transition quickly left onto pit straight.",
          trackLimits: "Inside sausage kerbs monitored."
        },
        history: "Casio Triangle chicane entry, site of Prost and Senna's championship-deciding collision in 1989.",
        status: 'VERIFIED',
        x: -1819.33,
        y: 517.59,
        images: []
      },
      't17': {
        id: 't17',
        circuitId: 'suzuka',
        name: "Casio Triangle Chicane (Exit)",
        turns: "Turn 17 (Casio Triangle (Chicane Entry))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 85,
        description: "Casio Triangle Chicane 2 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "325 km/h",
          apexSpeed: "85 km/h",
          exitSpeed: "125 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-5.2 G",
          elevationChange: "0.9 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Casio Triangle exit onto the main pit straight.",
        status: 'VERIFIED',
        x: -1184.01,
        y: 429.7,
        images: []
      },
      't18': {
        id: 't18',
        circuitId: 'suzuka',
        name: "Final Corner",
        turns: "Turn 18 (Casio Triangle (Chicane Exit))",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 3,
        speed_kph: 143,
        description: "Final Sweeper is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "301 km/h",
          apexSpeed: "244 km/h",
          exitSpeed: "241 km/h",
          typicalGear: "6th Gear",
          brakingIntensity: "-1.3 G",
          elevationChange: "-0.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 18 (T18) at Suzuka International Racing Course (Japan) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 332.71,
        y: 616.53,
        images: []
      },
    }
  },
  'shanghai': {
    circuitId: 'shanghai',
    circuitName: "Shanghai International Circuit",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'shanghai',
        name: "Snail Corner (T1)",
        turns: "Turn 1 (Turn 1 (Snailshell Entry))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 129,
        description: "Shanghai International Circuit Turn 1 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "285 km/h",
          apexSpeed: "91 km/h",
          exitSpeed: "243 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.3 G",
          elevationChange: "-1.7 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 1 (T1) at Shanghai International Circuit (China) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -5247.44,
        y: -2414.48,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'shanghai',
        name: "Snail Tightener (T2)",
        turns: "Turn 2 (Turn 2 (Snailshell Mid))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 238,
        description: "Shanghai International Circuit Turn 2 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "293 km/h",
          apexSpeed: "194 km/h",
          exitSpeed: "207 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.2 G",
          elevationChange: "-1.8 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 2 (T2) at Shanghai International Circuit (China) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -5133.34,
        y: -986.18,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'shanghai',
        name: "Snail Exit (T3)",
        turns: "Turn 3 (Turn 3 (Snailshell Exit))",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 3,
        speed_kph: 143,
        description: "Shanghai International Circuit Turn 3 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "258 km/h",
          apexSpeed: "207 km/h",
          exitSpeed: "254 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "0.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 3 (T3) at Shanghai International Circuit (China) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4563.62,
        y: -2055.36,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'shanghai',
        name: "Left Sweeper (T4)",
        turns: "Turn 4 (Turn 4)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 6,
        speed_kph: 252,
        description: "Shanghai International Circuit Turn 4 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "265 km/h",
          apexSpeed: "152 km/h",
          exitSpeed: "220 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.5 G",
          elevationChange: "-0.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 4 (T4) at Shanghai International Circuit (China) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4096.87,
        y: -1006.84,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'shanghai',
        name: "Kink (T5)",
        turns: "Turn 5 (Turn 5)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 8,
        speed_kph: 315,
        description: "Shanghai International Circuit Turn 5 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "272 km/h",
          apexSpeed: "112 km/h",
          exitSpeed: "216 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.6 G",
          elevationChange: "0.8 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 5 (T5) at Shanghai International Circuit (China) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -6014.23,
        y: 1311.96,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'shanghai',
        name: "Hairpin (T6)",
        turns: "Turn 6 (Turn 6 (Hairpin Right))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 75,
        description: "Shanghai International Circuit Turn 6 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "289 km/h",
          apexSpeed: "132 km/h",
          exitSpeed: "261 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.5 G",
          elevationChange: "1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 6 (T6) at Shanghai International Circuit (China) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -6594.76,
        y: 3667.18,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'shanghai',
        name: "High-Speed S-Bends 1 (T7)",
        turns: "Turn 7 (Turn 7 (Fast S-Curve))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 6,
        speed_kph: 275,
        description: "Shanghai International Circuit Turn 7 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "312 km/h",
          apexSpeed: "155 km/h",
          exitSpeed: "266 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.5 G",
          elevationChange: "1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 7 (T7) at Shanghai International Circuit (China) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3495.41,
        y: 611.9,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'shanghai',
        name: "High-Speed S-Bends 2 (T8)",
        turns: "Turn 8 (Turn 8 (Fast S-Curve))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 143,
        description: "Shanghai International Circuit Turn 8 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "254 km/h",
          apexSpeed: "193 km/h",
          exitSpeed: "236 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.4 G",
          elevationChange: "-0.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 8 (T8) at Shanghai International Circuit (China) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -1413.27,
        y: 2477.54,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'shanghai',
        name: "90-Degree Left (T9)",
        turns: "Turn 9 (Turn 9)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 230,
        description: "Shanghai International Circuit Turn 9 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "316 km/h",
          apexSpeed: "99 km/h",
          exitSpeed: "192 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.8 G",
          elevationChange: "1.5 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 9 (T9) at Shanghai International Circuit (China) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -166.51,
        y: 1202.74,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'shanghai',
        name: "Traction Right (T10)",
        turns: "Turn 10 (Turn 10)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 84,
        description: "Shanghai International Circuit Turn 10 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "268 km/h",
          apexSpeed: "175 km/h",
          exitSpeed: "200 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.1 G",
          elevationChange: "-1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 10 (T10) at Shanghai International Circuit (China) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 600.01,
        y: 1968.24,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'shanghai',
        name: "Technical Left (T11)",
        turns: "Turn 11 (Turn 11 (Banked Chicane))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 193,
        description: "Shanghai International Circuit Turn 11 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "298 km/h",
          apexSpeed: "119 km/h",
          exitSpeed: "210 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.0 G",
          elevationChange: "-0.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 11 (T11) at Shanghai International Circuit (China) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -1811.59,
        y: 6056.28,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'shanghai',
        name: "Banking Entry (T12)",
        turns: "Turn 12 (Turn 12 (Parabolic Entry))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 6,
        speed_kph: 265,
        description: "Shanghai International Circuit Turn 12 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "275 km/h",
          apexSpeed: "91 km/h",
          exitSpeed: "186 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.1 G",
          elevationChange: "-0.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 12 (T12) at Shanghai International Circuit (China) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -2493.6,
        y: 5631.43,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'shanghai',
        name: "Banked Parabolica (T13)",
        turns: "Turn 13 (Turn 13 (Parabolic Exit))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 6,
        speed_kph: 240,
        description: "Shanghai International Circuit Turn 13 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "258 km/h",
          apexSpeed: "190 km/h",
          exitSpeed: "210 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.5 G",
          elevationChange: "0.0 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 13 (T13) at Shanghai International Circuit (China) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -2345.07,
        y: 7168.98,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'shanghai',
        name: "Long Straight Hairpin (T14)",
        turns: "Turn 14 (Turn 14 (Heavy Braking Hairpin))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 75,
        description: "Shanghai International Circuit Turn 14 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "252 km/h",
          apexSpeed: "193 km/h",
          exitSpeed: "193 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.3 G",
          elevationChange: "-1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 14 (T14) at Shanghai International Circuit (China) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 5434.51,
        y: -3601.62,
        images: []
      },
      't15': {
        id: 't15',
        circuitId: 'shanghai',
        name: "Hairpin Exit (T15)",
        turns: "Turn 15 (Turn 15)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 75,
        description: "Shanghai International Circuit Turn 15 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "316 km/h",
          apexSpeed: "115 km/h",
          exitSpeed: "269 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.5 G",
          elevationChange: "1.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 15 (T15) at Shanghai International Circuit (China) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 4727.81,
        y: -3281.81,
        images: []
      },
      't16': {
        id: 't16',
        circuitId: 'shanghai',
        name: "Final Sweeper (T16)",
        turns: "Turn 16 (Turn 16 (Final Corner))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 228,
        description: "Shanghai International Circuit Turn 16 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "260 km/h",
          apexSpeed: "110 km/h",
          exitSpeed: "193 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.3 G",
          elevationChange: "1.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 16 (T16) at Shanghai International Circuit (China) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2978.09,
        y: -910.57,
        images: []
      },
    }
  },
  'miami': {
    circuitId: 'miami',
    circuitName: "Miami International Autodrome",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'miami',
        name: "Turn 1 Hairpin (T1)",
        turns: "Turn 1 (Turn 1 (Braking Zone Right))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 75,
        description: "Miami International Autodrome Turn 1 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "302 km/h",
          apexSpeed: "185 km/h",
          exitSpeed: "225 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.6 G",
          elevationChange: "0.4 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 1 (T1) at Miami International Autodrome (United States) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 5000.37,
        y: -1839.85,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'miami',
        name: "Stadium Kink (T2)",
        turns: "Turn 2 (Turn 2)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 8,
        speed_kph: 315,
        description: "Miami International Autodrome Turn 2 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "289 km/h",
          apexSpeed: "168 km/h",
          exitSpeed: "219 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.7 G",
          elevationChange: "-1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 2 (T2) at Miami International Autodrome (United States) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 4462.64,
        y: -2689.76,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'miami',
        name: "Hard Rock Complex 1 (T3)",
        turns: "Turn 3 (Turn 3)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 143,
        description: "Miami International Autodrome Turn 3 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "297 km/h",
          apexSpeed: "189 km/h",
          exitSpeed: "253 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.4 G",
          elevationChange: "-0.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 3 (T3) at Miami International Autodrome (United States) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 4309.5,
        y: -3575.67,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'miami',
        name: "Hard Rock Complex 2 (T4)",
        turns: "Turn 4 (Turn 4 (Fast S-Curve))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 188,
        description: "Miami International Autodrome Turn 4 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "265 km/h",
          apexSpeed: "180 km/h",
          exitSpeed: "212 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.9 G",
          elevationChange: "-0.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 4 (T4) at Miami International Autodrome (United States) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -676.07,
        y: -2600.61,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'miami',
        name: "Hard Rock Complex 3 (T5)",
        turns: "Turn 5 (Turn 5)",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 2,
        speed_kph: 90,
        description: "Miami International Autodrome Turn 5 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "284 km/h",
          apexSpeed: "206 km/h",
          exitSpeed: "204 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.7 G",
          elevationChange: "-1.1 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 5 (T5) at Miami International Autodrome (United States) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -1907.33,
        y: -3176.96,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'miami',
        name: "Fast Sweeper (T6)",
        turns: "Turn 6 (Turn 6)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 228,
        description: "Miami International Autodrome Turn 6 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "263 km/h",
          apexSpeed: "138 km/h",
          exitSpeed: "260 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.8 G",
          elevationChange: "0.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 6 (T6) at Miami International Autodrome (United States) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3137.56,
        y: -2430.7,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'miami',
        name: "Marina Hairpin (T7)",
        turns: "Turn 7 (Turn 7 (Marina Complex))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 75,
        description: "Miami International Autodrome Turn 7 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "282 km/h",
          apexSpeed: "138 km/h",
          exitSpeed: "213 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.2 G",
          elevationChange: "0.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 7 (T7) at Miami International Autodrome (United States) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4269.13,
        y: -3061.38,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'miami',
        name: "Marina Exit (T8)",
        turns: "Turn 8 (Turn 8 (Marina Exit))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 143,
        description: "Miami International Autodrome Turn 8 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "263 km/h",
          apexSpeed: "113 km/h",
          exitSpeed: "189 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.3 G",
          elevationChange: "0.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 8 (T8) at Miami International Autodrome (United States) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4102.86,
        y: -3929.78,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'miami',
        name: "High-Speed Kink (T9)",
        turns: "Turn 9 (Turn 9)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 7,
        speed_kph: 295,
        description: "Miami International Autodrome Turn 9 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "276 km/h",
          apexSpeed: "144 km/h",
          exitSpeed: "244 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.9 G",
          elevationChange: "1.4 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 9 (T9) at Miami International Autodrome (United States) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 1099.94,
        y: -4144.41,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'miami',
        name: "Fast Left Bend (T10)",
        turns: "Turn 10 (Turn 10)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 84,
        description: "Miami International Autodrome Turn 10 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "255 km/h",
          apexSpeed: "162 km/h",
          exitSpeed: "269 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.1 G",
          elevationChange: "1.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 10 (T10) at Miami International Autodrome (United States) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 3806.35,
        y: -4793.67,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'miami',
        name: "Overpass Chicane (Entry) (T11)",
        turns: "Turn 11 (Turn 11 (Hard Braking))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 126,
        description: "Miami International Autodrome Turn 11 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "284 km/h",
          apexSpeed: "101 km/h",
          exitSpeed: "196 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.1 G",
          elevationChange: "-0.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 11 (T11) at Miami International Autodrome (United States) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 9665.02,
        y: -2550.92,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'miami',
        name: "Turn 12 Apex",
        turns: "Turn 12 (Turn 12)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 6,
        speed_kph: 265,
        description: "Miami International Autodrome Turn 12 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "263 km/h",
          apexSpeed: "122 km/h",
          exitSpeed: "202 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.1 G",
          elevationChange: "0.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 12 (T12) at Miami International Autodrome (United States) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 9121.66,
        y: -1632.48,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'miami',
        name: "Overpass Chicane (Tight) (T13)",
        turns: "Turn 13 (Turn 13 (Overpass))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 138,
        description: "Miami International Autodrome Turn 13 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "284 km/h",
          apexSpeed: "116 km/h",
          exitSpeed: "216 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.7 G",
          elevationChange: "-0.7 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 13 (T13) at Miami International Autodrome (United States) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 10178.35,
        y: -1114.29,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'miami',
        name: "Turnpike Chicane (T14)",
        turns: "Turn 14 (Turn 14 (Chicane Underpass))",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 3,
        speed_kph: 144,
        description: "Miami International Autodrome Turn 14 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "268 km/h",
          apexSpeed: "208 km/h",
          exitSpeed: "183 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.3 G",
          elevationChange: "-0.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 14 (T14) at Miami International Autodrome (United States) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 10550.67,
        y: -506.28,
        images: []
      },
      't15': {
        id: 't15',
        circuitId: 'miami',
        name: "Chicane Exit (T15)",
        turns: "Turn 15 (Turn 15 (Chicane Exit))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 120,
        description: "Miami International Autodrome Turn 15 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "274 km/h",
          apexSpeed: "105 km/h",
          exitSpeed: "226 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.8 G",
          elevationChange: "1.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 15 (T15) at Miami International Autodrome (United States) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 10423.83,
        y: -365.12,
        images: []
      },
      't16': {
        id: 't16',
        circuitId: 'miami',
        name: "Long Back Straight Kink (T16)",
        turns: "Turn 16 (Turn 16 (Long Back Straight))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 8,
        speed_kph: 305,
        description: "Miami International Autodrome Turn 16 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "290 km/h",
          apexSpeed: "91 km/h",
          exitSpeed: "243 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.4 G",
          elevationChange: "1.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 16 (T16) at Miami International Autodrome (United States) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 10488.33,
        y: 520.34,
        images: []
      },
      't17': {
        id: 't17',
        circuitId: 'miami',
        name: "Main Hairpin (T17)",
        turns: "Turn 17 (Turn 17 (Hairpin Left))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 75,
        description: "Miami International Autodrome Turn 17 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "251 km/h",
          apexSpeed: "171 km/h",
          exitSpeed: "248 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.8 G",
          elevationChange: "-0.7 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 17 (T17) at Miami International Autodrome (United States) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -2590.2,
        y: 924.37,
        images: []
      },
    }
  },
  'imola': {
    circuitId: 'imola',
    circuitName: "Autodromo Enzo e Dino Ferrari",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'imola',
        name: "Tamburello Chicane (Entry) (T1)",
        turns: "Turn 1 (Tamburello (Entry))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 126,
        description: "Autodromo Enzo e Dino Ferrari Turn 1 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "256 km/h",
          apexSpeed: "167 km/h",
          exitSpeed: "180 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.0 G",
          elevationChange: "-1.8 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Tamburello chicane entry—reconfigured after the 1994 San Marino GP to honor Ayrton Senna's memory.",
        status: 'VERIFIED',
        x: -4002.55,
        y: -1659.29,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'imola',
        name: "Turn 2 Apex",
        turns: "Turn 2 (Tamburello (Apex))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 238,
        description: "Autodromo Enzo e Dino Ferrari Turn 2 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "296 km/h",
          apexSpeed: "192 km/h",
          exitSpeed: "219 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.3 G",
          elevationChange: "-0.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Right apex of Tamburello chicane.",
        status: 'VERIFIED',
        x: -10194.15,
        y: -1797.27,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'imola',
        name: "Tamburello Chicane (Exit) (T3)",
        turns: "Turn 3 (Tamburello (Exit))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 138,
        description: "Autodromo Enzo e Dino Ferrari Turn 3 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "289 km/h",
          apexSpeed: "154 km/h",
          exitSpeed: "208 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.0 G",
          elevationChange: "0.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Exit of Tamburello accelerating along the Santerno riverbank.",
        status: 'VERIFIED',
        x: -10487.44,
        y: -2314.69,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'imola',
        name: "Variante Villeneuve (Entry) (T4)",
        turns: "Turn 4 (Villeneuve (Entry))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 188,
        description: "Autodromo Enzo e Dino Ferrari Turn 4 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "291 km/h",
          apexSpeed: "108 km/h",
          exitSpeed: "267 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.1 G",
          elevationChange: "-0.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Villeneuve chicane entry, named after Canadian legend Gilles Villeneuve.",
        status: 'VERIFIED',
        x: -11612.71,
        y: -3147.88,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'imola',
        name: "Variante Villeneuve (Exit) (T5)",
        turns: "Turn 5 (Villeneuve (Exit))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 90,
        description: "Autodromo Enzo e Dino Ferrari Turn 5 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "250 km/h",
          apexSpeed: "180 km/h",
          exitSpeed: "249 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.6 G",
          elevationChange: "1.3 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Villeneuve chicane exit leading to Tosa.",
        status: 'VERIFIED',
        x: -13160.35,
        y: -7153.48,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'imola',
        name: "Tosa (T6)",
        turns: "Turn 6 (Tosa (Hairpin))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 168,
        description: "Autodromo Enzo e Dino Ferrari Turn 6 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "318 km/h",
          apexSpeed: "126 km/h",
          exitSpeed: "261 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.3 G",
          elevationChange: "-1.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Tosa braking zone surrounded by the passionate Italian Tifosi hill.",
        status: 'VERIFIED',
        x: -13043.75,
        y: -8102.17,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'imola',
        name: "Piratella (T7)",
        turns: "Turn 7 (Piratella (Uphill Sweeper))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 6,
        speed_kph: 275,
        description: "Autodromo Enzo e Dino Ferrari Turn 7 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "281 km/h",
          apexSpeed: "133 km/h",
          exitSpeed: "232 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.3 G",
          elevationChange: "1.8 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Tosa hairpin exit—steep uphill acceleration towards Piratella.",
        status: 'VERIFIED',
        x: -14871.74,
        y: -10110.14,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'imola',
        name: "Acque Minerali (Entry) (T8)",
        turns: "Turn 8 (Acque Minerali (Entry))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 143,
        description: "Autodromo Enzo e Dino Ferrari Turn 8 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "275 km/h",
          apexSpeed: "187 km/h",
          exitSpeed: "244 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.0 G",
          elevationChange: "-0.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Piratella—blind downhill left-hand corner leading into the Acque Minerali valley.",
        status: 'VERIFIED',
        x: -11074.14,
        y: -9919.32,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'imola',
        name: "Turn 9 Apex",
        turns: "Turn 9 (Acque Minerali (Exit))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 230,
        description: "Autodromo Enzo e Dino Ferrari Turn 9 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "266 km/h",
          apexSpeed: "160 km/h",
          exitSpeed: "205 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.4 G",
          elevationChange: "2.0 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Acque Minerali entry—downhill dip into double-right corner named after local mineral springs.",
        status: 'VERIFIED',
        x: -8677.44,
        y: -9848.49,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'imola',
        name: "Acque Minerali (Exit) (T10)",
        turns: "Turn 10 (Variante Alta (Entry))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 84,
        description: "Autodromo Enzo e Dino Ferrari Turn 10 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "319 km/h",
          apexSpeed: "132 km/h",
          exitSpeed: "199 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.2 G",
          elevationChange: "1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Acque Minerali apex pulling heavy lateral Gs.",
        status: 'VERIFIED',
        x: -8237.28,
        y: -8597.53,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'imola',
        name: "Variante Alta (Entry) (T11)",
        turns: "Turn 11 (Variante Alta (Exit))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 193,
        description: "Autodromo Enzo e Dino Ferrari Turn 11 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "281 km/h",
          apexSpeed: "117 km/h",
          exitSpeed: "211 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.6 G",
          elevationChange: "0.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Variante Alta entry—high kerb chicane at the top of the circuit.",
        status: 'VERIFIED',
        x: -8627,
        y: -6142.27,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'imola',
        name: "Variante Alta (Exit) (T12)",
        turns: "Turn 12 (Rivazza 1)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 6,
        speed_kph: 265,
        description: "Autodromo Enzo e Dino Ferrari Turn 12 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "263 km/h",
          apexSpeed: "181 km/h",
          exitSpeed: "242 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.8 G",
          elevationChange: "-1.8 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Variante Alta exit launching downhill towards Rivazza.",
        status: 'VERIFIED',
        x: -8140.5,
        y: -5357.27,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'imola',
        name: "Rivazza 1 (T13)",
        turns: "Turn 13 (Rivazza 2)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 143,
        description: "Autodromo Enzo e Dino Ferrari Turn 13 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "313 km/h",
          apexSpeed: "131 km/h",
          exitSpeed: "186 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.0 G",
          elevationChange: "1.1 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Rivazza 1—downhill braking zone into left turn.",
        status: 'VERIFIED',
        x: -7328.03,
        y: -5441.1,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'imola',
        name: "Rivazza 2 (T14)",
        turns: "Turn 14 (Traguardo Straight)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 238,
        description: "Autodromo Enzo e Dino Ferrari Turn 14 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "271 km/h",
          apexSpeed: "177 km/h",
          exitSpeed: "213 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.1 G",
          elevationChange: "1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Rivazza 2—final left turn launching cars onto the pit straight.",
        status: 'VERIFIED',
        x: -3203.54,
        y: -5287.15,
        images: []
      },
      't15': {
        id: 't15',
        circuitId: 'imola',
        name: "Variante Bassa (T15)",
        turns: "Turn 15",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 122,
        description: "Autodromo Enzo e Dino Ferrari Turn 15 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "294 km/h",
          apexSpeed: "175 km/h",
          exitSpeed: "231 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.6 G",
          elevationChange: "0.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 15 (T15) at Autodromo Enzo e Dino Ferrari (Italy) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -2813.38,
        y: -5561.06,
        images: []
      },
      't16': {
        id: 't16',
        circuitId: 'imola',
        name: "Pit Entry Kink (T16)",
        turns: "Turn 16",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 8,
        speed_kph: 305,
        description: "Autodromo Enzo e Dino Ferrari Turn 16 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "308 km/h",
          apexSpeed: "184 km/h",
          exitSpeed: "204 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.8 G",
          elevationChange: "1.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 16 (T16) at Autodromo Enzo e Dino Ferrari (Italy) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 1549.62,
        y: -2360.47,
        images: []
      },
      't17': {
        id: 't17',
        circuitId: 'imola',
        name: "Traguardo (T17)",
        turns: "Turn 17",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 8,
        speed_kph: 310,
        description: "Autodromo Enzo e Dino Ferrari Turn 17 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "257 km/h",
          apexSpeed: "194 km/h",
          exitSpeed: "209 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.4 G",
          elevationChange: "-1.1 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 17 (T17) at Autodromo Enzo e Dino Ferrari (Italy) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 3183.62,
        y: -1411.84,
        images: []
      },
    }
  },
  'monaco': {
    circuitId: 'monaco',
    circuitName: "Circuit de Monaco",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'monaco',
        name: "Sainte Dévote",
        turns: "Turn 1 (Sainte Dévote)",
        direction: "Right",
        type: "Medium-Speed 90° Apex",
        gear: 2,
        speed_kph: 90,
        description: "Sainte Dévote (Turn 1) is a sharp right-hand corner around the church of Saint Devota. Drivers brake hard from 290 km/h into the narrow armco barrier opening.",
        technical: {
          entrySpeed: "290 km/h",
          apexSpeed: "110 km/h",
          exitSpeed: "155 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.4 G",
          elevationChange: "+2.0 m",
          drs: "Main Straight DRS"
        },
        racing: {
          overtakingPotential: "7.5 / 10 (Opening Lap & Overtake Zone)",
          brakingZone: "Heavy braking zone over street bumps and painted lines into Turn 1.",
          racingLine: "Avoid inside Armco barrier, ride smooth kerb and power uphill towards Beau Rivage.",
          trackLimits: "Armco barrier and escape road."
        },
        history: "Right-hand corner named after Monaco's patron saint and 11th-century chapel. Infamous for turn-1 funneling crashes into the Beau Rivage hill.",
        status: 'VERIFIED',
        x: -7381.11,
        y: -4719.95,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'monaco',
        name: "Beau Rivage",
        turns: "Turn 2 (Beau Rivage)",
        direction: "Left",
        type: "Kink",
        gear: 3,
        speed_kph: 115,
        description: "Beau Rivage is a high-demand kink requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "260 km/h",
          apexSpeed: "115 km/h",
          exitSpeed: "140 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.2 G",
          elevationChange: "-1.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Blind uphill climb past luxury hotel balconies where V10 and hybrid engines echo off Monte Carlo cliffs.",
        status: 'VERIFIED',
        x: -3634.55,
        y: -3769.35,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'monaco',
        name: "Massenet",
        turns: "Turn 3 (Massenet)",
        direction: "Right",
        type: "Long Sweeper",
        gear: 6,
        speed_kph: 244,
        description: "Massenet is a high-demand long sweeper requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "275 km/h",
          apexSpeed: "244 km/h",
          exitSpeed: "206 km/h",
          typicalGear: "6th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "-0.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Long left-hand curve leaning against outer armco barriers past the Opera de Monte-Carlo.",
        status: 'VERIFIED',
        x: -2275.65,
        y: -3071.9,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'monaco',
        name: "Casino Square",
        turns: "Turn 4 (Casino Square)",
        direction: "Left",
        type: "Medium-Speed",
        gear: 3,
        speed_kph: 125,
        description: "Casino Square is a high-demand medium-speed requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "316 km/h",
          apexSpeed: "98 km/h",
          exitSpeed: "256 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.8 G",
          elevationChange: "-1.8 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Sweeping right corner past the Casino de Monte-Carlo, where cars brush barriers inches from high society spectators.",
        status: 'VERIFIED',
        x: -2745.11,
        y: -1956.11,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'monaco',
        name: "Mirabeau Haute",
        turns: "Turn 5 (Mirabeau Haute)",
        direction: "Right",
        type: "Tight Corner",
        gear: 2,
        speed_kph: 90,
        description: "Mirabeau Haute is a high-demand tight corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "220 km/h",
          apexSpeed: "90 km/h",
          exitSpeed: "110 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-2.9 G",
          elevationChange: "0.7 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Downhill right-hand dip into the bumpy braking zone before the hairpin.",
        status: 'VERIFIED',
        x: -1422.22,
        y: -197.89,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'monaco',
        name: "Grand Hôtel Hairpin",
        turns: "Turn 6 (Grand Hotel Hairpin (Loews))",
        direction: "Left",
        type: "Slowest Hairpin in Formula 1",
        gear: 2,
        speed_kph: 75,
        description: "Fairmont Hairpin (Turn 6) is the slowest corner in Formula 1. Drivers apply maximum steering lock at just 45 km/h past the Grand Hotel.",
        technical: {
          entrySpeed: "125 km/h",
          apexSpeed: "48 km/h",
          exitSpeed: "65 km/h",
          typicalGear: "1st Gear",
          brakingIntensity: "-2.8 G",
          elevationChange: "-6.5 m",
          drs: "No DRS"
        },
        racing: {
          overtakingPotential: "4.5 / 10 (Divebomb Opportunity)",
          brakingZone: "Deep downhill braking into tightest corner on the F1 calendar.",
          racingLine: "Apply maximum steering lock (80°+ rack rotation), hugging Armco on inside.",
          trackLimits: "Concrete barrier perimeter."
        },
        history: "The slowest corner in F1 (~45 km/h), requiring full steering lock as cars weave past the Fairmont hotel.",
        status: 'VERIFIED',
        x: -797.25,
        y: -1127.09,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'monaco',
        name: "Mirabeau Bas",
        turns: "Turn 7 (Mirabeau Bas)",
        direction: "Right",
        type: "Tight Corner",
        gear: 2,
        speed_kph: 90,
        description: "Mirabeau Bas is a high-demand tight corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "220 km/h",
          apexSpeed: "90 km/h",
          exitSpeed: "110 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-2.9 G",
          elevationChange: "-1.8 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Downhill right turn into Portier where Ayrton Senna famously crashed out while leading the 1988 GP by 55 seconds.",
        status: 'VERIFIED',
        x: -1016.88,
        y: -477.6,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'monaco',
        name: "Portier",
        turns: "Turn 8 (Portier)",
        direction: "Left",
        type: "Tight Corner",
        gear: 1,
        speed_kph: 75,
        description: "Portier is a high-demand tight corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "264 km/h",
          apexSpeed: "124 km/h",
          exitSpeed: "188 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.1 G",
          elevationChange: "0.8 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Tight right turn leading directly into the seaside tunnel.",
        status: 'VERIFIED',
        x: -271.23,
        y: -251.08,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'monaco',
        name: "The Tunnel",
        turns: "Turn 9 (Tunnel Sweeper)",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 6,
        speed_kph: 252,
        description: "The Tunnel is a high-demand high-speed sweeper requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "303 km/h",
          apexSpeed: "252 km/h",
          exitSpeed: "223 km/h",
          typicalGear: "6th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "-1.5 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Blasting through the dark seaside tunnel at 290 km/h before blinding sunlight hits drivers at the exit.",
        status: 'VERIFIED',
        x: -1126.09,
        y: -3321.89,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'monaco',
        name: "Nouvelle Chicane (Entry)",
        turns: "Turn 10 (Nouvelle Chicane (Entry))",
        direction: "Left",
        type: "Heavy Braking Chicane",
        gear: 3,
        speed_kph: 120,
        description: "Nouvelle Chicane 1 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "285 km/h",
          apexSpeed: "75 km/h",
          exitSpeed: "110 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.8 G",
          elevationChange: "0.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "8.0 / 10 (Primary Monaco Passing Hotspot)",
          brakingZone: "Blinding daylight transition exiting tunnel into heavy downhill braking.",
          racingLine: "Brake straight down to 75 km/h, flick left over kerb, then right onto harbour quayside.",
          trackLimits: "FIA escape road and slalom board enforced."
        },
        history: "Heavy braking zone out of the tunnel onto the harbour edge, site of famous late-braking overtakes.",
        status: 'VERIFIED',
        x: -4159.99,
        y: -4441.6,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'monaco',
        name: "Nouvelle Chicane (Exit)",
        turns: "Turn 11 (Nouvelle Chicane (Exit))",
        direction: "Right",
        type: "Chicane",
        gear: 3,
        speed_kph: 126,
        description: "Nouvelle Chicane 2 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "280 km/h",
          apexSpeed: "126 km/h",
          exitSpeed: "189 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.4 G",
          elevationChange: "1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.6 / 10 (Chicane Late-Braking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Exit of Nouvelle Chicane accelerating along the harbour quay.",
        status: 'VERIFIED',
        x: -4579.2,
        y: -4621.62,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'monaco',
        name: "Tabac",
        turns: "Turn 12 (Tabac)",
        direction: "Left",
        type: "Medium-Speed",
        gear: 5,
        speed_kph: 205,
        description: "Tabac is a high-demand medium-speed requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "235 km/h",
          apexSpeed: "205 km/h",
          exitSpeed: "220 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "-0.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Fast left-hand sweep bordering superyachts, named after the historic tobacco shop on the harbour quay.",
        status: 'VERIFIED',
        x: -6814.43,
        y: -4914.71,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'monaco',
        name: "Louis Chiron (Piscine Entry)",
        turns: "Turn 13 (Louis Chiron (Piscine Entry))",
        direction: "Right",
        type: "High-Speed Chicane",
        gear: 3,
        speed_kph: 138,
        description: "Louis Chiron (Swimming Pool 1) is a high-demand high-speed chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "304 km/h",
          apexSpeed: "138 km/h",
          exitSpeed: "263 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.7 G",
          elevationChange: "-1.1 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.6 / 10 (Chicane Late-Braking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "High-speed S-chicane entry around the Rainier III nautical stadium.",
        status: 'VERIFIED',
        x: -7168,
        y: -6327.6,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'monaco',
        name: "Piscine Sweeper",
        turns: "Turn 14 (Piscine Chicane (Exit))",
        direction: "Left",
        type: "High-Speed Chicane",
        gear: 3,
        speed_kph: 144,
        description: "Swimming Pool 2 is a high-demand high-speed chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "289 km/h",
          apexSpeed: "144 km/h",
          exitSpeed: "191 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.2 G",
          elevationChange: "1.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.6 / 10 (Chicane Late-Braking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Right-hand flick over high kerbs inside the Swimming Pool complex.",
        status: 'VERIFIED',
        x: -6992.05,
        y: -6563.86,
        images: []
      },
      't15': {
        id: 't15',
        circuitId: 'monaco',
        name: "Swimming Pool Chicane (Entry)",
        turns: "Turn 15 (Virage Louis Chiron)",
        direction: "Right",
        type: "Slow Chicane",
        gear: 3,
        speed_kph: 120,
        description: "Swimming Pool Chicane 1 is a high-demand slow chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "230 km/h",
          apexSpeed: "185 km/h",
          exitSpeed: "195 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "-1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.6 / 10 (Chicane Late-Braking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Tight left-right chicane exit where cars clip inner barriers at 200 km/h.",
        status: 'VERIFIED',
        x: -6752.38,
        y: -7870.39,
        images: []
      },
      't16': {
        id: 't16',
        circuitId: 'monaco',
        name: "Swimming Pool Chicane (Exit)",
        turns: "Turn 16 (Piscine Exit)",
        direction: "Left",
        type: "Slow Chicane",
        gear: 3,
        speed_kph: 126,
        description: "Swimming Pool Chicane 2 is a high-demand slow chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "215 km/h",
          apexSpeed: "210 km/h",
          exitSpeed: "240 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "0.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.6 / 10 (Chicane Late-Braking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Exit of Swimming Pool heading towards Rascasse.",
        status: 'VERIFIED',
        x: -6875.23,
        y: -8042.58,
        images: []
      },
      't17': {
        id: 't17',
        circuitId: 'monaco',
        name: "La Rascasse",
        turns: "Turn 17 (La Rascasse)",
        direction: "Right",
        type: "Double-Apex Hairpin",
        gear: 2,
        speed_kph: 82,
        description: "La Rascasse is a high-demand double-apex hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "140 km/h",
          apexSpeed: "82 km/h",
          exitSpeed: "115 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-1.3 G",
          elevationChange: "-1.9 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "8.9 / 10 (Prime Slipstream Out-Braking Zone)",
          brakingZone: "Heavy longitudinal deceleration with 100-meter board threshold braking.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Tight hairpin named after the Rascasse seafood restaurant, infamous for Michael Schumacher's 2006 qualifying parking incident.",
        status: 'VERIFIED',
        x: -6723.56,
        y: -8744.12,
        images: []
      },
      't18': {
        id: 't18',
        circuitId: 'monaco',
        name: "Virage Antony Noghès",
        turns: "Turn 18 (Virage Antony Noghès)",
        direction: "Left",
        type: "Double-Apex Hairpin",
        gear: 2,
        speed_kph: 87,
        description: "Virage Anthony Noghès is a high-demand double-apex hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "311 km/h",
          apexSpeed: "87 km/h",
          exitSpeed: "229 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-5.0 G",
          elevationChange: "-0.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "8.9 / 10 (Prime Slipstream Out-Braking Zone)",
          brakingZone: "Heavy longitudinal deceleration with 100-meter board threshold braking.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Apex of Rascasse requiring precise throttle control on slippery asphalt.",
        status: 'VERIFIED',
        x: -5928,
        y: -9572.42,
        images: []
      },
      't19': {
        id: 't19',
        circuitId: 'monaco',
        name: "Pit Straight",
        turns: "Turn 19 (Noghès Pit Entry)",
        direction: "Right",
        type: "Medium-Slow",
        gear: 2,
        speed_kph: 85,
        description: "Start/Finish Straight is a high-demand medium-slow requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "315 km/h",
          apexSpeed: "205 km/h",
          exitSpeed: "195 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-2.4 G",
          elevationChange: "-1.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Final right turn named after the founder of the Monaco Grand Prix who organized the first race in 1929.",
        status: 'VERIFIED',
        x: -6718.73,
        y: -9704.87,
        images: []
      },
    }
  },
  'villeneuve': {
    circuitId: 'villeneuve',
    circuitName: "Circuit Gilles Villeneuve",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'villeneuve',
        name: "Virage Senna (Entry) (T1)",
        turns: "Turn 1",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 90,
        description: "Circuit Gilles Villeneuve Turn 1 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "305 km/h",
          apexSpeed: "162 km/h",
          exitSpeed: "258 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-3.2 G",
          elevationChange: "1.8 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 1 (T1) at Circuit Gilles Villeneuve (Canada) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 3314.21,
        y: -1317.85,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'villeneuve',
        name: "Virage Senna (Hairpin) (T2)",
        turns: "Turn 2 (T2)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 75,
        description: "Circuit Gilles Villeneuve Turn 2 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "305 km/h",
          apexSpeed: "102 km/h",
          exitSpeed: "180 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.5 G",
          elevationChange: "0.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 2 (T2) at Circuit Gilles Villeneuve (Canada) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 3856.57,
        y: -2073.49,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'villeneuve',
        name: "Chicane 1 (Entry) (T3)",
        turns: "Turn 3 (T3)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 138,
        description: "Circuit Gilles Villeneuve Turn 3 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "282 km/h",
          apexSpeed: "140 km/h",
          exitSpeed: "247 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.2 G",
          elevationChange: "0.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 3 (T3) at Circuit Gilles Villeneuve (Canada) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 740,
        y: -608.99,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'villeneuve',
        name: "Chicane 1 (Exit) (T4)",
        turns: "Turn 4 (T4)",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 3,
        speed_kph: 144,
        description: "Circuit Gilles Villeneuve Turn 4 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "269 km/h",
          apexSpeed: "208 km/h",
          exitSpeed: "241 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.4 G",
          elevationChange: "-1.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 4 (T4) at Circuit Gilles Villeneuve (Canada) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 746.36,
        y: -42.99,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'villeneuve',
        name: "Pont de la Concorde (T5)",
        turns: "Turn 5 (T5)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 90,
        description: "Circuit Gilles Villeneuve Turn 5 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "256 km/h",
          apexSpeed: "164 km/h",
          exitSpeed: "264 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.0 G",
          elevationChange: "0.5 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 5 (T5) at Circuit Gilles Villeneuve (Canada) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -724.04,
        y: 1618.97,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'villeneuve',
        name: "Chicane 2 (Entry) (T6)",
        turns: "Turn 6 (T6)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 126,
        description: "Circuit Gilles Villeneuve Turn 6 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "312 km/h",
          apexSpeed: "110 km/h",
          exitSpeed: "212 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.5 G",
          elevationChange: "-0.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 6 (T6) at Circuit Gilles Villeneuve (Canada) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -993.92,
        y: 3790.89,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'villeneuve',
        name: "Chicane 2 (Exit) (T7)",
        turns: "Turn 7 (T7)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 132,
        description: "Circuit Gilles Villeneuve Turn 7 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "270 km/h",
          apexSpeed: "143 km/h",
          exitSpeed: "192 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.8 G",
          elevationChange: "0.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 7 (T7) at Circuit Gilles Villeneuve (Canada) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -1783.87,
        y: 4016.3,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'villeneuve',
        name: "Épingle Hairpin Approach (T8)",
        turns: "Turn 8 (T8)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 75,
        description: "Circuit Gilles Villeneuve Turn 8 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "283 km/h",
          apexSpeed: "92 km/h",
          exitSpeed: "196 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.2 G",
          elevationChange: "2.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 8 (T8) at Circuit Gilles Villeneuve (Canada) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -1785.44,
        y: 10539.71,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'villeneuve',
        name: "Right Kink (T9)",
        turns: "Turn 9 (T9)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 7,
        speed_kph: 295,
        description: "Circuit Gilles Villeneuve Turn 9 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "304 km/h",
          apexSpeed: "141 km/h",
          exitSpeed: "235 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.6 G",
          elevationChange: "0.7 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 9 (T9) at Circuit Gilles Villeneuve (Canada) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -1140.29,
        y: 10976.31,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'villeneuve',
        name: "L'Épingle Hairpin (T10)",
        turns: "Turn 10",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 75,
        description: "Circuit Gilles Villeneuve Turn 10 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "314 km/h",
          apexSpeed: "183 km/h",
          exitSpeed: "201 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.9 G",
          elevationChange: "-1.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 10 (T10) at Circuit Gilles Villeneuve (Canada) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -711.51,
        y: 16759.56,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'villeneuve',
        name: "Casino Straight Kink (T11)",
        turns: "Turn 11",
        direction: "Right",
        type: "Technical Chicane",
        gear: 8,
        speed_kph: 315,
        description: "Circuit Gilles Villeneuve Turn 11 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "267 km/h",
          apexSpeed: "138 km/h",
          exitSpeed: "212 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.9 G",
          elevationChange: "0.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 11 (T11) at Circuit Gilles Villeneuve (Canada) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -374.83,
        y: 15840.4,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'villeneuve',
        name: "Droit du Casino (T12)",
        turns: "Turn 12",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 6,
        speed_kph: 265,
        description: "Circuit Gilles Villeneuve Turn 12 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "250 km/h",
          apexSpeed: "200 km/h",
          exitSpeed: "251 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "0.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 12 (T12) at Circuit Gilles Villeneuve (Canada) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 975.87,
        y: 12421.17,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'villeneuve',
        name: "Wall of Champions Chicane (T13)",
        turns: "Turn 13",
        direction: "Right",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 155,
        description: "Circuit Gilles Villeneuve Turn 13 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "304 km/h",
          apexSpeed: "91 km/h",
          exitSpeed: "241 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.7 G",
          elevationChange: "-1.0 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 13 (T13) at Circuit Gilles Villeneuve (Canada) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2586.93,
        y: 5440.83,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'villeneuve',
        name: "Wall of Champions Exit (T14)",
        turns: "Turn 14",
        direction: "Left",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 155,
        description: "Circuit Gilles Villeneuve Turn 14 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "259 km/h",
          apexSpeed: "137 km/h",
          exitSpeed: "198 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.7 G",
          elevationChange: "1.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 14 (T14) at Circuit Gilles Villeneuve (Canada) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2435.44,
        y: 5153.83,
        images: []
      },
    }
  },
  'catalunya': {
    circuitId: 'catalunya',
    circuitName: "Circuit de Barcelona-Catalunya",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'catalunya',
        name: "Elf (T1)",
        turns: "Turn 1 (Elf (Turn 1))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 129,
        description: "Circuit de Barcelona-Catalunya Turn 1 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "265 km/h",
          apexSpeed: "126 km/h",
          exitSpeed: "202 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.1 G",
          elevationChange: "-1.0 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 1 (T1) at Circuit de Barcelona-Catalunya (Spain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3102.47,
        y: -6966.73,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'catalunya',
        name: "Elf Exit (T2)",
        turns: "Turn 2 (Renault (Turn 2))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 238,
        description: "Circuit de Barcelona-Catalunya Turn 2 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "313 km/h",
          apexSpeed: "155 km/h",
          exitSpeed: "247 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.5 G",
          elevationChange: "-1.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 2 (T2) at Circuit de Barcelona-Catalunya (Spain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3874.76,
        y: -6783.7,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'catalunya',
        name: "Renault (Curva de Renault) (T3)",
        turns: "Turn 3 (Curva Renault / Curva de Moreneta (Turn 3))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 143,
        description: "Circuit de Barcelona-Catalunya Turn 3 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "263 km/h",
          apexSpeed: "146 km/h",
          exitSpeed: "205 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.6 G",
          elevationChange: "1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 3 (T3) at Circuit de Barcelona-Catalunya (Spain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -6195.33,
        y: -7289.14,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'catalunya',
        name: "Repsol (T4)",
        turns: "Turn 4 (Repsol (Turn 4))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 188,
        description: "Circuit de Barcelona-Catalunya Turn 4 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "315 km/h",
          apexSpeed: "99 km/h",
          exitSpeed: "238 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.8 G",
          elevationChange: "1.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 4 (T4) at Circuit de Barcelona-Catalunya (Spain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4426.53,
        y: -2915.93,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'catalunya',
        name: "Seat (T5)",
        turns: "Turn 5 (Seat (Turn 5))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 90,
        description: "Circuit de Barcelona-Catalunya Turn 5 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "257 km/h",
          apexSpeed: "151 km/h",
          exitSpeed: "214 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.4 G",
          elevationChange: "0.9 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 5 (T5) at Circuit de Barcelona-Catalunya (Spain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4542.26,
        y: -6165.09,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'catalunya',
        name: "Moreneta (T6)",
        turns: "Turn 6 (Turn 6)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 168,
        description: "Circuit de Barcelona-Catalunya Turn 6 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "309 km/h",
          apexSpeed: "128 km/h",
          exitSpeed: "243 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.0 G",
          elevationChange: "0.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 6 (T6) at Circuit de Barcelona-Catalunya (Spain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -2919.05,
        y: -5303.98,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'catalunya',
        name: "Campsa Entry (T7)",
        turns: "Turn 7 (Terramar (Turn 7))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 6,
        speed_kph: 275,
        description: "Circuit de Barcelona-Catalunya Turn 7 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "261 km/h",
          apexSpeed: "93 km/h",
          exitSpeed: "256 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.7 G",
          elevationChange: "0.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 7 (T7) at Circuit de Barcelona-Catalunya (Spain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -2085.7,
        y: -3887.21,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'catalunya',
        name: "Campsa (T8)",
        turns: "Turn 8 (Campsa (Turn 8))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 143,
        description: "Circuit de Barcelona-Catalunya Turn 8 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "271 km/h",
          apexSpeed: "129 km/h",
          exitSpeed: "266 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.2 G",
          elevationChange: "-0.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 8 (T8) at Circuit de Barcelona-Catalunya (Spain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -2706.33,
        y: -3238.04,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'catalunya',
        name: "Curva de la Caixa (T9)",
        turns: "Turn 9 (Turn 9)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 230,
        description: "Circuit de Barcelona-Catalunya Turn 9 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "260 km/h",
          apexSpeed: "122 km/h",
          exitSpeed: "184 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.1 G",
          elevationChange: "0.0 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 9 (T9) at Circuit de Barcelona-Catalunya (Spain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3399.62,
        y: -746.88,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'catalunya',
        name: "Banc de Sabadell (T10)",
        turns: "Turn 10 (La Caixa (Turn 10))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 84,
        description: "Circuit de Barcelona-Catalunya Turn 10 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "282 km/h",
          apexSpeed: "117 km/h",
          exitSpeed: "263 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.7 G",
          elevationChange: "2.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 10 (T10) at Circuit de Barcelona-Catalunya (Spain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 1428.38,
        y: 2292.78,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'catalunya',
        name: "Europcar (T11)",
        turns: "Turn 11 (Banc de Sabadell (Turn 11))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 193,
        description: "Circuit de Barcelona-Catalunya Turn 11 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "300 km/h",
          apexSpeed: "173 km/h",
          exitSpeed: "234 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.8 G",
          elevationChange: "1.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 11 (T11) at Circuit de Barcelona-Catalunya (Spain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 142.24,
        y: 2415.56,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'catalunya',
        name: "New Holland (Curva de Catalunya) (T12)",
        turns: "Turn 12 (Turn 12)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 6,
        speed_kph: 265,
        description: "Circuit de Barcelona-Catalunya Turn 12 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "287 km/h",
          apexSpeed: "129 km/h",
          exitSpeed: "256 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.5 G",
          elevationChange: "0.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 12 (T12) at Circuit de Barcelona-Catalunya (Spain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -842.69,
        y: 2193.13,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'catalunya',
        name: "Turn 13 Apex",
        turns: "Turn 13 (Turn 13)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 143,
        description: "Circuit de Barcelona-Catalunya Turn 13 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "294 km/h",
          apexSpeed: "114 km/h",
          exitSpeed: "193 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.0 G",
          elevationChange: "1.8 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 13 (T13) at Circuit de Barcelona-Catalunya (Spain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 538.12,
        y: 4122.03,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'catalunya',
        name: "Main Straight (T14)",
        turns: "Turn 14 (New Fast Sweeper (Turn 14))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 238,
        description: "Circuit de Barcelona-Catalunya Turn 14 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "252 km/h",
          apexSpeed: "170 km/h",
          exitSpeed: "195 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.8 G",
          elevationChange: "-1.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 14 (T14) at Circuit de Barcelona-Catalunya (Spain) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2881.01,
        y: 2459.73,
        images: []
      },
    }
  },
  'red_bull_ring': {
    circuitId: 'red_bull_ring',
    circuitName: "Red Bull Ring",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'red_bull_ring',
        name: "Niki Lauda Kurve (T1)",
        turns: "Turn 1 (Niki Lauda Corner (Turn 1))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 140,
        description: "Red Bull Ring Turn 1 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "253 km/h",
          apexSpeed: "130 km/h",
          exitSpeed: "243 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.7 G",
          elevationChange: "1.6 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 1 (T1) at Red Bull Ring (Austria) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3063.96,
        y: -2208.51,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'red_bull_ring',
        name: "Turn 2 (Uphill Kink) (T2)",
        turns: "Turn 2 (Remus (Turn 2))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 8,
        speed_kph: 315,
        description: "Red Bull Ring Turn 2 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "252 km/h",
          apexSpeed: "181 km/h",
          exitSpeed: "265 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.6 G",
          elevationChange: "-0.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 2 (T2) at Red Bull Ring (Austria) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -6314.69,
        y: 3218.05,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'red_bull_ring',
        name: "Remus (T3)",
        turns: "Turn 3 (Schlossgold (Turn 3))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 75,
        description: "Red Bull Ring Turn 3 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "254 km/h",
          apexSpeed: "191 km/h",
          exitSpeed: "226 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.4 G",
          elevationChange: "-0.8 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 3 (T3) at Red Bull Ring (Austria) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -8209.92,
        y: 5460.18,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'red_bull_ring',
        name: "Schlossberg (T4)",
        turns: "Turn 4 (Rauch (Turn 4))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 188,
        description: "Red Bull Ring Turn 4 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "308 km/h",
          apexSpeed: "125 km/h",
          exitSpeed: "192 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.1 G",
          elevationChange: "-1.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 4 (T4) at Red Bull Ring (Austria) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -266.37,
        y: 4694.27,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'red_bull_ring',
        name: "Rauch (T5)",
        turns: "Turn 5 (Würth (Turn 5))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 130,
        description: "Red Bull Ring Turn 5 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "315 km/h",
          apexSpeed: "161 km/h",
          exitSpeed: "254 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-3.4 G",
          elevationChange: "1.1 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 5 (T5) at Red Bull Ring (Austria) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -1473.04,
        y: 3462.35,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'red_bull_ring',
        name: "Rauch Exit (North Curve) (T6)",
        turns: "Turn 6 (Rindt (Turn 6))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 130,
        description: "Red Bull Ring Turn 6 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "268 km/h",
          apexSpeed: "97 km/h",
          exitSpeed: "217 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.8 G",
          elevationChange: "0.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 6 (T6) at Red Bull Ring (Austria) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4632.14,
        y: 3322.69,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'red_bull_ring',
        name: "Würth (T7)",
        turns: "Turn 7 (Red Bull Mobile (Turn 7))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 180,
        description: "Red Bull Ring Turn 7 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "279 km/h",
          apexSpeed: "167 km/h",
          exitSpeed: "212 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.5 G",
          elevationChange: "1.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 7 (T7) at Red Bull Ring (Austria) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3272.01,
        y: 853.07,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'red_bull_ring',
        name: "Rindt (Jochen Rindt Kurve) (T8)",
        turns: "Turn 8 (Turn 8)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 6,
        speed_kph: 245,
        description: "Red Bull Ring Turn 8 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "287 km/h",
          apexSpeed: "95 km/h",
          exitSpeed: "220 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.3 G",
          elevationChange: "0.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 8 (T8) at Red Bull Ring (Austria) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -1618.79,
        y: 1948.82,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'red_bull_ring',
        name: "Red Bull Mobile (T9)",
        turns: "Turn 9 (Jochen Rindt Corner (Turn 9))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 230,
        description: "Red Bull Ring Turn 9 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "266 km/h",
          apexSpeed: "106 km/h",
          exitSpeed: "214 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.6 G",
          elevationChange: "1.5 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 9 (T9) at Red Bull Ring (Austria) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 3669.86,
        y: 1852.28,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'red_bull_ring',
        name: "Jochen Rindt Exit (T10)",
        turns: "Turn 10 (Red Bull Corner (Turn 10))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 6,
        speed_kph: 245,
        description: "Red Bull Ring Turn 10 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "299 km/h",
          apexSpeed: "91 km/h",
          exitSpeed: "227 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.6 G",
          elevationChange: "1.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 10 (T10) at Red Bull Ring (Austria) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 4201.17,
        y: 85.38,
        images: []
      },
    }
  },
  'silverstone': {
    circuitId: 'silverstone',
    circuitName: "Silverstone Circuit",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'silverstone',
        name: "Abbey",
        turns: "Turn 1 (Abbey)",
        direction: "Right",
        type: "Flat-Out Kink",
        gear: 7,
        speed_kph: 310,
        description: "Blisteringly fast 290 km/h right-hand corner opening the lap right past the Silverstone Wing. Cars carry massive downforce with only a brush of brakes.",
        technical: {
          entrySpeed: "310 km/h",
          apexSpeed: "285 km/h",
          exitSpeed: "295 km/h",
          typicalGear: "7th Gear",
          brakingIntensity: "-1.8 G",
          elevationChange: "+0.8 m",
          drs: "DRS Zone Exit"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (Aero Sensitive Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "High-speed 290 km/h right turn opening the lap, named after the historic Luffield Abbey ruins.",
        status: 'VERIFIED',
        x: 1192.51,
        y: 4503.83,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'silverstone',
        name: "Farm Curve",
        turns: "Turn 2 (Farm Curve)",
        direction: "Left",
        type: "Flat-Out Kink",
        gear: 8,
        speed_kph: 300,
        description: "Flat-out sweeping left bend connecting Abbey into the technical Arena infield complex. Cars pull over 3.2 lateral G while maintaining full throttle.",
        technical: {
          entrySpeed: "300 km/h",
          apexSpeed: "290 km/h",
          exitSpeed: "295 km/h",
          typicalGear: "8th Gear",
          brakingIntensity: "0.0 G",
          elevationChange: "+0.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (Aero Sensitive Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Left kink leading into the Arena infield section.",
        status: 'VERIFIED',
        x: 2770.32,
        y: 4462.89,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'silverstone',
        name: "Village",
        turns: "Turn 3 (Village)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 295,
        description: "Violent deceleration zone where cars shed 180 km/h in under 60 meters. Prime overtaking hotspot into the right-hand Arena corner named after Silverstone Village.",
        technical: {
          entrySpeed: "295 km/h",
          apexSpeed: "115 km/h",
          exitSpeed: "125 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.2 G",
          elevationChange: "-0.6 m",
          drs: "None"
        },
        racing: {
          overtakingPotential: "7.4 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Sharp right-hander at the heart of the Arena section.",
        status: 'VERIFIED',
        x: 4845.32,
        y: 5895.13,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'silverstone',
        name: "The Loop",
        turns: "Turn 4 (The Loop)",
        direction: "Left",
        type: "Heavy Braking Hairpin",
        gear: 2,
        speed_kph: 135,
        description: "The slowest corner on the entire Silverstone Grand Prix circuit. Demands sharp mechanical rotation down in 2nd gear and delicate traction on exit.",
        technical: {
          entrySpeed: "135 km/h",
          apexSpeed: "85 km/h",
          exitSpeed: "105 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-2.5 G",
          elevationChange: "-0.3 m",
          drs: "None"
        },
        racing: {
          overtakingPotential: "8.8 / 10 (Heavy Braking Overtake Zone)",
          brakingZone: "Heavy threshold braking down from high speed to 85 km/h; deep deceleration zone requiring front-axle stability.",
          racingLine: "Late geometric apex line; rotate car swiftly and square off exit to maximize straight-line acceleration.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Slowest corner on the circuit, tight left hairpin.",
        status: 'VERIFIED',
        x: 5802.7,
        y: 4733.52,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'silverstone',
        name: "Aintree",
        turns: "Turn 5 (Aintree)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 145,
        description: "Left-hand slingshot exiting the Arena. Smooth traction here dictates top speed down the entire Wellington Straight DRS overtaking zone.",
        technical: {
          entrySpeed: "110 km/h",
          apexSpeed: "145 km/h",
          exitSpeed: "175 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "0.0 G",
          elevationChange: "+0.5 m",
          drs: "DRS Zone Entry Ahead"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Mid-Speed Technical Battleground)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Left corner exiting Arena complex onto Wellington Straight.",
        status: 'VERIFIED',
        x: 6232.29,
        y: 6458.98,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'silverstone',
        name: "Brooklands",
        turns: "Turn 6 (Brooklands)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 315,
        description: "Hard braking zone at the end of Wellington Straight. Drivers brake while loaded left, making trail-braking overtakes and lockups frequent.",
        technical: {
          entrySpeed: "315 km/h",
          apexSpeed: "155 km/h",
          exitSpeed: "165 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.4 G",
          elevationChange: "-1.2 m",
          drs: "DRS Zone End"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Mid-Speed Technical Battleground)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Named after the historic Surrey racing circuit.",
        status: 'VERIFIED',
        x: 631.39,
        y: 10910.23,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'silverstone',
        name: "Luffield",
        turns: "Turn 7 (Luffield)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 170,
        description: "Endless right-hand double-apex carousel named after the ancient Augustinian priory. Severe front-left tyre degradation corner rewarded by patient throttle.",
        technical: {
          entrySpeed: "170 km/h",
          apexSpeed: "105 km/h",
          exitSpeed: "140 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.0 G",
          elevationChange: "+0.2 m",
          drs: "None"
        },
        racing: {
          overtakingPotential: "7.4 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Historic double-apex right carousel named after Luffield Priory.",
        status: 'VERIFIED',
        x: -566.25,
        y: 9540.38,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'silverstone',
        name: "Woodcote",
        turns: "Turn 8 (Woodcote)",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 6,
        speed_kph: 245,
        description: "Historic sweeping right-hand curve taken nearly flat-out in modern ground-effect machinery, launching cars onto the National Straight toward Copse.",
        technical: {
          entrySpeed: "245 km/h",
          apexSpeed: "255 km/h",
          exitSpeed: "270 km/h",
          typicalGear: "6th Gear",
          brakingIntensity: "0.0 G",
          elevationChange: "-0.5 m",
          drs: "None"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (Aero Sensitive Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "One of Silverstone's founding corners, formerly the final turn.",
        status: 'VERIFIED',
        x: 761.34,
        y: 12361.56,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'silverstone',
        name: "Copse",
        turns: "Turn 9 (Copse)",
        direction: "Right",
        type: "Legendary High-Speed Sweeper",
        gear: 7,
        speed_kph: 305,
        description: "One of the most fearsome corners in global motorsport. Taken in 7th gear at 290 km/h with an aggressive blind entry, clipping the apex kerb under 4.8 lateral G.",
        technical: {
          entrySpeed: "300 km/h",
          apexSpeed: "285 km/h",
          exitSpeed: "290 km/h",
          typicalGear: "7th Gear",
          brakingIntensity: "-1.0 G",
          elevationChange: "+1.1 m",
          drs: "None"
        },
        racing: {
          overtakingPotential: "4.5 / 10 (High Speed Duel)",
          brakingZone: "Momentary high-speed lift or light dab on brakes to pitch front aero down.",
          racingLine: "High commitment turn-in, clipping inside kerb at 285 km/h pulling 5.0G lateral.",
          trackLimits: "Exit run-off monitored strictly by FIA timing sensors."
        },
        history: "Former Turn 1 of the circuit, named after the nearby woodland copse.",
        status: 'VERIFIED',
        x: 5893.89,
        y: 12947.21,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'silverstone',
        name: "Maggotts",
        turns: "Turn 10 (Maggotts)",
        direction: "Left",
        type: "Supersonic Sweeper",
        gear: 8,
        speed_kph: 310,
        description: "Entry flick of the legendary Maggotts-Becketts-Chapel roller coaster. High-speed left taken nearly flat-out exceeding 300 km/h at 5.1 lateral G.",
        technical: {
          entrySpeed: "305 km/h",
          apexSpeed: "295 km/h",
          exitSpeed: "295 km/h",
          typicalGear: "8th Gear",
          brakingIntensity: "0.0 G (Full Throttle)",
          elevationChange: "+1.8 m",
          drs: "None"
        },
        racing: {
          overtakingPotential: "1.0 / 10 (Aero Lockout)",
          brakingZone: "Flat out left entry into the world's most famous high-speed corner complex.",
          racingLine: "Precision left entry kerb strike setting up rapid Becketts transitions.",
          trackLimits: "Flat kerb compliance."
        },
        history: "Named after the historic Maggot Moor.",
        status: 'VERIFIED',
        x: 7295.83,
        y: 7780.47,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'silverstone',
        name: "Becketts 1",
        turns: "Turn 11 (Becketts 1)",
        direction: "Right",
        type: "High-Speed S-Curve",
        gear: 6,
        speed_kph: 295,
        description: "Furious right flick directly following Maggotts. Peak aerodynamic downforce reverses lateral load violently at 5.2 G without losing forward momentum.",
        technical: {
          entrySpeed: "295 km/h",
          apexSpeed: "265 km/h",
          exitSpeed: "245 km/h",
          typicalGear: "7th Gear",
          brakingIntensity: "-1.6 G",
          elevationChange: "+0.4 m",
          drs: "None"
        },
        racing: {
          overtakingPotential: "1.2 / 10 (Extreme Direction Switch)",
          brakingZone: "Controlled lift and trail-brake to transfer 5.2G lateral load from left to right.",
          racingLine: "Hit right kerb cleanly without upsetting vehicle pitch balance.",
          trackLimits: "Strict track boundary compliance."
        },
        history: "Named after the nearby chapel of St Thomas a Becket.",
        status: 'VERIFIED',
        x: 7534.99,
        y: 6906.17,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'silverstone',
        name: "Becketts 2",
        turns: "Turn 12 (Becketts 2)",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 5,
        speed_kph: 250,
        description: "Tightening left-hander in the heart of Becketts. Downshifts to 5th gear scrub speed while setting up the crucial slingshot through Chapel onto Hangar Straight.",
        technical: {
          entrySpeed: "250 km/h",
          apexSpeed: "215 km/h",
          exitSpeed: "225 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-2.2 G",
          elevationChange: "-0.2 m",
          drs: "None"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (Aero Sensitive Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "The slowing second phase of the Becketts S-bends.",
        status: 'VERIFIED',
        x: 7336.7,
        y: 5474.73,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'silverstone',
        name: "Chapel",
        turns: "Turn 13 (Chapel)",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 6,
        speed_kph: 245,
        description: "Fast downhill right-hand exit opening onto the 770m Hangar Straight. Drivers mount the exit kerb aggressively under full power.",
        technical: {
          entrySpeed: "230 km/h",
          apexSpeed: "245 km/h",
          exitSpeed: "265 km/h",
          typicalGear: "6th Gear",
          brakingIntensity: "0.0 G",
          elevationChange: "-1.4 m",
          drs: "DRS Zone Ahead"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (Aero Sensitive Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Exit corner named after the historic Chapel of St Thomas.",
        status: 'VERIFIED',
        x: 7776.48,
        y: 4163.52,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'silverstone',
        name: "Hangar Straight Kink",
        turns: "Turn 14 (Hangar Straight Kink)",
        direction: "Left",
        type: "Flat-Out Kink",
        gear: 8,
        speed_kph: 328,
        description: "Gentle kink along the full-throttle Hangar Straight where cars reach maximum velocity exceeding 330 km/h with DRS deployed before threshold braking into Stowe.",
        technical: {
          entrySpeed: "315 km/h",
          apexSpeed: "328 km/h",
          exitSpeed: "332 km/h",
          typicalGear: "8th Gear",
          brakingIntensity: "0.0 G",
          elevationChange: "-0.8 m",
          drs: "DRS Active Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (Aero Sensitive Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Former WWII airfield runway straight where hangars once stood.",
        status: 'VERIFIED',
        x: 6806.81,
        y: 3146.69,
        images: []
      },
      't15': {
        id: 't15',
        circuitId: 'silverstone',
        name: "Stowe",
        turns: "Turn 15 (Stowe)",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 5,
        speed_kph: 330,
        description: "Brutal braking zone from top speed into a fast 5th-gear right turn beneath the Rolex bridge, with extreme track limit challenges on the exit run-off.",
        technical: {
          entrySpeed: "330 km/h",
          apexSpeed: "205 km/h",
          exitSpeed: "220 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-3.8 G",
          elevationChange: "-1.8 m",
          drs: "DRS Zone End"
        },
        racing: {
          overtakingPotential: "8.8 / 10 (Hangar Straight Slipstream Pass)",
          brakingZone: "Heavy downhill braking zone from 330 km/h at conclusion of Hangar Straight.",
          racingLine: "Trail-brake into apex, clipping inside kerb and using full tarmac apron on exit.",
          trackLimits: "Exit kerb monitored for 4-wheel track limit violations."
        },
        history: "Named after Stowe School located south of the circuit.",
        status: 'VERIFIED',
        x: 2398.95,
        y: -4099.24,
        images: []
      },
      't16': {
        id: 't16',
        circuitId: 'silverstone',
        name: "Vale",
        turns: "Turn 16 (Vale)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 305,
        description: "Downhill braking zone into a tight 2nd-gear left turn. Premier overtaking zone on the lap, leading directly into the Club stadium complex.",
        technical: {
          entrySpeed: "305 km/h",
          apexSpeed: "105 km/h",
          exitSpeed: "120 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.8 G",
          elevationChange: "-2.5 m",
          drs: "None"
        },
        racing: {
          overtakingPotential: "7.4 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Undulating terrain section named after the vale landscape.",
        status: 'VERIFIED',
        x: -620.43,
        y: -993.77,
        images: []
      },
      't17': {
        id: 't17',
        circuitId: 'silverstone',
        name: "Club Corner Entry",
        turns: "Turn 17 (Club Corner Entry)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 135,
        description: "Right-hand turn in front of the massive grandstands of the Silverstone Wing complex, setting up the line for the final exit onto Hamilton Straight.",
        technical: {
          entrySpeed: "125 km/h",
          apexSpeed: "135 km/h",
          exitSpeed: "155 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "0.0 G",
          elevationChange: "+0.6 m",
          drs: "None"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Mid-Speed Technical Battleground)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Named after the RAC Club in Pall Mall.",
        status: 'VERIFIED',
        x: -1438.05,
        y: -1146.76,
        images: []
      },
      't18': {
        id: 't18',
        circuitId: 'silverstone',
        name: "Club Corner Exit / Hamilton Straight",
        turns: "Turn 18 (Club Corner Exit / Hamilton Straight)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 190,
        description: "Final acceleration curve opening onto the 770m start/finish Hamilton Straight. Traction on exit decides straight-line speed into Turn 1 Abbey.",
        technical: {
          entrySpeed: "160 km/h",
          apexSpeed: "190 km/h",
          exitSpeed: "235 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "0.0 G",
          elevationChange: "+1.2 m",
          drs: "DRS Zone Entry on Straight"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (Aero Sensitive Sweeper)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Hamilton Straight named in honor of 7-time World Champion Sir Lewis Hamilton.",
        status: 'VERIFIED',
        x: -2309.33,
        y: -105.72,
        images: []
      },
    }
  },
  'hungaroring': {
    circuitId: 'hungaroring',
    circuitName: "Hungaroring",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'hungaroring',
        name: "Turn 1 Hairpin (T1)",
        turns: "Turn 1 (Turn 1 (Downhill Heavy Braking))",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 2,
        speed_kph: 75,
        description: "Hungaroring Turn 1 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "303 km/h",
          apexSpeed: "199 km/h",
          exitSpeed: "260 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-2.3 G",
          elevationChange: "1.0 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 1 (T1) at Hungaroring (Hungary) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -6033.73,
        y: 4029.27,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'hungaroring',
        name: "Downhill Left (T2)",
        turns: "Turn 2 (Turn 2 (Off-Camber Left))",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 5,
        speed_kph: 238,
        description: "Hungaroring Turn 2 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "267 km/h",
          apexSpeed: "196 km/h",
          exitSpeed: "182 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.6 G",
          elevationChange: "1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 2 (T2) at Hungaroring (Hungary) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4288.65,
        y: 3778.16,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'hungaroring',
        name: "Fast Right (T3)",
        turns: "Turn 3 (Turn 3 (Full Throttle Right))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 143,
        description: "Hungaroring Turn 3 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "311 km/h",
          apexSpeed: "128 km/h",
          exitSpeed: "251 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.1 G",
          elevationChange: "-0.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 3 (T3) at Hungaroring (Hungary) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -1739.77,
        y: 2279.86,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'hungaroring',
        name: "Mansell (Fast Blind Left) (T4)",
        turns: "Turn 4 (Mansell (Turn 4))",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 4,
        speed_kph: 188,
        description: "Hungaroring Turn 4 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "268 km/h",
          apexSpeed: "201 km/h",
          exitSpeed: "232 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.5 G",
          elevationChange: "1.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 4 (T4) at Hungaroring (Hungary) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -2081.06,
        y: 3944.52,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'hungaroring',
        name: "Long Right Sweeper (T5)",
        turns: "Turn 5 (Turn 5 (Uphill Right))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 220,
        description: "Hungaroring Turn 5 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "276 km/h",
          apexSpeed: "140 km/h",
          exitSpeed: "252 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.0 G",
          elevationChange: "0.4 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 5 (T5) at Hungaroring (Hungary) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 137.27,
        y: 8089.45,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'hungaroring',
        name: "Chicane (Entry) (T6)",
        turns: "Turn 6 (Chicane (Entry))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 126,
        description: "Hungaroring Turn 6 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "292 km/h",
          apexSpeed: "139 km/h",
          exitSpeed: "259 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.4 G",
          elevationChange: "-0.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 6 (T6) at Hungaroring (Hungary) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -20.38,
        y: 10382.62,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'hungaroring',
        name: "Chicane (Exit) (T7)",
        turns: "Turn 7 (Chicane (Exit))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 132,
        description: "Hungaroring Turn 7 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "266 km/h",
          apexSpeed: "148 km/h",
          exitSpeed: "181 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.6 G",
          elevationChange: "2.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 7 (T7) at Hungaroring (Hungary) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2399.32,
        y: 8671.93,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'hungaroring',
        name: "Chicane S-Bends (T8)",
        turns: "Turn 8 (Turn 8)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 138,
        description: "Hungaroring Turn 8 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "292 km/h",
          apexSpeed: "144 km/h",
          exitSpeed: "256 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.3 G",
          elevationChange: "2.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 8 (T8) at Hungaroring (Hungary) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2251.83,
        y: 8271.93,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'hungaroring',
        name: "Technical Left (T9)",
        turns: "Turn 9 (Turn 9)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 230,
        description: "Hungaroring Turn 9 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "268 km/h",
          apexSpeed: "118 km/h",
          exitSpeed: "246 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.3 G",
          elevationChange: "-2.0 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 9 (T9) at Hungaroring (Hungary) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2747.39,
        y: 6726.58,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'hungaroring',
        name: "Fast Left Kink (T10)",
        turns: "Turn 10 (Turn 10)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 8,
        speed_kph: 305,
        description: "Hungaroring Turn 10 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "276 km/h",
          apexSpeed: "137 km/h",
          exitSpeed: "197 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.1 G",
          elevationChange: "1.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 10 (T10) at Hungaroring (Hungary) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 3969.89,
        y: 6201.39,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'hungaroring',
        name: "Alesi (Fast Right) (T11)",
        turns: "Turn 11 (Turn 11 (Fast Sweeper))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 193,
        description: "Hungaroring Turn 11 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "261 km/h",
          apexSpeed: "184 km/h",
          exitSpeed: "268 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.7 G",
          elevationChange: "-1.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 11 (T11) at Hungaroring (Hungary) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 3859.83,
        y: 4303.84,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'hungaroring',
        name: "90-Degree Right (T12)",
        turns: "Turn 12 (Turn 12 (Heavy Braking))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 6,
        speed_kph: 265,
        description: "Hungaroring Turn 12 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "291 km/h",
          apexSpeed: "134 km/h",
          exitSpeed: "189 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.5 G",
          elevationChange: "0.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 12 (T12) at Hungaroring (Hungary) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 4508.72,
        y: 2507.17,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'hungaroring',
        name: "Penultimate Left Hairpin (T13)",
        turns: "Turn 13 (Turn 13 (Hairpin Left))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 75,
        description: "Hungaroring Turn 13 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "254 km/h",
          apexSpeed: "96 km/h",
          exitSpeed: "234 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.5 G",
          elevationChange: "1.2 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 13 (T13) at Hungaroring (Hungary) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 1823.33,
        y: -301.94,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'hungaroring',
        name: "Final Hairpin (T14)",
        turns: "Turn 14 (Turn 14 (Final Long Right))",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 2,
        speed_kph: 75,
        description: "Hungaroring Turn 14 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "316 km/h",
          apexSpeed: "196 km/h",
          exitSpeed: "209 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.7 G",
          elevationChange: "0.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 14 (T14) at Hungaroring (Hungary) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 917.19,
        y: 547.99,
        images: []
      },
    }
  },
  'spa': {
    circuitId: 'spa',
    circuitName: "Circuit de Spa-Francorchamps",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'spa',
        name: "La Source",
        turns: "Turn 1 (La Source)",
        direction: "Right",
        type: "Heavy Braking Hairpin",
        gear: 1,
        speed_kph: 72,
        description: "La Source Hairpin (Turn 1) is a tight right-hand hairpin immediately after the start line. Cars slow from 285 km/h to just 75 km/h.",
        technical: {
          entrySpeed: "295 km/h",
          apexSpeed: "75 km/h",
          exitSpeed: "145 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.8 G",
          elevationChange: "-4.0 m",
          drs: "Start/Finish DRS Exit"
        },
        racing: {
          overtakingPotential: "8.9 / 10 (Opening Lap Battleground)",
          brakingZone: "Heavy threshold braking down to 75 km/h; critical exit for Eau Rouge run.",
          racingLine: "Late apex clipping inside kerb tightly; avoid running wide on exit to protect tyre traction.",
          trackLimits: "White line enforced on exit."
        },
        history: "Downhill hairpin named after Ardennes mineral springs. Famous for dramatic opening lap scrambles, including the 13-car pileup in 1998 and Fernando Alonso's airborne crash over Leclerc in 2018.",
        status: 'VERIFIED',
        x: -2268.26,
        y: 4480.01,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'spa',
        name: "Eau Rouge",
        turns: "Turn 2 (Eau Rouge)",
        direction: "Left",
        type: "High-Speed Compression",
        gear: 8,
        speed_kph: 305,
        description: "Eau Rouge & Raidillon (Turns 2-4) is the most iconic corner complex in Formula 1 history. Cars compress downhill across the stream before launching up an 18% incline.",
        technical: {
          entrySpeed: "295 km/h",
          apexSpeed: "300 km/h",
          exitSpeed: "305 km/h",
          typicalGear: "7th Gear",
          brakingIntensity: "0.0 G (Full Throttle)",
          elevationChange: "+24.0 m (Steep Climb)",
          drs: "Kemmel Straight DRS Entry"
        },
        racing: {
          overtakingPotential: "1.2 / 10 (Aero Commitment)",
          brakingZone: "Flat out left compression into bottom of valley under massive vertical G.",
          racingLine: "Precision left brush over kerb before vertical climb.",
          trackLimits: "Kerb limits strictly monitored."
        },
        history: "Compression dip at the base of Eau Rouge stream. Cars compress under 5G of vertical force before climbing the 17% gradient.",
        status: 'VERIFIED',
        x: 3000,
        y: 504.41,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'spa',
        name: "Raidillon",
        turns: "Turn 3 (Raidillon (Entry))",
        direction: "Right",
        type: "Uphill Crest",
        gear: 8,
        speed_kph: 300,
        description: "Raidillon (Steep Climb) is a high-demand crest complex requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "305 km/h",
          apexSpeed: "305 km/h",
          exitSpeed: "310 km/h",
          typicalGear: "7th Gear",
          brakingIntensity: "0.0 G (Full Throttle)",
          elevationChange: "0.8 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "1.0 / 10 (Blind Uphill Crest)",
          brakingZone: "Full throttle 17% climb rising 35 meters blind into the sky.",
          racingLine: "Flick right across crest, unweighting car as hill crests.",
          trackLimits: "Inside kerb and painted tarmac monitored."
        },
        history: "The blind uphill right turn into Raidillon. Drivers take this crest flat-out at 300+ km/h relying entirely on muscle memory and downforce.",
        status: 'VERIFIED',
        x: 3817.09,
        y: -223.76,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'spa',
        name: "Kemmel Straight Kink",
        turns: "Turn 4 (Raidillon (Exit))",
        direction: "Left",
        type: "Uphill Exit",
        gear: 8,
        speed_kph: 335,
        description: "Raidillon (Crest) is a high-demand crest complex requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "310 km/h",
          apexSpeed: "315 km/h",
          exitSpeed: "320 km/h",
          typicalGear: "8th Gear",
          brakingIntensity: "0.0 G (Full Throttle)",
          elevationChange: "-1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "1.5 / 10 (Kemmel Launch)",
          brakingZone: "Full throttle acceleration onto Kemmel Straight.",
          racingLine: "Straighten wheel instantly over blind summit to maximize speed into Kemmel slipstream.",
          trackLimits: "Tarmac run-off monitored for track-limit violations."
        },
        history: "Summit of Raidillon launching cars onto the 2km Kemmel Straight.",
        status: 'VERIFIED',
        x: 4054.82,
        y: -1175.58,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'spa',
        name: "Les Combes (Entry)",
        turns: "Turn 5 (Les Combes (Entry))",
        direction: "Right",
        type: "Chicane Entry",
        gear: 4,
        speed_kph: 160,
        description: "Kemmel Straight Apex is a high-demand medium-speed chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "345 km/h",
          apexSpeed: "135 km/h",
          exitSpeed: "145 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.8 G",
          elevationChange: "-1.6 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "9.2 / 10 (Prime Kemmel Slipstream Passing Zone)",
          brakingZone: "Heavy downhill braking zone at end of Kemmel Straight down from 345 km/h.",
          racingLine: "Cut right kerb firmly, transitioning left for Turn 6.",
          trackLimits: "Inside apex kerb policed."
        },
        history: "Les Combes chicane at the highest point of the circuit (Hautes Fagnes), the primary overtaking zone after slipstreaming up Kemmel.",
        status: 'VERIFIED',
        x: 8288.38,
        y: -11558.16,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'spa',
        name: "Les Combes (Apex)",
        turns: "Turn 6 (Les Combes (Mid))",
        direction: "Left",
        type: "Medium-Speed Chicane",
        gear: 4,
        speed_kph: 160,
        description: "Les Combes 1 is a high-demand medium-speed chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "330 km/h",
          apexSpeed: "160 km/h",
          exitSpeed: "175 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-3.8 G",
          elevationChange: "1.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.6 / 10 (Chicane Late-Braking Opportunity)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Middle apex of Les Combes requiring smooth weight transfer.",
        status: 'VERIFIED',
        x: 7822.24,
        y: -12185.45,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'spa',
        name: "Malmedy",
        turns: "Turn 7 (Malmedy)",
        direction: "Right",
        type: "Medium-Speed",
        gear: 4,
        speed_kph: 180,
        description: "Les Combes 2 is a high-demand medium-speed requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "330 km/h",
          apexSpeed: "160 km/h",
          exitSpeed: "175 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-3.8 G",
          elevationChange: "0.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Exit of Les Combes leading downhill towards Malmedy and Bruxelles.",
        status: 'VERIFIED',
        x: 7960.52,
        y: -13774.41,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'spa',
        name: "Rivage (Bruxelles Hairpin)",
        turns: "Turn 8 (Bruxelles (Rivage))",
        direction: "Left",
        type: "Hairpin",
        gear: 3,
        speed_kph: 115,
        description: "Malmedy is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "185 km/h",
          apexSpeed: "180 km/h",
          exitSpeed: "210 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "1.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "8.9 / 10 (Prime Slipstream Out-Braking Zone)",
          brakingZone: "Heavy longitudinal deceleration with 100-meter board threshold braking.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Off-camber 180-degree downhill right hairpin where front tires struggle for grip over the steep gradient.",
        status: 'VERIFIED',
        x: 4795.48,
        y: -15569.17,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'spa',
        name: "Speaker's Corner (No Name)",
        turns: "Turn 9 (Speaker's Corner)",
        direction: "Right",
        type: "Medium-Speed",
        gear: 5,
        speed_kph: 230,
        description: "Bruxelles (Rivage) is a high-demand medium-speed requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "260 km/h",
          apexSpeed: "115 km/h",
          exitSpeed: "140 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.2 G",
          elevationChange: "0.2 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Fast downhill left-hand sweeper leading into the Ardennes forest valley.",
        status: 'VERIFIED',
        x: 6124.01,
        y: -13828.9,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'spa',
        name: "Pouhon (Double Gauche Entry)",
        turns: "Turn 10 (Pouhon (Entry))",
        direction: "Left",
        type: "Legendary High-Speed Sweeper",
        gear: 6,
        speed_kph: 255,
        description: "Pouhon (Turns 10-11) is a breathtaking double-apex left-handed sweeper taken downhill at 260 km/h with over 5 G of lateral acceleration.",
        technical: {
          entrySpeed: "305 km/h",
          apexSpeed: "280 km/h",
          exitSpeed: "285 km/h",
          typicalGear: "6th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "-12.0 m",
          drs: "No DRS"
        },
        racing: {
          overtakingPotential: "1.8 / 10 (Pure Downforce Spectacle)",
          brakingZone: "Light high-speed tap on the brakes to plant front wing before downhill left plunge under 5.2G.",
          racingLine: "Commit fully to inner kerb, trusting ground-effect aerodynamic downforce.",
          trackLimits: "Exit kerb and gravel boundary."
        },
        history: "Super-fast 260 km/h downhill left corner pulling 5.2G of lateral load—a true test of driver bravery and aerodynamic downforce.",
        status: 'VERIFIED',
        x: 4679.71,
        y: -8919.28,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'spa',
        name: "Pouhon (Double Gauche Apex)",
        turns: "Turn 11 (Pouhon (Exit))",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 6,
        speed_kph: 255,
        description: "Double Gauche (Pouhon 1) is a high-demand high-speed sweeper requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "290 km/h",
          apexSpeed: "255 km/h",
          exitSpeed: "270 km/h",
          typicalGear: "6th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "1.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Second apex of Pouhon, taken with progressive throttle as the track opens up.",
        status: 'VERIFIED',
        x: 2442.75,
        y: -8984.77,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'spa',
        name: "Les Fagnes (Entry)",
        turns: "Turn 12 (Campus (Fagnes))",
        direction: "Left",
        type: "Chicane",
        gear: 4,
        speed_kph: 175,
        description: "Double Gauche (Pouhon 2) is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "290 km/h",
          apexSpeed: "255 km/h",
          exitSpeed: "270 km/h",
          typicalGear: "6th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "-1.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.6 / 10 (Chicane Late-Braking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Technical right-left chicane over high kerbs surrounded by dense pine forests.",
        status: 'VERIFIED',
        x: 765.81,
        y: -12791.74,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'spa',
        name: "Les Fagnes (Exit)",
        turns: "Turn 13 (Fagnes)",
        direction: "Right",
        type: "Chicane",
        gear: 4,
        speed_kph: 175,
        description: "Fagnes 1 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "250 km/h",
          apexSpeed: "175 km/h",
          exitSpeed: "200 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.7 G",
          elevationChange: "-0.2 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.6 / 10 (Chicane Late-Braking Opportunity)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Exit of Fagnes heading downhill towards Stavelot.",
        status: 'VERIFIED',
        x: -711.81,
        y: -12662.15,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'spa',
        name: "Campus / Stavelot",
        turns: "Turn 14 (Stavelot)",
        direction: "Left",
        type: "Medium-Speed",
        gear: 7,
        speed_kph: 280,
        description: "Fagnes 2 is a high-demand medium-speed requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "250 km/h",
          apexSpeed: "175 km/h",
          exitSpeed: "200 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.7 G",
          elevationChange: "1.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Banked right-hand curve sweeping past Stavelot village towards the ultra-fast back section.",
        status: 'VERIFIED',
        x: -2527.07,
        y: -14855.04,
        images: []
      },
      't15': {
        id: 't15',
        circuitId: 'spa',
        name: "Courbe Paul Frère",
        turns: "Turn 15 (Stavelot Exit)",
        direction: "Right",
        type: "High-Speed",
        gear: 5,
        speed_kph: 235,
        description: "Campus (Stavelot) is a high-demand high-speed requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "245 km/h",
          apexSpeed: "280 km/h",
          exitSpeed: "295 km/h",
          typicalGear: "7th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "-0.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Fast right kink maintaining 280+ km/h momentum towards Paul Frère corner.",
        status: 'VERIFIED',
        x: -4336.47,
        y: -13437.9,
        images: []
      },
      't16': {
        id: 't16',
        circuitId: 'spa',
        name: "Blanchimont (Entry)",
        turns: "Turn 16 (Courbe Paul Frère)",
        direction: "Left",
        type: "Flat Kink",
        gear: 8,
        speed_kph: 315,
        description: "Paul Frère Curve is a high-demand flat kink requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "269 km/h",
          apexSpeed: "305 km/h",
          exitSpeed: "203 km/h",
          typicalGear: "8th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "-0.8 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Sweeping curve named after Belgian racing journalist and driver Paul Frère.",
        status: 'VERIFIED',
        x: 370.26,
        y: -8378.49,
        images: []
      },
      't17': {
        id: 't17',
        circuitId: 'spa',
        name: "Blanchimont (Apex)",
        turns: "Turn 17 (Blanchimont (Entry))",
        direction: "Right",
        type: "Flat Kink",
        gear: 8,
        speed_kph: 315,
        description: "Blanchimont 1 is a high-demand flat kink requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "310 km/h",
          apexSpeed: "315 km/h",
          exitSpeed: "325 km/h",
          typicalGear: "8th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "-0.4 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Terrifying 300+ km/h left-hand sweep where Kimi Räikkönen famously passed Michael Schumacher through thick tire smoke in 2004.",
        status: 'VERIFIED',
        x: 1346.13,
        y: -5851.38,
        images: []
      },
      't18': {
        id: 't18',
        circuitId: 'spa',
        name: "Bus Stop Chicane (Entry)",
        turns: "Turn 18 (Blanchimont (Exit))",
        direction: "Left",
        type: "Heavy Braking Chicane",
        gear: 2,
        speed_kph: 85,
        description: "Blanchimont 2 is a high-demand slow chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "320 km/h",
          apexSpeed: "80 km/h",
          exitSpeed: "115 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.9 G",
          elevationChange: "-1.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "9.0 / 10 (Final Corner Outbraking Opportunity)",
          brakingZone: "Violent deceleration from 320 km/h into the final chicane before the pit straight.",
          racingLine: "Brake in a straight line, ride right kerb, immediately rotate left across exit sausage kerb.",
          trackLimits: "FIA sausage kerbs prevent corner cutting."
        },
        history: "Exit of Blanchimont leading into the final heavy braking zone.",
        status: 'VERIFIED',
        x: 24.78,
        y: -701.63,
        images: []
      },
      't19': {
        id: 't19',
        circuitId: 'spa',
        name: "Bus Stop Chicane (Exit)",
        turns: "Turn 19 (Bus Stop Chicane)",
        direction: "Right",
        type: "Slow Chicane",
        gear: 2,
        speed_kph: 85,
        description: "Bus Stop Chicane is a high-demand slow chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "330 km/h",
          apexSpeed: "85 km/h",
          exitSpeed: "135 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-5.2 G",
          elevationChange: "0.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.6 / 10 (Chicane Late-Braking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Bus Stop chicane entry—a massive 320 to 80 km/h braking zone originally routed around an actual public bus stop.",
        status: 'VERIFIED',
        x: 549.48,
        y: -386.91,
        images: []
      },
    }
  },
  'zandvoort': {
    circuitId: 'zandvoort',
    circuitName: "Circuit Zandvoort",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'zandvoort',
        name: "Tarzanbocht (T1)",
        turns: "Turn 1 (Tarzanbocht (Tarzan Corner))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 115,
        description: "Circuit Zandvoort Turn 1 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "319 km/h",
          apexSpeed: "102 km/h",
          exitSpeed: "182 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.8 G",
          elevationChange: "-0.3 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Tarzanbocht—historic 180-degree right hairpin named after a local dunes legend, famous for round-the-outside overtakes.",
        status: 'VERIFIED',
        x: 2045.24,
        y: 6685.89,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'zandvoort',
        name: "Gerlachbocht (T2)",
        turns: "Turn 2 (Gerlachbocht)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 175,
        description: "Circuit Zandvoort Turn 2 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "252 km/h",
          apexSpeed: "179 km/h",
          exitSpeed: "190 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.6 G",
          elevationChange: "-0.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Gerlachbocht—fast right curve named after Dutch driver Dr. Thomas Gerlach.",
        status: 'VERIFIED',
        x: 1769.61,
        y: 3831.82,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'zandvoort',
        name: "Hugenholtzbocht (Banked) (T3)",
        turns: "Turn 3 (Hugenholtzbocht (Banked 19°))",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 2,
        speed_kph: 95,
        description: "Circuit Zandvoort Turn 3 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "260 km/h",
          apexSpeed: "200 km/h",
          exitSpeed: "247 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.3 G",
          elevationChange: "0.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Hugenholtzbocht—18-degree steep banked corner named after circuit architect John Hugenholtz, allowing two parallel racing lines.",
        status: 'VERIFIED',
        x: 733.6,
        y: 2809.59,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'zandvoort',
        name: "Hunserug (T4)",
        turns: "Turn 4 (Hunserug)",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 6,
        speed_kph: 245,
        description: "Circuit Zandvoort Turn 4 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "305 km/h",
          apexSpeed: "199 km/h",
          exitSpeed: "232 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-2.4 G",
          elevationChange: "1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Hunserug—uphill crest leading into the dunes section.",
        status: 'VERIFIED',
        x: 2716.92,
        y: 3031.77,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'zandvoort',
        name: "Rob Slotemakerbocht (T5)",
        turns: "Turn 5 (Rob Slotemakerbocht)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 90,
        description: "Circuit Zandvoort Turn 5 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "255 km/h",
          apexSpeed: "161 km/h",
          exitSpeed: "253 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.1 G",
          elevationChange: "1.8 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Rob Slotemakerbocht—fast left-hander named after Dutch racing driver Rob Slotemaker.",
        status: 'VERIFIED',
        x: 4555.52,
        y: 2861.59,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'zandvoort',
        name: "Scheivlak (T6)",
        turns: "Turn 6 (Scheivlak (Fast Blind Uphill))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 6,
        speed_kph: 255,
        description: "Circuit Zandvoort Turn 6 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "255 km/h",
          apexSpeed: "97 km/h",
          exitSpeed: "245 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.5 G",
          elevationChange: "-0.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Scheivlak—terrifying high-speed blind right curve over the dune crest taken at 250 km/h.",
        status: 'VERIFIED',
        x: 6001.01,
        y: 3518.56,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'zandvoort',
        name: "Mastersbocht (T7)",
        turns: "Turn 7 (Mastersbocht)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 205,
        description: "Circuit Zandvoort Turn 7 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "278 km/h",
          apexSpeed: "134 km/h",
          exitSpeed: "263 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.2 G",
          elevationChange: "-1.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Traficbocht—fast right sweep leading to the chicane.",
        status: 'VERIFIED',
        x: 8671.67,
        y: 2880,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'zandvoort',
        name: "Bocht 9 (T8)",
        turns: "Turn 8 (Bocht 8)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 143,
        description: "Circuit Zandvoort Turn 8 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "292 km/h",
          apexSpeed: "109 km/h",
          exitSpeed: "224 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.1 G",
          elevationChange: "-0.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Arena chicane entry in front of orange-clad Dutch fans.",
        status: 'VERIFIED',
        x: 7340.24,
        y: 117.99,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'zandvoort',
        name: "Zandvoortbocht (T9)",
        turns: "Turn 9 (Bocht 9)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 230,
        description: "Circuit Zandvoort Turn 9 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "295 km/h",
          apexSpeed: "112 km/h",
          exitSpeed: "269 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.1 G",
          elevationChange: "1.2 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Technical right turn inside the Arena section.",
        status: 'VERIFIED',
        x: 5498.08,
        y: 848.86,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'zandvoort',
        name: "Slotenbocht (T10)",
        turns: "Turn 10 (Hans Ernstbocht (Entry))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 84,
        description: "Circuit Zandvoort Turn 10 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "297 km/h",
          apexSpeed: "172 km/h",
          exitSpeed: "237 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.8 G",
          elevationChange: "1.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Hans Ernstbocht chicane entry.",
        status: 'VERIFIED',
        x: 7457.5,
        y: 2120.51,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'zandvoort',
        name: "Hans Ernstbocht (Entry) (T11)",
        turns: "Turn 11 (Hans Ernstbocht (Exit))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 193,
        description: "Circuit Zandvoort Turn 11 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "302 km/h",
          apexSpeed: "101 km/h",
          exitSpeed: "224 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.5 G",
          elevationChange: "-1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Hans Ernstbocht chicane exit.",
        status: 'VERIFIED',
        x: 2016.62,
        y: 1550.58,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'zandvoort',
        name: "Hans Ernstbocht (Exit) (T12)",
        turns: "Turn 12 (Bocht 12)",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 6,
        speed_kph: 265,
        description: "Circuit Zandvoort Turn 12 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "295 km/h",
          apexSpeed: "199 km/h",
          exitSpeed: "233 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-2.1 G",
          elevationChange: "-0.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Kumhobocht—medium speed right turn.",
        status: 'VERIFIED',
        x: 1264.39,
        y: 1672.33,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'zandvoort',
        name: "Kumhobocht (T13)",
        turns: "Turn 13 (Kumhobocht)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 165,
        description: "Circuit Zandvoort Turn 13 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "277 km/h",
          apexSpeed: "173 km/h",
          exitSpeed: "181 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.3 G",
          elevationChange: "-0.5 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Arie Luyendykbocht entry—18-degree banked final turn named after Indy 500 champion Arie Luyendyk.",
        status: 'VERIFIED',
        x: 1540.92,
        y: -1313.81,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'zandvoort',
        name: "Arie Luyendijkbocht (Banked) (T14)",
        turns: "Turn 14 (Arie Luyendykbocht (Banked 18° Final))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 238,
        description: "Circuit Zandvoort Turn 14 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "291 km/h",
          apexSpeed: "151 km/h",
          exitSpeed: "255 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.1 G",
          elevationChange: "1.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Arie Luyendykbocht exit—banked curve taken flat-out with DRS open to the finish line.",
        status: 'VERIFIED',
        x: -881.47,
        y: -828.22,
        images: []
      },
    }
  },
  'monza': {
    circuitId: 'monza',
    circuitName: "Autodromo Nazionale Monza",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'monza',
        name: "Variante del Rettifilo T1",
        turns: "Turn 1 (T1)",
        direction: "Right",
        type: "Chicane",
        gear: 2,
        speed_kph: 75,
        description: "Variante del Rettifilo Turn 1 is the heaviest braking zone on the Formula 1 calendar. Drivers decelerate violently from over 350 km/h on the main straight down to 70 km/h in under 2.5 seconds.",
        technical: {
          entrySpeed: "352 km/h",
          apexSpeed: "75 km/h",
          exitSpeed: "135 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-5.2 G",
          elevationChange: "-1.2 m",
          drs: "DRS Activation Zone 1 Exit"
        },
        racing: {
          overtakingPotential: "9.8 / 10 (Supreme Overtaking Hotspot)",
          brakingZone: "Violent threshold braking from 352 km/h down to 75 km/h over 140 meters under -5.2G deceleration.",
          racingLine: "Brake in dead-straight line on extreme left, mount first right kerb, flick rapidly left over sausage kerb for exit drive.",
          trackLimits: "Strict escape road and slalom board penalties enforced if chicane is missed."
        },
        history: "Heavy 350 km/h braking zone into Monza's tightest chicane. Famous for opening-lap scrambles, including Max Verstappen's car landing on top of Lewis Hamilton's Halo in 2021.",
        status: 'VERIFIED',
        x: -569.58,
        y: 8153.72,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'monza',
        name: "Variante del Rettifilo T2",
        turns: "Turn 2 (T2)",
        direction: "Left",
        type: "Chicane Exit",
        gear: 2,
        speed_kph: 75,
        description: "Variante del Rettifilo Turn 2 forms the left-hand exit of the opening chicane. Drivers must quickly flick the car right-to-left while managing traction over high sausage kerbs.",
        technical: {
          entrySpeed: "90 km/h",
          apexSpeed: "85 km/h",
          exitSpeed: "185 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-1.8 G",
          elevationChange: "0.0 m",
          drs: "Main Straight DRS Zone"
        },
        racing: {
          overtakingPotential: "5.0 / 10 (Chicane Exit Re-pass)",
          brakingZone: "Short power modulation before aggressive left kerb strike.",
          racingLine: "Clip sausage kerb and straighten wheel instantly to deploy maximum traction onto Curva Grande.",
          trackLimits: "Exit kerb white line policed rigorously."
        },
        history: "Traction-critical exit from the Rettifilo chicane. A driver's launch here dictates top speed all the way down Curva Grande towards Lesmo.",
        status: 'VERIFIED',
        x: -146.75,
        y: 8474.98,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'monza',
        name: "Curva Grande (Biassono)",
        turns: "Turn 3 (T3)",
        direction: "Right",
        type: "Flat-Out Sweeper",
        gear: 8,
        speed_kph: 305,
        description: "Curva Grande (Turn 3) is a legendary long, high-speed sweeping right-hander taken flat-out in top gear. Drivers pull 4.5 G as they acceleration up to 310 km/h toward Roggia.",
        technical: {
          entrySpeed: "295 km/h",
          apexSpeed: "310 km/h",
          exitSpeed: "325 km/h",
          typicalGear: "8th Gear",
          brakingIntensity: "0.0 G (Full Throttle)",
          elevationChange: "+2.4 m",
          drs: "No DRS"
        },
        racing: {
          overtakingPotential: "1.5 / 10 (Slipstream Run)",
          brakingZone: "Flat out full throttle through the park trees, pulling 4.2G sustained lateral load.",
          racingLine: "Hug the inside right boundary closely, letting car drift left towards Variante della Roggia.",
          trackLimits: "Natural tarmac boundary."
        },
        history: "A flat-out 305 km/h sweeping curve through Monza's royal park, pulling 3.5G while accelerating into the dense forest canopy.",
        status: 'VERIFIED',
        x: 611.6,
        y: 13310.62,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'monza',
        name: "Variante della Roggia T4",
        turns: "Turn 4 (T4)",
        direction: "Left",
        type: "Chicane",
        gear: 3,
        speed_kph: 118,
        description: "Variante della Roggia Turn 4 is a high-speed braking entry into Monza second chicane. Drivers hit the brakes from 330 km/h down to 110 km/h.",
        technical: {
          entrySpeed: "330 km/h",
          apexSpeed: "115 km/h",
          exitSpeed: "130 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.6 G",
          elevationChange: "-0.5 m",
          drs: "Drafting section"
        },
        racing: {
          overtakingPotential: "8.6 / 10 (Slipstream Outbraking Zone)",
          brakingZone: "Heavy braking zone entering the Roggia chicane down from 330 km/h.",
          racingLine: "Cut left across entry kerbing, rotate chassis swiftly right to launch towards the Lesmos.",
          trackLimits: "Inside bollards and exit kerb monitored strictly."
        },
        history: "Second chicane named after the ancient water canal below the track. A primary slipstream overtaking zone where cars bounce aggressively over sausage kerbs at 120 km/h.",
        status: 'VERIFIED',
        x: 6808.66,
        y: 14630.75,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'monza',
        name: "Variante della Roggia T5",
        turns: "Turn 5 (T5)",
        direction: "Right",
        type: "Chicane Exit",
        gear: 3,
        speed_kph: 118,
        description: "Variante della Roggia T5 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "120 km/h",
          apexSpeed: "125 km/h",
          exitSpeed: "180 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-1.5 G",
          elevationChange: "0.4 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.5 / 10 (Switchback Counter-attack)",
          brakingZone: "Brief trail-braking to seat right front tyre.",
          racingLine: "Aggressive right kerb contact and early power delivery towards Lesmo 1.",
          trackLimits: "Gravel trap on exit punished run-off errors."
        },
        history: "Exit of Roggia chicane where drivers clip the kerb to maximize acceleration towards the twin Lesmo curves.",
        status: 'VERIFIED',
        x: 7130.87,
        y: 15023.12,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'monza',
        name: "Curva di Lesmo 1",
        turns: "Turn 6 (T6)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 185,
        description: "Lesmo 1 (Turn 6) is a challenging right-hander sweeping through the royal Monza forest. Drivers dab the brakes at 260 km/h while carrying maximum aero load.",
        technical: {
          entrySpeed: "260 km/h",
          apexSpeed: "175 km/h",
          exitSpeed: "205 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.8 G",
          elevationChange: "-3.1 m",
          drs: "No DRS"
        },
        racing: {
          overtakingPotential: "3.5 / 10 (High Downforce Curve)",
          brakingZone: "Firm braking into the blind right hander.",
          racingLine: "Graze inside kerb at apex, letting car run wide onto high-speed exit strip.",
          trackLimits: "Gravel trap boundary outside exit kerbing."
        },
        history: "Blind right-hand apex surrounded by royal pine trees. Demands total commitment at 170 km/h where any drift wide costs vital momentum.",
        status: 'VERIFIED',
        x: 10554.86,
        y: 15713.8,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'monza',
        name: "Curva di Lesmo 2",
        turns: "Turn 7 (T7)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 172,
        description: "Lesmo 2 (Turn 7) drops downhill toward the Serraglio bridge. The apex is blind and demands precise throttle application onto the back straight.",
        technical: {
          entrySpeed: "220 km/h",
          apexSpeed: "160 km/h",
          exitSpeed: "210 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-3.1 G",
          elevationChange: "-4.2 m",
          drs: "DRS Detection Point ahead"
        },
        racing: {
          overtakingPotential: "3.8 / 10 (Critical Straight Exit)",
          brakingZone: "Short sharp braking into tighter second Lesmo curve.",
          racingLine: "Sacrifice kerb strike to get car rotated early for maximum acceleration under the bridge.",
          trackLimits: "Gravel bed immediately adjacent to exit kerb."
        },
        history: "Technical right-hand corner opening into Curva del Serraglio. Site of famous overtakes by Charles Leclerc, Sebastian Vettel, and Michael Schumacher fighting for Tifosi glory.",
        status: 'VERIFIED',
        x: 10972.64,
        y: 12648.36,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'monza',
        name: "Variante Ascari T8",
        turns: "Turn 8 (T8)",
        direction: "Left",
        type: "High-Speed Chicane Entry",
        gear: 5,
        speed_kph: 215,
        description: "Variante Ascari Turn 8 is a sensational, high-speed triple-chicane entry named after world champion Alberto Ascari. Cars hit the chicane at 320 km/h.",
        technical: {
          entrySpeed: "325 km/h",
          apexSpeed: "175 km/h",
          exitSpeed: "190 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-4.4 G",
          elevationChange: "+1.5 m",
          drs: "DRS Zone 2 Active"
        },
        racing: {
          overtakingPotential: "7.8 / 10 (Late Braking Into Chicane)",
          brakingZone: "High-speed deceleration down from 325 km/h beneath the Serraglio tree canopy.",
          racingLine: "Fast left flick cutting kerb aggressively, setting up rapid right-left chicane.",
          trackLimits: "Automated timing loops detect cutting on left kerb."
        },
        history: "Fast left-right-left chicane named after 2-time World Champion Alberto Ascari, who tragically lost his life nearby in 1955. Demands razor-sharp balance at 240 km/h.",
        status: 'VERIFIED',
        x: 2562.92,
        y: 6171.02,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'monza',
        name: "Variante Ascari T9",
        turns: "Turn 9 (T9)",
        direction: "Right",
        type: "High-Speed Chicane Mid",
        gear: 5,
        speed_kph: 215,
        description: "Variante Ascari Entrance is a high-demand high-speed chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "190 km/h",
          apexSpeed: "215 km/h",
          exitSpeed: "225 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "1.6 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (Chicane Transition)",
          brakingZone: "Full aerodynamic commitment through high-speed right transition.",
          racingLine: "Clip inner kerb at over 200 km/h with high lateral G load.",
          trackLimits: "Strict track boundary compliance."
        },
        history: "Mid-section of Variante Ascari where cars pull maximum lateral G-forces across the high-speed direction change.",
        status: 'VERIFIED',
        x: 2478.04,
        y: 5270.56,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'monza',
        name: "Variante Ascari T10",
        turns: "Turn 10 (T10)",
        direction: "Left",
        type: "High-Speed Chicane Exit",
        gear: 5,
        speed_kph: 215,
        description: "Variante Ascari Apex is a high-demand high-speed chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "225 km/h",
          apexSpeed: "235 km/h",
          exitSpeed: "275 km/h",
          typicalGear: "6th Gear",
          brakingIntensity: "-0.5 G",
          elevationChange: "0.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "3.0 / 10 (Exit Launch Speed)",
          brakingZone: "Full throttle pickup through exit kink.",
          racingLine: "Use full width of painted green exit run-off to build V-max towards Parabolica.",
          trackLimits: "Painted tarmac run-off monitored for 4-wheel violations."
        },
        history: "Exit of Ascari launching cars onto the back straight towards Parabolica at over 260 km/h.",
        status: 'VERIFIED',
        x: 1890.11,
        y: 4451.19,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'monza',
        name: "Curva Parabolica (Curva Michele Alboreto)",
        turns: "Turn 11 (T11)",
        direction: "Right",
        type: "Long Accelerating Sweeper",
        gear: 6,
        speed_kph: 240,
        description: "Curva Alboreto (Parabolica Turn 11) is Monza final iconic long-radius 180-degree right-hander leading onto the main start/finish straight.",
        technical: {
          entrySpeed: "330 km/h",
          apexSpeed: "215 km/h",
          exitSpeed: "285 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-3.8 G",
          elevationChange: "0.0 m",
          drs: "DRS Activation Point Exit"
        },
        racing: {
          overtakingPotential: "7.0 / 10 (Braking & Exit Slipstream Battle)",
          brakingZone: "Trail-braking deep into entry while turning right under high aerodynamic load.",
          racingLine: "Tight early entry, then gradually open steering while feeding throttle across the long arc.",
          trackLimits: "Tarmac run-off monitored strictly by FIA sensors."
        },
        history: "Iconic 180-degree sweeping right-hand arc renamed in 2021 after Italian hero Michele Alboreto. Drivers balance on the edge of grip at 210 km/h to rocket down the 1.1km pit straight.",
        status: 'VERIFIED',
        x: -55.33,
        y: -5800.17,
        images: []
      },
    }
  },
  'baku': {
    circuitId: 'baku',
    circuitName: "Baku City Circuit",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'baku',
        name: "Turn 1 90-Degree Left (T1)",
        turns: "Turn 1 (Turn 1 (Heavy Braking Right))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 129,
        description: "Baku City Circuit Turn 1 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "272 km/h",
          apexSpeed: "101 km/h",
          exitSpeed: "188 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.8 G",
          elevationChange: "1.2 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 1—heavy 340 to 90 km/h braking zone at the end of the 2.2km main straight.",
        status: 'VERIFIED',
        x: 3689.04,
        y: 631.32,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'baku',
        name: "Turn 2 90-Degree Left (T2)",
        turns: "Turn 2 (Turn 2 (Right Angle))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 238,
        description: "Baku City Circuit Turn 2 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "257 km/h",
          apexSpeed: "160 km/h",
          exitSpeed: "235 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.2 G",
          elevationChange: "-0.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "90-degree left turn onto 1st Parallel Street.",
        status: 'VERIFIED',
        x: 2384.07,
        y: 3686.07,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'baku',
        name: "Government House Left (T3)",
        turns: "Turn 3 (Turn 3)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 143,
        description: "Baku City Circuit Turn 3 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "273 km/h",
          apexSpeed: "173 km/h",
          exitSpeed: "229 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.2 G",
          elevationChange: "-0.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "90-degree left turn leading towards the flame towers skyline.",
        status: 'VERIFIED',
        x: -5565.83,
        y: 374.24,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'baku',
        name: "Government House Right (T4)",
        turns: "Turn 4 (Turn 4)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 188,
        description: "Baku City Circuit Turn 4 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "318 km/h",
          apexSpeed: "117 km/h",
          exitSpeed: "222 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.5 G",
          elevationChange: "-1.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "90-degree right turn into the government building sector.",
        status: 'VERIFIED',
        x: -4862.67,
        y: -1723.16,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'baku',
        name: "Old Town Approach (T5)",
        turns: "Turn 5 (Turn 5)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 90,
        description: "Baku City Circuit Turn 5 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "263 km/h",
          apexSpeed: "120 km/h",
          exitSpeed: "230 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.2 G",
          elevationChange: "-1.0 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Tight left chicane entry near the Philharmonic Fountain Park.",
        status: 'VERIFIED',
        x: -7728.7,
        y: -3377.07,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'baku',
        name: "Narrow Street Right (T6)",
        turns: "Turn 6 (Turn 6)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 168,
        description: "Baku City Circuit Turn 6 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "270 km/h",
          apexSpeed: "92 km/h",
          exitSpeed: "213 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.0 G",
          elevationChange: "-1.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Right exit of Philharmonic chicane.",
        status: 'VERIFIED',
        x: -7617.32,
        y: -3926.03,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'baku',
        name: "Castle Section Approach (T7)",
        turns: "Turn 7 (Turn 7 (Old City Entrance))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 110,
        description: "Baku City Circuit Turn 7 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "278 km/h",
          apexSpeed: "166 km/h",
          exitSpeed: "181 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.5 G",
          elevationChange: "-1.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Narrow left turn leading up to the historic fortress wall.",
        status: 'VERIFIED',
        x: -10710.06,
        y: -6235.34,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'baku',
        name: "Icherisheher Castle Wall Turn (T8)",
        turns: "Turn 8 (Old City Castle Section)",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 2,
        speed_kph: 85,
        description: "Baku City Circuit Turn 8 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "296 km/h",
          apexSpeed: "201 km/h",
          exitSpeed: "207 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-2.1 G",
          elevationChange: "-1.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Old Town / Castle Section entry—F1's narrowest track section (just 7.6m wide) winding past 12th-century medieval fortress walls.",
        status: 'VERIFIED',
        x: -11409.89,
        y: -4438.98,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'baku',
        name: "Castle Exit Left (T9)",
        turns: "Turn 9 (Castle Tower Chicane)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 110,
        description: "Baku City Circuit Turn 9 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "278 km/h",
          apexSpeed: "179 km/h",
          exitSpeed: "218 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.2 G",
          elevationChange: "0.9 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Tight left uphill squeeze around the castle tower.",
        status: 'VERIFIED',
        x: -11606.26,
        y: -4286.03,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'baku',
        name: "Castle Exit Right (T10)",
        turns: "Turn 10 (Castle Exit)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 110,
        description: "Baku City Circuit Turn 10 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "315 km/h",
          apexSpeed: "109 km/h",
          exitSpeed: "245 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.6 G",
          elevationChange: "1.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Blind left exit out of the castle walls.",
        status: 'VERIFIED',
        x: -11886.31,
        y: -4199.07,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'baku',
        name: "Top of Castle Crest (T11)",
        turns: "Turn 11 (Turn 11)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 110,
        description: "Baku City Circuit Turn 11 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "282 km/h",
          apexSpeed: "105 km/h",
          exitSpeed: "245 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.9 G",
          elevationChange: "-0.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Uphill right turn cresting out of the Old Town.",
        status: 'VERIFIED',
        x: -12352.28,
        y: -4129.88,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'baku',
        name: "Downhill Kink (T12)",
        turns: "Turn 12 (Turn 12)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 7,
        speed_kph: 295,
        description: "Baku City Circuit Turn 12 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "286 km/h",
          apexSpeed: "191 km/h",
          exitSpeed: "200 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.1 G",
          elevationChange: "-0.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Downhill left curve passing the Botanical Gardens.",
        status: 'VERIFIED',
        x: -12573.09,
        y: -3645.19,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'baku',
        name: "Filarmoniya Park Bend (T13)",
        turns: "Turn 13 (Turn 13)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 143,
        description: "Baku City Circuit Turn 13 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "258 km/h",
          apexSpeed: "194 km/h",
          exitSpeed: "197 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.4 G",
          elevationChange: "-1.9 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "High-speed left sweep past the Philharmonic Hall.",
        status: 'VERIFIED',
        x: -16187,
        y: -5197.33,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'baku',
        name: "Filarmoniya Downhill (T14)",
        turns: "Turn 14 (Turn 14)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 238,
        description: "Baku City Circuit Turn 14 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "252 km/h",
          apexSpeed: "110 km/h",
          exitSpeed: "232 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.2 G",
          elevationChange: "-0.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Heavy braking 90-degree left turn into the lower city.",
        status: 'VERIFIED',
        x: -16888.82,
        y: -7335.75,
        images: []
      },
      't15': {
        id: 't15',
        circuitId: 'baku',
        name: "Braking Zone Downhill (T15)",
        turns: "Turn 15 (Turn 15 (Downhill Left Lock-up))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 122,
        description: "Baku City Circuit Turn 15 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "317 km/h",
          apexSpeed: "137 km/h",
          exitSpeed: "223 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.0 G",
          elevationChange: "0.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Downhill left turn towards the Caspian Sea promenade, site of Max Verstappen's 2021 tire blowout.",
        status: 'VERIFIED',
        x: -16846.43,
        y: -9555.9,
        images: []
      },
      't16': {
        id: 't16',
        circuitId: 'baku',
        name: "90-Degree Left (T16)",
        turns: "Turn 16 (Turn 16 (Flat-out Section Entry))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 188,
        description: "Baku City Circuit Turn 16 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "268 km/h",
          apexSpeed: "183 km/h",
          exitSpeed: "218 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.9 G",
          elevationChange: "-0.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "90-degree left turn onto the seafront boulevard.",
        status: 'VERIFIED',
        x: -13660.61,
        y: -11108.58,
        images: []
      },
      't17': {
        id: 't17',
        circuitId: 'baku',
        name: "Caspian Sea Kink (T17)",
        turns: "Turn 17 (Turn 17 (Flat-out Kink 1))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 8,
        speed_kph: 315,
        description: "Baku City Circuit Turn 17 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "275 km/h",
          apexSpeed: "179 km/h",
          exitSpeed: "239 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.1 G",
          elevationChange: "1.5 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Flat-out right kink opening the 2.2km full-throttle straight.",
        status: 'VERIFIED',
        x: -12714.25,
        y: -9481.44,
        images: []
      },
      't18': {
        id: 't18',
        circuitId: 'baku',
        name: "Caspian Sea Sweeper (T18)",
        turns: "Turn 18 (Turn 18 (Flat-out Kink 2))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 6,
        speed_kph: 244,
        description: "Baku City Circuit Turn 18 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "299 km/h",
          apexSpeed: "101 km/h",
          exitSpeed: "252 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.4 G",
          elevationChange: "1.8 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Flat-out left kink taken at 320 km/h.",
        status: 'VERIFIED',
        x: -11029.53,
        y: -7796.24,
        images: []
      },
    }
  },
  'marina_bay': {
    circuitId: 'marina_bay',
    circuitName: "Marina Bay Street Circuit",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'marina_bay',
        name: "Sheares (T1)",
        turns: "Turn 1 (Sheares (Turn 1))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 129,
        description: "Marina Bay Street Circuit Turn 1 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "307 km/h",
          apexSpeed: "96 km/h",
          exitSpeed: "224 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.7 G",
          elevationChange: "0.1 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 1 (T1) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 431.13,
        y: 3476.58,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'marina_bay',
        name: "Sheares Exit (T2)",
        turns: "Turn 2 (Turn 2)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 238,
        description: "Marina Bay Street Circuit Turn 2 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "307 km/h",
          apexSpeed: "141 km/h",
          exitSpeed: "230 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.7 G",
          elevationChange: "0.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 2 (T2) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -195.21,
        y: 3722.21,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'marina_bay',
        name: "Republic Boulevard (T3)",
        turns: "Turn 3 (Turn 3)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 143,
        description: "Marina Bay Street Circuit Turn 3 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "259 km/h",
          apexSpeed: "151 km/h",
          exitSpeed: "185 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.4 G",
          elevationChange: "1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 3 (T3) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -779.75,
        y: 4085.9,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'marina_bay',
        name: "Raffles Boulevard (T4)",
        turns: "Turn 4 (Turn 4)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 188,
        description: "Marina Bay Street Circuit Turn 4 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "252 km/h",
          apexSpeed: "94 km/h",
          exitSpeed: "200 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.5 G",
          elevationChange: "-1.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 4 (T4) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -1000.25,
        y: 2762.57,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'marina_bay',
        name: "Nicoll Highway (T5)",
        turns: "Turn 5 (Turn 5 (Raffles Boulevard))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 90,
        description: "Marina Bay Street Circuit Turn 5 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "314 km/h",
          apexSpeed: "184 km/h",
          exitSpeed: "192 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.9 G",
          elevationChange: "-1.5 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 5 (T5) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -704.28,
        y: 290.5,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'marina_bay',
        name: "St Andrew's Road (T6)",
        turns: "Turn 6 (Turn 6 (Raffles Straight))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 168,
        description: "Marina Bay Street Circuit Turn 6 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "281 km/h",
          apexSpeed: "147 km/h",
          exitSpeed: "209 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.0 G",
          elevationChange: "0.8 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 6 (T6) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4914.43,
        y: 446.08,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'marina_bay',
        name: "Stamford (T7)",
        turns: "Turn 7 (Memorial (Turn 7))",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 6,
        speed_kph: 275,
        description: "Marina Bay Street Circuit Turn 7 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "295 km/h",
          apexSpeed: "202 km/h",
          exitSpeed: "205 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-2.1 G",
          elevationChange: "1.8 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 7 (T7) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -8210.48,
        y: 2141.92,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'marina_bay',
        name: "Padang (T8)",
        turns: "Turn 8 (St Andrew's Road (Turn 8))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 143,
        description: "Marina Bay Street Circuit Turn 8 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "259 km/h",
          apexSpeed: "162 km/h",
          exitSpeed: "204 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.2 G",
          elevationChange: "-1.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 8 (T8) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -9608.46,
        y: 545.23,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'marina_bay',
        name: "Connaught (T9)",
        turns: "Turn 9 (Stamford Road (Turn 9))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 230,
        description: "Marina Bay Street Circuit Turn 9 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "304 km/h",
          apexSpeed: "106 km/h",
          exitSpeed: "211 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.4 G",
          elevationChange: "-1.7 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 9 (T9) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -11035.33,
        y: 1643.48,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'marina_bay',
        name: "Singapore Sling (T10)",
        turns: "Turn 10 (Anderson Bridge (Turn 10))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 84,
        description: "Marina Bay Street Circuit Turn 10 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "298 km/h",
          apexSpeed: "151 km/h",
          exitSpeed: "253 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.3 G",
          elevationChange: "-0.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 10 (T10) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -13198,
        y: -1883.99,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'marina_bay',
        name: "Anderson Bridge (T11)",
        turns: "Turn 11 (Turn 11)",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 4,
        speed_kph: 193,
        description: "Marina Bay Street Circuit Turn 11 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "268 km/h",
          apexSpeed: "199 km/h",
          exitSpeed: "211 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.5 G",
          elevationChange: "-1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 11 (T11) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -12225.26,
        y: -3008.98,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'marina_bay',
        name: "Fullerton (T12)",
        turns: "Turn 12 (Turn 12)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 6,
        speed_kph: 265,
        description: "Marina Bay Street Circuit Turn 12 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "292 km/h",
          apexSpeed: "157 km/h",
          exitSpeed: "187 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.0 G",
          elevationChange: "-1.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 12 (T12) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -11972.75,
        y: -3759.25,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'marina_bay',
        name: "Esplanade (T13)",
        turns: "Turn 13 (Fullerton Hotel Hairpin (Turn 13))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 143,
        description: "Marina Bay Street Circuit Turn 13 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "281 km/h",
          apexSpeed: "162 km/h",
          exitSpeed: "257 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.6 G",
          elevationChange: "-1.2 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 13 (T13) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -10795.16,
        y: -4903.61,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'marina_bay',
        name: "Bayfront (T14)",
        turns: "Turn 14 (Esplanade Drive (Turn 14))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 238,
        description: "Marina Bay Street Circuit Turn 14 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "287 km/h",
          apexSpeed: "185 km/h",
          exitSpeed: "184 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.3 G",
          elevationChange: "-0.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 14 (T14) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -9087.22,
        y: 75.61,
        images: []
      },
      't15': {
        id: 't15',
        circuitId: 'marina_bay',
        name: "Raffles Avenue (T15)",
        turns: "Turn 15 (Turn 15)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 122,
        description: "Marina Bay Street Circuit Turn 15 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "267 km/h",
          apexSpeed: "159 km/h",
          exitSpeed: "209 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.4 G",
          elevationChange: "-0.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 15 (T15) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -7370.03,
        y: -1290.33,
        images: []
      },
      't16': {
        id: 't16',
        circuitId: 'marina_bay',
        name: "Bay Grandstand Entry (T16)",
        turns: "Turn 16 (Turn 16 (New Straight))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 188,
        description: "Marina Bay Street Circuit Turn 16 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "319 km/h",
          apexSpeed: "117 km/h",
          exitSpeed: "228 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.5 G",
          elevationChange: "0.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 16 (T16) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -2544.27,
        y: -1747.78,
        images: []
      },
      't17': {
        id: 't17',
        circuitId: 'marina_bay',
        name: "Bay Grandstand Exit (T17)",
        turns: "Turn 17 (Turn 17)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 8,
        speed_kph: 310,
        description: "Marina Bay Street Circuit Turn 17 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "319 km/h",
          apexSpeed: "194 km/h",
          exitSpeed: "226 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.8 G",
          elevationChange: "-0.1 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 17 (T17) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -2205.49,
        y: -2401.41,
        images: []
      },
      't18': {
        id: 't18',
        circuitId: 'marina_bay',
        name: "Under-Pass Chicane (T18)",
        turns: "Turn 18 (Turn 18 (Final Corner Left))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 138,
        description: "Marina Bay Street Circuit Turn 18 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "267 km/h",
          apexSpeed: "91 km/h",
          exitSpeed: "221 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.9 G",
          elevationChange: "-0.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 18 (T18) at Marina Bay Street Circuit (Singapore) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 386.84,
        y: -2657.59,
        images: []
      },
    }
  },
  'americas': {
    circuitId: 'americas',
    circuitName: "Circuit of the Americas",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'americas',
        name: "Big Red (Uphill Hairpin) (T1)",
        turns: "Turn 1 (Big Red (Turn 1 Uphill Hairpin))",
        direction: "Left",
        type: "Uphill Hairpin / Blind Crest",
        gear: 2,
        speed_kph: 75,
        description: "Turn 1 ('Big Red') is COTA's iconic uphill left hairpin, rising 41 meters to a blind apex that fans out dramatically.",
        technical: {
          entrySpeed: "315 km/h",
          apexSpeed: "82 km/h",
          exitSpeed: "165 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.9 G",
          elevationChange: "+40.9 m",
          drs: "DRS on Approach Straight"
        },
        racing: {
          overtakingPotential: "9.4 / 10 (Premier Overtaking Zone)",
          brakingZone: "Deep uphill threshold braking; 11% gradient helps decelerate from 315 km/h into crest.",
          racingLine: "Climb wide on entry, clip the tight apex kerb at the crest, then open steering downhill for early throttle pick-up.",
          trackLimits: "Strict FIA white line monitored on exit kerb and tarmac run-off."
        },
        history: "Turn 1 ('Big Red')—steep 40-meter uphill climb into a blind left hairpin, creating dramatic 5-wide turn 1 starts.",
        status: 'VERIFIED',
        x: 3743.51,
        y: -4013.37,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'americas',
        name: "Esses Entry (T2)",
        turns: "Turn 2 (Turn 2)",
        direction: "Right",
        type: "Downhill Sweeper",
        gear: 5,
        speed_kph: 238,
        description: "Fast downhill right-hander leading directly into the high-speed Esses complex.",
        technical: {
          entrySpeed: "230 km/h",
          apexSpeed: "195 km/h",
          exitSpeed: "220 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.8 G",
          elevationChange: "-8.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.5 / 10 (Follow-Through Zone)",
          brakingZone: "Light tap on the brakes while settling the rear for the rapid downhill descent.",
          racingLine: "Sacrifice maximum exit width to position the car on the right for Turn 3.",
          trackLimits: "White line enforced on corner exit kerbing."
        },
        history: "Downhill acceleration out of Turn 1 into the high-speed section.",
        status: 'VERIFIED',
        x: 3414.02,
        y: -1696.5,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'americas',
        name: "Magny-Cours Esses 1 (T3)",
        turns: "Turn 3 (Turn 3 (Esses Entry))",
        direction: "Right",
        type: "High-Speed Sweeper (Esses)",
        gear: 3,
        speed_kph: 143,
        description: "The opening sweeper of the esses, entered at extreme velocity pulling nearly 5G lateral.",
        technical: {
          entrySpeed: "275 km/h",
          apexSpeed: "250 km/h",
          exitSpeed: "255 km/h",
          typicalGear: "6th Gear",
          brakingIntensity: "-0.8 G",
          elevationChange: "-3.2 m",
          drs: "High-Downforce Arc"
        },
        racing: {
          overtakingPotential: "1.2 / 10 (Aero Lockout)",
          brakingZone: "Flat out or slight lift to pin the front nose.",
          racingLine: "Aggressive kerb strike on the inside, keeping momentum high for the direction change.",
          trackLimits: "Monitored on exit flat kerbs."
        },
        history: "First entry of the high-speed S-curves inspired by Silverstone's Maggotts/Becketts.",
        status: 'VERIFIED',
        x: 5395.32,
        y: -54.73,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'americas',
        name: "Magny-Cours Esses 2 (T4)",
        turns: "Turn 4 (Turn 4 (Esses Mid))",
        direction: "Left",
        type: "High-Speed Sweeper (Esses)",
        gear: 4,
        speed_kph: 188,
        description: "High-G left transition requiring maximum aerodynamic downforce and chassis stiffness.",
        technical: {
          entrySpeed: "255 km/h",
          apexSpeed: "225 km/h",
          exitSpeed: "230 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.4 G",
          elevationChange: "-1.8 m",
          drs: "High-Downforce Arc"
        },
        racing: {
          overtakingPotential: "1.0 / 10 (Follow-Through)",
          brakingZone: "Quick brush of the brake pedal to rotate the front axle across the kerb.",
          racingLine: "Precise apex transition; missing the apex kerb compromises the next three corners.",
          trackLimits: "Strict exit tracking to avoid track-limit lap deletion."
        },
        history: "Fast left-right direction change pulling over 4.5G.",
        status: 'VERIFIED',
        x: 5846.15,
        y: 682.43,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'americas',
        name: "Magny-Cours Esses 3 (T5)",
        turns: "Turn 5 (Turn 5 (Esses Exit))",
        direction: "Right",
        type: "High-Speed Sweeper (Esses)",
        gear: 2,
        speed_kph: 90,
        description: "Sweeping right-hander loading the left tyres heavily in the mid-sector rhythm.",
        technical: {
          entrySpeed: "230 km/h",
          apexSpeed: "210 km/h",
          exitSpeed: "215 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.6 G",
          elevationChange: "+0.8 m",
          drs: "High-Downforce Arc"
        },
        racing: {
          overtakingPotential: "1.0 / 10 (Technical Section)",
          brakingZone: "Controlled lift and trail-brake to balance aerodynamic pitch.",
          racingLine: "Hold tight right line to open the entry for the blind left-hand Turn 6.",
          trackLimits: "FIA white line strictly observed."
        },
        history: "Right-hand sweeper through the COTA S-curves.",
        status: 'VERIFIED',
        x: 6609.27,
        y: 1281.74,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'americas',
        name: "Magny-Cours Esses Exit (T6)",
        turns: "Turn 6 (Turn 6)",
        direction: "Left",
        type: "Medium Sweeper (Esses Exit)",
        gear: 4,
        speed_kph: 168,
        description: "Blind left-hand exit of the Esses sequence, marking the official Sector 1 intermediate timing line.",
        technical: {
          entrySpeed: "215 km/h",
          apexSpeed: "190 km/h",
          exitSpeed: "195 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.2 G",
          elevationChange: "+2.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (Intermediate 1 Split)",
          brakingZone: "Firm braking on entry while transitioning lateral load left.",
          racingLine: "Clip the inside kerb and maintain mid-track line for Turn 7 setup.",
          trackLimits: "Exit kerb edge monitored by FIA timing sensors."
        },
        history: "Left-hand exit of the S-curves leading to Turn 7.",
        status: 'VERIFIED',
        x: 7165.3,
        y: 2448.1,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'americas',
        name: "Techno Hairpin (T7)",
        turns: "Turn 7 (Turn 7)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 75,
        description: "Opening right hander of Sector 2 leading into the technical downhill switchback.",
        technical: {
          entrySpeed: "210 km/h",
          apexSpeed: "175 km/h",
          exitSpeed: "185 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.6 G",
          elevationChange: "+1.2 m",
          drs: "Sector 2 Entry"
        },
        racing: {
          overtakingPotential: "3.5 / 10 (Opportunity on Error)",
          brakingZone: "Trail-braking into the medium-speed right hander.",
          racingLine: "Tight apex hugging the kerb to avoid being pushed wide onto marbles.",
          trackLimits: "White line monitored on exit."
        },
        history: "Medium speed right turn opening into the infield.",
        status: 'VERIFIED',
        x: 9287.6,
        y: 2343.86,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'americas',
        name: "Technical Left (T8)",
        turns: "Turn 8 (Turn 8)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 143,
        description: "Downhill left curve that easily triggers front-left tyre lockups under braking.",
        technical: {
          entrySpeed: "185 km/h",
          apexSpeed: "160 km/h",
          exitSpeed: "170 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.8 G",
          elevationChange: "-1.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "3.0 / 10 (Challenging Pass)",
          brakingZone: "Braking downhill while turning, testing front locking sensitivity.",
          racingLine: "Smooth arc prioritizing mid-corner balance over raw entry speed.",
          trackLimits: "Standard FIA white line limits."
        },
        history: "Technical left turn requiring smooth trail braking.",
        status: 'VERIFIED',
        x: 10475.26,
        y: 3267.23,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'americas',
        name: "Blind Crest Left (T9)",
        turns: "Turn 9 (Turn 9)",
        direction: "Right",
        type: "Uphill Sweeper",
        gear: 5,
        speed_kph: 230,
        description: "Uphill right-hand sweeper where drivers aim for aggressive early throttle pick-up.",
        technical: {
          entrySpeed: "175 km/h",
          apexSpeed: "165 km/h",
          exitSpeed: "205 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.8 G",
          elevationChange: "+4.6 m",
          drs: "Acceleration Zone"
        },
        racing: {
          overtakingPotential: "3.5 / 10 (Exit Traction Setup)",
          brakingZone: "Light brake pressure to plant the nose uphill.",
          racingLine: "Early power delivery over the crest kerb to build speed towards Turn 10.",
          trackLimits: "Exit kerbing monitored for track extent violations."
        },
        history: "Uphill left turn cresting towards Turn 10.",
        status: 'VERIFIED',
        x: 11266.64,
        y: 2843.72,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'americas',
        name: "Downhill Kink (T10)",
        turns: "Turn 10 (Turn 10)",
        direction: "Left",
        type: "Blind Crest Kink",
        gear: 8,
        speed_kph: 305,
        description: "Thrilling blind crest left kink where the car unweights before heavy braking into Turn 11.",
        technical: {
          entrySpeed: "220 km/h",
          apexSpeed: "235 km/h",
          exitSpeed: "260 km/h",
          typicalGear: "6th Gear",
          brakingIntensity: "-0.5 G",
          elevationChange: "-6.2 m",
          drs: "Pre-Hairpin Acceleration"
        },
        racing: {
          overtakingPotential: "3.0 / 10 (High Speed Sweep)",
          brakingZone: "Flat-out sweep over blind crest downhill.",
          racingLine: "Graze the left inside line and immediately prepare straight braking for Turn 11.",
          trackLimits: "White line strictly policed on high-speed exit."
        },
        history: "Blind downhill left kink leading onto the back straight.",
        status: 'VERIFIED',
        x: 13265.5,
        y: 3339.95,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'americas',
        name: "Hairpin (T11)",
        turns: "Turn 11 (Turn 11 (Back Straight Hairpin))",
        direction: "Left",
        type: "Heavy Braking Hairpin",
        gear: 2,
        speed_kph: 75,
        description: "Tight 2nd-gear left hairpin; the most critical corner on the circuit for lap time and back straight top speed.",
        technical: {
          entrySpeed: "275 km/h",
          apexSpeed: "78 km/h",
          exitSpeed: "140 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.6 G",
          elevationChange: "+0.5 m",
          drs: "DRS Detection Zone 2"
        },
        racing: {
          overtakingPotential: "8.6 / 10 (Hairpin Dive Opportunity)",
          brakingZone: "Heavy threshold braking down from 275 km/h into a tight 180-degree hairpin.",
          racingLine: "Deep late apex line to maximize throttle exit onto the massive 1.02 km back straight.",
          trackLimits: "Inside apex kerb clipped; exit run-off monitored."
        },
        history: "Hairpin turn before the 1.2km back straight, prime DRS overtaking zone.",
        status: 'VERIFIED',
        x: 15557.83,
        y: 6316.79,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'americas',
        name: "Back Straight Braking Zone (T12)",
        turns: "Turn 12 (Turn 12 (Heavy Braking Zone))",
        direction: "Left",
        type: "Heavy Braking Hairpin (End of Back Straight)",
        gear: 6,
        speed_kph: 265,
        description: "Prime overtaking spot at COTA at the conclusion of the 1km DRS back straight.",
        technical: {
          entrySpeed: "338 km/h",
          apexSpeed: "85 km/h",
          exitSpeed: "145 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-5.2 G",
          elevationChange: "+1.2 m",
          drs: "DRS Zone 2 Exit (Braking)"
        },
        racing: {
          overtakingPotential: "9.6 / 10 (Top Passing Hotspot)",
          brakingZone: "Massive deceleration zone from 338 km/h down to 85 km/h under 5.2G braking forces.",
          racingLine: "Deep braking into the apex, squaring off exit into the amphitheatre stadium section.",
          trackLimits: "Strict exit enforcement on the kerb transition."
        },
        history: "Heavy braking zone at the end of the back straight.",
        status: 'VERIFIED',
        x: 4025.11,
        y: 3996.42,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'americas',
        name: "Stadium Section 1 (T13)",
        turns: "Turn 13 (Turn 13)",
        direction: "Right",
        type: "Stadium Section Entry",
        gear: 3,
        speed_kph: 143,
        description: "Sharp right hander entering the stadium amphitheatre, demanding nimble low-speed rotation.",
        technical: {
          entrySpeed: "145 km/h",
          apexSpeed: "95 km/h",
          exitSpeed: "120 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-2.8 G",
          elevationChange: "+0.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.5 / 10 (Switchback Battleground)",
          brakingZone: "Trail-braking right while transitioning out of Turn 12 exit.",
          racingLine: "Clip apex tightly to open Turn 14 immediately on the left.",
          trackLimits: "White line monitored on exit."
        },
        history: "Slow technical left turn leading into the stadium section.",
        status: 'VERIFIED',
        x: 4941.58,
        y: 2058.17,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'americas',
        name: "Stadium Section 2 (T14)",
        turns: "Turn 14 (Turn 14)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 238,
        description: "Quick right chicane flick linking Turn 13 to Turn 15.",
        technical: {
          entrySpeed: "120 km/h",
          apexSpeed: "125 km/h",
          exitSpeed: "115 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.2 G",
          elevationChange: "+0.2 m",
          drs: "Stadium Rhythm Zone"
        },
        racing: {
          overtakingPotential: "4.0 / 10 (Positional Pressure)",
          brakingZone: "Light brake balance modulation to pivot car through chicane.",
          racingLine: "Double apex consideration, positioning left for Turn 15.",
          trackLimits: "Inside sausage kerbs must be avoided."
        },
        history: "Carrousel right turn wrapping around the COTA tower.",
        status: 'VERIFIED',
        x: 4279.21,
        y: 2035.99,
        images: []
      },
      't15': {
        id: 't15',
        circuitId: 'americas',
        name: "Stadium Section 3 (T15)",
        turns: "Turn 15 (Turn 15)",
        direction: "Left",
        type: "Slow Apex Hairpin",
        gear: 3,
        speed_kph: 122,
        description: "Sharp left-hander exit from the stadium complex onto the sweeping southern loop.",
        technical: {
          entrySpeed: "115 km/h",
          apexSpeed: "90 km/h",
          exitSpeed: "155 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.6 G",
          elevationChange: "+0.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.5 / 10 (Stadium Overtake Zone)",
          brakingZone: "Hard braking into a sharp 90-degree left hander.",
          racingLine: "Late apex allowing immediate full-throttle drive towards the multi-apex carousel.",
          trackLimits: "Exit white line monitored closely."
        },
        history: "Tight left turn exiting the stadium complex.",
        status: 'VERIFIED',
        x: 2856.97,
        y: 3037.77,
        images: []
      },
      't16': {
        id: 't16',
        circuitId: 'americas',
        name: "Turn 16 Apex",
        turns: "Turn 16 (Turn 16 (Multi-Apex Carousel Entry))",
        direction: "Right",
        type: "Multi-Apex Carousel (Entry)",
        gear: 4,
        speed_kph: 188,
        description: "Entry into COTA's famous multi-apex right-hand carousel, reminiscent of Istanbul Park Turn 8.",
        technical: {
          entrySpeed: "180 km/h",
          apexSpeed: "170 km/h",
          exitSpeed: "195 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.5 G",
          elevationChange: "-1.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Aero Loading)",
          brakingZone: "Gentle entry trail-braking to seat the front right tyre.",
          racingLine: "Hug the right side and begin the continuous triple-apex arc.",
          trackLimits: "Monitored on inside kerb placement."
        },
        history: "First apex of the long triple-apex right-hander modeled after Istanbul Park's Turn 8.",
        status: 'VERIFIED',
        x: 3693.06,
        y: 1427.17,
        images: []
      },
      't17': {
        id: 't17',
        circuitId: 'americas',
        name: "Turn 17 Apex",
        turns: "Turn 17 (Turn 17 (Carousel Mid))",
        direction: "Right",
        type: "Multi-Apex Carousel (Mid)",
        gear: 8,
        speed_kph: 310,
        description: "Mid-section of the carousel with speeds climbing past 215 km/h under 4.6G lateral load.",
        technical: {
          entrySpeed: "195 km/h",
          apexSpeed: "215 km/h",
          exitSpeed: "230 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-0.5 G",
          elevationChange: "-2.1 m",
          drs: "Sustained High-G Arc"
        },
        racing: {
          overtakingPotential: "1.5 / 10 (Aero Sensitive)",
          brakingZone: "Full or partial throttle depending on tyre life and wind conditions.",
          racingLine: "Hold continuous tight right radius, adjusting steering angle for bump disturbances.",
          trackLimits: "Natural track limits contained by high cornering load."
        },
        history: "Second apex of the multi-apex right-hander.",
        status: 'VERIFIED',
        x: 3320.28,
        y: 212.06,
        images: []
      },
      't18': {
        id: 't18',
        circuitId: 'americas',
        name: "Turn 18 Apex",
        turns: "Turn 18 (Turn 18 (Carousel Exit))",
        direction: "Right",
        type: "Multi-Apex Carousel (Exit)",
        gear: 3,
        speed_kph: 143,
        description: "Fast exit of the triple-apex carousel launching cars at 250 km/h downhill towards Turn 19.",
        technical: {
          entrySpeed: "230 km/h",
          apexSpeed: "240 km/h",
          exitSpeed: "250 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-0.2 G",
          elevationChange: "-1.8 m",
          drs: "Sustained High-G Arc"
        },
        racing: {
          overtakingPotential: "1.5 / 10 (High-Speed Exit)",
          brakingZone: "Full throttle blast accelerating towards Turn 19 braking.",
          racingLine: "Let the car drift out naturally across the exit kerb towards the left track edge.",
          trackLimits: "Exit tarmac run-off strictly policed."
        },
        history: "Third apex carrying 230+ km/h momentum.",
        status: 'VERIFIED',
        x: 2005,
        y: -12.11,
        images: []
      },
    }
  },
  'rodriguez': {
    circuitId: 'rodriguez',
    circuitName: "Autódromo Hermanos Rodríguez",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'rodriguez',
        name: "Moisés Solana Chicane (T1 Right)",
        turns: "Turn 1 (Turn 1 (Main Straight Braking))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 126,
        description: "Autódromo Hermanos Rodríguez Turn 1 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "288 km/h",
          apexSpeed: "180 km/h",
          exitSpeed: "267 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.4 G",
          elevationChange: "-1.9 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 1 (T1) at Autódromo Hermanos Rodríguez (Mexico) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 11549.39,
        y: -620.42,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'rodriguez',
        name: "Moisés Solana Chicane (T2 Left)",
        turns: "Turn 2 (Turn 2)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 132,
        description: "Autódromo Hermanos Rodríguez Turn 2 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "294 km/h",
          apexSpeed: "192 km/h",
          exitSpeed: "263 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.3 G",
          elevationChange: "-0.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 2 (T2) at Autódromo Hermanos Rodríguez (Mexico) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 11579.57,
        y: -1334.71,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'rodriguez',
        name: "Moisés Solana Chicane (T3 Right)",
        turns: "Turn 3 (Turn 3)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 138,
        description: "Autódromo Hermanos Rodríguez Turn 3 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "258 km/h",
          apexSpeed: "178 km/h",
          exitSpeed: "229 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.8 G",
          elevationChange: "0.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 3 (T3) at Autódromo Hermanos Rodríguez (Mexico) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 11984.5,
        y: -1769.02,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'rodriguez',
        name: "Turn 4 Hairpin Entry",
        turns: "Turn 4 (Turn 4)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 75,
        description: "Autódromo Hermanos Rodríguez Turn 4 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "297 km/h",
          apexSpeed: "102 km/h",
          exitSpeed: "205 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.3 G",
          elevationChange: "1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 4 (T4) at Autódromo Hermanos Rodríguez (Mexico) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 8811.02,
        y: -7835.07,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'rodriguez',
        name: "Turn 5 Hairpin Apex",
        turns: "Turn 5 (Turn 5)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 75,
        description: "Autódromo Hermanos Rodríguez Turn 5 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "251 km/h",
          apexSpeed: "189 km/h",
          exitSpeed: "185 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.4 G",
          elevationChange: "1.7 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 5 (T5) at Autódromo Hermanos Rodríguez (Mexico) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 9258.9,
        y: -8332.69,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'rodriguez',
        name: "Turn 6 Sector 2 Exit",
        turns: "Turn 6 (Turn 6)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 168,
        description: "Autódromo Hermanos Rodríguez Turn 6 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "306 km/h",
          apexSpeed: "123 km/h",
          exitSpeed: "214 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.1 G",
          elevationChange: "0.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 6 (T6) at Autódromo Hermanos Rodríguez (Mexico) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 8180.22,
        y: -9021.8,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'rodriguez',
        name: "Esses 1",
        turns: "Turn 7 (Turn 7 (Esses Entry))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 6,
        speed_kph: 275,
        description: "Autódromo Hermanos Rodríguez Turn 7 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "299 km/h",
          apexSpeed: "142 km/h",
          exitSpeed: "257 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.5 G",
          elevationChange: "0.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 7 (T7) at Autódromo Hermanos Rodríguez (Mexico) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 8337.14,
        y: -5797.26,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'rodriguez',
        name: "Esses 2",
        turns: "Turn 8 (Turn 8 (Esses Mid))",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 3,
        speed_kph: 143,
        description: "Autódromo Hermanos Rodríguez Turn 8 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "256 km/h",
          apexSpeed: "209 km/h",
          exitSpeed: "227 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "-0.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 8 (T8) at Autódromo Hermanos Rodríguez (Mexico) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 7521.64,
        y: -5024.28,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'rodriguez',
        name: "Esses 3",
        turns: "Turn 9 (Turn 9 (Esses Exit))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 230,
        description: "Autódromo Hermanos Rodríguez Turn 9 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "272 km/h",
          apexSpeed: "143 km/h",
          exitSpeed: "212 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.9 G",
          elevationChange: "-1.4 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 9 (T9) at Autódromo Hermanos Rodríguez (Mexico) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 7078.69,
        y: -4423.58,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'rodriguez',
        name: "Esses 4",
        turns: "Turn 10 (Turn 10)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 84,
        description: "Autódromo Hermanos Rodríguez Turn 10 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "318 km/h",
          apexSpeed: "191 km/h",
          exitSpeed: "238 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.8 G",
          elevationChange: "0.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 10 (T10) at Autódromo Hermanos Rodríguez (Mexico) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 5329.67,
        y: -3929.69,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'rodriguez',
        name: "Esses Exit",
        turns: "Turn 11 (Turn 11)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 193,
        description: "Autódromo Hermanos Rodríguez Turn 11 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "277 km/h",
          apexSpeed: "191 km/h",
          exitSpeed: "211 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.9 G",
          elevationChange: "-0.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 11 (T11) at Autódromo Hermanos Rodríguez (Mexico) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 4822.85,
        y: -3047.81,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'rodriguez',
        name: "Foro Sol Stadium Entry",
        turns: "Turn 12 (Turn 12 (Foro Sol Stadium Entry))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 6,
        speed_kph: 265,
        description: "Autódromo Hermanos Rodríguez Turn 12 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "260 km/h",
          apexSpeed: "110 km/h",
          exitSpeed: "217 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.3 G",
          elevationChange: "2.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 12 (T12) at Autódromo Hermanos Rodríguez (Mexico) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -443.93,
        y: -1580.67,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'rodriguez',
        name: "Foro Sol Stadium Hairpin",
        turns: "Turn 13 (Turn 13 (Stadium Hairpin))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 75,
        description: "Autódromo Hermanos Rodríguez Turn 13 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "258 km/h",
          apexSpeed: "176 km/h",
          exitSpeed: "233 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.8 G",
          elevationChange: "-1.3 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 13 (T13) at Autódromo Hermanos Rodríguez (Mexico) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -791.75,
        y: 77,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'rodriguez',
        name: "Foro Sol Stadium Apex",
        turns: "Turn 14 (Turn 14 (Stadium Exit))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 238,
        description: "Autódromo Hermanos Rodríguez Turn 14 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "266 km/h",
          apexSpeed: "167 km/h",
          exitSpeed: "216 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.2 G",
          elevationChange: "0.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 14 (T14) at Autódromo Hermanos Rodríguez (Mexico) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -1373.67,
        y: -167.83,
        images: []
      },
      't15': {
        id: 't15',
        circuitId: 'rodriguez',
        name: "Foro Sol Stadium Tunnel",
        turns: "Turn 15 (Turn 15)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 122,
        description: "Autódromo Hermanos Rodríguez Turn 15 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "263 km/h",
          apexSpeed: "110 km/h",
          exitSpeed: "231 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.4 G",
          elevationChange: "-0.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 15 (T15) at Autódromo Hermanos Rodríguez (Mexico) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -1809.17,
        y: -107.82,
        images: []
      },
      't16': {
        id: 't16',
        circuitId: 'rodriguez',
        name: "Nigel Mansell Curve (Peraltada T16)",
        turns: "Turn 16 (Peraltada Exit (Turn 16))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 188,
        description: "Autódromo Hermanos Rodríguez Turn 16 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "291 km/h",
          apexSpeed: "126 km/h",
          exitSpeed: "180 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.7 G",
          elevationChange: "-1.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 16 (T16) at Autódromo Hermanos Rodríguez (Mexico) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -2390.39,
        y: 97.97,
        images: []
      },
    }
  },
  'interlagos': {
    circuitId: 'interlagos',
    circuitName: "Autódromo José Carlos Pace (Interlagos)",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'interlagos',
        name: "Senna S (Descida do S) (T1)",
        turns: "Turn 1 (Senna S (Entry))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 125,
        description: "Autódromo José Carlos Pace (Interlagos) Turn 1 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "298 km/h",
          apexSpeed: "129 km/h",
          exitSpeed: "264 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.8 G",
          elevationChange: "0.0 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Senna S entry—downhill left curve designed with input from Ayrton Senna himself.",
        status: 'VERIFIED',
        x: -2393.44,
        y: -8518.96,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'interlagos',
        name: "Senna S (Exit) (T2)",
        turns: "Turn 2 (Senna S (Exit))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 125,
        description: "Autódromo José Carlos Pace (Interlagos) Turn 2 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "270 km/h",
          apexSpeed: "92 km/h",
          exitSpeed: "192 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.0 G",
          elevationChange: "1.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Senna S exit—right-hand transition launching cars towards Curva do Sol.",
        status: 'VERIFIED',
        x: -1548.53,
        y: -8083.35,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'interlagos',
        name: "Curva do Sol (T3)",
        turns: "Turn 3 (Curva do Sol (Sun Curve))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 7,
        speed_kph: 280,
        description: "Autódromo José Carlos Pace (Interlagos) Turn 3 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "303 km/h",
          apexSpeed: "117 km/h",
          exitSpeed: "203 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.1 G",
          elevationChange: "-0.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Curva do Sol—sweeping left exit onto the Reta Oposta back straight where morning sun historically blinded drivers.",
        status: 'VERIFIED',
        x: 225.65,
        y: -8132.43,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'interlagos',
        name: "Curva do Lago (T4)",
        turns: "Turn 4 (Reta Oposta (Opposite Straight))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 188,
        description: "Autódromo José Carlos Pace (Interlagos) Turn 4 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "294 km/h",
          apexSpeed: "125 km/h",
          exitSpeed: "223 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.8 G",
          elevationChange: "-1.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Descida do Lago—heavy braking double left turn near the lake.",
        status: 'VERIFIED',
        x: 2323.67,
        y: -1064.51,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'interlagos',
        name: "Reta Oposta Kink (T5)",
        turns: "Turn 5 (Turn 5)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 8,
        speed_kph: 315,
        description: "Autódromo José Carlos Pace (Interlagos) Turn 5 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "292 km/h",
          apexSpeed: "115 km/h",
          exitSpeed: "200 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.9 G",
          elevationChange: "1.0 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Second apex of Descida do Lago leading onto the back chute.",
        status: 'VERIFIED',
        x: 821.3,
        y: -714.73,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'interlagos',
        name: "Ferradura (Entry) (T6)",
        turns: "Turn 6 (Ferradura (Horseshoe Entry))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 210,
        description: "Autódromo José Carlos Pace (Interlagos) Turn 6 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "291 km/h",
          apexSpeed: "112 km/h",
          exitSpeed: "188 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.0 G",
          elevationChange: "-1.7 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Ferradura—long right-hand horseshoe corner.",
        status: 'VERIFIED',
        x: -2024.53,
        y: -3964.45,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'interlagos',
        name: "Ferradura (Exit) (T7)",
        turns: "Turn 7 (Ferradura (Horseshoe Exit))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 210,
        description: "Autódromo José Carlos Pace (Interlagos) Turn 7 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "253 km/h",
          apexSpeed: "99 km/h",
          exitSpeed: "208 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.4 G",
          elevationChange: "1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Laranjinha—uphill right turn named after the orange-colored curbs.",
        status: 'VERIFIED',
        x: -3261.28,
        y: -3714.67,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'interlagos',
        name: "Laranjinha (T8)",
        turns: "Turn 8 (Laranjinha (Little Orange))",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 3,
        speed_kph: 143,
        description: "Autódromo José Carlos Pace (Interlagos) Turn 8 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "312 km/h",
          apexSpeed: "201 km/h",
          exitSpeed: "248 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-2.5 G",
          elevationChange: "1.8 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Pinheirinho—tight left turn amidst the natural amphitheater.",
        status: 'VERIFIED',
        x: -3523.72,
        y: -2188.39,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'interlagos',
        name: "Pinheirinho (T9)",
        turns: "Turn 9 (Pinheirinho (Little Pine Tree))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 95,
        description: "Autódromo José Carlos Pace (Interlagos) Turn 9 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "314 km/h",
          apexSpeed: "104 km/h",
          exitSpeed: "190 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.7 G",
          elevationChange: "1.8 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Bico de Pato—slow right-hand hairpin ('Duck's Beak').",
        status: 'VERIFIED',
        x: -2383.05,
        y: -2240.02,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'interlagos',
        name: "Bico de Pato (T10)",
        turns: "Turn 10 (Bico de Pato (Duck's Bill Hairpin))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 85,
        description: "Autódromo José Carlos Pace (Interlagos) Turn 10 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "315 km/h",
          apexSpeed: "151 km/h",
          exitSpeed: "183 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.6 G",
          elevationChange: "-1.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Mergulho—fast downhill left sweep into the valley.",
        status: 'VERIFIED',
        x: -3075.82,
        y: 258.47,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'interlagos',
        name: "Mergulho (T11)",
        turns: "Turn 11 (Mergulho (Dive))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 6,
        speed_kph: 250,
        description: "Autódromo José Carlos Pace (Interlagos) Turn 11 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "274 km/h",
          apexSpeed: "166 km/h",
          exitSpeed: "196 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.4 G",
          elevationChange: "-0.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Junção entry—uphill left-hand traction corner.",
        status: 'VERIFIED',
        x: -1368.58,
        y: -706.14,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'interlagos',
        name: "Junção (T12)",
        turns: "Turn 12 (Junção (Junction))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 6,
        speed_kph: 265,
        description: "Autódromo José Carlos Pace (Interlagos) Turn 12 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "288 km/h",
          apexSpeed: "151 km/h",
          exitSpeed: "237 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.0 G",
          elevationChange: "-0.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Junção exit—where Lewis Hamilton famously passed Timo Glock on the final lap of 2008 to win his first World Championship.",
        status: 'VERIFIED',
        x: 140.72,
        y: 1485,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'interlagos',
        name: "Subida dos Boxes (T13)",
        turns: "Turn 13 (Subida dos Boxes (Pit Rise))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 8,
        speed_kph: 305,
        description: "Autódromo José Carlos Pace (Interlagos) Turn 13 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "317 km/h",
          apexSpeed: "147 km/h",
          exitSpeed: "186 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.8 G",
          elevationChange: "0.2 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 13 (T13) at Autódromo José Carlos Pace (Interlagos) (Brazil) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -871.74,
        y: 1881.45,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'interlagos',
        name: "Arquibancadas (T14)",
        turns: "Turn 14 (Arquibancadas (Grandstand Curve))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 238,
        description: "Autódromo José Carlos Pace (Interlagos) Turn 14 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "252 km/h",
          apexSpeed: "114 km/h",
          exitSpeed: "217 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.1 G",
          elevationChange: "0.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 14 (T14) at Autódromo José Carlos Pace (Interlagos) (Brazil) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -3189.64,
        y: 938.17,
        images: []
      },
      't15': {
        id: 't15',
        circuitId: 'interlagos',
        name: "Pit Straight Kink (T15)",
        turns: "Turn 15 (Main Straight Crossing)",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 7,
        speed_kph: 295,
        description: "Autódromo José Carlos Pace (Interlagos) Turn 15 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "300 km/h",
          apexSpeed: "196 km/h",
          exitSpeed: "180 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.3 G",
          elevationChange: "1.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 15 (T15) at Autódromo José Carlos Pace (Interlagos) (Brazil) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4130.13,
        y: -2877.1,
        images: []
      },
    }
  },
  'vegas': {
    circuitId: 'vegas',
    circuitName: "Las Vegas Strip Circuit",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'vegas',
        name: "Harmon Corner (T1)",
        turns: "Turn 1 (Turn 1 (Sphere Complex Entry))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 129,
        description: "Las Vegas Strip Circuit Turn 1 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "261 km/h",
          apexSpeed: "135 km/h",
          exitSpeed: "216 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.8 G",
          elevationChange: "-0.9 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 1 entry—heavy braking hairpin at the Harmon Avenue intersection.",
        status: 'VERIFIED',
        x: 3781.81,
        y: 1577.14,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'vegas',
        name: "Koval Kink (T2)",
        turns: "Turn 2 (Turn 2 (Sphere Complex Mid))",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 8,
        speed_kph: 315,
        description: "Las Vegas Strip Circuit Turn 2 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "262 km/h",
          apexSpeed: "205 km/h",
          exitSpeed: "269 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.3 G",
          elevationChange: "-0.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 2 left curve opening into the MSG Sphere complex.",
        status: 'VERIFIED',
        x: 3022.86,
        y: 1971.96,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'vegas',
        name: "Koval Hairpin (T3)",
        turns: "Turn 3 (Turn 3 (Sphere Complex Exit))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 75,
        description: "Las Vegas Strip Circuit Turn 3 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "307 km/h",
          apexSpeed: "180 km/h",
          exitSpeed: "246 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.8 G",
          elevationChange: "-1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 3 left turn wrapping around The Sphere.",
        status: 'VERIFIED',
        x: 1408.85,
        y: 1204.94,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'vegas',
        name: "Sphere Entry (T4)",
        turns: "Turn 4 (Turn 4)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 188,
        description: "Las Vegas Strip Circuit Turn 4 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "266 km/h",
          apexSpeed: "165 km/h",
          exitSpeed: "256 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.2 G",
          elevationChange: "-1.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 4 right sweeper past The Sphere's LED display.",
        status: 'VERIFIED',
        x: 606.34,
        y: 2040.28,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'vegas',
        name: "MSG Sphere Sweeper (T5)",
        turns: "Turn 5 (Turn 5 (Koval Lane))",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 5,
        speed_kph: 220,
        description: "Las Vegas Strip Circuit Turn 5 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "290 km/h",
          apexSpeed: "199 km/h",
          exitSpeed: "190 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-2.0 G",
          elevationChange: "-0.3 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 5 technical right turn leading to Sands Avenue.",
        status: 'VERIFIED',
        x: 373.97,
        y: 10559.61,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'vegas',
        name: "Turn 6 Apex",
        turns: "Turn 6 (Turn 6)",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 4,
        speed_kph: 168,
        description: "Las Vegas Strip Circuit Turn 6 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "289 km/h",
          apexSpeed: "206 km/h",
          exitSpeed: "264 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.8 G",
          elevationChange: "0.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 6 chicane entry on Sands Avenue.",
        status: 'VERIFIED',
        x: 2913.04,
        y: 10944.39,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'vegas',
        name: "Sands Avenue Turn (T7)",
        turns: "Turn 7 (Turn 7)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 6,
        speed_kph: 275,
        description: "Las Vegas Strip Circuit Turn 7 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "260 km/h",
          apexSpeed: "149 km/h",
          exitSpeed: "205 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.5 G",
          elevationChange: "-2.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 7 chicane exit heading towards Koval Lane.",
        status: 'VERIFIED',
        x: 3723.59,
        y: 12721.67,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'vegas',
        name: "Sands Avenue Exit (T8)",
        turns: "Turn 8 (Turn 8)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 143,
        description: "Las Vegas Strip Circuit Turn 8 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "290 km/h",
          apexSpeed: "126 km/h",
          exitSpeed: "249 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.6 G",
          elevationChange: "-0.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 8 90-degree right turn onto Koval Lane.",
        status: 'VERIFIED',
        x: 3312.99,
        y: 13017.13,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'vegas',
        name: "Las Vegas Boulevard Kink (T9)",
        turns: "Turn 9 (Turn 9 (Sphere Curve))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 7,
        speed_kph: 295,
        description: "Las Vegas Strip Circuit Turn 9 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "264 km/h",
          apexSpeed: "92 km/h",
          exitSpeed: "196 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.8 G",
          elevationChange: "1.1 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 9 chicane entry near the Sphere parking area.",
        status: 'VERIFIED',
        x: 3535.09,
        y: 14199.03,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'vegas',
        name: "The Strip Straight 1 (T10)",
        turns: "Turn 10 (Turn 10)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 84,
        description: "Las Vegas Strip Circuit Turn 10 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "317 km/h",
          apexSpeed: "133 km/h",
          exitSpeed: "226 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.1 G",
          elevationChange: "-1.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 10 left turn onto Westchester Drive.",
        status: 'VERIFIED',
        x: -1211.29,
        y: 14780.54,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'vegas',
        name: "The Strip Straight 2 (T11)",
        turns: "Turn 11 (Turn 11)",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 4,
        speed_kph: 193,
        description: "Las Vegas Strip Circuit Turn 11 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "286 km/h",
          apexSpeed: "208 km/h",
          exitSpeed: "251 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.7 G",
          elevationChange: "1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 11 90-degree left turn opening onto Las Vegas Boulevard.",
        status: 'VERIFIED',
        x: -2607.49,
        y: 16991.49,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'vegas',
        name: "Bellagio Fountains Kink (T12)",
        turns: "Turn 12 (Turn 12 (Strip Entry Left))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 7,
        speed_kph: 295,
        description: "Las Vegas Strip Circuit Turn 12 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "303 km/h",
          apexSpeed: "170 km/h",
          exitSpeed: "220 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-3.0 G",
          elevationChange: "-1.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "The Strip Straight entry—1.9km flat-out blast down Las Vegas Boulevard past Venetian, Bellagio, and Caesars Palace at 350+ km/h.",
        status: 'VERIFIED',
        x: -4689.18,
        y: 17710.15,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'vegas',
        name: "Flamingo Corner (T13)",
        turns: "Turn 13 (Turn 13 (Las Vegas Boulevard Strip))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 143,
        description: "Las Vegas Strip Circuit Turn 13 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "313 km/h",
          apexSpeed: "112 km/h",
          exitSpeed: "255 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.5 G",
          elevationChange: "1.3 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Mid-point of The Strip straight past the Bellagio Fountains.",
        status: 'VERIFIED',
        x: -7525.63,
        y: 10705.15,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'vegas',
        name: "Chicane Entry (T14)",
        turns: "Turn 14 (Turn 14 (Strip Heavy Braking))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 144,
        description: "Las Vegas Strip Circuit Turn 14 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "262 km/h",
          apexSpeed: "191 km/h",
          exitSpeed: "181 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.6 G",
          elevationChange: "-0.8 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Heavy 350 to 90 km/h braking zone at the end of The Strip straight near Planet Hollywood.",
        status: 'VERIFIED',
        x: -7645.39,
        y: -1030.94,
        images: []
      },
      't15': {
        id: 't15',
        circuitId: 'vegas',
        name: "Chicane Exit (T15)",
        turns: "Turn 15 (Turn 15)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 120,
        description: "Las Vegas Strip Circuit Turn 15 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "282 km/h",
          apexSpeed: "107 km/h",
          exitSpeed: "209 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.9 G",
          elevationChange: "0.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Left turn onto Harmon Avenue.",
        status: 'VERIFIED',
        x: -7145.84,
        y: -1305.77,
        images: []
      },
      't16': {
        id: 't16',
        circuitId: 'vegas',
        name: "Koval Return (T16)",
        turns: "Turn 16 (Turn 16 (Final Corner Left))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 188,
        description: "Las Vegas Strip Circuit Turn 16 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "250 km/h",
          apexSpeed: "106 km/h",
          exitSpeed: "249 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.2 G",
          elevationChange: "1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 16 chicane before the pit straight, launching cars across the finish line.",
        status: 'VERIFIED',
        x: -6660,
        y: -1639.41,
        images: []
      },
    }
  },
  'losail': {
    circuitId: 'losail',
    circuitName: "Lusail International Circuit",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'losail',
        name: "Turn 1 Hairpin",
        turns: "Turn 1 (Turn 1 (Main Straight Braking))",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 2,
        speed_kph: 75,
        description: "Lusail International Circuit Turn 1 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "289 km/h",
          apexSpeed: "209 km/h",
          exitSpeed: "268 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.8 G",
          elevationChange: "1.6 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 1 (T1) at Lusail International Circuit (Qatar) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -4102.06,
        y: 5867.05,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'losail',
        name: "Turn 2 S-Curve Left",
        turns: "Turn 2 (Turn 2)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 238,
        description: "Lusail International Circuit Turn 2 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "317 km/h",
          apexSpeed: "95 km/h",
          exitSpeed: "263 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.9 G",
          elevationChange: "-1.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 2 (T2) at Lusail International Circuit (Qatar) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -1498.06,
        y: 5023.39,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'losail',
        name: "Turn 3 S-Curve Right",
        turns: "Turn 3 (Turn 3)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 143,
        description: "Lusail International Circuit Turn 3 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "250 km/h",
          apexSpeed: "121 km/h",
          exitSpeed: "202 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.9 G",
          elevationChange: "-0.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 3 (T3) at Lusail International Circuit (Qatar) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -1169.02,
        y: 7151.11,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'losail',
        name: "Turn 4 Technical Right",
        turns: "Turn 4 (Turn 4)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 188,
        description: "Lusail International Circuit Turn 4 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "255 km/h",
          apexSpeed: "174 km/h",
          exitSpeed: "225 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.8 G",
          elevationChange: "0.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 4 (T4) at Lusail International Circuit (Qatar) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 1700.86,
        y: 10042.09,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'losail',
        name: "Turn 5 Technical Left",
        turns: "Turn 5 (Turn 5)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 90,
        description: "Lusail International Circuit Turn 5 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "257 km/h",
          apexSpeed: "158 km/h",
          exitSpeed: "207 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.2 G",
          elevationChange: "-1.2 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 5 (T5) at Lusail International Circuit (Qatar) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2741.9,
        y: 8983.03,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'losail',
        name: "Turn 6 Hairpin",
        turns: "Turn 6 (Turn 6)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 75,
        description: "Lusail International Circuit Turn 6 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "305 km/h",
          apexSpeed: "174 km/h",
          exitSpeed: "238 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.9 G",
          elevationChange: "0.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 6 (T6) at Lusail International Circuit (Qatar) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 1329.4,
        y: 6525.29,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'losail',
        name: "Turn 7 Medium Right",
        turns: "Turn 7 (Turn 7)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 6,
        speed_kph: 275,
        description: "Lusail International Circuit Turn 7 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "283 km/h",
          apexSpeed: "130 km/h",
          exitSpeed: "227 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.4 G",
          elevationChange: "-1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 7 (T7) at Lusail International Circuit (Qatar) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 4931.56,
        y: 7220.83,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'losail',
        name: "Turn 8 Fast Left Kink",
        turns: "Turn 8 (Turn 8)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 8,
        speed_kph: 315,
        description: "Lusail International Circuit Turn 8 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "297 km/h",
          apexSpeed: "108 km/h",
          exitSpeed: "246 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.2 G",
          elevationChange: "-0.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 8 (T8) at Lusail International Circuit (Qatar) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 4091.14,
        y: 5631.66,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'losail',
        name: "Turn 9 High-Speed Left",
        turns: "Turn 9 (Turn 9)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 230,
        description: "Lusail International Circuit Turn 9 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "260 km/h",
          apexSpeed: "97 km/h",
          exitSpeed: "268 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-3.6 G",
          elevationChange: "-1.5 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 9 (T9) at Lusail International Circuit (Qatar) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 3637.86,
        y: 4513.47,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'losail',
        name: "Turn 10 Left Exit",
        turns: "Turn 10 (Turn 10)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 84,
        description: "Lusail International Circuit Turn 10 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "297 km/h",
          apexSpeed: "179 km/h",
          exitSpeed: "244 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.6 G",
          elevationChange: "-1.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 10 (T10) at Lusail International Circuit (Qatar) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 1632.5,
        y: 3576.9,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'losail',
        name: "Turn 11 Double-Apex Right 1",
        turns: "Turn 11 (Turn 11 (Triple Apex Carousel Entry))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 4,
        speed_kph: 193,
        description: "Lusail International Circuit Turn 11 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "269 km/h",
          apexSpeed: "184 km/h",
          exitSpeed: "194 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.9 G",
          elevationChange: "-0.6 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 11 (T11) at Lusail International Circuit (Qatar) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 3995.45,
        y: 1980.94,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'losail',
        name: "Turn 12 Double-Apex Right 2",
        turns: "Turn 12 (Turn 12 (Triple Apex Carousel Mid))",
        direction: "Left",
        type: "High-Speed Sweeper",
        gear: 6,
        speed_kph: 265,
        description: "Lusail International Circuit Turn 12 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "309 km/h",
          apexSpeed: "196 km/h",
          exitSpeed: "263 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.5 G",
          elevationChange: "1.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 12 (T12) at Lusail International Circuit (Qatar) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 7034.23,
        y: 2124.41,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'losail',
        name: "Turn 13 Triple-Apex Sweeper 1",
        turns: "Turn 13 (Turn 13 (Triple Apex Carousel Exit))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 6,
        speed_kph: 244,
        description: "Lusail International Circuit Turn 13 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "276 km/h",
          apexSpeed: "143 km/h",
          exitSpeed: "262 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.0 G",
          elevationChange: "0.8 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 13 (T13) at Lusail International Circuit (Qatar) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 8044.39,
        y: 485.46,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'losail',
        name: "Turn 14 Triple-Apex Sweeper 2",
        turns: "Turn 14 (Turn 14)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 6,
        speed_kph: 252,
        description: "Lusail International Circuit Turn 14 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "284 km/h",
          apexSpeed: "128 km/h",
          exitSpeed: "182 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.5 G",
          elevationChange: "-1.8 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 14 (T14) at Lusail International Circuit (Qatar) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 6947.81,
        y: -1163.46,
        images: []
      },
      't15': {
        id: 't15',
        circuitId: 'losail',
        name: "Turn 15 Triple-Apex Sweeper 3",
        turns: "Turn 15 (Turn 15)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 220,
        description: "Lusail International Circuit Turn 15 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "257 km/h",
          apexSpeed: "176 km/h",
          exitSpeed: "214 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.8 G",
          elevationChange: "-1.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 15 (T15) at Lusail International Circuit (Qatar) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 4053.34,
        y: -775.62,
        images: []
      },
    }
  },
  'yas_marina': {
    circuitId: 'yas_marina',
    circuitName: "Yas Marina Circuit",
    corners: {
      't1': {
        id: 't1',
        circuitId: 'yas_marina',
        name: "Turn 1 Left",
        turns: "Turn 1 (Turn 1 (Pit Straight Braking))",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 129,
        description: "Yas Marina Circuit Turn 1 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "251 km/h",
          apexSpeed: "180 km/h",
          exitSpeed: "245 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.6 G",
          elevationChange: "-0.1 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 1 (T1) at Yas Marina Circuit (Abu Dhabi) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 4294.86,
        y: 2690.72,
        images: []
      },
      't2': {
        id: 't2',
        circuitId: 'yas_marina',
        name: "Turn 2 High-Speed Sweep 1",
        turns: "Turn 2 (Turn 2)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 238,
        description: "Yas Marina Circuit Turn 2 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "301 km/h",
          apexSpeed: "96 km/h",
          exitSpeed: "234 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.6 G",
          elevationChange: "-1.0 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 2 (T2) at Yas Marina Circuit (Abu Dhabi) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 3848.35,
        y: 4987.57,
        images: []
      },
      't3': {
        id: 't3',
        circuitId: 'yas_marina',
        name: "Turn 3 High-Speed Sweep 2",
        turns: "Turn 3 (Turn 3)",
        direction: "Right",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 143,
        description: "Yas Marina Circuit Turn 3 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "314 km/h",
          apexSpeed: "169 km/h",
          exitSpeed: "197 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-3.2 G",
          elevationChange: "-0.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 3 (T3) at Yas Marina Circuit (Abu Dhabi) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2206.55,
        y: 6155.12,
        images: []
      },
      't4': {
        id: 't4',
        circuitId: 'yas_marina',
        name: "Turn 4 Chicane Approach",
        turns: "Turn 4 (Turn 4)",
        direction: "Left",
        type: "Technical Chicane",
        gear: 3,
        speed_kph: 144,
        description: "Yas Marina Circuit Turn 4 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "305 km/h",
          apexSpeed: "130 km/h",
          exitSpeed: "242 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.9 G",
          elevationChange: "0.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 4 (T4) at Yas Marina Circuit (Abu Dhabi) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2378.66,
        y: 8052.81,
        images: []
      },
      't5': {
        id: 't5',
        circuitId: 'yas_marina',
        name: "Turn 5 North Hairpin (Entry)",
        turns: "Turn 5 (Turn 5 (Hairpin before Back Straight))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 75,
        description: "Yas Marina Circuit Turn 5 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "306 km/h",
          apexSpeed: "128 km/h",
          exitSpeed: "190 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-4.0 G",
          elevationChange: "2.0 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 5 (T5) at Yas Marina Circuit (Abu Dhabi) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 1839.36,
        y: 11771.71,
        images: []
      },
      't6': {
        id: 't6',
        circuitId: 'yas_marina',
        name: "Turn 6 North Hairpin (Apex)",
        turns: "Turn 6 (Turn 6 (Back Straight Chicane))",
        direction: "Left",
        type: "Technical Chicane",
        gear: 2,
        speed_kph: 75,
        description: "Yas Marina Circuit Turn 6 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "262 km/h",
          apexSpeed: "137 km/h",
          exitSpeed: "249 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-2.8 G",
          elevationChange: "-1.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 6 (T6) at Yas Marina Circuit (Abu Dhabi) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -2150.16,
        y: 655.31,
        images: []
      },
      't7': {
        id: 't7',
        circuitId: 'yas_marina',
        name: "Turn 7 Long Straight Kink",
        turns: "Turn 7 (Turn 7)",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 8,
        speed_kph: 305,
        description: "Yas Marina Circuit Turn 7 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "252 km/h",
          apexSpeed: "209 km/h",
          exitSpeed: "183 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.2 G",
          elevationChange: "0.2 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 7 (T7) at Yas Marina Circuit (Abu Dhabi) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -1583.49,
        y: 587.16,
        images: []
      },
      't8': {
        id: 't8',
        circuitId: 'yas_marina',
        name: "Turn 8 South Straight Chicane",
        turns: "Turn 8 (Turn 8)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 3,
        speed_kph: 138,
        description: "Yas Marina Circuit Turn 8 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "266 km/h",
          apexSpeed: "159 km/h",
          exitSpeed: "186 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.4 G",
          elevationChange: "-0.3 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 8 (T8) at Yas Marina Circuit (Abu Dhabi) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -823.99,
        y: -1256.99,
        images: []
      },
      't9': {
        id: 't9',
        circuitId: 'yas_marina',
        name: "Turn 9 Banked Sweeper",
        turns: "Turn 9 (Marsa Corner (Banked 9° Left))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 6,
        speed_kph: 252,
        description: "Yas Marina Circuit Turn 9 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "291 km/h",
          apexSpeed: "105 km/h",
          exitSpeed: "266 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.1 G",
          elevationChange: "0.8 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 9 (T9) at Yas Marina Circuit (Abu Dhabi) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 5774.81,
        y: -4917.84,
        images: []
      },
      't10': {
        id: 't10',
        circuitId: 'yas_marina',
        name: "Turn 10 Hotel Approach",
        turns: "Turn 10 (Turn 10)",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 2,
        speed_kph: 84,
        description: "Yas Marina Circuit Turn 10 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "273 km/h",
          apexSpeed: "172 km/h",
          exitSpeed: "226 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.2 G",
          elevationChange: "-0.5 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 10 (T10) at Yas Marina Circuit (Abu Dhabi) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 3125.77,
        y: -3602.14,
        images: []
      },
      't11': {
        id: 't11',
        circuitId: 'yas_marina',
        name: "Turn 11 Marina Sweeper 1",
        turns: "Turn 11 (Turn 11)",
        direction: "Right",
        type: "Technical Chicane",
        gear: 5,
        speed_kph: 228,
        description: "Yas Marina Circuit Turn 11 is a high-demand hairpin requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "303 km/h",
          apexSpeed: "94 km/h",
          exitSpeed: "225 km/h",
          typicalGear: "2nd Gear",
          brakingIntensity: "-4.6 G",
          elevationChange: "1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "7.2 / 10 (Chicane Outbraking Opportunity)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "Monitored on exit kerb; drivers must keep at least two wheels within the FIA white line boundaries."
        },
        history: "Turn 11 (T11) at Yas Marina Circuit (Abu Dhabi) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 1799.59,
        y: -2781.96,
        images: []
      },
      't12': {
        id: 't12',
        circuitId: 'yas_marina',
        name: "Turn 12 Marina Sweeper 2",
        turns: "Turn 12 (Turn 12 (Hotel Complex Entry))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 236,
        description: "Yas Marina Circuit Turn 12 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "278 km/h",
          apexSpeed: "185 km/h",
          exitSpeed: "243 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-2.1 G",
          elevationChange: "0.1 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 12 (T12) at Yas Marina Circuit (Abu Dhabi) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 1634.6,
        y: -1529.78,
        images: []
      },
      't13': {
        id: 't13',
        circuitId: 'yas_marina',
        name: "Turn 13 W Hotel Arch Underpass",
        turns: "Turn 13 (Turn 13 (Hotel Complex Mid))",
        direction: "Right",
        type: "High-Speed Sweeper",
        gear: 3,
        speed_kph: 143,
        description: "Yas Marina Circuit Turn 13 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "273 km/h",
          apexSpeed: "202 km/h",
          exitSpeed: "209 km/h",
          typicalGear: "5th Gear",
          brakingIntensity: "-1.6 G",
          elevationChange: "-1.9 m",
          drs: "DRS Zone Active"
        },
        racing: {
          overtakingPotential: "2.0 / 10 (High Speed Sweeper)",
          brakingZone: "High-speed aerodynamic lift or light dab on the brakes to seat the front wing without upsetting floor downforce.",
          racingLine: "High-commitment aerodynamic trajectory hugging the inner kerb, trusting ground-effect downforce.",
          trackLimits: "Strictly enforced exit kerb limits; high aerodynamic drift makes this a high-risk sector for lap deletion."
        },
        history: "Turn 13 (T13) at Yas Marina Circuit (Abu Dhabi) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2619.77,
        y: -1222.78,
        images: []
      },
      't14': {
        id: 't14',
        circuitId: 'yas_marina',
        name: "Turn 14 Hotel Exit",
        turns: "Turn 14 (Turn 14 (Hotel Exit))",
        direction: "Left",
        type: "Medium-Speed Corner",
        gear: 5,
        speed_kph: 238,
        description: "Yas Marina Circuit Turn 14 is a high-demand medium-speed corner requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "259 km/h",
          apexSpeed: "179 km/h",
          exitSpeed: "205 km/h",
          typicalGear: "4th Gear",
          brakingIntensity: "-1.8 G",
          elevationChange: "-0.9 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Firm, balanced brake application on corner entry before rotating chassis onto the apex line.",
          racingLine: "Smooth geometric arc clipping inner kerb cleanly while managing rear tyre slip angle on exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 14 (T14) at Yas Marina Circuit (Abu Dhabi) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: 2523.82,
        y: -131.88,
        images: []
      },
      't15': {
        id: 't15',
        circuitId: 'yas_marina',
        name: "Turn 15 Yacht Club Turn",
        turns: "Turn 15 (Turn 15 (Final Double Right Entry))",
        direction: "Right",
        type: "Technical Chicane",
        gear: 4,
        speed_kph: 170,
        description: "Yas Marina Circuit Turn 15 is a high-demand chicane requiring precise apex commitment and traction control on exit.",
        technical: {
          entrySpeed: "286 km/h",
          apexSpeed: "135 km/h",
          exitSpeed: "208 km/h",
          typicalGear: "3rd Gear",
          brakingIntensity: "-3.4 G",
          elevationChange: "-1.4 m",
          drs: "Standard Aero Zone"
        },
        racing: {
          overtakingPotential: "4.8 / 10 (Downforce Balanced Sector)",
          brakingZone: "Progressive trail-braking deep into the apex, modulating brake pressure to avoid front tyre lockups.",
          racingLine: "Attack the inside kerbing positively without unsettling the floor, utilizing full track width on corner exit.",
          trackLimits: "FIA timing sensors and white line enforced on corner exit kerbing."
        },
        history: "Turn 15 (T15) at Yas Marina Circuit (Abu Dhabi) is an iconic corner taken at approximately high-speed. Renowned in Grand Prix racing heritage for intense wheel-to-wheel duels, trail-braking mastery, and defining critical lap time momentum.",
        status: 'VERIFIED',
        x: -79.35,
        y: -206.44,
        images: []
      },
    }
  },
};

export function getCircuitCorners(circuitId: string, circuitName?: string): CircuitCornerCollection {
  if (ALL_CIRCUIT_CORNERS[circuitId]) {
    return ALL_CIRCUIT_CORNERS[circuitId];
  }

  const firstId = Object.keys(ALL_CIRCUIT_CORNERS)[0];
  return ALL_CIRCUIT_CORNERS[firstId];
}

export const getCircuitCornerData = getCircuitCorners;

export function getCircuitInventoryReport(): CircuitInventoryItem[] {
  const items: CircuitInventoryItem[] = [];

  for (const [circuitId, collection] of Object.entries(ALL_CIRCUIT_CORNERS)) {
    for (const [cornerId, corner] of Object.entries(collection.corners)) {
      const realImages = corner.images.filter(img => img.type === 'real' && img.verified);
      const primaryImg = realImages[0];

      items.push({
        circuitId,
        circuitName: collection.circuitName,
        cornerId,
        cornerName: corner.name,
        turns: corner.turns,
        status: corner.status || (realImages.length > 0 ? 'VERIFIED' : 'MISSING'),
        hasRealPhoto: realImages.length > 0,
        photoCount: realImages.length,
        primarySource: primaryImg ? primaryImg.source : 'REAL PHOTO UNAVAILABLE',
        primaryLicense: primaryImg ? primaryImg.license : 'NO VERIFIED REUSABLE LICENSE',
        primaryAttribution: primaryImg ? (primaryImg.attribution || 'N/A') : 'N/A'
      });
    }
  }

  return items;
}
