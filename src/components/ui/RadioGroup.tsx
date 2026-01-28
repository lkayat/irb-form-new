import React from 'react';

interface RadioOption {
  value: string;
  label: string;
  helpText?: string;
}

interface RadioGroupProps {
  id: string;
  label: string;
  value: string | boolean | null;
  onChange: (value: string) => void;
  options: RadioOption[];
  required?: boolean;
  helpText?: string;
  error?: string;
  inline?: boolean;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  id,
  label,
  value,
  onChange,
  options,
  required = false,
  helpText,
  error,
  inline = false,
}) => {
  const currentValue = value === null ? '' : value === true ? 'true' : value === false ? 'false' : value;

  return (
    <div className="mb-4">
      <p className="form-label">
        {label}
        {required && <span className="required-indicator">*</span>}
      </p>
      {helpText && <p className="help-text mb-2">{helpText}</p>}
      <div className={inline ? 'flex flex-wrap gap-4' : 'space-y-2'}>
        {options.map((option) => (
          <div key={option.value} className="flex items-start">
            <div className="flex items-center h-5">
              <input
                type="radio"
                id={`${id}-${option.value}`}
                name={id}
                value={option.value}
                checked={currentValue === option.value}
                onChange={(e) => onChange(e.target.value)}
                className="form-radio"
              />
            </div>
            <div className="ml-3">
              <label htmlFor={`${id}-${option.value}`} className="text-sm text-gray-700">
                {option.label}
              </label>
              {option.helpText && <p className="help-text mt-0">{option.helpText}</p>}
            </div>
          </div>
        ))}
      </div>
      {error && <p className="error-text">{error}</p>}
    </div>
  );
};

// Yes/No radio convenience component
interface YesNoRadioProps {
  id: string;
  label: string;
  value: boolean | null;
  onChange: (value: boolean | null) => void;
  required?: boolean;
  helpText?: string;
}

export const YesNoRadio: React.FC<YesNoRadioProps> = ({
  id,
  label,
  value,
  onChange,
  required = false,
  helpText,
}) => {
  return (
    <RadioGroup
      id={id}
      label={label}
      value={value}
      onChange={(val) => onChange(val === 'true' ? true : val === 'false' ? false : null)}
      options={[
        { value: 'true', label: 'Yes' },
        { value: 'false', label: 'No' },
      ]}
      required={required}
      helpText={helpText}
      inline
    />
  );
};
