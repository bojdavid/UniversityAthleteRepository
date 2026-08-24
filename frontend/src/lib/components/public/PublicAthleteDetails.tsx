import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { 
  Users, 
  Award, 
  Trophy, 
  Mail, 
  Phone, 
  MessageCircle, 
  Camera, 
  Globe, 
  Activity, 
  Shield, 
  CheckCircle2, 
  Calendar,
  ExternalLink,
  Medal,
  Sparkles
} from 'lucide-react';
import { MedalBadge } from '../shared/MedalBadge';
import { Link } from 'react-router-dom';
import type { CaptainHistory } from '../../types';

interface PublicAthleteDetailsProps {
  profile: any;
}

function formatDate(iso: string | null | undefined): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export const PublicAthleteDetails: React.FC<PublicAthleteDetailsProps> = ({ profile }) => {
  const achievements = profile.achievements || [];
  const competitions = profile.competitions || [];
  const sports = profile.sports || [];
  const captainHistories: CaptainHistory[] = profile.captainHistories || [];

  // Medal counts
  const goldCount = achievements.filter((a: any) => a.medalResult === 'gold').length;
  const silverCount = achievements.filter((a: any) => a.medalResult === 'silver').length;
  const bronzeCount = achievements.filter((a: any) => a.medalResult === 'bronze').length;
  const totalMedals = goldCount + silverCount + bronzeCount;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Left Column (2 Cols on lg) */}
      <div className="lg:col-span-2 space-y-6">

        {/* 1. Leadership & Team Captaincy Tenure (if any) */}
        {captainHistories.length > 0 && (
          <Card className="rounded-3xl border-slate-200/80 shadow-xs overflow-hidden bg-white">
            <CardHeader className="bg-gradient-to-r from-slate-50 to-[#E4F1FF]/50 border-b border-slate-100 p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-extrabold text-[#002147] flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#002147] flex items-center justify-center text-[#FFD700] shadow-2xs">
                    <Shield className="w-4 h-4" />
                  </div>
                  <span>Varsity Leadership & Captaincy Record</span>
                </CardTitle>
                <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-[#002147] text-[#FFD700] uppercase tracking-wider">
                  Official Record
                </span>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {captainHistories.map((history) => {
                const isCurrent = history.isCurrent;
                const sportName = history.sport?.name || 'Varsity Sport';

                return (
                  <div 
                    key={history.id} 
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl border transition-all ${
                      isCurrent 
                        ? 'bg-gradient-to-r from-amber-50/50 to-white border-amber-200/80 shadow-2xs' 
                        : 'bg-slate-50/60 border-slate-200/60'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-2xs ${
                        isCurrent 
                          ? 'bg-[#002147] text-[#FFD700] ring-2 ring-[#FFD700]/50' 
                          : 'bg-slate-200 text-slate-600'
                      }`}>
                        <Shield className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-extrabold text-sm text-[#002147]">
                            {sportName} Team Captain
                          </h4>
                          {isCurrent ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#002147] text-[#FFD700] border border-[#FFD700]/30 shadow-2xs">
                              <Sparkles className="w-2.5 h-2.5" /> Active Captain
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-600">
                              Ex-Captain
                            </span>
                          )}
                        </div>

                        <p className="text-xs font-semibold text-slate-600 mt-1 flex items-center gap-1.5 font-mono">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          {isCurrent ? (
                            <span>Captain from <strong className="text-[#002147]">{formatDate(history.startDate)}</strong> till present</span>
                          ) : (
                            <span>Tenure: <strong>{formatDate(history.startDate)}</strong> – <strong>{formatDate(history.endDate)}</strong></span>
                          )}
                        </p>

                        {history.assignedBy && (
                          <p className="text-[11px] text-slate-400 mt-1">
                            Appointed by Head Coach {history.assignedBy.firstName} {history.assignedBy.lastName}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        )}

        {/* 2. Varsity Sports & Coaching Staff */}
        <Card className="rounded-3xl border-slate-200/80 shadow-xs overflow-hidden bg-white">
          <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-5 sm:p-6">
            <CardTitle className="text-base font-extrabold text-[#002147] flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#002147]/10 flex items-center justify-center text-[#002147]">
                <Users className="w-4 h-4" />
              </div>
              <span>Varsity Sports & Coaching Personnel</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {sports.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sports.map((sport: any) => (
                  <div 
                    key={sport.id} 
                    className="flex flex-col justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 hover:border-[#002147]/30 hover:bg-[#E4F1FF]/20 transition-all group"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-[#002147] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                        <Award className="w-5 h-5 text-[#FFD700]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-extrabold text-sm text-[#002147] leading-tight">{sport.name}</h4>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mt-0.5">
                          Varsity Division
                        </span>
                        
                        <div className="mt-2.5 pt-2.5 border-t border-slate-200/60 text-xs">
                          {sport.coach ? (
                            <div>
                              <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Head Coach</p>
                              <p className="font-bold text-slate-800 mt-0.5">
                                {`${sport.coach.firstName || ''} ${sport.coach.lastName || ''}`.trim() || 'Head Coach'}
                              </p>
                              {sport.coach.office && (
                                <p className="text-[11px] text-slate-500 mt-0.5 truncate">{sport.coach.office}</p>
                              )}
                            </div>
                          ) : (
                            <span className="italic text-slate-400 text-xs">Assigned Coaching Staff</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {sport.coach && (
                      <Link 
                        to={`/coach/${sport.coach.id}`} 
                        className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#002147] hover:bg-[#002147] hover:text-white transition-colors shadow-2xs"
                      >
                        <span>View Coach Profile</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-400 text-sm italic">
                No varsity sporting codes currently assigned to this profile.
              </div>
            )}
          </CardContent>
        </Card>

        {/* 3. Verified Recognitions & Tournament Honors */}
        <Card className="rounded-3xl border-slate-200/80 shadow-xs overflow-hidden bg-white">
          <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <CardTitle className="text-base font-extrabold text-[#002147] flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#002147] flex items-center justify-center text-[#FFD700] shadow-2xs">
                  <Trophy className="w-4 h-4" />
                </div>
                <span>Verified Tournament Honors & Medals</span>
              </CardTitle>

              {totalMedals > 0 && (
                <div className="flex items-center gap-2 shrink-0">
                  {goldCount > 0 && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold bg-[#FFD700]/20 text-[#806B00] border border-[#FFD700]/50 shadow-2xs">
                      <Medal className="w-3.5 h-3.5 text-[#B8860B]" />
                      {goldCount} Gold
                    </span>
                  )}
                  {silverCount > 0 && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold bg-slate-200 text-slate-700 border border-slate-300 shadow-2xs">
                      <Medal className="w-3.5 h-3.5 text-slate-500" />
                      {silverCount} Silver
                    </span>
                  )}
                  {bronzeCount > 0 && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-800 border border-amber-200 shadow-2xs">
                      <Medal className="w-3.5 h-3.5 text-amber-700" />
                      {bronzeCount} Bronze
                    </span>
                  )}
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {achievements.length > 0 ? (
              <div className="space-y-3.5">
                {achievements.map((item: any, idx: number) => (
                  <div 
                    key={idx} 
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 hover:border-slate-300 hover:bg-slate-50 transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-2xl bg-[#002147] text-[#FFD700] flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                        <Trophy className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-extrabold text-sm text-[#002147]">
                            {item.title || item.name}
                          </h4>
                          {item.achievementType?.name && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200/80 text-slate-700">
                              {item.achievementType.name}
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-slate-500 mt-1">
                          {item.issuer ? <span className="font-medium">Issued by <strong>{item.issuer}</strong></span> : null}
                          {item.issuer && item.year ? ' • ' : ''}
                          {item.year ? <span className="font-mono font-semibold text-slate-700">Year {item.year}</span> : null}
                        </p>

                        {item.description && (
                          <p className="text-xs text-slate-600 mt-1.5 leading-relaxed bg-white/70 p-2 rounded-xl border border-slate-100">
                            {item.description}
                          </p>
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
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50/80 border border-slate-100 text-center sm:text-left">
                <div className="w-12 h-12 rounded-2xl bg-[#FFD700]/15 flex items-center justify-center shrink-0 text-[#705D00]">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#002147]">Inter-Faculty & University Championships</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Official tournament honors and podium finishes verified by university athletic coaches.
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* 4. Verified Competition Track Record */}
        {competitions.length > 0 && (
          <Card className="rounded-3xl border-slate-200/80 shadow-xs overflow-hidden bg-white">
            <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-5 sm:p-6">
              <CardTitle className="text-base font-extrabold text-[#002147] flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#002147]/10 flex items-center justify-center text-[#002147]">
                  <Activity className="w-4 h-4" />
                </div>
                <span>Official Tournament Participations</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-3">
              {competitions.map((c: any, idx: number) => (
                <div 
                  key={idx} 
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50/80 border border-slate-200/70 hover:border-slate-300 transition-colors"
                >
                  <div>
                    <h4 className="font-extrabold text-sm text-[#002147]">{c.name}</h4>
                    <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5 flex-wrap">
                      <span className="font-semibold text-slate-700">
                        {c.competitionType?.name || c.competitionType?.code || 'Varsity Tournament'}
                      </span>
                      <span>&bull;</span>
                      <span>{c.location || 'University Campus'}</span>
                      {c.year && <span className="font-mono text-slate-600">({c.year})</span>}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 self-start sm:self-center">
                    {c.resultPosition && (
                      <span className="text-xs font-extrabold text-[#002147] bg-white px-3 py-1 rounded-xl border border-slate-200 shadow-2xs">
                        {c.resultPosition}
                      </span>
                    )}
                    {c.resultTimeScore && (
                      <span className="text-xs font-mono font-bold text-slate-700 bg-slate-200/70 px-2.5 py-1 rounded-xl">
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
        <Card className="rounded-3xl border-slate-200/80 shadow-xs overflow-hidden bg-white">
          <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-5 sm:p-6">
            <CardTitle className="text-base font-extrabold text-[#002147]">
              Athlete Biography
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <p className="text-sm text-slate-700 leading-relaxed">
              {profile.biography || (
                <span className="italic text-slate-400 text-xs">
                  No public biography provided by athlete.
                </span>
              )}
            </p>
          </CardContent>
        </Card>

        {/* Verification Credential Stamp */}
        <Card className="rounded-3xl border-slate-200/80 shadow-xs overflow-hidden bg-gradient-to-br from-white via-slate-50 to-[#E4F1FF]/30">
          <CardHeader className="border-b border-slate-100 p-5 sm:p-6">
            <CardTitle className="text-base font-extrabold text-[#002147] flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Official Verification</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-3.5 text-xs">
            <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60">
              <span className="text-slate-500 font-medium">Clearance Status</span>
              <span className="font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Verified Varsity
              </span>
            </div>

            <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60">
              <span className="text-slate-500 font-medium">Institution</span>
              <span className="font-bold text-slate-800">University of Ibadan</span>
            </div>

            <div className="flex justify-between items-center py-1.5">
              <span className="text-slate-500 font-medium">Authority</span>
              <span className="font-bold text-slate-800">UI Sports Directorate</span>
            </div>
          </CardContent>
        </Card>

        {/* Public Contact & Socials */}
        <Card className="rounded-3xl border-slate-200/80 shadow-xs overflow-hidden bg-white">
          <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-5 sm:p-6">
            <CardTitle className="text-base font-extrabold text-[#002147]">
              Contact & Social Channels
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-3">
            {profile.email && (
              <div className="flex items-center gap-3 text-xs text-slate-700 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/70 hover:border-slate-300 transition-colors">
                <Mail className="w-4 h-4 text-[#002147] shrink-0" />
                <a href={`mailto:${profile.email}`} className="hover:underline font-bold text-[#002147] truncate">
                  {profile.email}
                </a>
              </div>
            )}
            {profile.phoneNumber && (
              <div className="flex items-center gap-3 text-xs text-slate-700 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/70 hover:border-slate-300 transition-colors">
                <Phone className="w-4 h-4 text-[#002147] shrink-0" />
                <a href={`tel:${profile.phoneNumber}`} className="hover:underline font-bold text-slate-800">
                  {profile.phoneNumber}
                </a>
              </div>
            )}
            {profile.socialHandles?.twitter && (
              <div className="flex items-center gap-3 text-xs text-slate-700 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/70 hover:border-slate-300 transition-colors">
                <MessageCircle className="w-4 h-4 text-[#002147] shrink-0" />
                <a 
                  href={`https://twitter.com/${profile.socialHandles.twitter.replace('@', '')}`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:underline font-bold text-[#002147]"
                >
                  @{profile.socialHandles.twitter.replace('@', '')}
                </a>
              </div>
            )}
            {profile.socialHandles?.instagram && (
              <div className="flex items-center gap-3 text-xs text-slate-700 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/70 hover:border-slate-300 transition-colors">
                <Camera className="w-4 h-4 text-[#002147] shrink-0" />
                <a 
                  href={`https://instagram.com/${profile.socialHandles.instagram.replace('@', '')}`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:underline font-bold text-[#002147]"
                >
                  @{profile.socialHandles.instagram.replace('@', '')}
                </a>
              </div>
            )}
            {profile.socialHandles?.linkedin && (
              <div className="flex items-center gap-3 text-xs text-slate-700 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/70 hover:border-slate-300 transition-colors">
                <Globe className="w-4 h-4 text-[#002147] shrink-0" />
                <a 
                  href={`https://${profile.socialHandles.linkedin}`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:underline font-bold text-[#002147] truncate"
                >
                  LinkedIn Profile
                </a>
              </div>
            )}
            {!profile.email && !profile.phoneNumber && !profile.socialHandles && (
              <p className="text-xs text-slate-400 italic py-2 text-center">
                No direct contact details made public.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
