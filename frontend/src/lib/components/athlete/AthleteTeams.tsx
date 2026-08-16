import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AthleteTeamsProps {
  sports: any[];
}

export const AthleteTeams: React.FC<AthleteTeamsProps> = ({ sports }) => {
  return (
    <Card className="rounded-2xl border-slate-200 shadow-xs bg-white overflow-hidden">
      <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-5 flex flex-row items-center justify-between">
        <CardTitle className="text-base font-extrabold text-[#002147] flex items-center gap-2.5">
          <Award className="w-5 h-5 text-[#002147]" />
          My Varsity Sports & Coaching Staff
        </CardTitle>
        <Link to="/dashboard/members" className="text-xs font-bold text-[#002147] hover:underline flex items-center gap-1">
          <span>View Teammates</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </CardHeader>
      <CardContent className="p-6">
        {sports && sports.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sports.map((sport: any) => (
              <div 
                key={sport.id} 
                className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center justify-between hover:border-[#002147]/30 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#002147] text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
                    <Award className="w-5 h-5 text-[#FFD700]" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-sm text-[#002147] truncate">{sport.name}</h4>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {sport.coach ? (
                        <>
                          <span className="text-slate-400">Coach: </span>
                          <Link to={`/coach/${sport.coach.id}`} className="hover:underline text-[#002147] font-semibold">
                            {`${sport.coach.firstName || ''} ${sport.coach.lastName || ''}`.trim() || 'Head Coach'}
                          </Link>
                        </>
                      ) : (
                        <span className="italic text-slate-400">No head coach assigned</span>
                      )}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 shrink-0">
                  Enrolled
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-400 text-sm italic">
            You are not currently enrolled in any varsity sports.
          </div>
        )}
      </CardContent>
    </Card>
  );
};

