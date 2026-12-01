import type { COUNTRY_CODE_OPTIONS, GENDER_OPTIONS } from "../constants/options";

export type GenderValue = (typeof GENDER_OPTIONS)[number]["value"];
export type CountryCodeValue = (typeof COUNTRY_CODE_OPTIONS)[number]["value"];

export interface IRegisterValues {
    name: string;
    email: string;
    gender: GenderValue;
    countryCode: CountryCodeValue;
    phoneNumber: string;
    password: string;
    passwordConfirm: string;
}
export type RegisterErrors = Partial<Omit<IRegisterValues, "gender" | "countryCode">> & {
    gender?: string;
};
export type RegisterPayload = Omit<IRegisterValues, "passwordConfirm" | "countryCode" | "phoneNumber"> & {
    id: string;
    phone: string;
    createdAt: string;
};
export interface IRegisterResponse {
    id: string;
    name: string;
    email: string;
    gender: GenderValue;
    phone: string;
    password: string;
    createdAt: string;
}

export interface ILoginValues {
    email: string;
    password: string;
}
export type LoginErrors = Partial<ILoginValues>;
