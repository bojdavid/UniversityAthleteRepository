import * as React from 'react';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { Textarea } from '../shared/Textarea';
import { X, Trophy } from 'lucide-react';
import type { Sport } from '../../types';

interface AdminSportModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingSport: Sport | null;
  form: {
    name: string;
    description: string;
    isActive: boolean;
  };
  setForm: React.Dispatch<React.SetStateAction<any>>;
  onSave: (e: React.FormEvent) => void;
}

export const AdminSportModal: React.FC<AdminSportModalProps> = ({
  isOpen,
  onClose,
  editingSport,
  form,
  setForm,
  onSave,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl border border-slate-200 max-w-md w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#002147] text-[#FFD700] flex items-center justify-center">
              <Trophy className="w-4 h-4" />
            </div>
            <h3 className="text-base font-extrabold text-[#002147]">
              {editingSport ? 'Edit Sporting Code' : 'New Sporting Code'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onSave} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Sport Name *</label>
            <Input
              required
              placeholder="e.g. Swimming, Track & Field"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
            <Textarea
              rows={3}
              placeholder="Sport division details, eligibility notes..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="sportIsActive"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="w-4 h-4 rounded text-[#002147]"
            />
            <label htmlFor="sportIsActive" className="text-xs font-bold text-slate-700 cursor-pointer">
              Active varsity sporting code
            </label>
          </div>

          <div className="mt-4 p-3 bg-amber-50 border border-amber-100 rounded-xl">
            <p className="text-xs text-amber-700 font-medium">
              Note: The master sports list is heavily cached for performance. Any changes or new sports added here may take up to 5 minutes to appear across the platform (e.g. in registration forms or coach dashboards).
            </p>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <Button type="button" variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="accent" size="sm" className="font-bold">
              {editingSport ? 'Save Changes' : 'Create Sport'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
