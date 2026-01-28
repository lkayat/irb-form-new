import React from 'react';

interface CheckboxProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  helpText?: string;
  disabled?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  id,
  label,
  checked,
  onChange,
  helpText,
  disabled = false,
}) => {
  return (
    <div className="mb-3">
      <div className="flex items-start">
        <div className="flex items-center h-5">
          <input
            type="checkbox"
            id={id}
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            disabled={disabled}
            className="form-checkbox"
          />
        </div>
        <div className="ml-3">
          <label
            htmlFor={id}
            className={`text-sm ${disabled ? 'text-gray-400' : 'text-gray-700'}`}
          >
            {label}
          </label>
          {helpText && <p className="help-text mt-0">{helpText}</p>}
        </div>
      </div>
    </div>
  );
};

interface CheckboxGroupProps {
  label?: string;
  helpText?: string;
  children: React.ReactNode;
}

export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
  label,
  helpText,
  children,
}) => {
  return (
    <div className="mb-4">
      {label && <p className="form-label mb-2">{label}</p>}
      {helpText && <p className="help-text mb-2">{helpText}</p>}
      <div className="space-y-1">{children}</div>
    </div>
  );
};
