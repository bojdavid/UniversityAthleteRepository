import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { Select } from '../shared/Select';
import { Textarea } from '../shared/Textarea';
import { Card, CardContent, CardFooter } from '../shared/Card';
import { Edit2, Trophy, GraduationCap, Plus, X } from 'lucide-react';
import { ProfileImageUpload } from '../shared/ProfileImageUpload';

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
}

export const AthleteProfileForm: React.FC<AthleteProfileFormProps> = ({
  defaultValues,
  faculties,
  sports,
  isEditing,
  setIsEditing,
  onSubmit,
  isLoading,
}) => {
  const [pendingSportId, setPendingSportId] = React.useState('');

  const {
    register,
    handleSubmit,
    watch,
    reset,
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

  const handleCancel = () => {
    reset(defaultValues);
    setIsEditing(false);
  };

  return (
    <Card className="rounded-3xl border border-slate-200 shadow-sm bg-white overflow-hidden">
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Card Header with Edit Toggle */}
        <div className="p-6 sm:p-8 bg-slate-50/70 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-[#002147]">Personal & Athletic Information</h2>
            <p className="text-xs text-slate-500 mt-0.5">Keep your platform registration current and accurate.</p>
          </div>
          {!isEditing ? (
            <Button 
              type="button" 
              variant="accent" 
              size="sm" 
              className="text-xs font-bold gap-1.5"
              onClick={() => setIsEditing(true)}
            >
              <Edit2 className="w-3.5 h-3.5" />
              <span>Edit Details</span>
            </Button>
          ) : (
            <span className="text-xs font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
              Editing Mode
            </span>
          )}
        </div>

        <CardContent className="p-6 sm:p-8 space-y-6">

          {/* Headshot Section */}
          <div className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Official Headshot</p>
            <ProfileImageUpload 
              currentImageUrl={watch('profilePhoto')}
              disabled={!isEditing}
              onUploadSuccess={(url) => setValue('profilePhoto', url)}
            />
            <p className="text-[11px] text-slate-400 mt-3 text-center">
              {isEditing ? 'Click photo to upload a clean, forward-facing athlete headshot' : 'Institutional profile picture'}
            </p>
          </div>

          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-[#002147] uppercase tracking-wider border-b border-slate-100 pb-2">
              Personal Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input label="First Name" placeholder="e.g. Oluwaseun" {...register('firstName')} error={errors.firstName?.message} disabled={!isEditing} required={isEditing} />
              <Input label="Last Name" placeholder="e.g. Adebayo" {...register('lastName')} error={errors.lastName?.message} disabled={!isEditing} required={isEditing} />
              <Input label="Other Name" placeholder="Optional" {...register('otherName')} error={errors.otherName?.message} disabled={!isEditing} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input label="Direct Phone Number" placeholder="+234 801..." {...register('phoneNumber')} error={errors.phoneNumber?.message} disabled={!isEditing} required={isEditing} />
              <Select label="Gender" {...register('gender')} error={errors.gender?.message} disabled={!isEditing}>
                <option value="">Select Gender (Optional)</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </Select>
              <Input type="date" label="Date of Birth" {...register('dateOfBirth')} error={errors.dateOfBirth?.message} disabled={!isEditing} />
            </div>
          </div>

          {/* Academic Standing */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-bold text-[#002147] uppercase tracking-wider border-b border-slate-100 pb-2 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#002147]" />
              Academic Standing & Division
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select 
                label="Faculty" 
                {...register('facultyId')} 
                error={errors.facultyId?.message} 
                disabled={!isEditing} 
                required={isEditing}
                isLoading={faculties.length === 0}
              >
                <option value="">{faculties.length === 0 ? 'Fetching faculties...' : 'Select Faculty'}</option>
                {faculties.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
              </Select>
              
              <Select 
                label="Department" 
                {...register('departmentId')} 
                error={errors.departmentId?.message} 
                disabled={!isEditing || !selectedFacultyId} 
                required={isEditing}
                isLoading={Boolean(selectedFacultyId && availableDepartments.length === 0 && faculties.length === 0)}
              >
                <option value="">
                  {!selectedFacultyId ? 'Select faculty first' : availableDepartments.length === 0 ? 'No departments found' : 'Select Department'}
                </option>
                {availableDepartments.map((d: any) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </Select>
            </div>
          </div>

          {/* Enrolled Sports Codes */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-bold text-[#002147] uppercase tracking-wider border-b border-slate-100 pb-2 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-[#FFD700]" />
              <span>Enrolled Varsity Sports Codes</span>
              <span className="text-rose-500 font-bold ml-0.5">*</span>
            </h3>
            
            {currentSportIds.length > 0 ? (
              <div className="flex flex-wrap gap-2 mb-2">
                {currentSportIds.map(id => {
                  const sport = sports.find(s => s.id === id);
                  return (
                    <div key={id} className="flex items-center gap-2 bg-[#E4F1FF] text-[#002147] border border-[#002147]/15 px-3 py-1.5 rounded-full text-xs font-bold shadow-2xs">
                      <span>{sport?.name || 'Varsity Sport'}</span>
                      {isEditing && (
                        <button 
                          type="button" 
                          onClick={() => handleRemoveSport(id)}
                          className="text-[#002147] hover:text-rose-600 transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">No varsity sports selected.</p>
            )}
            {errors.sportIds && (
              <span className="text-xs text-rose-600 font-semibold">{errors.sportIds.message}</span>
            )}

            {isEditing && (
              <div className="flex items-end gap-3 mt-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex-1">
                  <Select 
                    label="Add Another Sport Division"
                    value={pendingSportId} 
                    onChange={(e) => setPendingSportId(e.target.value)}
                    disabled={availableSports.length === 0 || sports.length === 0}
                    isLoading={sports.length === 0}
                  >
                    <option value="">
                      {sports.length === 0 
                        ? 'Fetching sports...' 
                        : availableSports.length === 0 
                          ? 'All sports codes added' 
                          : 'Select another sport...'}
                    </option>
                    {availableSports.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </Select>
                </div>
                <Button 
                  type="button" 
                  onClick={handleAddSport} 
                  disabled={!pendingSportId}
                  variant="secondary"
                  className="text-xs font-bold"
                >
                  <Plus className="w-4 h-4 mr-1" /> Add Code
                </Button>
              </div>
            )}
          </div>

          {/* Athletic Statement & Biography */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-bold text-[#002147] uppercase tracking-wider border-b border-slate-100 pb-2">
              Athletic Statement & Biography
            </h3>
            <Textarea 
              label="Biography & Honors" 
              {...register('biography')} 
              error={errors.biography?.message} 
              disabled={!isEditing} 
              rows={4} 
              placeholder="Tell coaches and platform scouts about your athletic career, medals, and aspirations..." 
            />
          </div>

          {/* Social Handles */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-bold text-[#002147] uppercase tracking-wider border-b border-slate-100 pb-2">
              Public & Professional Social Handles
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input label="Twitter / X" {...register('socialHandles.twitter')} disabled={!isEditing} placeholder="@username" />
              <Input label="Instagram" {...register('socialHandles.instagram')} disabled={!isEditing} placeholder="@username" />
              <Input label="LinkedIn" {...register('socialHandles.linkedin')} disabled={!isEditing} placeholder="linkedin.com/in/username" />
            </div>
          </div>
        </CardContent>

        {isEditing && (
          <CardFooter className="flex justify-end gap-3 p-6 sm:p-8 bg-slate-50/70 border-t border-slate-100">
            <Button variant="outline" type="button" onClick={handleCancel} disabled={isLoading} className="text-xs font-bold">
              Cancel
            </Button>
            <Button variant="accent" type="submit" isLoading={isLoading} className="text-xs font-bold shadow-sm">
              Save Athlete Record
            </Button>
          </CardFooter>
        )}
      </form>
    </Card>
  );
};

