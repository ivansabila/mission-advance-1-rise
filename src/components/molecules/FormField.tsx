import Input, { type IInputProps } from "../atoms/Input";
import Label from "../atoms/Label";
import Text from "../atoms/Text";

export interface IFormFieldProps extends IInputProps {
    label: string;
    id: string;
    error?: string;
}

const FormField = (props: IFormFieldProps) => {
    const { label, id, type = "text", required = false, error, ...restProps } = props;

    return (
        <div className="flex flex-col gap-1">
            <Label htmlFor={id} required={required}>
                {label}
            </Label>
            <Input id={id} name={id} type={type} required={required} error={error} {...restProps} />
            {error && (
                <Text className="text-error" weight="semibold" size="xs">
                    {error}
                </Text>
            )}
        </div>
    );
};

export default FormField;
