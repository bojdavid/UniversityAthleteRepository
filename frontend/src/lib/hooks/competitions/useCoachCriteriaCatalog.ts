import { useState, useMemo } from 'react';
import { toast } from 'sonner';
import { competitionsApi } from '../../api/competitions';
import type { CompetitionCriteria, Sport } from '../../types';

interface UseCoachCriteriaCatalogProps {
  criteriaList: CompetitionCriteria[];
  refreshData: () => Promise<void>;
  coachSport: Sport | null;
  isCoach: boolean;
}

export const useCoachCriteriaCatalog = ({
  criteriaList,
  refreshData,
  coachSport,
  isCoach,
}: UseCoachCriteriaCatalogProps) => {
  const [criteriaFilterSport, setCriteriaFilterSport] = useState('');
  const [criteriaFilterType, setCriteriaFilterType] = useState('');
  const [criteriaSearch, setCriteriaSearch] = useState('');

  const [isCriteriaModalOpen, setIsCriteriaModalOpen] = useState(false);
  const [editingCriteria, setEditingCriteria] = useState<CompetitionCriteria | null>(null);
  const [criteriaForm, setCriteriaForm] = useState({
    name: '',
    competitionTypeId: '',
    sportId: '',
    year: new Date().getFullYear(),
    month: '',
    location: '',
    description: '',
    isActive: true,
  });

  const filteredCriteria = useMemo(() => {
    return criteriaList.filter((c) => {
      const matchesSearch =
        !criteriaSearch ||
        c.name?.toLowerCase().includes(criteriaSearch.toLowerCase()) ||
        c.location?.toLowerCase().includes(criteriaSearch.toLowerCase()) ||
        c.competitionType?.name?.toLowerCase().includes(criteriaSearch.toLowerCase());

      const matchesSport =
        !criteriaFilterSport ||
        criteriaFilterSport === 'all' ||
        c.sport?.id === criteriaFilterSport;

      const matchesType =
        !criteriaFilterType ||
        criteriaFilterType === 'all' ||
        c.competitionType?.id === criteriaFilterType;

      return matchesSearch && matchesSport && matchesType;
    });
  }, [criteriaList, criteriaSearch, criteriaFilterSport, criteriaFilterType]);

  const handleOpenCreateCriteria = () => {
    setEditingCriteria(null);
    setCriteriaForm({
      name: '',
      competitionTypeId: '',
      sportId: isCoach && coachSport?.id ? coachSport.id : '',
      year: new Date().getFullYear(),
      month: '',
      location: '',
      description: '',
      isActive: true,
    });
    setIsCriteriaModalOpen(true);
  };

  const handleOpenEditCriteria = (c: CompetitionCriteria) => {
    setEditingCriteria(c);
    setCriteriaForm({
      name: c.name,
      competitionTypeId: c.competitionType?.id || '',
      sportId: c.sport?.id || '',
      year: c.year,
      month: String(c.month || ''),
      location: c.location || '',
      description: c.description || '',
      isActive: c.isActive,
    });
    setIsCriteriaModalOpen(true);
  };

  const handleSaveCriteria = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingCriteria) {
        await competitionsApi.updateCriteria(editingCriteria.id, criteriaForm);
        toast.success('Competition criteria updated.');
      } else {
        await competitionsApi.createCriteria(criteriaForm);
        toast.success('Competition criteria created.');
      }
      setIsCriteriaModalOpen(false);
      await refreshData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to save tournament criteria option');
    }
  };

  const handleDeleteCriteria = async (id: string) => {
    if (!confirm('Are you sure you want to deactivate / remove this competition criteria?')) return;
    try {
      await competitionsApi.deleteCriteria(id);
      toast.success('Competition criteria removed.');
      await refreshData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to delete criteria');
    }
  };

  return {
    criteriaFilterSport,
    setCriteriaFilterSport,
    criteriaFilterType,
    setCriteriaFilterType,
    criteriaSearch,
    setCriteriaSearch,
    filteredCriteria,
    isCriteriaModalOpen,
    setIsCriteriaModalOpen,
    editingCriteria,
    criteriaForm,
    setCriteriaForm,
    handleOpenCreateCriteria,
    handleOpenEditCriteria,
    handleSaveCriteria,
    handleDeleteCriteria,
  };
};
