import * as React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { Shield, ArrowLeft, User, Award, Mail, Phone, Calendar, MessageCircle, Camera, Briefcase } from 'lucide-react';
import { apiClient } from '../../lib/api/client';
import { Spinner } from '../../components/common/Spinner';
import { useAuthStore } from '../../lib/stores/authStore';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';

export const PublicCoachProfile: React.FC = () => {
  const { id } = useParams();
  const { token } = useAuthStore();
  const [profile, setProfile] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await apiClient.get(`/coaches/${id}`);
        setProfile(res.data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProfile();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <p className="text-error">{error || 'Coach not found'}</p>
        <Button onClick={() => window.history.back()}>Go Back</Button>
      </div>
    );
  }

  const fullName = `${profile.firstName} ${profile.lastName}`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-s4 lg:px-s5">
        <Link to="/" className="flex items-center gap-2">
          <Shield className="w-8 h-8 text-primary" />
          <h1 className="text-h3 font-bold text-primary">AthleteRepo</h1>
        </Link>
        <nav className="flex items-center gap-4">
          {!token ? (
            <Link to="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
          ) : (
            <Link to="/dashboard">
              <Button variant="ghost" size="sm">Dashboard</Button>
            </Link>
          )}
        </nav>
      </header>

      <main className="flex-1 max-w-max-width w-full mx-auto px-s4 py-s5 flex flex-col gap-s4">
        <div className="flex items-center gap-2 text-sm text-on-surface-muted mb-2">
          <button onClick={() => window.history.back()} className="hover:text-primary transition-colors flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
        </div>

        {/* Hero Section */}
        <div className="bg-surface rounded-2xl border border-border overflow-hidden relative shadow-sm">
          <div className="h-32 bg-primary/10 w-full absolute top-0 left-0" />
          <div className="relative pt-16 px-s4 pb-s4 sm:px-s6 sm:pb-s6 flex flex-col sm:flex-row items-center sm:items-end gap-s4 sm:gap-s6 mt-8 sm:mt-4">
            <div className="w-32 h-32 rounded-2xl bg-surface border-4 border-surface shadow-md overflow-hidden shrink-0 flex items-center justify-center relative z-10 bg-ui-blue-tint">
              {profile.profilePhoto ? (
                <img src={profile.profilePhoto} alt={fullName} className="w-full h-full object-cover" />
              ) : (
                <User className="w-12 h-12 text-primary opacity-50" />
              )}
            </div>
            
            <div className="flex-1 text-center sm:text-left mb-2 z-10">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
                <h1 className="text-display font-bold text-primary">{fullName}</h1>
                {profile.verificationStatus === 'approved' && (
                  <Badge variant="verified" className="w-fit mx-auto sm:mx-0">Verified Coach</Badge>
                )}
              </div>
              <p className="text-lg text-on-surface-muted capitalize flex items-center justify-center sm:justify-start gap-2">
                {profile.gender || 'Unknown Gender'}
              </p>
            </div>
          </div>
        </div>

        {/* Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-s4">
          <div className="lg:col-span-2 space-y-s4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <User className="w-5 h-5 text-ui-blue" />
                  Biography
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-on-surface-muted leading-relaxed whitespace-pre-wrap">
                  {profile.biography || 'No biography provided.'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Award className="w-5 h-5 text-ui-blue" />
                  Sports
                </CardTitle>
              </CardHeader>
              <CardContent>
                {profile.sport ? (
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="default" className="text-sm py-1.5 px-3">
                      {profile.sport.name}
                    </Badge>
                  </div>
                ) : (
                  <p className="text-on-surface-muted italic">No sports assigned.</p>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-s4">
            <Card>
              <CardHeader>
                <CardTitle>Profile Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {profile.email && (
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-on-surface-muted shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-on-surface">Email</div>
                      <div className="text-sm text-on-surface-muted">{profile.email}</div>
                    </div>
                  </div>
                )}
                
                {profile.phoneNumber && (
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-on-surface-muted shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-on-surface">Phone</div>
                      <div className="text-sm text-on-surface-muted">{profile.phoneNumber}</div>
                    </div>
                  </div>
                )}
                
                {profile.socialHandles?.twitter && (
                  <div className="flex items-start gap-3">
                    <MessageCircle className="w-5 h-5 text-on-surface-muted shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-on-surface">Twitter / X</div>
                      <a href={`https://twitter.com/${profile.socialHandles.twitter.replace('@', '')}`} target="_blank" rel="noreferrer" className="text-sm text-primary hover:underline">
                        {profile.socialHandles.twitter}
                      </a>
                    </div>
                  </div>
                )}

                {profile.socialHandles?.instagram && (
                  <div className="flex items-start gap-3">
                    <Camera className="w-5 h-5 text-on-surface-muted shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-on-surface">Instagram</div>
                      <a href={`https://instagram.com/${profile.socialHandles.instagram.replace('@', '')}`} target="_blank" rel="noreferrer" className="text-sm text-primary hover:underline">
                        {profile.socialHandles.instagram}
                      </a>
                    </div>
                  </div>
                )}

                {profile.socialHandles?.linkedin && (
                  <div className="flex items-start gap-3">
                    <Briefcase className="w-5 h-5 text-on-surface-muted shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-on-surface">LinkedIn</div>
                      <a href={`https://${profile.socialHandles.linkedin}`} target="_blank" rel="noreferrer" className="text-sm text-primary hover:underline">
                        View Profile
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-on-surface-muted shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-on-surface">Staff ID</div>
                    <div className="text-sm text-on-surface-muted">{profile.staffId || 'N/A'}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};
