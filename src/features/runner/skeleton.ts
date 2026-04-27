export type PartId =
  | 'pelvis'
  | 'torso'
  | 'head'
  | 'hair'
  | 'leftThigh'
  | 'leftShin'
  | 'leftFoot'
  | 'leftHeel'
  | 'rightThigh'
  | 'rightShin'
  | 'rightFoot'
  | 'rightHeel'
  | 'leftUpperArm'
  | 'leftForearm'
  | 'leftHand'
  | 'leftFingers'
  | 'rightUpperArm'
  | 'rightForearm'
  | 'rightHand'
  | 'rightFingers'

export type PartTransform = {
  /** World x of part origin (the joint where it attaches to its parent). */
  originX: number
  /** World y of part origin. */
  originY: number
  /** Length of the segment (origin -> tip). */
  length: number
  /** World rotation in radians. 0 = pointing +x; π/2 points it straight down. */
  rotation: number
  /** Visual half-thickness used for token placement perpendicular to the bone. */
  halfThickness: number
}

export type Pose = Record<PartId, PartTransform>

/**
 * Tunable biomechanics knobs that swap between named running styles
 * (marathon, sprint, easy jog, trail, etc.). All values are radians or pixels.
 */
export type RunningStyle = {
  hipSwing: number
  hipBias: number
  kneeBaseBend: number
  kneeRecoveryBend: number
  kneeDriveBend: number
  /** Second sinusoidal harmonic on knee flexion — produces the realistic M-curve seen in
   *  real gait analysis (loading-response bump + swing-phase peak). */
  kneeSecondHarmonic: number
  ankleRange: number
  ankleBias: number
  shoulderSwing: number
  shoulderBias: number
  elbowBaseBend: number
  elbowRecoveryBend: number
  elbowDriveRelax: number
  torsoLean: number
  /** Fore-aft torso pitch rocking at double-step frequency — breaks the rigid locked-trunk look. */
  torsoPitchAmp: number
  bobAmp: number
  headTiltAmp: number
}

const TWO_PI = Math.PI * 2

const SEGMENTS = {
  torso: 290,
  neck: 38,
  head: 120,
  hair: 55,
  upperArm: 160,
  forearm: 150,
  hand: 38,
  fingers: 26,
  thigh: 200,
  shin: 190,
  foot: 64,
  heel: 26,
}

const THICKNESS = {
  head: 140,
  hair: 40,
  torso: 140,
  upperArm: 56,
  forearm: 48,
  hand: 30,
  fingers: 22,
  thigh: 70,
  shin: 56,
  foot: 30,
  heel: 26,
}

/**
 * Compute world transforms for every body part at a given phase of the running cycle.
 *
 * The runner is rendered with x growing to the right and y growing downward.
 * "rotation = 0" points a bone along +x. π/2 points it straight down.
 *
 * Cycle conventions:
 *  - phase ∈ [0, 2π) covers one full stride pair (each leg strikes once).
 *  - Right and left limbs run in opposite phases (offset by π).
 *  - Pelvis is highest at mid-flight (sin(t) = ±1) and lowest at foot strike (sin(t) = 0).
 */
