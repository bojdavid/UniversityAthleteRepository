import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link } from 'react-router-dom';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../common/Card';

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
});

export type CoachForm = z.infer<typeof coachSchema>;

interface CoachRegistrationFormProps {
  onSubmit: (data: CoachForm) => Promise<void>;
  serverError: string;
}

export const CoachRegistrationForm: React.FC<CoachRegistrationFormProps> = ({ onSubmit, serverError }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CoachForm>({
    resolver: zodResolver(coachSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <CardHeader className="pt-6">
        <CardTitle>Coach Registration</CardTitle>
        <CardDescription>Join as a team coach</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pt-4">
        {serverError && (
          <div className="bg-error/10 text-error p-3 rounded-md text-sm border border-error/20">
            {serverError}
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="First Name" {...register('firstName')} error={errors.firstName?.message} />
          <Input label="Last Name" {...register('lastName')} error={errors.lastName?.message} />
        </div>

        <Input label="Email" type="email" {...register('email')} error={errors.email?.message} />
        <Input label="Phone Number" {...register('phoneNumber')} error={errors.phoneNumber?.message} />
        <Input label="Staff ID" {...register('staffId')} error={errors.staffId?.message} />
        <Input label="Password" type="password" {...register('password')} error={errors.password?.message} />
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button type="submit" className="w-full" isLoading={isSubmitting}>
          Register as Coach
        </Button>
        <div className="text-sm text-center text-on-surface-muted">
          Already have an account? <Link to="/login" className="font-semibold text-primary hover:underline">Sign In</Link>
        </div>
      </CardFooter>
    </form>
  );
};
