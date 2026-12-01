import Label from "../atoms/Label";
import Text from "../atoms/Text";
import Select, { type ISelectProps } from "./Select";

export interface ISelectFieldProps<T extends string> extends ISelectProps<T> {
    label: string;
    error?: string;
    required?: boolean;
}

const SelectField = <T extends string>(props: ISelectFieldProps<T>) => {
    const { label, id, error, required, ...restProps } = props;

    return (
        <div className="flex flex-col gap-1">
            <Label htmlFor={id} required={required}>
                {label}
            </Label>
            <Select id={id} error={error} {...restProps} />
            {error && (
                <Text className="text-error" weight="semibold" size="xs">
                    {error}
                </Text>
            )}
        </div>
    );
};

export default SelectField;
