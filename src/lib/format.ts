export const formatPrice = (n: number) => `$${n.toFixed(2).replace(/\.00$/, "")}`;
