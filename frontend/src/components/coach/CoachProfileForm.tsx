import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../common/Card';
import { Select } from '../common/Select';
import { Textarea } from '../common/Textarea';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { ProfileImageUpload } from '../common/ProfileImageUpload';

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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="First Name" {...register('firstName')} error={errors.firstName?.message} disabled={!isEditing} />
            <Input label="Last Name" {...register('lastName')} error={errors.lastName?.message} disabled={!isEditing} />
          </div>

          <Input label="Other Name" {...register('otherName')} error={errors.otherName?.message} disabled={!isEditing} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Phone Number" {...register('phoneNumber')} error={errors.phoneNumber?.message} disabled={!isEditing} />
            <Input label="Staff ID" {...register('staffId')} error={errors.staffId?.message} disabled={!isEditing} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            <Select 
              label="Sport" 
              {...register('sportId')} 
              error={errors.sportId?.message}
              disabled={true}
              options={[
                { value: '', label: 'Select Sport' },
                ...sports.map(sport => ({ value: sport.id, label: sport.name }))
              ]}
            />
          </div>

          <Input label="Office Location" {...register('office')} error={errors.office?.message} disabled={!isEditing} />
          <Textarea label="Biography" {...register('biography')} error={errors.biography?.message} rows={4} disabled={!isEditing} />

          <div className="pt-4 pb-2 border-t border-border">
            <h3 className="text-h6 font-semibold text-on-surface mb-4">Social Handles</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input label="Twitter / X" {...register('socialHandles.twitter')} disabled={!isEditing} placeholder="@username" />
              <Input label="Instagram" {...register('socialHandles.instagram')} disabled={!isEditing} placeholder="@username" />
              <Input label="LinkedIn" {...register('socialHandles.linkedin')} disabled={!isEditing} placeholder="linkedin.com/in/username" />
            </div>
          </div>

        </CardContent>
        <CardFooter className="flex justify-end gap-3 pt-6 border-t border-border">
          {isEditing ? (
            <>
              <Button variant="ghost" type="button" onClick={handleCancel}>Cancel</Button>
              <Button type="submit" isLoading={isLoading}>Save Changes</Button>
            </>
          ) : (
            <Button type="button" onClick={() => setIsEditing(true)}>Edit Profile</Button>
          )}
        </CardFooter>
      </form>
    </Card>
  );
};
