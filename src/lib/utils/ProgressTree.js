export function treeProgress(stock, quantity) {
if (typeof stock !== "number" || typeof quantity !== "number" || stock <= 0) {
    return 0;
}
const sold = stock - quantity;
return Math.max(0, Math.round((sold / stock) * 100));
}