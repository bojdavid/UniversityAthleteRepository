import * as React from 'react';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { Textarea } from '../shared/Textarea';
import { X, Layers } from 'lucide-react';
import type { CompetitionType } from '../../types';

interface AdminCompetitionTypeModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingType: CompetitionType | null;
  form: {
    name: string;
    code: string;
    description: string;
    isActive: boolean;
  };
  setForm: React.Dispatch<React.SetStateAction<any>>;
  onSave: (e: React.FormEvent) => void;
}

export const AdminCompetitionTypeModal: React.FC<AdminCompetitionTypeModalProps> = ({
  isOpen,
  onClose,
  editingType,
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
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="text-base font-extrabold text-[#002147]">
              {editingType ? 'Edit Competition Type' : 'New Competition Type'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onSave} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Competition Type Name *</label>
            <Input
              required
              placeholder="e.g. West African Universities Games"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Unique Code / Acronym *</label>
            <Input
              required
              placeholder="e.g. WAUG"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
            <Textarea
              rows={2}
              placeholder="Regional / National championship classification..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="typeIsActive"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="w-4 h-4 rounded text-[#002147]"
            />
            <label htmlFor="typeIsActive" className="text-xs font-bold text-slate-700 cursor-pointer">
              Active for tournament selection
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <Button type="button" variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="accent" size="sm" className="font-bold">
              {editingType ? 'Save Changes' : 'Create Type'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
