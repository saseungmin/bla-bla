import type React from 'react';
import { useId } from 'react';
import { cn } from '../../lib/utils';
import { Input } from './input';
import { Label } from './label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select';

interface FormFieldProps<T> {
  label: string;
  required?: boolean;
  value: T;
  onChange: (value: T) => void;
  onBlur?: () => void;
  isError?: boolean;
  helperText?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'tel' | 'select';
  options?: Array<{ value: string; label: string }>;
  className?: string;
  inputProps?: React.ComponentProps<'input'>;
}

export const FormField = <T extends string>({
  label,
  required = false,
  value,
  onChange,
  onBlur,
  isError = false,
  helperText,
  placeholder,
  type = 'text',
  options = [],
  className,
  inputProps = {},
}: FormFieldProps<T>) => {
  const fieldId = useId();
  const errorId = `${fieldId}-error`;

  const renderInput = () => {
    if (type === 'select') {
      return (
        <Select
          value={value}
          onValueChange={onChange}
          onOpenChange={(open) => {
            if (!open && onBlur) {
              onBlur();
            }
          }}
        >
          <SelectTrigger
            id={fieldId}
            aria-invalid={isError}
            aria-describedby={isError && helperText ? errorId : undefined}
            className="w-full"
          >
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    }

    return (
      <Input
        id={fieldId}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        onBlur={onBlur}
        aria-invalid={isError}
        aria-describedby={isError && helperText ? errorId : undefined}
        placeholder={placeholder}
        {...inputProps}
      />
    );
  };

  return (
    <div className={cn('space-y-2', className)}>
      <Label htmlFor={fieldId}>
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      {renderInput()}
      {isError && helperText && (
        <div
          id={errorId}
          role="alert"
          aria-live="polite"
          className="text-sm text-red-600"
        >
          {helperText}
        </div>
      )}
    </div>
  );
};
