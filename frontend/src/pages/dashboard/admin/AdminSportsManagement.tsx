import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../lib/components/common/Card';
import { Button } from '../../../lib/components/common/Button';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { apiClient } from '../../../lib/api/client';

interface Sport {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
}

export const AdminSportsManagement: React.FC = () => {
  const [sports, setSports] = React.useState<Sport[]>([]);

  React.useEffect(() => {
    const fetchSports = async () => {
      try {
        const res = await apiClient.get<{data: Sport[]}>('/sports');
        setSports(res.data.data);
      } catch (e) {
        console.error(e);
      }
    };
    fetchSports();
  }, []);

  return (
    <div className="flex flex-col gap-s4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-display font-bold text-primary">Sports Management</h1>
          <p className="text-on-surface-muted mt-1">Configure available sports and activities.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>
          Add Sport
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-s4">
        {sports.map((sport) => (
          <Card key={sport.id} className="flex flex-col">
            <CardHeader className="pb-2">
              <CardTitle className="flex justify-between items-start">
                <span className="truncate pr-2">{sport.name}</span>
                <span className={`text-xs px-2 py-1 rounded-full border ${sport.isActive ? 'bg-success/10 text-success border-success/20' : 'bg-surface-hover text-on-surface-muted border-border'}`}>
                  {sport.isActive ? 'Active' : 'Inactive'}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between">
              <p className="text-sm text-on-surface-muted mb-4 line-clamp-2">
                {sport.description || 'No description provided.'}
              </p>
              <div className="flex justify-end gap-2 mt-auto pt-4 border-t border-border">
                <Button variant="ghost" size="sm" className="px-2" title="Edit">
                  <Edit2 className="w-4 h-4 text-secondary" />
                </Button>
                <Button variant="ghost" size="sm" className="px-2" title="Delete">
                  <Trash2 className="w-4 h-4 text-error" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
