import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { sportsApi } from '../../api/sports';
import { competitionsApi } from '../../api/competitions';
import type { Sport, CompetitionType } from '../../types';

export const useAdminSportsManagement = () => {
  const [activeTab, setActiveTab] = useState<'sports' | 'types'>('sports');
  const [sports, setSports] = useState<Sport[]>([]);
  const [competitionTypes, setCompetitionTypes] = useState<CompetitionType[]>([]);
  const [loading, setLoading] = useState(true);

  // Sport Modal
  const [isSportModalOpen, setIsSportModalOpen] = useState(false);
  const [editingSport, setEditingSport] = useState<Sport | null>(null);
  const [sportForm, setSportForm] = useState({
    name: '',
    description: '',
    isActive: true,
  });

  // Competition Type Modal
  const [isTypeModalOpen, setIsTypeModalOpen] = useState(false);
  const [editingType, setEditingType] = useState<CompetitionType | null>(null);
  const [typeForm, setTypeForm] = useState({
    name: '',
    code: '',
    description: '',
    isActive: true,
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [sportsData, typesData] = await Promise.all([
        sportsApi.getAll(),
        competitionsApi.getAllTypes(),
      ]);
      setSports(sportsData || []);
      setCompetitionTypes(typesData || []);
    } catch (e) {
      console.error('Failed to load sports management data', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Sport Handlers
  const handleOpenCreateSport = () => {
    setEditingSport(null);
    setSportForm({ name: '', description: '', isActive: true });
    setIsSportModalOpen(true);
  };

  const handleOpenEditSport = (s: Sport) => {
    setEditingSport(s);
    setSportForm({
      name: s.name,
      description: s.description || '',
      isActive: s.isActive ?? true,
    });
    setIsSportModalOpen(true);
  };

  const handleSaveSport = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingSport) {
        await sportsApi.update(editingSport.id, sportForm);
        toast.success('Sport updated successfully.');
      } else {
        await sportsApi.create(sportForm);
        toast.success('Sport created successfully.');
      }
      setIsSportModalOpen(false);
      await fetchData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to save sport');
    }
  };

  const handleDeleteSport = async (id: string) => {
    if (!confirm('Are you sure you want to delete this sport?')) return;
    try {
      await sportsApi.delete(id);
      toast.success('Sport deleted successfully.');
      await fetchData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to delete sport');
    }
  };

  // Competition Type Handlers
  const handleOpenCreateType = () => {
    setEditingType(null);
    setTypeForm({ name: '', code: '', description: '', isActive: true });
    setIsTypeModalOpen(true);
  };

  const handleOpenEditType = (t: CompetitionType) => {
    setEditingType(t);
    setTypeForm({
      name: t.name,
      code: t.code,
      description: t.description || '',
      isActive: t.isActive ?? true,
    });
    setIsTypeModalOpen(true);
  };

  const handleSaveType = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingType) {
        await competitionsApi.updateType(editingType.id, typeForm);
        toast.success('Competition type updated successfully.');
      } else {
        await competitionsApi.createType(typeForm);
        toast.success('Competition type created successfully.');
      }
      setIsTypeModalOpen(false);
      await fetchData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to save competition type');
    }
  };

  return {
    activeTab,
    setActiveTab,
    sports,
    competitionTypes,
    loading,
    isSportModalOpen,
    setIsSportModalOpen,
    editingSport,
    sportForm,
    setSportForm,
    handleOpenCreateSport,
    handleOpenEditSport,
    handleSaveSport,
    handleDeleteSport,
    isTypeModalOpen,
    setIsTypeModalOpen,
    editingType,
    typeForm,
    setTypeForm,
    handleOpenCreateType,
    handleOpenEditType,
    handleSaveType,
  };
};
