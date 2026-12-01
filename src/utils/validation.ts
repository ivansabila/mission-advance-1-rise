export const isValidEmail = (email: string): boolean => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

export const isValidPhone = (phone: string): boolean => {
    const regex = /^\+?[1-9]\d{6,14}$/;
    const cleaned = phone.replace(/[\s\-()]/g, "");
    return regex.test(cleaned);
};

export const isValidPrice = (price: string): boolean => {
    const regex = /^(\d+|\d{1,3}(\.\d{3})+)$/;
    const trimmed = price.trim();
    return regex.test(trimmed);
};
