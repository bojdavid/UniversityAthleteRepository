import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link } from 'react-router-dom';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';

const baseSchema = {
  email: z.string().email('Invalid email address'),
  password: z.string().min(5, 'Password must be at least 5 characters'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phoneNumber: z.string().min(1, 'Phone number is required'),
};

export const coachSchema = z.object({
  ...baseSchema,
  staffId: z.string().min(1, 'Staff ID is required'),
  sportId: z.string().min(1, 'Please select a sport'),
});

export type CoachForm = z.infer<typeof coachSchema>;

interface Sport {
  id: string;
  name: string;
}

interface CoachRegistrationFormProps {
  onSubmit: (data: CoachForm) => Promise<void>;
  serverError?: string;
  sports: Sport[];
}

export const CoachRegistrationForm: React.FC<CoachRegistrationFormProps> = ({ onSubmit, serverError, sports }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CoachForm>({
    resolver: zodResolver(coachSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {serverError && (
        <div className="bg-rose-50 text-rose-700 p-3.5 rounded-xl text-xs font-semibold border border-rose-200">
          {serverError}
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="First Name" placeholder="e.g. Coach Ade" {...register('firstName')} error={errors.firstName?.message} />
        <Input label="Last Name" placeholder="e.g. Ogunleye" {...register('lastName')} error={errors.lastName?.message} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Staff Email" type="email" placeholder="coach.ade@ui.edu.ng" {...register('email')} error={errors.email?.message} />
        <Input label="Phone Number" placeholder="+234 802 345 6789" {...register('phoneNumber')} error={errors.phoneNumber?.message} />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="University Staff ID" placeholder="e.g. UI/STAFF/7821" {...register('staffId')} error={errors.staffId?.message} />
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#002147] uppercase tracking-wider block">Assigned Varsity Sport</label>
          <select
            {...register('sportId')}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-[#002147] focus:bg-white transition-all cursor-pointer"
          >
            <option value="">Select sporting division...</option>
            {sports.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
          {errors.sportId && <p className="text-xs text-rose-600 font-semibold">{errors.sportId.message}</p>}
        </div>
      </div>

      <Input label="Create Secure Password" type="password" placeholder="At least 5 characters" {...register('password')} error={errors.password?.message} />

      <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
        <Button type="submit" variant="accent" size="lg" className="w-full text-sm font-bold shadow-md" isLoading={isSubmitting}>
          Register as Head Coach
        </Button>
        <div className="text-xs text-center text-slate-500">
          Already have an account? <Link to="/login" className="font-bold text-[#002147] hover:underline">Sign In</Link>
        </div>
      </div>
    </form>
  );
};

