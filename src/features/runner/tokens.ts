import type { PartId } from './skeleton'

export type RunnerToken = {
  id: string
  text: string
  part: PartId
  /** Position along the bone, 0 = origin (joint near body), 1 = tip. */
  along: number
  /** Perpendicular offset from the bone center, -1 to +1 (in halfThickness units). */
  perp: number
  /** Extra rotation in radians, relative to the bone direction. */
  rotateOffset?: number
  fontSize: number
  color: string
  weight?: number
}

const MUTED = '#475569'
const DARK = '#1f2937'
const ACCENT_RED = '#dc2626'
const ACCENT_BLUE = '#1d4ed8'
const ACCENT_ORANGE = '#ea580c'
const ACCENT_GREEN = '#15803d'
const ACCENT_TEAL = '#0f766e'
const ACCENT_PURPLE = '#7c3aed'

let counter = 0
const next = () => `tok-${++counter}`

function token(
  text: string,
  part: PartId,
  along: number,
  perp: number,
  fontSize: number,
  color: string = MUTED,
  weight = 500,
  rotateOffset = 0,
): RunnerToken {
  return {
    id: next(),
    text,
    part,
    along,
    perp,
    fontSize,
    color,
    weight,
    rotateOffset,
  }
}

/**
 * Tokens curated from the original 2010 infographic. Hero phrases (CHICAGO MARATHON,
 * 4:17:34, 1000) sit on the chest/head. Race vocabulary fills the legs, gear and
 * timing fill the arms, and supporting metrics scatter across heels, hands, and
 * limbs to make the whole figure read as a single dense word-art runner.
 */
