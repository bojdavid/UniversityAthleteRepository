import * as React from 'react';
import { cn } from '../../lib/utils/cn';
import { Check } from 'lucide-react';

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const checkboxId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <div className="relative flex items-center justify-center">
            <input
              type="checkbox"
              id={checkboxId}
              ref={ref}
              className={cn(
                'peer h-4 w-4 shrink-0 appearance-none rounded-sm border border-border bg-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50 checked:bg-primary checked:border-primary',
                error && 'border-error focus-visible:ring-error',
                className
              )}
              {...props}
            />
            <Check className="absolute h-3 w-3 text-white pointer-events-none opacity-0 peer-checked:opacity-100" />
          </div>
          {label && (
            <label
              htmlFor={checkboxId}
              className="text-sm font-medium text-on-surface cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
            >
              {label}
              {props.required && <span className="text-primary ml-1">*</span>}
            </label>
          )}
        </div>
        {error && <p className="text-sm text-error">{error}</p>}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
