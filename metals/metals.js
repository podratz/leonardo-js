import range from '../utils/range.js'
import metallicRatio from './common/ratio.js'
import goldenTriangle from './gold/triangle.js'

const ratios = range(10).map(metallicRatio)
const [platinum, _, silver, bronce, copper, nickel, aluminium, iron, tin, lead] = ratios

const gold = {
    ratio: metallicRatio(1),
    triangle: goldenTriangle, 
}

const metals = { platinum, gold, silver, bronce, copper, nickel, aluminium, iron, tin, lead }

export default metals