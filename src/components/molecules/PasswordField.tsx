import { Eye, EyeOff } from "lucide-react";
import Input, { type IInputProps } from "../atoms/Input";
import Label from "../atoms/Label";
import Button from "../atoms/Button";
import { useState } from "react";
import Text from "../atoms/Text";

export interface IPasswordFieldProps extends IInputProps {
    label: string;
    id: string;
    error?: string;
}

const PasswordField = (props: IPasswordFieldProps) => {
    const { label, id, required = false, error, ...restProps } = props;

    const [isShowPassword, setIsShowPassword] = useState(false);

    const togglePasswordVisibility = () => {
        setIsShowPassword(!isShowPassword);
    };

    return (
        <div className="flex flex-col gap-1">
            <Label htmlFor={id} required={required}>
                {label}
            </Label>
            <div className="relative flex items-center">
                <Input className="pr-12" id={id} name={id} type={isShowPassword ? "text" : "password"} required={required} error={error} {...restProps} />
                <Button className="absolute right-0 text-muted" variant="ghost" size="icon" type="button" onClick={togglePasswordVisibility}>
                    {isShowPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </Button>
            </div>
            {error && (
                <Text className="text-error" weight="semibold" size="xs">
                    {error}
                </Text>
            )}
        </div>
    );
};

export default PasswordField;
