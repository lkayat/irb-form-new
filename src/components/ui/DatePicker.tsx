import React from 'react';

interface DatePickerProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  helpText?: string;
  error?: string;
  disabled?: boolean;
}

export const DatePicker: React.FC<DatePickerProps> = ({
  id,
  label,
  value,
  onChange,
  required = false,
  helpText,
  error,
  disabled = false,
}) => {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="form-label">
        {label}
        {required && <span className="required-indicator">*</span>}
      </label>
      <input
        type="date"
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={`form-input ${error ? 'border-red-500' : ''} ${disabled ? 'bg-gray-100' : ''}`}
      />
      {helpText && <p className="help-text">{helpText}</p>}
      {error && <p className="error-text">{error}</p>}
    </div>
  );
};

interface DateRangePickerProps {
  fromId: string;
  toId: string;
  label: string;
  fromValue: string;
  toValue: string;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  required?: boolean;
  helpText?: string;
  disabled?: boolean;
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  fromId,
  toId,
  label,
  fromValue,
  toValue,
  onFromChange,
  onToChange,
  required = false,
  helpText,
  disabled = false,
}) => {
  return (
    <div className="mb-4">
      <p className="form-label">
        {label}
        {required && <span className="required-indicator">*</span>}
      </p>
      {helpText && <p className="help-text mb-2">{helpText}</p>}
      <div className="flex items-center gap-2">
        <input
          type="date"
          id={fromId}
          value={fromValue}
          onChange={(e) => onFromChange(e.target.value)}
          disabled={disabled}
          className={`form-input w-auto ${disabled ? 'bg-gray-100' : ''}`}
        />
        <span className="text-gray-500">to</span>
        <input
          type="date"
          id={toId}
          value={toValue}
          onChange={(e) => onToChange(e.target.value)}
          disabled={disabled}
          className={`form-input w-auto ${disabled ? 'bg-gray-100' : ''}`}
        />
      </div>
    </div>
  );
};
