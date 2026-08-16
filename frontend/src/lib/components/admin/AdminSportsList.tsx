import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { Button } from '../shared/Button';
import { Badge } from '../shared/Badge';
import { Trophy, Edit2, Trash2 } from 'lucide-react';
import type { Sport } from '../../types';

interface AdminSportsListProps {
  sports: Sport[];
  onEdit: (sport: Sport) => void;
  onDelete: (id: string) => void;
}

export const AdminSportsList: React.FC<AdminSportsListProps> = ({
  sports,
  onEdit,
  onDelete,
}) => {
  if (sports.length === 0) {
    return (
      <div className="p-12 text-center text-slate-400 text-xs bg-white rounded-2xl border border-slate-200">
        No sports codes registered yet. Click "Add Sport Code" to register a new varsity division.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {sports.map((sport) => (
        <Card
          key={sport.id}
          className="rounded-2xl border-slate-200 shadow-xs bg-white overflow-hidden flex flex-col justify-between hover:border-[#002147]/40 transition-colors"
        >
          <div>
            <CardHeader className="p-5 pb-3 border-b border-slate-100 bg-slate-50/50 flex flex-row items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#002147] text-white flex items-center justify-center font-bold shadow-xs shrink-0">
                  <Trophy className="w-5 h-5 text-[#FFD700]" />
                </div>
                <div>
                  <CardTitle className="text-base font-extrabold text-[#002147]">{sport.name}</CardTitle>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Varsity Division</span>
                </div>
              </div>
              <Badge variant={sport.isActive ? 'verified' : 'pending'} className="text-[10px] font-bold">
                {sport.isActive ? 'Active' : 'Inactive'}
              </Badge>
            </CardHeader>
            <CardContent className="p-5">
              <p className="text-xs text-slate-600 mb-4 line-clamp-2 min-h-[32px] leading-relaxed">
                {sport.description || 'Official competitive sporting code of the University of Ibadan.'}
              </p>
            </CardContent>
          </div>

          <div className="px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(sport)}
              className="px-2.5 text-xs font-semibold"
              title="Edit Sport"
            >
              <Edit2 className="w-3.5 h-3.5 text-slate-600 mr-1" />
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDelete(sport.id)}
              className="px-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
              title="Delete"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-600 mr-1" />
              Delete
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
};
