import Button from "../atoms/Button";
import Image from "../atoms/Image";
import FormField from "../molecules/FormField";
import PasswordField from "../molecules/PasswordField";
import googleImage from "../../assets/google.svg";
import Anchor from "../atoms/Anchor";
import Text from "../atoms/Text";
import SelectField from "../molecules/SelectField";
import { COUNTRY_CODE_OPTIONS, GENDER_OPTIONS } from "../../constants/options";
import PhoneField from "../molecules/PhoneField";
import useRegisterFormV2 from "../../hooks/useRegisterFormV2";

const RegisterFormV2 = () => {
    const { values, handleChange, handleSubmit, handleGoToLogin, errors, isSubmitting } = useRegisterFormV2({
        name: "john doe",
        email: "johndoe@gmail.com",
        gender: "male",
        countryCode: "sg",
        phoneNumber: "82345465833",
        password: "password",
        passwordConfirm: "password",
    });

    return (
        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                    <FormField label="Nama Lengkap" id="full-name" required value={values.name} onChange={(e) => handleChange("name", e.target.value)} error={errors?.name} />
                    <FormField label="E-Mail" id="email" required type="email" autoComplete="email" value={values.email} onChange={(e) => handleChange("email", e.target.value)} error={errors?.email} />
                    <SelectField label="Jenis Kelamin" id="gender" required options={GENDER_OPTIONS} value={values.gender} onChange={(value) => handleChange("gender", value)} error={errors?.gender} />
                    <PhoneField
                        label="No. Hp"
                        id="phone"
                        required
                        options={COUNTRY_CODE_OPTIONS}
                        value={values.phoneNumber}
                        onChange={(e) => handleChange("phoneNumber", e.target.value)}
                        selectValue={values.countryCode}
                        selectOnChange={(value) => handleChange("countryCode", value)}
                        error={errors?.phoneNumber}
                    />
                    <PasswordField label="Kata Sandi" id="password" required autoComplete="new-password" value={values.password} onChange={(e) => handleChange("password", e.target.value)} error={errors?.password} />
                    <PasswordField
                        label="Konfirmasi Kata Sandi"
                        id="password-confirm"
                        required
                        autoComplete="new-password"
                        value={values.passwordConfirm}
                        onChange={(e) => handleChange("passwordConfirm", e.target.value)}
                        error={errors?.passwordConfirm}
                    />
                    <Anchor className="self-end" to="#">
                        Lupa Password?
                    </Anchor>
                </div>
                <div className="flex flex-col gap-4">
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Loading..." : "Daftar"}
                    </Button>
                    <Button variant="secondary" type="button" onClick={handleGoToLogin}>
                        Masuk
                    </Button>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <hr className="flex-1 border border-border" />
                <Text>atau</Text>
                <hr className="flex-1 border border-border" />
            </div>
            <Button className="flex justify-center items-center gap-2" variant="outline" type="button">
                <Image className="h-5 w-auto object-contain" src={googleImage} alt="google image" />
                Masuk dengan Google
            </Button>
        </form>
    );
};

export default RegisterFormV2;
