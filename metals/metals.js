import range from '../utils/range.js'
import metallicRatio from './common/ratio.js'

const [platinum, gold, silver, bronce, copper, nickel, aluminium, iron, tin, lead] = range(10).map(metallicRatio)

export default { platinum, gold, silver, bronce, copper, nickel, aluminium, iron, tin, lead }