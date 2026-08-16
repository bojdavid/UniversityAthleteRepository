import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { Card, CardContent, CardFooter } from '../shared/Card';
import { Select } from '../shared/Select';
import { Textarea } from '../shared/Textarea';
import { AlertCircle, CheckCircle2, Edit2 } from 'lucide-react';
import { ProfileImageUpload } from '../shared/ProfileImageUpload';

export const coachSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  otherName: z.string().optional(),
  phoneNumber: z.string().optional(),
  profilePhoto: z.string().optional(),
  gender: z.string().optional(),
  biography: z.string().optional(),
  office: z.string().optional(),
  staffId: z.string().min(1, 'Staff ID is required'),
  sportId: z.string().optional(),
  socialHandles: z.object({
    twitter: z.string().optional(),
    instagram: z.string().optional(),
    linkedin: z.string().optional(),
  }).optional(),
});

export type CoachFormValues = z.infer<typeof coachSchema>;

interface CoachProfileFormProps {
  defaultValues: CoachFormValues;
  sports: any[];
  onSubmit: (data: CoachFormValues) => Promise<void>;
  isLoading: boolean;
  error?: string;
  success?: boolean;
}

export const CoachProfileForm: React.FC<CoachProfileFormProps> = ({
  defaultValues,
  sports,
  onSubmit,
  isLoading,
  error,
  success
}) => {
  const [isEditing, setIsEditing] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors }
  } = useForm<CoachFormValues>({
    resolver: zodResolver(coachSchema),
    defaultValues,
  });

  React.useEffect(() => {
    if (success) {
      setIsEditing(false);
    }
  }, [success]);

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
            <h2 className="text-lg font-extrabold text-[#002147]">Coaching Credentials & Records</h2>
            <p className="text-xs text-slate-500 mt-0.5">Edit and manage your public university directory profile.</p>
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
          {error && (
            <div className="flex items-center gap-2.5 p-4 bg-rose-50 text-rose-700 rounded-2xl text-xs font-semibold border border-rose-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <p>{error}</p>
            </div>
          )}
          {success && (
            <div className="flex items-center gap-2.5 p-4 bg-emerald-50 text-emerald-800 rounded-2xl text-xs font-semibold border border-emerald-200">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <p>Your coaching profile details have been saved successfully!</p>
            </div>
          )}

          {/* Headshot Section */}
          <div className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Official Headshot</p>
            <ProfileImageUpload 
              currentImageUrl={watch('profilePhoto')}
              disabled={!isEditing}
              onUploadSuccess={(url) => setValue('profilePhoto', url)}
            />
            <p className="text-[11px] text-slate-400 mt-3 text-center">
              {isEditing ? 'Click the photo to upload a high-resolution headshot' : 'Institutional profile picture'}
            </p>
          </div>

          {/* Personal Info Grid */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-[#002147] uppercase tracking-wider border-b border-slate-100 pb-2">
              Personal Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="First Name" placeholder="e.g. Ade" {...register('firstName')} error={errors.firstName?.message} disabled={!isEditing} />
              <Input label="Last Name" placeholder="e.g. Ogunleye" {...register('lastName')} error={errors.lastName?.message} disabled={!isEditing} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Middle / Other Name" placeholder="Optional" {...register('otherName')} error={errors.otherName?.message} disabled={!isEditing} />
              <Select 
                label="Gender" 
                {...register('gender')} 
                error={errors.gender?.message}
                disabled={!isEditing}
                options={[
                  { value: '', label: 'Select Gender' },
                  { value: 'male', label: 'Male' },
                  { value: 'female', label: 'Female' },
                  { value: 'other', label: 'Other' },
                ]}
              />
            </div>
          </div>

          {/* Institutional Credentials */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-bold text-[#002147] uppercase tracking-wider border-b border-slate-100 pb-2">
              Institutional Credentials & Sport Division
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Staff Identification Number" placeholder="e.g. UI/STAFF/7821" {...register('staffId')} error={errors.staffId?.message} disabled={!isEditing} />
              <Input label="Direct Phone Number" placeholder="+234 801 234 5678" {...register('phoneNumber')} error={errors.phoneNumber?.message} disabled={!isEditing} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select 
                label="Assigned Sporting Division" 
                {...register('sportId')} 
                error={errors.sportId?.message}
                disabled={true}
                options={[
                  { value: '', label: 'No Sport Assigned' },
                  ...sports.map(sport => ({ value: sport.id, label: sport.name }))
                ]}
              />
              <Input label="Office / Facility Location" placeholder="e.g. Sub-Pitch Pavilion, Office 4" {...register('office')} error={errors.office?.message} disabled={!isEditing} />
            </div>
          </div>

          {/* Coaching Philosophy / Biography */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-bold text-[#002147] uppercase tracking-wider border-b border-slate-100 pb-2">
              Coaching Philosophy & Background
            </h3>
            <Textarea 
              label="Biography & Athletic Statement" 
              placeholder="Detail your competitive background, certifications, championship history, and coaching philosophy..."
              {...register('biography')} 
              error={errors.biography?.message} 
              rows={4} 
              disabled={!isEditing} 
            />
          </div>

          {/* Social Links */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-bold text-[#002147] uppercase tracking-wider border-b border-slate-100 pb-2">
              Public & Professional Social Handles
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input label="Twitter / X" {...register('socialHandles.twitter')} disabled={!isEditing} placeholder="@handle" />
              <Input label="Instagram" {...register('socialHandles.instagram')} disabled={!isEditing} placeholder="@handle" />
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
              Save Coaching Profile
            </Button>
          </CardFooter>
        )}
      </form>
    </Card>
  );
};

