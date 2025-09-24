import PHI from './PHI.js'

const goldenTriangle = {
  points: {
    left:  [-0.5, 0],
    right: [0.5, 0],
    top:   [0, Math.sqrt(PHI ** 2 - 0.5 ** 2)],
  },
  sides: {
    equal: PHI,
    base: 1,
  },
  angles: [36, 72, 72],
  ratio: PHI,
}

export default [goldenTriangle.points.left, goldenTriangle.points.right, goldenTriangle.points.top]