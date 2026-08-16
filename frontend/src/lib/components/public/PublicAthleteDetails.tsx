import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { Users, Award, Trophy, Mail, Phone, MessageCircle, Camera, Globe, Activity } from 'lucide-react';
import { MedalBadge } from '../shared/MedalBadge';

interface PublicAthleteDetailsProps {
  profile: any;
}

export const PublicAthleteDetails: React.FC<PublicAthleteDetailsProps> = ({ profile }) => {
  const achievements = profile.achievements || [];
  const competitions = profile.competitions || [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Left Column (2 Cols on lg) */}
      <div className="lg:col-span-2 space-y-6">
        {/* Sports & Assigned Coaches */}
        <Card className="rounded-2xl border-slate-200 shadow-xs overflow-hidden bg-white">
          <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-5">
            <CardTitle className="text-base font-extrabold text-[#002147] flex items-center gap-2.5">
              <Users className="w-5 h-5 text-[#002147]" />
              Varsity Sports & Coaching Staff
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {profile.sports && profile.sports.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {profile.sports.map((sport: any) => (
                  <div 
                    key={sport.id} 
                    className="flex items-start gap-4 p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 hover:border-[#002147]/30 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#002147] text-white flex items-center justify-center shrink-0 shadow-xs">
                      <Award className="w-5 h-5 text-[#FFD700]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-sm text-[#002147] leading-tight">{sport.name}</h4>
                      <p className="text-xs text-slate-500 mt-1">
                        {sport.coach ? (
                          <>
                            <span className="font-medium text-slate-400">Coach: </span>
                            <span className="font-semibold text-slate-700">
                              {`${sport.coach.firstName || ''} ${sport.coach.lastName || ''}`.trim() || 'Head Coach'}
                            </span>
                          </>
                        ) : (
                          <span className="italic text-slate-400">Head Coach Pending</span>
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-slate-400 text-sm italic">
                No varsity sporting codes assigned to this profile.
              </div>
            )}
          </CardContent>
        </Card>

        {/* Athletic Achievements & Honors */}
        <Card className="rounded-2xl border-slate-200 shadow-xs overflow-hidden bg-white">
          <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-5">
            <CardTitle className="text-base font-extrabold text-[#002147] flex items-center gap-2.5">
              <Trophy className="w-5 h-5 text-[#FFD700]" />
              Verified Recognitions & Tournament Honors
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {achievements.length > 0 ? (
              <div className="space-y-3">
                {achievements.map((item: any, idx: number) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 hover:border-slate-300 transition-colors">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#002147] text-[#FFD700] flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                        <Trophy className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-[#002147]">{item.title || item.name}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {item.issuer ? `Issued by ${item.issuer} • ` : ''}
                          {item.year ? `Year ${item.year}` : ''}
                        </p>
                        {item.description && (
                          <p className="text-xs text-slate-600 mt-1">{item.description}</p>
                        )}
                      </div>
                    </div>
                    {item.medalResult && (
                      <div className="shrink-0 self-start sm:self-center">
                        <MedalBadge result={item.medalResult} size="sm" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50/80 border border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-[#FFD700]/15 flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5 text-[#705D00]" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#002147]">Inter-Faculty & University Championships</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Verified tournament honors are authenticated by university coaching staff.</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Verified Competition Participations */}
        {competitions.length > 0 && (
          <Card className="rounded-2xl border-slate-200 shadow-xs overflow-hidden bg-white">
            <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-5">
              <CardTitle className="text-base font-extrabold text-[#002147] flex items-center gap-2.5">
                <Activity className="w-5 h-5 text-[#002147]" />
                Official Tournament Participations
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-3">
              {competitions.map((c: any, idx: number) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div>
                    <h4 className="font-bold text-xs text-[#002147]">{c.name}</h4>
                    <span className="text-[11px] text-slate-500">
                      {c.competitionType?.name || c.competitionType?.code || 'Tournament'} • {c.location || 'Campus'} ({c.year})
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {c.resultPosition && (
                      <span className="text-xs font-bold text-[#002147] bg-white px-2.5 py-1 rounded-md border border-slate-200">
                        {c.resultPosition}
                      </span>
                    )}
                    {c.resultTimeScore && (
                      <span className="text-xs font-mono text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                        {c.resultTimeScore}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
      
      {/* Right Column (1 Col on lg) */}
      <div className="space-y-6">
        {/* Athletic Biography */}
        <Card className="rounded-2xl border-slate-200 shadow-xs overflow-hidden bg-white">
          <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-5">
            <CardTitle className="text-base font-extrabold text-[#002147]">
              Athlete Biography
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <p className="text-sm text-slate-600 leading-relaxed">
              {profile.biography || (
                <span className="italic text-slate-400">
                  No public biography provided by athlete.
                </span>
              )}
            </p>
          </CardContent>
        </Card>

        {/* Public Contact & Socials */}
        <Card className="rounded-2xl border-slate-200 shadow-xs overflow-hidden bg-white">
          <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-5">
            <CardTitle className="text-base font-extrabold text-[#002147]">
              Verification & Contact
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-3.5">
            {profile.email && (
              <div className="flex items-center gap-3 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <Mail className="w-4 h-4 text-[#002147] shrink-0" />
                <a href={`mailto:${profile.email}`} className="hover:underline font-semibold truncate">
                  {profile.email}
                </a>
              </div>
            )}
            {profile.phoneNumber && (
              <div className="flex items-center gap-3 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <Phone className="w-4 h-4 text-[#002147] shrink-0" />
                <a href={`tel:${profile.phoneNumber}`} className="hover:underline font-semibold">
                  {profile.phoneNumber}
                </a>
              </div>
            )}
            {profile.socialHandles?.twitter && (
              <div className="flex items-center gap-3 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <MessageCircle className="w-4 h-4 text-[#002147] shrink-0" />
                <a href={`https://twitter.com/${profile.socialHandles.twitter.replace('@', '')}`} target="_blank" rel="noreferrer" className="hover:underline font-semibold">
                  @{profile.socialHandles.twitter.replace('@', '')}
                </a>
              </div>
            )}
            {profile.socialHandles?.instagram && (
              <div className="flex items-center gap-3 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <Camera className="w-4 h-4 text-[#002147] shrink-0" />
                <a href={`https://instagram.com/${profile.socialHandles.instagram.replace('@', '')}`} target="_blank" rel="noreferrer" className="hover:underline font-semibold">
                  @{profile.socialHandles.instagram.replace('@', '')}
                </a>
              </div>
            )}
            {profile.socialHandles?.linkedin && (
              <div className="flex items-center gap-3 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <Globe className="w-4 h-4 text-[#002147] shrink-0" />
                <a href={`https://${profile.socialHandles.linkedin}`} target="_blank" rel="noreferrer" className="hover:underline font-semibold truncate">
                  LinkedIn Profile
                </a>
              </div>
            )}
            {!profile.email && !profile.phoneNumber && !profile.socialHandles && (
              <p className="text-xs text-slate-400 italic">No public contact info visible.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
