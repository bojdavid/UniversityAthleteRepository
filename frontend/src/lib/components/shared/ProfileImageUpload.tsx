import * as React from 'react';
import { Upload, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '../../utils/cn';
import { apiClient } from '../../api/client';
import { useAuthStore } from '../../stores/authStore';

interface ProfileImageUploadProps {
  currentImageUrl?: string;
  onUploadSuccess?: (url: string) => void;
  disabled?: boolean;
}

export const ProfileImageUpload: React.FC<ProfileImageUploadProps> = ({
  currentImageUrl,
  onUploadSuccess,
  disabled = false,
}) => {
  const [isHovered, setIsHovered] = React.useState(false);
  const [isUploading, setIsUploading] = React.useState(false);
  const { user, setAuth, token } = useAuthStore();
  
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size (7MB limit)
    if (file.size > 7 * 1024 * 1024) {
      toast.error('Image must be less than 7MB');
      return;
    }

    // Validate type (JPEG, PNG, WebP, HEIC/HEIF)
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];
    const isHeicExtension = file.name.match(/\.(heic|heif)$/i);
    if (!validTypes.includes(file.type) && !isHeicExtension) {
      toast.error('Only JPEG, PNG, WebP, or HEIC images are allowed');
      return;
    }

    try {
      setIsUploading(true);

      const formData = new FormData();
      formData.append('file', file);

      const { data } = await apiClient.post('/users/me/profile-image', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const newImageUrl = data.profileImageUrl;

      // Update global auth store if the current user matches
      if (user && token) {
        setAuth(token, { ...user, profileImageUrl: newImageUrl });
      }

      if (onUploadSuccess) {
        onUploadSuccess(newImageUrl);
      }
      toast.success('Profile photo uploaded successfully.');
    } catch (err: any) {
      console.error('Failed to upload image:', err);
      toast.error(err.response?.data?.message || 'Failed to upload image. Please try again.');
    } finally {
      setIsUploading(false);
      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleContainerClick = () => {
    if (!disabled && !isUploading) {
      fileInputRef.current?.click();
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div 
        className={cn(
          "relative w-32 h-32 rounded-full overflow-hidden border-2 border-border cursor-pointer flex items-center justify-center bg-surface-hover transition-all",
          (disabled || isUploading) && "opacity-50 cursor-not-allowed",
          !disabled && !isUploading && isHovered && "border-primary shadow-md"
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleContainerClick}
      >
        {isUploading ? (
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        ) : currentImageUrl || user?.profileImageUrl ? (
          <>
            <img 
              src={currentImageUrl || user?.profileImageUrl} 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
            {isHovered && !disabled && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white flex-col gap-1">
                <Upload className="w-6 h-6" />
                <span className="text-xs font-medium">Change</span>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center text-on-surface-muted">
            {isHovered && !disabled ? (
              <>
                <Upload className="w-6 h-6 text-primary mb-1" />
                <span className="text-xs font-medium text-primary">Upload</span>
              </>
            ) : (
              <>
                <span className="text-4xl font-bold text-primary/40">
                  {user?.email?.[0].toUpperCase() || '?'}
                </span>
              </>
            )}
          </div>
        )}
      </div>


      
      <input 
        type="file" 
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/jpeg, image/png, image/webp, image/heic, image/heif, .heic, .heif"
        className="hidden" 
        disabled={disabled || isUploading}
      />
    </div>
  );
};
