import { COUNTRY_CODE_OPTIONS } from "../constants/options";
import type { CountryCodeValue } from "../types/auth.types";

export const formatPhoneWithDialCode = (countryCode: CountryCodeValue, phoneNumber: string): string => {
    const selectedCountry = COUNTRY_CODE_OPTIONS.find((option) => option.value === countryCode);
    const dialCode = selectedCountry?.label;
    const normalizedPhone = phoneNumber.replace(/^0+/, "").trim();

    return `${dialCode}${normalizedPhone}`;
};
