import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { Button } from '../shared/Button';
import { Badge } from '../shared/Badge';
import { Edit2 } from 'lucide-react';
import type { CompetitionType } from '../../types';

interface AdminCompetitionTypesListProps {
  types: CompetitionType[];
  onEdit: (type: CompetitionType) => void;
}

export const AdminCompetitionTypesList: React.FC<AdminCompetitionTypesListProps> = ({
  types,
  onEdit,
}) => {
  if (types.length === 0) {
    return (
      <div className="p-12 text-center text-slate-400 text-xs bg-white rounded-2xl border border-slate-200">
        No competition types registered yet. Click "Add Competition Type" to configure tiers (NUGA, WAUG, etc.).
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {types.map((type) => (
        <Card
          key={type.id}
          className="rounded-2xl border-slate-200 shadow-xs bg-white overflow-hidden flex flex-col justify-between hover:border-[#002147]/40 transition-colors"
        >
          <div>
            <CardHeader className="p-5 pb-3 border-b border-slate-100 bg-slate-50/50 flex flex-row items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#002147] text-white flex items-center justify-center font-extrabold text-xs shadow-xs shrink-0">
                  {type.code}
                </div>
                <div>
                  <CardTitle className="text-base font-extrabold text-[#002147]">{type.name}</CardTitle>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tournament Tier</span>
                </div>
              </div>
              <Badge variant={type.isActive ? 'verified' : 'pending'} className="text-[10px] font-bold">
                {type.isActive ? 'Active' : 'Inactive'}
              </Badge>
            </CardHeader>
            <CardContent className="p-5">
              <p className="text-xs text-slate-600 leading-relaxed">
                {type.description || 'Standard collegiate athletic competition classification.'}
              </p>
            </CardContent>
          </div>

          <div className="px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(type)}
              className="px-2.5 text-xs font-semibold"
            >
              <Edit2 className="w-3.5 h-3.5 text-slate-600 mr-1" />
              Edit
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
};
