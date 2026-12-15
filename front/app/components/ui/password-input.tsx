"use client";

import { useState, useId, type ComponentProps } from "react";
import { FiLock } from "react-icons/fi";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

type PasswordInputProps = Omit<ComponentProps<"input">, "type"> & {
  label?: string;
  error?: string;
};

export function PasswordInput({
  label = "Contraseña",
  name = "password",
  placeholder = "********",
  id,
  error,
  className = "",
  ...props
}: PasswordInputProps) {
  const [showPass, setShowPass] = useState(false);
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className="mt-2">
      <label
        htmlFor={inputId}
        className="block text-gray-700 text-sm"
      >
        {label}
      </label>

      <div className="relative">
        <FiLock
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          size={24}
        />

        <input
          {...props}
          id={inputId}
          name={name}
          type={showPass ? "text" : "password"}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={`
            w-full pl-10 pr-12 py-3 border-2 rounded-xl
            focus:border-[#D4516A] focus:outline-none transition-colors
            ${error ? "border-red-500" : "border-gray-200"}
            ${className}
          `}
        />

        <button
          type="button"
          aria-label={showPass ? "Ocultar contraseña" : "Mostrar contraseña"}
          className="absolute right-1 top-1/2 grid size-10
            -translate-y-1/2 place-items-center
            text-gray-400 hover:text-gray-600"
          onClick={() => setShowPass(show => !show)}
        >
          {showPass ? <FaRegEyeSlash /> : <FaRegEye />}
        </button>
      </div>

      {error && (
        <p id={`${inputId}-error`} className="mt-1 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}