import { forwardRef } from "react";
import type { TextareaHTMLAttributes } from "react";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, ...props }, ref) => (
    <div className="field">
      {label && <label className="field__label">{label}</label>}
      <textarea ref={ref} rows={4} className="field__textarea" {...props} />
      {error && <p className="field__error">{error}</p>}
    </div>
  )
);
TextArea.displayName = "TextArea";