export const ORIGINAL_TOKENS: RunnerToken[] = [
  // ===== Head =====
  token('1000', 'head', 0.55, -0.05, 26, ACCENT_RED, 900),
  token('MILES', 'head', 0.7, 0.45, 11, MUTED, 800),
  token('INJURY', 'head', 0.18, -0.55, 12, ACCENT_RED, 800),
  token('1:48', 'head', 0.32, 0.45, 10),
  token('7 HOURS', 'head', 0.42, -0.5, 11, MUTED, 800),
  token('BREAKTHROUGH', 'head', 0.85, -0.4, 9, MUTED, 800),
  token('slow', 'head', 0.92, 0.55, 9, MUTED, 400, -0.2),
  token('DEC 2', 'head', 0.08, 0.6, 8),
  token('WHITE ROCK', 'head', 0.5, 0.55, 9, ACCENT_BLUE, 800),
  token('1/2 MARATHON', 'head', 0.6, 0.6, 7, MUTED, 700),
  token('BIB', 'head', 0.95, -0.25, 9),
  token('SEPT', 'head', 0.05, -0.45, 7),
  token('JAN', 'head', 0.15, 0.85, 7),
  token('FEB', 'head', 0.22, -0.85, 7),
  token('MAR', 'head', 0.28, 0.85, 7),
  token('APR', 'head', 0.35, -0.85, 7),
  token('MAY', 'head', 0.42, 0.85, 7),
  token('JUN', 'head', 0.48, -0.85, 7),
  token('JUL', 'head', 0.55, 0.85, 7),
  token('AUG', 'head', 0.62, -0.85, 7),
  token('OCT', 'head', 0.72, -0.85, 7),
  token('NOV', 'head', 0.78, 0.85, 7),
  token('DEC', 'head', 0.85, -0.85, 7),
  token('PRs', 'head', 0.95, 0.6, 8, ACCENT_GREEN, 800),

  // ===== Torso (the showcase) =====
  token('CHICAGO MARATHON', 'torso', 0.18, 0.0, 24, ACCENT_RED, 900),
  token('4:17:34', 'torso', 0.1, -0.45, 22, ACCENT_RED, 900),
  token('10.10.10', 'torso', 0.1, 0.55, 16, MUTED, 800),
  token('45,000 RUNNERS', 'torso', 0.04, -0.85, 8, MUTED, 700),
  token('45.6K', 'torso', 0.04, 0.85, 8, MUTED, 700),
  token('STARTING LINE', 'torso', 0.06, 0.45, 8),
  token('GRANT PARK', 'torso', 0.07, -0.65, 8, ACCENT_BLUE, 700),
  token('28.2 MILES', 'torso', 0.27, 0.5, 12, MUTED, 800),
  token('TD10', 'torso', 0.3, -0.7, 14, ACCENT_BLUE, 800),
  token('lukes', 'torso', 0.35, 0.0, 22, DARK, 900),
  token('locker', 'torso', 0.43, 0.0, 22, DARK, 900),
  token('BIB #4321', 'torso', 0.27, -0.85, 8, MUTED, 700),
  token('MARATHON TRAINING TEAM', 'torso', 0.51, 0.0, 9, MUTED, 800),
  token('MTT', 'torso', 0.51, -0.6, 11, ACCENT_BLUE, 800),
  token('GROUP 5', 'torso', 0.51, 0.6, 9, MUTED, 700),
  token('97 HUMID', 'torso', 0.6, -0.55, 11, MUTED, 800),
  token('100°F', 'torso', 0.6, 0.55, 13, ACCENT_RED, 900),
  token('CRAMPS', 'torso', 0.68, -0.3, 12, ACCENT_BLUE, 800),
  token('GU', 'torso', 0.68, 0.35, 11, ACCENT_GREEN, 800),
  token('CHEW', 'torso', 0.68, 0.6, 9, ACCENT_GREEN, 700),
  token('SALT TABLETS', 'torso', 0.76, -0.55, 9),
  token('POWERADE', 'torso', 0.76, 0.55, 9, ACCENT_ORANGE, 800),
  token('STUFFED PIZZA', 'torso', 0.83, 0.6, 8),
  token('CHICAGO HOT DOG', 'torso', 0.88, 0.6, 8),
  token('DEEP DISH', 'torso', 0.93, 0.6, 8),
  token('ORANGE', 'torso', 0.27, -0.5, 11, ACCENT_ORANGE, 800),
  token('BANANA', 'torso', 0.32, -0.85, 8, ACCENT_ORANGE, 700),
  token('5K', 'torso', 0.2, -0.85, 10),
  token('10K', 'torso', 0.16, 0.85, 10),
  token('20 KILOMETERS', 'torso', 0.25, -0.95, 8),
  token('PLANO', 'torso', 0.92, -0.4, 9),
  token('PATTON', 'torso', 0.95, 0.0, 8, MUTED, 800),
  token('LANDON', 'torso', 0.95, 0.45, 8),
  token('EXHAUSTED', 'torso', 0.88, -0.55, 9, MUTED, 800),
  token('STEVEN', 'torso', 0.05, 0.95, 7),
  token('LESLIE', 'torso', 0.12, 0.95, 7),
  token('RANDY', 'torso', 0.18, 0.95, 7),
  token('GREG F', 'torso', 0.3, 0.95, 7),
  token('CENTER', 'torso', 0.4, -0.92, 7, MUTED, 700),
  token('7.01 MI', 'torso', 0.46, -0.92, 8, ACCENT_GREEN, 700),
  token('8.05 MI', 'torso', 0.5, 0.92, 8, ACCENT_GREEN, 700),
  token('PEPSI', 'torso', 0.55, 0.92, 8, ACCENT_BLUE, 800),
  token('RODNEY', 'torso', 0.6, -0.92, 7),
  token('NOLAN', 'torso', 0.66, 0.92, 7),
  token('JEFF', 'torso', 0.72, -0.92, 7),
  token('CARLA', 'torso', 0.78, 0.92, 7),
  token('SCOTT', 'torso', 0.84, -0.92, 7),
  token('MARIA', 'torso', 0.9, 0.92, 7),
  token('GU-CHOMPS', 'torso', 0.4, 0.55, 8, ACCENT_GREEN, 700),
  token('1106 mi', 'torso', 0.95, -0.85, 10, ACCENT_GREEN, 900),
  token('166 hrs', 'torso', 0.95, 0.85, 10, ACCENT_GREEN, 900),
  token('5 PAIRS', 'torso', 0.36, 0.6, 9, ACCENT_PURPLE, 800),
  token('SHOES', 'torso', 0.42, 0.6, 8, ACCENT_PURPLE, 700),
  token('ROUTE 66', 'torso', 0.39, -0.55, 8, MUTED, 700),
  token('1:42:00', 'torso', 0.46, -0.55, 8, MUTED, 700),
  token('TRAINING LOG', 'torso', 0.64, 0.0, 10, MUTED, 800),
  token('HEART RATE', 'torso', 0.72, 0.0, 9, ACCENT_RED, 800),
  token('165 BPM', 'torso', 0.78, 0.0, 9, ACCENT_RED, 800),

  // ===== Right arm =====
  token('GARMIN', 'rightUpperArm', 0.2, -0.5, 14, MUTED, 800),
  token('FORERUNNER', 'rightUpperArm', 0.32, 0.5, 9, MUTED, 700),
  token('405', 'rightUpperArm', 0.42, -0.4, 12, MUTED, 800),
  token('GPS', 'rightUpperArm', 0.55, 0.5, 10),
  token('SATELLITE', 'rightUpperArm', 0.7, -0.4, 8),
  token('PACE', 'rightUpperArm', 0.82, 0.4, 10, ACCENT_BLUE, 800),
  token('8:25 /mi', 'rightUpperArm', 0.92, -0.4, 9, ACCENT_BLUE, 800),
  token('NEWTON', 'rightForearm', 0.12, -0.45, 12, ACCENT_BLUE, 800),
  token('GRAVITY', 'rightForearm', 0.24, 0.45, 10, ACCENT_BLUE, 700),
  token('$175', 'rightForearm', 0.36, -0.45, 10),
  token('SOLE', 'rightForearm', 0.5, 0.45, 9),
  token('TRACTION', 'rightForearm', 0.62, -0.45, 9),
  token('SPEED', 'rightForearm', 0.74, 0.45, 11, ACCENT_RED, 800),
  token('TRAIL', 'rightForearm', 0.86, -0.45, 8),
  token('DRY', 'rightForearm', 0.95, 0.45, 8),
  token('FORM', 'rightHand', 0.4, -0.3, 9, ACCENT_TEAL, 800),
  token('GRIP', 'rightHand', 0.7, 0.3, 8, ACCENT_TEAL, 700),

  // ===== Left arm =====
  token('LEGACY', 'leftUpperArm', 0.18, 0.5, 12, MUTED, 800),
  token('LIFE', 'leftUpperArm', 0.3, -0.45, 10, MUTED, 700),
  token('GAP', 'leftUpperArm', 0.45, -0.5, 11, MUTED, 800),
  token('STORE', 'leftUpperArm', 0.55, 0.45, 9),
  token('B&D', 'leftUpperArm', 0.68, 0.45, 14, ACCENT_RED, 900),
  token('1:48:49', 'leftUpperArm', 0.82, -0.4, 11, MUTED, 800),
  token('PR', 'leftUpperArm', 0.93, 0.45, 10, ACCENT_GREEN, 900),
  token('DALLAS', 'leftForearm', 0.13, -0.45, 13, MUTED, 800),
  token('ROCK & ROLL', 'leftForearm', 0.32, 0.45, 11, ACCENT_BLUE, 800),
  token('1/2', 'leftForearm', 0.5, -0.5, 14, ACCENT_BLUE, 900),
  token('MUSIC', 'leftForearm', 0.62, 0.45, 9),
  token('CROWDS', 'leftForearm', 0.74, -0.45, 9),
  token('FAIR PARK', 'leftForearm', 0.86, 0.45, 9, ACCENT_ORANGE, 800),
  token('FINISH', 'leftForearm', 0.96, -0.4, 9, ACCENT_GREEN, 800),
  token('HIGH FIVE', 'leftHand', 0.4, 0.3, 9, ACCENT_ORANGE, 700),
  token('FLOW', 'leftHand', 0.7, -0.3, 8, ACCENT_TEAL, 700),

  // ===== Right thigh / shin / foot =====
  token('MARATHON', 'rightThigh', 0.1, -0.5, 16, ACCENT_BLUE, 900),
  token('TRAINING', 'rightThigh', 0.22, 0.5, 11, MUTED, 800),
  token('SESSIONS', 'rightThigh', 0.34, -0.5, 10),
  token('5.48 MILES', 'rightThigh', 0.46, 0.5, 11, MUTED, 800),
  token('LONG RUNS', 'rightThigh', 0.58, -0.5, 10),
  token('5:30 AM', 'rightThigh', 0.7, 0.5, 10, ACCENT_ORANGE, 800),
  token('MILEAGE', 'rightThigh', 0.82, -0.5, 9),
  token('22 MI', 'rightThigh', 0.92, 0.5, 11, ACCENT_GREEN, 900),

  token('STEEP HILLS', 'rightShin', 0.08, -0.5, 12, MUTED, 800),
  token('NEW WINDY', 'rightShin', 0.2, 0.5, 10),
  token('9000', 'rightShin', 0.34, -0.5, 14, ACCENT_GREEN, 900),
  token('FT', 'rightShin', 0.34, 0.05, 9, ACCENT_GREEN, 800),
  token('CLIMBED', 'rightShin', 0.45, 0.5, 9),
  token('TEMPO', 'rightShin', 0.56, -0.5, 10, ACCENT_BLUE, 800),
  token('INTERVALS', 'rightShin', 0.68, 0.5, 9),
  token('REPEATS', 'rightShin', 0.79, -0.5, 9),
  token('TRACK', 'rightShin', 0.9, 0.5, 9, ACCENT_BLUE, 700),
  token('400m', 'rightShin', 0.96, -0.45, 9, ACCENT_BLUE, 800),

  token('Dallas R&R 1/2', 'rightFoot', 0.5, -0.5, 8, ACCENT_BLUE, 800),
  token('FINISH', 'rightFoot', 0.85, 0.5, 8, ACCENT_GREEN, 800),
  token('STRIDE', 'rightFoot', 0.2, 0.5, 7),
  token('RECOVERY', 'rightHeel', 0.4, 0.0, 9, MUTED, 800),
  token('ICE', 'rightHeel', 0.85, 0.5, 8, ACCENT_BLUE, 700),

  // ===== Left thigh / shin / foot =====
  token('RUNNING', 'leftThigh', 0.12, 0.0, 16, DARK, 900, -0.18),
  token('FOCUS', 'leftThigh', 0.26, 0.5, 11),
  token('GRIT', 'leftThigh', 0.36, -0.5, 11, ACCENT_RED, 800),
  token('HARD WORK', 'leftThigh', 0.48, -0.5, 10, MUTED, 800),
  token('DEDICATION', 'leftThigh', 0.62, 0.5, 10),
  token('PASSION', 'leftThigh', 0.76, -0.5, 10, ACCENT_RED, 800),
  token('EVERY DAY', 'leftThigh', 0.88, 0.5, 9),
  token('NO EXCUSES', 'leftThigh', 0.96, -0.45, 8, ACCENT_RED, 700),

  token('WHITE ROCK LAKE', 'leftShin', 0.08, -0.45, 11, ACCENT_BLUE, 800),
  token('STRETCHING', 'leftShin', 0.22, 0.5, 10),
  token('WHY I RUN', 'leftShin', 0.36, -0.5, 11, ACCENT_ORANGE, 900),
  token('BONNER PARK', 'leftShin', 0.5, 0.5, 9),
  token('TRAINING', 'leftShin', 0.62, -0.5, 9),
  token('GROUP', 'leftShin', 0.72, 0.5, 9),
  token('SUNDAYS', 'leftShin', 0.82, -0.5, 9, ACCENT_ORANGE, 800),
  token('MEET-UP', 'leftShin', 0.92, 0.5, 8),

  token('HARRINGTON PARK', 'leftFoot', 0.5, -0.5, 8, MUTED, 800),
  token('STRIDE', 'leftFoot', 0.85, 0.5, 8, MUTED, 700),
  token('FOOT STRIKE', 'leftFoot', 0.2, 0.5, 7),
  token('CADENCE', 'leftHeel', 0.4, 0.0, 9, MUTED, 800),
  token('180', 'leftHeel', 0.85, -0.5, 10, ACCENT_BLUE, 900),

  // ===== Hair =====
  token('WIND', 'hair', 0.25, 0.3, 8),
  token('FLY', 'hair', 0.5, -0.3, 8),
  token('BREEZE', 'hair', 0.75, 0.3, 7),
  token('AIR', 'hair', 0.9, -0.2, 7),

  // ===== Right fingers =====
  token('DRIVE', 'rightFingers', 0.3, 0.3, 8, ACCENT_RED, 800),
  token('180', 'rightFingers', 0.75, -0.3, 7, ACCENT_BLUE),

  // ===== Left fingers =====
  token('RELAX', 'leftFingers', 0.3, -0.3, 8, ACCENT_TEAL, 800),
  token('SPM', 'leftFingers', 0.75, 0.3, 7),

  // ===== Additional head tokens =====
  token('DEDICATION', 'head', 0.2, -0.25, 9),
  token('FOCUS', 'head', 0.3, 0.25, 9),
  token('167 HRS', 'head', 0.37, -0.22, 9, ACCENT_GREEN, 800),
  token('DISCIPLINE', 'head', 0.45, 0.28, 8),
  token('CORRAL A', 'head', 0.52, -0.38, 8),
  token('CHIP TIME', 'head', 0.6, -0.28, 7),
  token('GUN TIME', 'head', 0.65, 0.28, 7),
  token('26.2', 'head', 0.88, 0.28, 9, ACCENT_BLUE, 800),
  token('13.1', 'head', 0.75, 0.48, 8),
  token('BEST RUN', 'head', 0.1, 0.25, 8, ACCENT_GREEN, 800),
  token('SUFFER', 'head', 0.82, -0.38, 8),
  token('RACE DAY', 'head', 0.22, 0.6, 8, ACCENT_RED, 800),
  token('TAPER', 'head', 0.38, 0.62, 8),
  token('PEAK WEEK', 'head', 0.55, -0.58, 7),
  token('SPEED WORK', 'head', 0.48, 0.58, 7),

  // ===== Additional torso tokens =====
  token('8:47/MI', 'torso', 0.12, 0.2, 9),
  token('9:12', 'torso', 0.22, -0.22, 8),
  token('CARB LOAD', 'torso', 0.22, 0.25, 8),
  token('MILE 6', 'torso', 0.26, -0.22, 8),
  token('HALFWAY', 'torso', 0.3, 0.22, 8, ACCENT_GREEN, 800),
  token('42.195K', 'torso', 0.15, -0.28, 8),
  token('MENTAL', 'torso', 0.37, -0.28, 9, ACCENT_RED, 800),
  token('TOUGH', 'torso', 0.4, 0.28, 8, ACCENT_RED),
  token('STRONG', 'torso', 0.56, -0.38, 9, ACCENT_GREEN, 800),
  token('HYDRATE', 'torso', 0.59, 0.38, 9, ACCENT_BLUE, 800),
  token('MILE 20', 'torso', 0.63, 0.38, 9),
  token('THE WALL', 'torso', 0.7, 0.38, 9, ACCENT_RED, 800),
  token('PUSH THRU', 'torso', 0.75, -0.38, 9, ACCENT_GREEN, 800),
  token('FINISH LINE', 'torso', 0.79, 0.38, 9, ACCENT_GREEN, 800),
  token('MEDAL', 'torso', 0.83, -0.38, 10),
  token('FINISHER', 'torso', 0.87, -0.78, 8, ACCENT_GREEN),
  token('RECOVERY', 'torso', 0.91, -0.38, 8),
  token('ICE BATH', 'torso', 0.91, 0.38, 8, ACCENT_BLUE),
  token('SPLITS', 'torso', 0.52, -0.78, 8),
  token('8:58', 'torso', 0.19, -0.12, 9),
  token('KENYAN WAY', 'torso', 0.44, -0.78, 7),
  token('DEHYDRATION', 'torso', 0.57, -0.82, 7),
  token('COLD PACK', 'torso', 0.73, -0.78, 7),
  token('MASSAGE', 'torso', 0.95, -0.38, 8),
  token('BONK', 'torso', 0.67, -0.38, 10, ACCENT_ORANGE, 800),
  token('WATER STOP', 'torso', 0.62, -0.78, 7, ACCENT_BLUE),

  // ===== Additional right arm tokens =====
  token('HR 165', 'rightUpperArm', 0.38, 0.45, 8, ACCENT_RED),
  token('TEMPO', 'rightUpperArm', 0.55, -0.42, 9, ACCENT_BLUE, 800),
  token('INTERVALS', 'rightUpperArm', 0.68, 0.42, 8),
  token('ANTI-CHAFE', 'rightUpperArm', 0.78, -0.4, 7),
  token('COMPRESSION', 'rightForearm', 0.28, 0.48, 7),
  token('SOCKS', 'rightForearm', 0.42, -0.48, 8),
  token('HYDRATION', 'rightForearm', 0.57, 0.48, 8, ACCENT_BLUE, 800),
  token('GLIDE', 'rightForearm', 0.72, -0.48, 8),

  // ===== Additional left arm tokens =====
  token('COLD', 'leftUpperArm', 0.22, -0.45, 9),
  token('WINDY', 'leftUpperArm', 0.37, 0.45, 9, ACCENT_BLUE, 800),
  token('CHILLY', 'leftUpperArm', 0.5, -0.45, 8),
  token('OVERCAST', 'leftUpperArm', 0.62, 0.45, 8),
  token('SUNRISE', 'leftUpperArm', 0.75, -0.42, 8, ACCENT_ORANGE),
  token('COWBELL', 'leftForearm', 0.2, 0.48, 8),
  token('SPECTATORS', 'leftForearm', 0.42, -0.48, 7),
  token('FAMILY', 'leftForearm', 0.57, 0.48, 9, ACCENT_RED, 800),
  token('SUPPORT', 'leftForearm', 0.72, -0.45, 8),

  // ===== Additional right thigh (outer lane at ±0.82) =====
  token('8:30 PACE', 'rightThigh', 0.16, 0.82, 7),
  token('TEMPO', 'rightThigh', 0.28, -0.82, 8),
  token('FARTLEK', 'rightThigh', 0.4, 0.82, 8, ACCENT_TEAL),
  token('HILL WORK', 'rightThigh', 0.52, -0.82, 7),
  token('12 MILES', 'rightThigh', 0.64, 0.82, 8),
  token('TREADMILL', 'rightThigh', 0.76, -0.82, 7),
  token('HOT YOGA', 'rightThigh', 0.88, 0.82, 7),

  // ===== Additional right shin (outer lane at ±0.82) =====
  token('ROLLING', 'rightShin', 0.14, 0.82, 7),
  token('DALLAS', 'rightShin', 0.27, -0.82, 8, ACCENT_BLUE),
  token('SPEED', 'rightShin', 0.4, 0.82, 8, ACCENT_RED),
  token('LSD', 'rightShin', 0.52, -0.82, 8),
  token('PLANKS', 'rightShin', 0.64, 0.82, 7),
  token('CORE', 'rightShin', 0.75, -0.82, 8),
  token('PIRIFORMIS', 'rightShin', 0.87, 0.82, 7),

  // ===== Additional left thigh (outer lane at ±0.82) =====
  token('TRAINING', 'leftThigh', 0.18, 0.82, 7),
  token('4:30 AM', 'leftThigh', 0.3, -0.82, 8, ACCENT_ORANGE),
  token('SACRIFICE', 'leftThigh', 0.42, 0.82, 7),
  token('10 MILES', 'leftThigh', 0.54, -0.82, 8, ACCENT_GREEN),
  token('6:00 AM', 'leftThigh', 0.66, 0.82, 7, ACCENT_ORANGE),
  token('SUNDAYS', 'leftThigh', 0.78, -0.82, 8),
  token('18 MILES', 'leftThigh', 0.9, 0.82, 8, ACCENT_GREEN),

  // ===== Additional left shin (outer lane at ±0.82) =====
  token('COLD MORNING', 'leftShin', 0.14, 0.82, 7),
  token('LBJ TRAIL', 'leftShin', 0.28, -0.82, 7, ACCENT_TEAL),
  token('ADDISON', 'leftShin', 0.42, 0.82, 8),
  token('COTTONWOOD', 'leftShin', 0.55, -0.82, 7),
  token('FARMERS MKT', 'leftShin', 0.66, 0.82, 7),
  token('NYE RUN', 'leftShin', 0.77, -0.82, 8, ACCENT_PURPLE),
  token('YEAR END', 'leftShin', 0.87, 0.82, 7),
]
