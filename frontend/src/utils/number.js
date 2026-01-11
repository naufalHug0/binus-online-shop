export function formatWithDots(number) { 
    try {
        return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
    } catch (err) {
        return "0"
    }
}