export function computePose(
  phase: number,
  runnerX: number,
  baseY: number,
  style: RunningStyle,
): Pose {
  const t = ((phase % TWO_PI) + TWO_PI) % TWO_PI

  const sinT = Math.sin(t)
  const bob = -(sinT * sinT) * style.bobAmp
  const pelvisX = runnerX
  const pelvisY = baseY + bob

  const torsoLean = style.torsoLean
    - Math.sin(t * 2) * 0.025
    + Math.cos(t * 2) * style.torsoPitchAmp
  const torso: PartTransform = {
    originX: pelvisX,
    originY: pelvisY,
    length: SEGMENTS.torso,
    rotation: torsoLean,
    halfThickness: THICKNESS.torso / 2,
  }
  const torsoTipX = torso.originX + Math.cos(torso.rotation) * torso.length
  const torsoTipY = torso.originY + Math.sin(torso.rotation) * torso.length

  const headTilt = Math.sin(t * 2) * style.headTiltAmp
  const head: PartTransform = {
    originX: torsoTipX + Math.cos(torso.rotation) * SEGMENTS.neck,
    originY: torsoTipY + Math.sin(torso.rotation) * SEGMENTS.neck,
    length: SEGMENTS.head,
    rotation: torso.rotation + headTilt,
    halfThickness: THICKNESS.head / 2,
  }
  const headTipX = head.originX + Math.cos(head.rotation) * head.length
  const headTipY = head.originY + Math.sin(head.rotation) * head.length
  // Hair streams backward from crown with a gentle sway.
  const hairSway = Math.sin(t + Math.PI) * 0.14
  const hair: PartTransform = {
    originX: headTipX,
    originY: headTipY,
    length: SEGMENTS.hair,
    rotation: head.rotation - 0.55 + hairSway,
    halfThickness: THICKNESS.hair / 2,
  }

  const legPair = (sidePhase: number) => {
    const swing = Math.sin(sidePhase)
    const recovery = Math.max(0, swing)
    const drive = Math.max(0, -swing)

    const thighRotation = Math.PI / 2 + swing * style.hipSwing + style.hipBias

    const kneeBend =
      style.kneeBaseBend +
      recovery * style.kneeRecoveryBend +
      drive * style.kneeDriveBend +
      style.kneeSecondHarmonic * Math.sin(sidePhase * 2 + 0.5)

    const ankleAngle = style.ankleBias + swing * style.ankleRange

    return { thighRotation, kneeBend, ankleAngle, swing }
  }

  const right = legPair(t)
  const left = legPair(t + Math.PI)

  const buildLeg = (
    thighRotation: number,
    kneeBend: number,
    ankleAngle: number,
  ): {
    thigh: PartTransform
    shin: PartTransform
    foot: PartTransform
    heel: PartTransform
  } => {
    const hipOffsetY = 6
    const thigh: PartTransform = {
      originX: pelvisX,
      originY: pelvisY + hipOffsetY,
      length: SEGMENTS.thigh,
      rotation: thighRotation,
      halfThickness: THICKNESS.thigh / 2,
    }
    const thighTipX = thigh.originX + Math.cos(thigh.rotation) * thigh.length
    const thighTipY = thigh.originY + Math.sin(thigh.rotation) * thigh.length

    const shin: PartTransform = {
      originX: thighTipX,
      originY: thighTipY,
      length: SEGMENTS.shin,
      rotation: thigh.rotation + kneeBend,
      halfThickness: THICKNESS.shin / 2,
    }
    const shinTipX = shin.originX + Math.cos(shin.rotation) * shin.length
    const shinTipY = shin.originY + Math.sin(shin.rotation) * shin.length

    const foot: PartTransform = {
      originX: shinTipX,
      originY: shinTipY,
      length: SEGMENTS.foot,
      rotation: ankleAngle,
      halfThickness: THICKNESS.foot / 2,
    }

    const heel: PartTransform = {
      originX: shinTipX,
      originY: shinTipY,
      length: SEGMENTS.heel,
      rotation: ankleAngle + Math.PI,
      halfThickness: THICKNESS.heel / 2,
    }

    return { thigh, shin, foot, heel }
  }

  const rightLeg = buildLeg(right.thighRotation, right.kneeBend, right.ankleAngle)
  const leftLeg = buildLeg(left.thighRotation, left.kneeBend, left.ankleAngle)

  const armPair = (sidePhase: number) => {
    const swing = Math.sin(sidePhase + Math.PI)
    const recovery = Math.max(0, swing)
    const drive = Math.max(0, -swing)

    const shoulderRotation = Math.PI / 2 - swing * style.shoulderSwing + style.shoulderBias

    const elbowBend =
      style.elbowBaseBend + recovery * style.elbowRecoveryBend - drive * style.elbowDriveRelax

    return { shoulderRotation, elbowBend, swing }
  }

  const rightArm = armPair(t)
  const leftArm = armPair(t + Math.PI)

  const buildArm = (
    shoulderRotation: number,
    elbowBend: number,
    swing: number,
  ): {
    upper: PartTransform
    forearm: PartTransform
    hand: PartTransform
    fingers: PartTransform
  } => {
    const shoulderX = torsoTipX + Math.cos(torso.rotation - Math.PI) * 8
    const shoulderY = torsoTipY + Math.sin(torso.rotation - Math.PI) * 8

    const upper: PartTransform = {
      originX: shoulderX,
      originY: shoulderY,
      length: SEGMENTS.upperArm,
      rotation: shoulderRotation,
      halfThickness: THICKNESS.upperArm / 2,
    }
    const upperTipX = upper.originX + Math.cos(upper.rotation) * upper.length
    const upperTipY = upper.originY + Math.sin(upper.rotation) * upper.length

    const forearm: PartTransform = {
      originX: upperTipX,
      originY: upperTipY,
      length: SEGMENTS.forearm,
      rotation: upper.rotation - elbowBend,
      halfThickness: THICKNESS.forearm / 2,
    }
    const forearmTipX = forearm.originX + Math.cos(forearm.rotation) * forearm.length
    const forearmTipY = forearm.originY + Math.sin(forearm.rotation) * forearm.length

    const hand: PartTransform = {
      originX: forearmTipX,
      originY: forearmTipY,
      length: SEGMENTS.hand,
      rotation: forearm.rotation + swing * 0.18,
      halfThickness: THICKNESS.hand / 2,
    }
    const handTipX = hand.originX + Math.cos(hand.rotation) * hand.length
    const handTipY = hand.originY + Math.sin(hand.rotation) * hand.length
    const fingers: PartTransform = {
      originX: handTipX,
      originY: handTipY,
      length: SEGMENTS.fingers,
      rotation: hand.rotation + swing * 0.12,
      halfThickness: THICKNESS.fingers / 2,
    }

    return { upper, forearm, hand, fingers }
  }

  const rightArmParts = buildArm(rightArm.shoulderRotation, rightArm.elbowBend, rightArm.swing)
  const leftArmParts = buildArm(leftArm.shoulderRotation, leftArm.elbowBend, leftArm.swing)

  return {
    pelvis: {
      originX: pelvisX,
      originY: pelvisY,
      length: 0,
      rotation: 0,
      halfThickness: 0,
    },
    torso,
    head,
    hair,
    rightThigh: rightLeg.thigh,
    rightShin: rightLeg.shin,
    rightFoot: rightLeg.foot,
    rightHeel: rightLeg.heel,
    leftThigh: leftLeg.thigh,
    leftShin: leftLeg.shin,
    leftFoot: leftLeg.foot,
    leftHeel: leftLeg.heel,
    rightUpperArm: rightArmParts.upper,
    rightForearm: rightArmParts.forearm,
    rightHand: rightArmParts.hand,
    rightFingers: rightArmParts.fingers,
    leftUpperArm: leftArmParts.upper,
    leftForearm: leftArmParts.forearm,
    leftHand: leftArmParts.hand,
    leftFingers: leftArmParts.fingers,
  }
}

/**
 * Convert a (along, perpendicular, rotation offset) tuple into a world position
 * + rotation, given a part transform.
 */
export function placeOnPart(
  part: PartTransform,
  along: number,
  perpendicular: number,
  rotateOffset: number,
) {
  const cos = Math.cos(part.rotation)
  const sin = Math.sin(part.rotation)
  const distance = Math.max(0, Math.min(1, along)) * part.length
  const perpDistance = perpendicular * part.halfThickness
  const x = part.originX + cos * distance - sin * perpDistance
  const y = part.originY + sin * distance + cos * perpDistance
  return {
    x,
    y,
    rotation: part.rotation + rotateOffset,
  }
}
