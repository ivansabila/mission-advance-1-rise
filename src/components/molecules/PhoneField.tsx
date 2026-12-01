import Input, { type IInputProps } from "../atoms/Input";
import Label from "../atoms/Label";
import Text from "../atoms/Text";
import Select, { type ISelectOption } from "./Select";

export interface IPhoneFieldProps<T extends string> extends IInputProps {
    label: string;
    id: string;
    error?: string;
    required?: boolean;
    options: readonly ISelectOption<T>[];
    selectValue: T;
    selectOnChange: (value: T) => void;
}

const PhoneField = <T extends string>(props: IPhoneFieldProps<T>) => {
    const { label, id, error, required, options, selectValue, selectOnChange, ...restProps } = props;

    return (
        <div className="flex flex-col gap-1">
            <Label htmlFor={id} required={required}>
                {label}
            </Label>
            <div className="flex gap-3">
                <Select id={id} options={options} value={selectValue} onChange={selectOnChange} error={error} />
                <Input id={id} name={id} required={required} error={error} {...restProps} />
            </div>
            {error && (
                <Text className="text-error" weight="semibold" size="xs">
                    {error}
                </Text>
            )}
        </div>
    );
};

export default PhoneField;
