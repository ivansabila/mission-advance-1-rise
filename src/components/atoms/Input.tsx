import cn from "../../utils/cn";

export type InputType = "text" | "password" | "email";

export interface IInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    className?: string;
    type?: InputType;
    error?: string;
}

const Input = (props: IInputProps) => {
    const { className = "", type = "text", error, ...restProps } = props;
    const baseClasses = "w-full h-12 px-2.5 py-1 outline-none border border-border rounded-md text-body-small sm:text-body-medium text-foreground bg-background-primary focus:ring-2 focus:ring-primary-200 focus:border-primary-300";

    return <input className={cn(baseClasses, className, error && "border-error")} type={type} {...restProps} />;
};

export default Input;
