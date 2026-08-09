import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { Textarea } from '../common/Textarea';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../common/Card';
import { AlertCircle, CheckCircle2, Plus, X } from 'lucide-react';
import { ProfileImageUpload } from '../common/ProfileImageUpload';

export const athleteSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  otherName: z.string().optional(),
  phoneNumber: z.string().min(1, 'Phone number is required'),
  profilePhoto: z.string().optional(),
  gender: z.string().optional(),
  dateOfBirth: z.string().optional(),
  biography: z.string().optional(),
  facultyId: z.string().min(1, 'Faculty is required'),
  departmentId: z.string().min(1, 'Department is required'),
  sportIds: z.array(z.string()).min(1, 'At least one sport is required'),
  socialHandles: z.object({
    twitter: z.string().optional(),
    instagram: z.string().optional(),
    linkedin: z.string().optional(),
  }).optional(),
});

export type AthleteFormValues = z.infer<typeof athleteSchema>;

interface AthleteProfileFormProps {
  defaultValues: AthleteFormValues;
  faculties: any[];
  sports: any[];
  isEditing: boolean;
  setIsEditing: (val: boolean) => void;
  onSubmit: (data: AthleteFormValues) => Promise<void>;
  isLoading: boolean;
  error?: string;
  success?: boolean;
}

export const AthleteProfileForm: React.FC<AthleteProfileFormProps> = ({
  defaultValues,
  faculties,
  sports,
  isEditing,
  setIsEditing,
  onSubmit,
  isLoading,
  error,
  success
}) => {
  const [pendingSportId, setPendingSportId] = React.useState('');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<AthleteFormValues>({
    resolver: zodResolver(athleteSchema),
    defaultValues,
  });

  const selectedFacultyId = watch('facultyId');
  const currentSportIds = watch('sportIds') || [];
  
  const availableDepartments = React.useMemo(() => {
    if (!selectedFacultyId) return [];
    const faculty = faculties.find(f => f.id === selectedFacultyId);
    return faculty ? faculty.departments : [];
  }, [selectedFacultyId, faculties]);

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
    <Card>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardHeader>
          <CardTitle>Profile Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-error/10 text-error rounded-md text-sm border border-error/20">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <p>{error}</p>
            </div>
          )}
          {success && (
            <div className="flex items-center gap-2 p-3 bg-success/10 text-success rounded-md text-sm border border-success/20">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <p>Profile updated successfully!</p>
            </div>
          )}

          <div className="flex items-center justify-center mb-6">
            <ProfileImageUpload 
              currentImageUrl={watch('profilePhoto')}
              disabled={!isEditing}
              onUploadSuccess={(url) => setValue('profilePhoto', url)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input label="First Name" {...register('firstName')} error={errors.firstName?.message} disabled={!isEditing} />
            <Input label="Last Name" {...register('lastName')} error={errors.lastName?.message} disabled={!isEditing} />
            <Input label="Other Name" {...register('otherName')} error={errors.otherName?.message} disabled={!isEditing} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input label="Phone Number" {...register('phoneNumber')} error={errors.phoneNumber?.message} disabled={!isEditing} />
            <Select label="Gender" {...register('gender')} error={errors.gender?.message} disabled={!isEditing}>
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </Select>
            <Input type="date" label="Date of Birth" {...register('dateOfBirth')} error={errors.dateOfBirth?.message} disabled={!isEditing} />
          </div>

          <Textarea label="Biography" {...register('biography')} error={errors.biography?.message} disabled={!isEditing} rows={4} placeholder="Tell us about your athletic journey..." />

          <div className="pt-4 pb-2 border-t border-border">
            <h3 className="text-h6 font-semibold text-on-surface mb-4">Social Handles</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input label="Twitter / X" {...register('socialHandles.twitter')} disabled={!isEditing} placeholder="@username" />
              <Input label="Instagram" {...register('socialHandles.instagram')} disabled={!isEditing} placeholder="@username" />
              <Input label="LinkedIn" {...register('socialHandles.linkedin')} disabled={!isEditing} placeholder="linkedin.com/in/username" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select label="Faculty" {...register('facultyId')} error={errors.facultyId?.message} disabled={!isEditing}>
              <option value="">Select Faculty</option>
              {faculties.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
            </Select>
            
            <Select label="Department" {...register('departmentId')} error={errors.departmentId?.message} disabled={!isEditing || !selectedFacultyId}>
              <option value="">Select Department</option>
              {availableDepartments.map((d: any) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </Select>
          </div>

          <div className="flex flex-col gap-2 border-t border-border pt-4 mt-4">
            <label className="text-sm font-medium text-on-surface">Sports</label>
            
            {currentSportIds.length > 0 ? (
              <div className="flex flex-wrap gap-2 mb-2">
                {currentSportIds.map(id => {
                  const sport = sports.find(s => s.id === id);
                  return (
                    <div key={id} className="flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-sm font-medium">
                      {sport?.name || 'Unknown Sport'}
                      {isEditing && (
                        <button 
                          type="button" 
                          onClick={() => handleRemoveSport(id)}
                          className="text-primary hover:text-error transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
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

            {isEditing && (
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
            )}
          </div>

        </CardContent>
        {isEditing && (
          <CardFooter className="flex justify-end gap-3 pt-6 border-t border-border mt-6">
            <Button variant="ghost" type="button" onClick={() => setIsEditing(false)}>Cancel</Button>
            <Button type="submit" isLoading={isLoading}>Save Changes</Button>
          </CardFooter>
        )}
      </form>
    </Card>
  );
};
