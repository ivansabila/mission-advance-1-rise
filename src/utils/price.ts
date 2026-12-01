export const formatPrice = (price: number): string => {
    if (price === 0) return "Free";
    if (price >= 1000) {
        const priceInThousands = Math.floor(price / 1000);
        return `Rp ${priceInThousands}K`;
    }
    return `Rp ${price}`;
};

export const formatFullPrice = (price: number): string => {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(price);
};

export const parsePrice = (price: string): number => {
    return Number(price.replace(/\./g, "")) * 10;
};
