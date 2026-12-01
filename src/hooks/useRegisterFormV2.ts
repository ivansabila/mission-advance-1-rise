import { useState } from "react";
import type { RegisterErrors, IRegisterValues, RegisterPayload } from "../types/auth.types";
import { isValidEmail, isValidPhone } from "../utils/validation";
import authServices from "../services/auth.services";
import { formatPhoneWithDialCode } from "../utils/phone";
import { useNavigate } from "react-router";

const useRegisterFormV2 = (initialValues: IRegisterValues) => {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState<RegisterErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleChange = (key: keyof IRegisterValues, value: string) => {
        setValues((prev) => ({
            ...prev,
            [key]: value,
        }));
        setErrors((prev) => ({
            ...prev,
            [key]: undefined,
        }));
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isSubmitting) return;
        const validationErrors: RegisterErrors = {};

        if (!values.name.trim()) {
            validationErrors.name = "Nama Lengkap wajib diisi";
        } else if (values.name.trim().length < 4) {
            validationErrors.name = "Nama Lengkap minimal 4 karakter";
        }

        if (!values.email.trim()) {
            validationErrors.email = "Email wajib diisi";
        } else if (!isValidEmail(values.email)) {
            validationErrors.email = "Email tidak valid";
        }

        if (!values.gender.trim()) {
            validationErrors.gender = "Jenis Kelamin wajib diisi";
        }

        if (!values.countryCode.trim()) {
            validationErrors.phoneNumber = "Kode Negara wajib diisi";
        } else if (!values.phoneNumber.trim()) {
            validationErrors.phoneNumber = "No. Hp wajib diisi";
        } else if (!isValidPhone(values.phoneNumber)) {
            validationErrors.phoneNumber = "No. Hp tidak valid";
        }

        if (!values.password) {
            validationErrors.password = "Kata Sandi wajib diisi";
        } else if (!values.passwordConfirm) {
            validationErrors.passwordConfirm = "Konfirmasi Kata Sandi wajib diisi";
        } else if (values.password !== values.passwordConfirm) {
            validationErrors.passwordConfirm = "Konfirmasi Kata Sandi tidak cocok";
        }

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});
        setIsSubmitting(true);
        try {
            const existingUser = await authServices.isEmailRegistered(values.email);
            if (existingUser) {
                setErrors({ email: "Email sudah terdaftar" });
                return;
            }
            const payload: RegisterPayload = {
                id: Date.now().toString(),
                name: values.name.trim(),
                email: values.email.trim().toLowerCase(),
                gender: values.gender,
                phone: formatPhoneWithDialCode(values.countryCode, values.phoneNumber),
                password: values.password,
                createdAt: Date.now().toString(),
            };
            await authServices.register(payload);
            navigate("/login/v2");
        } catch (error) {
            console.log(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleGoToLogin = () => {
        navigate("/login/v2");
    };

    return {
        values,
        handleChange,
        handleSubmit,
        handleGoToLogin,
        errors,
        isSubmitting,
    };
};

export default useRegisterFormV2;
