const mean = q => (a, b) => {
    if (b === undefined) return a / q
    return (a + b) / q
}

export default mean