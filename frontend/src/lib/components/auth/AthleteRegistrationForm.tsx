import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link } from 'react-router-dom';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { Select } from '../shared/Select';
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
  faculties: any[];
  sports: any[];
  loadingMetadata?: boolean;
}

export const AthleteRegistrationForm: React.FC<AthleteRegistrationFormProps> = ({ 
  onSubmit, 
  faculties, 
  sports,
  loadingMetadata = false,
}) => {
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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="First Name" placeholder="e.g. Tobi" {...register('firstName')} error={errors.firstName?.message} />
        <Input label="Last Name" placeholder="e.g. Adeleke" {...register('lastName')} error={errors.lastName?.message} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Student Email" type="email" placeholder="t.adeleke@stu.ui.edu.ng" {...register('email')} error={errors.email?.message} />
        <Input label="Phone Number" placeholder="+234 801 234 5678" {...register('phoneNumber')} error={errors.phoneNumber?.message} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Matriculation No" placeholder="e.g. 219804" {...register('matricNumber')} error={errors.matricNumber?.message} />
        <Input label="Year of Entry" type="number" placeholder="2022" {...register('yearOfEntry')} error={errors.yearOfEntry?.message} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Select 
          label="Academic Faculty" 
          {...register('facultyId')} 
          error={errors.facultyId?.message}
          isLoading={loadingMetadata}
        >
          <option value="">{loadingMetadata ? 'Fetching faculties...' : 'Select Faculty...'}</option>
          {faculties.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
        </Select>
        
        <Select label="Department" {...register('departmentId')} error={errors.departmentId?.message} disabled={!selectedFacultyId}>
          <option value="">Select Department...</option>
          {availableDepartments.map((d: any) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-[#002147] uppercase tracking-wider block">Varsity Sports Codes</label>
        
        {currentSportIds.length > 0 ? (
          <div className="flex flex-wrap gap-2 mb-2">
            {currentSportIds.map(id => {
              const sport = sports.find(s => s.id === id);
              return (
                <div key={id} className="flex items-center gap-2 bg-[#E4F1FF] text-[#002147] border border-[#002147]/20 px-3 py-1 rounded-full text-xs font-bold shadow-2xs">
                  <span>{sport?.name || 'Sport'}</span>
                  <button 
                    type="button" 
                    onClick={() => handleRemoveSport(id)}
                    className="text-slate-500 hover:text-rose-600 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-xs text-slate-400 italic">Select at least one varsity sporting division.</p>
        )}
        {errors.sportIds && (
          <span className="text-xs text-rose-600 font-semibold">{errors.sportIds.message}</span>
        )}

        <div className="flex items-center gap-2 pt-1">
          <div className="flex-1">
            <Select 
              value={pendingSportId} 
              onChange={(e) => setPendingSportId(e.target.value)}
              disabled={availableSports.length === 0 || loadingMetadata}
              isLoading={loadingMetadata}
            >
              <option value="">
                {loadingMetadata 
                  ? 'Fetching sporting divisions...' 
                  : availableSports.length === 0 
                    ? 'All sports added' 
                    : 'Select a sporting code...'}
              </option>
              {availableSports.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </Select>
          </div>
          <Button 
            type="button" 
            onClick={handleAddSport} 
            disabled={!pendingSportId}
            variant="outline"
            size="md"
            className="text-xs font-bold shrink-0"
          >
            <Plus className="w-4 h-4 mr-1" /> Add Sport
          </Button>
        </div>
      </div>

      <Input label="Create Secure Password" type="password" placeholder="At least 5 characters" {...register('password')} error={errors.password?.message} />

      <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
        <Button type="submit" variant="accent" size="lg" className="w-full text-sm font-bold shadow-md" isLoading={isSubmitting}>
          Complete Athlete Registration
        </Button>
        <div className="text-xs text-center text-slate-500">
          Already have an account? <Link to="/login" className="font-bold text-[#002147] hover:underline">Sign In</Link>
        </div>
      </div>
    </form>
  );
};

