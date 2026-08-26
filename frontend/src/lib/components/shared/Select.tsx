import * as React from 'react';
import { cn } from '../../utils/cn';
import { ChevronDown, Loader2 } from 'lucide-react';

export interface SelectOption {
  value: string | number;
  label: string;
}

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  isLoading?: boolean;
  options?: SelectOption[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, helperText, isLoading = false, id, children, options, ...props }, ref) => {
    const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="flex flex-col gap-1 w-full">
        {label && (
          <div className="flex items-center justify-between">
            <label
              htmlFor={selectId}
              className="text-sm font-semibold text-on-surface flex items-center gap-1"
            >
              <span>{label}</span>
              {props.required && <span className="text-rose-500 font-bold ml-0.5">*</span>}
            </label>
            {isLoading && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#002147]/70">
                <Loader2 className="w-3 h-3 animate-spin text-[#002147]" />
                <span>Fetching options...</span>
              </span>
            )}
          </div>
        )}
        <div className="relative">
          <select
            id={selectId}
            ref={ref}
            disabled={props.disabled || isLoading}
            className={cn(
              'flex h-10 w-full appearance-none rounded-md border border-border bg-surface px-3 py-2 text-sm transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary',
              'disabled:cursor-not-allowed disabled:opacity-60',
              error && 'border-error focus-visible:ring-error focus-visible:border-error',
              isLoading && 'pr-9 bg-slate-50/50',
              className
            )}
            {...props}
          >
            {isLoading && (!options || options.length === 0) && !children ? (
              <option value="" disabled>Loading data from server...</option>
            ) : options ? (
              options.map((opt, idx) => (
                <option key={idx} value={opt.value}>
                  {opt.label}
                </option>
              ))
            ) : (
              children
            )}
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center pointer-events-none">
            {isLoading ? (
              <Loader2 className="h-4 w-4 text-[#002147] animate-spin" />
            ) : (
              <ChevronDown className="h-4 w-4 text-on-surface-muted" />
            )}
          </div>
        </div>
        {error && <p className="text-sm text-error mt-1">{error}</p>}
        {helperText && !error && (
          <p className="text-sm text-on-surface-muted mt-1">{helperText}</p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';
