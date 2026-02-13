import { FormBase, type FormControlProps } from "@/components/form/form-base";
import { useFieldContext } from "@/components/form/hooks";

type FormInputControlProps = FormControlProps & {
  placeholder?: string;
};

export function FormInput(props: FormInputControlProps) {
  const field = useFieldContext<string>();

  return (
    <FormBase {...props}>
      <input
        id={field.name}
        name={field.name}
        value={field.state.value ?? ""}
        onBlur={field.handleBlur}
        onChange={(e) => field.handleChange(e.target.value)}
        placeholder={props.placeholder}
      />
    </FormBase>
  );
}
