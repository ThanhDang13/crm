import type { ReactNode } from "react";
import { useFieldContext } from "@/components/form/hooks";

type LayoutVariant = "vertical" | "horizontal" | "inline";
type ControlPlacement = "after-content" | "before-content" | "inside-content";
type ErrorStrategy = "touched" | "dirty" | "submit" | "always";

type FieldErrorLike = {
  message?: string;
};

type FieldMeta = {
  isTouched: boolean;
  isDirty: boolean;
  isValid: boolean;
  submitCount?: number;
  errors: (FieldErrorLike | undefined)[];
};

type FieldApi = {
  name: string;
  state: {
    meta: FieldMeta;
  };
};

export type FormControlProps = {
  label: string;
  description?: string;
};

function shouldShowError(strategy: ErrorStrategy, meta: FieldApi["state"]["meta"]): boolean {
  switch (strategy) {
    case "always":
      return !meta.isValid;
    case "dirty":
      return meta.isDirty && !meta.isValid;
    case "submit":
      return Boolean(meta.submitCount && meta.submitCount > 0 && !meta.isValid);
    default:
      return meta.isTouched && !meta.isValid;
  }
}

type RenderFn = (field: FieldApi) => ReactNode;

type FormBaseProps = FormControlProps & {
  children: ReactNode;
  layout?: LayoutVariant;
  placement?: ControlPlacement;
  errorStrategy?: ErrorStrategy;
  renderLabel?: RenderFn;
  renderDescription?: RenderFn;
  renderError?: RenderFn;
};

export function FormBase({
  children,
  label,
  description,
  layout = "vertical",
  placement = "after-content",
  errorStrategy = "touched",
  renderLabel,
  renderDescription,
  renderError
}: FormBaseProps) {
  const field = useFieldContext<any>();
  const meta = field.state.meta;

  const isInvalid = shouldShowError(errorStrategy, meta);
  const firstError = meta.errors?.find(Boolean)?.message;

  const labelEl = renderLabel?.(field) ?? <label htmlFor={field.name}>{label}</label>;

  const descEl = renderDescription?.(field) ?? (description ? <small>{description}</small> : null);

  const errorEl =
    renderError?.(field) ?? (isInvalid && firstError ? <div role="alert">{firstError}</div> : null);

  return (
    <div data-invalid={isInvalid} data-layout={layout} data-placement={placement}>
      {placement === "before-content" && (
        <>
          {children}
          {labelEl}
          {descEl}
        </>
      )}

      {placement === "inside-content" && (
        <>
          {labelEl}
          {children}
          {descEl}
        </>
      )}

      {placement === "after-content" && (
        <>
          {labelEl}
          {descEl}
          {children}
        </>
      )}

      {errorEl}
    </div>
  );
}
