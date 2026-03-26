import React from 'react';
import { useForm, UseFormReturn, FieldValues, Path } from 'react-hook-form';

interface FormProps<T extends FieldValues> {
  children: (form: UseFormReturn<T>) => React.ReactNode;
  onSubmit: (data: T) => void | Promise<void>;
  defaultValues?: Partial<T>;
  className?: string;
}

function Form<T extends FieldValues>({
  children,
  onSubmit,
  defaultValues,
  className = ''
}: FormProps<T>) {
  const form = useForm<T>({
    defaultValues,
    mode: 'onChange'
  });

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className={className}
    >
      {children(form)}
    </form>
  );
}

// Form field wrapper component
interface FormFieldProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  children: (field: {
    name: Path<T>;
    value: any;
    onChange: (value: any) => void;
    onBlur: () => void;
    error?: string;
  }) => React.ReactNode;
}

function FormField<T extends FieldValues>({
  name,
  label,
  error,
  helperText,
  required,
  children
}: FormFieldProps<T>) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      {children({
        name,
        value: '', // This would be connected to the form context
        onChange: () => {}, // This would be connected to the form context
        onBlur: () => {}, // This would be connected to the form context
        error
      })}
      
      {error && (
        <p className="text-red-500 text-sm">{error}</p>
      )}
      
      {helperText && !error && (
        <p className="text-gray-500 text-sm">{helperText}</p>
      )}
    </div>
  );
}

// Form group component for grouping related fields
interface FormGroupProps {
  children: React.ReactNode;
  className?: string;
}

function FormGroup({ children, className = '' }: FormGroupProps) {
  return (
    <div className={`space-y-4 ${className}`}>
      {children}
    </div>
  );
}

// Form row component for horizontal layout
interface FormRowProps {
  children: React.ReactNode;
  className?: string;
}

function FormRow({ children, className = '' }: FormRowProps) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${className}`}>
      {children}
    </div>
  );
}

// Form actions component for buttons
interface FormActionsProps {
  children: React.ReactNode;
  className?: string;
}

function FormActions({ children, className = '' }: FormActionsProps) {
  return (
    <div className={`flex justify-end space-x-4 ${className}`}>
      {children}
    </div>
  );
}

export { Form, FormField, FormGroup, FormRow, FormActions };
export default Form;







