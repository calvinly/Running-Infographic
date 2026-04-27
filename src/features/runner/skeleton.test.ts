import { describe, expect, it } from 'vitest'
import { computePose } from './skeleton'
import { RUNNING_STYLES } from './runningStyles'

const STYLE = RUNNING_STYLES.marathon.style
const SPRINT = RUNNING_STYLES.sprint.style

describe('computePose', () => {
  it('places right and left legs in opposite phases mid-stride', () => {
    const pose = computePose(Math.PI / 2, 500, 400, STYLE)
    expect(pose.rightThigh.rotation).not.toBe(pose.leftThigh.rotation)
    // At π/2 the right leg should be swung forward (greater rotation).
    expect(pose.rightThigh.rotation).toBeGreaterThan(pose.leftThigh.rotation)
  })

  it('returns the same pose at phase 0 and 2π', () => {
    const a = computePose(0, 500, 400, STYLE)
    const b = computePose(Math.PI * 2, 500, 400, STYLE)
    expect(a.rightThigh.rotation).toBeCloseTo(b.rightThigh.rotation, 6)
    expect(a.leftShin.rotation).toBeCloseTo(b.leftShin.rotation, 6)
  })

  it('moves the runner horizontally with runnerX', () => {
    const left = computePose(0.5, 200, 400, STYLE)
    const right = computePose(0.5, 800, 400, STYLE)
    expect(right.torso.originX - left.torso.originX).toBe(600)
  })

  it('sprint style swings the hip wider than marathon', () => {
    const marathonPose = computePose(Math.PI / 2, 500, 400, STYLE)
    const sprintPose = computePose(Math.PI / 2, 500, 400, SPRINT)
    const marathonSwing = Math.abs(marathonPose.rightThigh.rotation - Math.PI / 2)
    const sprintSwing = Math.abs(sprintPose.rightThigh.rotation - Math.PI / 2)
    expect(sprintSwing).toBeGreaterThan(marathonSwing)
  })

  it('exposes both feet and heels for token placement', () => {
    const pose = computePose(0.7, 500, 400, STYLE)
    expect(pose.leftHeel).toBeDefined()
    expect(pose.rightHeel).toBeDefined()
    // Heel points opposite to foot.
    expect(Math.abs(pose.rightFoot.rotation - pose.rightHeel.rotation)).toBeCloseTo(Math.PI, 6)
  })
})
