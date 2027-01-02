import React from "react";
import { useFormContext, RegisterOptions } from "react-hook-form";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label: string;
  validation?: RegisterOptions;
}

export function Input({ name, label, validation, ...rest }: InputProps): React.JSX.Element {
  const { register, formState: { errors } } = useFormContext();
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block font-medium mb-1">
        {label}
      </label>
      <input
        id={name}
        {...register(name, validation)}
        {...rest}
        className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-ink)] px-3.5 py-2.5 text-[var(--color-sand)] transition-shadow focus:border-[var(--color-accent)] focus:outline-none focus:ring-[3px] focus:ring-[#c5f58b2e]"
      />
      {errors[name] && (
        <span className="text-red-400 text-xs mt-1 block">
          {errors[name]?.message as string}
        </span>
      )}
    </div>
  );
}
