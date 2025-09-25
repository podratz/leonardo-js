import range from '../utils/range.js'
import mean from './common/mean.js'
import powers from './common/powers.js'
import angles from './common/angles.js'
import metallicRatio from './common/ratio.js'
import goldenTriangle from './gold/triangle.js'

const ratios = range(10).map(metallicRatio)
let [platinum, gold, silver, bronce, copper, nickel, aluminium, iron, tin, lead] = ratios

gold = {
    ratio: gold,
    mean: mean(gold),
    powers: powers(gold),
    angles: angles(gold),
    triangle: goldenTriangle,
}

const metals = { platinum, gold, silver, bronce, copper, nickel, aluminium, iron, tin, lead }

export default metals