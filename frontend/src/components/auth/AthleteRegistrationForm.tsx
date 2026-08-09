import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link } from 'react-router-dom';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../common/Card';
import { Plus, X } from 'lucide-react';

const baseSchema = {
  email: z.string().email('Invalid email address'),
  password: z.string().min(5, 'Password must be at least 5 characters'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phoneNumber: z.string().min(1, 'Phone number is required'),
};

export const athleteSchema = z.object({
  ...baseSchema,
  matricNumber: z.string().min(1, 'Matriculation number is required'),
  yearOfEntry: z.coerce.number().int().min(1900, 'Invalid year').max(new Date().getFullYear(), 'Year cannot be in the future'),
  facultyId: z.string().min(1, 'Faculty is required'),
  departmentId: z.string().min(1, 'Department is required'),
  sportIds: z.array(z.string()).min(1, 'At least one sport is required'),
});

export type AthleteForm = z.infer<typeof athleteSchema>;

interface AthleteRegistrationFormProps {
  onSubmit: (data: AthleteForm) => Promise<void>;
  serverError: string;
  faculties: any[];
  sports: any[];
}

export const AthleteRegistrationForm: React.FC<AthleteRegistrationFormProps> = ({ onSubmit, serverError, faculties, sports }) => {
  const [pendingSportId, setPendingSportId] = React.useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
  } = useForm<AthleteForm>({
    resolver: zodResolver(athleteSchema) as any,
    defaultValues: { sportIds: [] }
  });

  const selectedFacultyId = watch('facultyId');
  const availableDepartments = React.useMemo(() => {
    if (!selectedFacultyId) return [];
    const faculty = faculties.find(f => f.id === selectedFacultyId);
    return faculty ? faculty.departments : [];
  }, [selectedFacultyId, faculties]);

  const currentSportIds = watch('sportIds') || [];
  const availableSports = sports.filter(s => !currentSportIds.includes(s.id));

  const handleAddSport = () => {
    if (pendingSportId && !currentSportIds.includes(pendingSportId)) {
      setValue('sportIds', [...currentSportIds, pendingSportId], { shouldValidate: true });
      setPendingSportId('');
    }
  };

  const handleRemoveSport = (idToRemove: string) => {
    setValue('sportIds', currentSportIds.filter(id => id !== idToRemove), { shouldValidate: true });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <CardHeader className="pt-6">
        <CardTitle>Athlete Registration</CardTitle>
        <CardDescription>Join as a student athlete</CardDescription>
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Email" type="email" {...register('email')} error={errors.email?.message} />
          <Input label="Phone Number" {...register('phoneNumber')} error={errors.phoneNumber?.message} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Matric Number" {...register('matricNumber')} error={errors.matricNumber?.message} />
          <Input label="Year of Entry" type="number" {...register('yearOfEntry')} error={errors.yearOfEntry?.message} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select label="Faculty" {...register('facultyId')} error={errors.facultyId?.message}>
            <option value="">Select Faculty</option>
            {faculties.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
          </Select>
          
          <Select label="Department" {...register('departmentId')} error={errors.departmentId?.message} disabled={!selectedFacultyId}>
            <option value="">Select Department</option>
            {availableDepartments.map((d: any) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-on-surface">Sports</label>
          
          {currentSportIds.length > 0 ? (
            <div className="flex flex-wrap gap-2 mb-2">
              {currentSportIds.map(id => {
                const sport = sports.find(s => s.id === id);
                return (
                  <div key={id} className="flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-sm font-medium">
                    {sport?.name || 'Unknown Sport'}
                    <button 
                      type="button" 
                      onClick={() => handleRemoveSport(id)}
                      className="text-primary hover:text-error transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-on-surface-muted italic">No sports selected.</p>
          )}
          {errors.sportIds && (
            <span className="text-sm text-error">{errors.sportIds.message}</span>
          )}

          <div className="flex items-end gap-2 mt-2">
            <div className="flex-1">
              <Select 
                value={pendingSportId} 
                onChange={(e) => setPendingSportId(e.target.value)}
                disabled={availableSports.length === 0}
              >
                <option value="">
                  {availableSports.length === 0 ? 'All sports added' : 'Select another sport...'}
                </option>
                {availableSports.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </Select>
            </div>
            <Button 
              type="button" 
              onClick={handleAddSport} 
              disabled={!pendingSportId}
              variant="secondary"
            >
              <Plus className="w-4 h-4 mr-1" /> Add
            </Button>
          </div>
        </div>

        <Input label="Password" type="password" {...register('password')} error={errors.password?.message} />
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button type="submit" className="w-full" isLoading={isSubmitting}>
          Register as Athlete
        </Button>
        <div className="text-sm text-center text-on-surface-muted">
          Already have an account? <Link to="/login" className="font-semibold text-primary hover:underline">Sign In</Link>
        </div>
      </CardFooter>
    </form>
  );
};
