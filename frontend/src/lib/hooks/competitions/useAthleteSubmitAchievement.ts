import { useState, useMemo } from 'react';
import { toast } from 'sonner';
import { achievementsApi } from '../../api/achievements';
import type { CompetitionCriteria, Sport, MedalResultType } from '../../types';

interface UseAthleteSubmitAchievementProps {
  sports: Sport[];
  criteriaList: CompetitionCriteria[];
  refreshData: () => Promise<void>;
}

export const useAthleteSubmitAchievement = ({
  sports,
  criteriaList,
  refreshData,
}: UseAthleteSubmitAchievementProps) => {
  const [isAchievementModalOpen, setIsAchievementModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedSportId, setSelectedSportId] = useState('');
  const [selectedCriteriaId, setSelectedCriteriaId] = useState('');
  const [modalTypeFilter, setModalTypeFilter] = useState('');
  const [modalYearFilter, setModalYearFilter] = useState('');
  const [modalSearchFilter, setModalSearchFilter] = useState('');

  const [achievementForm, setAchievementForm] = useState({
    title: '',
    sportId: '',
    competitionCriteriaId: '',
    medalResult: 'gold' as MedalResultType,
    year: new Date().getFullYear(),
    month: '',
    issuer: 'University of Ibadan Sports Council',
    description: '',
    certificateUrl: '',
    evidenceUrl: '',
  });

  const filteredAchievementCriteria = useMemo(() => {
    return criteriaList.filter((c) => {
      const matchesSport = !selectedSportId || c.sport?.id === selectedSportId;
      const matchesType = !modalTypeFilter || modalTypeFilter === 'all' || c.competitionType?.id === modalTypeFilter;
      const matchesYear = !modalYearFilter || modalYearFilter === 'all' || String(c.year) === modalYearFilter;
      const matchesSearch = !modalSearchFilter || c.name?.toLowerCase().includes(modalSearchFilter.toLowerCase()) || c.location?.toLowerCase().includes(modalSearchFilter.toLowerCase());
      return matchesSport && matchesType && matchesYear && matchesSearch;
    });
  }, [criteriaList, selectedSportId, modalTypeFilter, modalYearFilter, modalSearchFilter]);

  const handleSelectAchievementCriteria = (criteriaId: string) => {
    setSelectedCriteriaId(criteriaId);
    const criteria = criteriaList.find((c) => c.id === criteriaId);
    if (criteria) {
      setAchievementForm((prev) => ({
        ...prev,
        competitionCriteriaId: criteria.id,
        sportId: criteria.sport?.id || prev.sportId,
        title: criteria.name,
        year: criteria.year,
        month: String(criteria.month || ''),
      }));
    } else {
      setAchievementForm((prev) => ({
        ...prev,
        competitionCriteriaId: criteriaId,
      }));
    }
  };

  const handleOpenAchievementModal = () => {
    const defaultSport = sports.length > 0 ? sports[0].id : '';
    setSelectedSportId(defaultSport);
    setSelectedCriteriaId('');
    setModalTypeFilter('');
    setModalYearFilter('');
    setModalSearchFilter('');
    setAchievementForm({
      title: '',
      sportId: defaultSport,
      competitionCriteriaId: '',
      medalResult: 'gold',
      year: new Date().getFullYear(),
      month: '',
      issuer: 'University of Ibadan Sports Council',
      description: '',
      certificateUrl: '',
      evidenceUrl: '',
    });
    setIsAchievementModalOpen(true);
  };

  const handleSubmitAchievement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!achievementForm.sportId) {
      toast.error('Please select a sport before submitting.');
      return;
    }
    setSubmitting(true);
    try {
      await achievementsApi.submit({
        ...achievementForm,
        year: Number(achievementForm.year),
        competitionCriteriaId: achievementForm.competitionCriteriaId || undefined,
        month: achievementForm.month || undefined,
        description: achievementForm.description || undefined,
      });
      setIsAchievementModalOpen(false);
      toast.success('Achievement submitted for coach review.');
      await refreshData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to submit achievement for coach review');
    } finally {
      setSubmitting(false);
    }
  };

  return {
    isAchievementModalOpen,
    setIsAchievementModalOpen,
    submittingAchievement: submitting,
    selectedSportId,
    setSelectedSportId,
    selectedCriteriaId,
    modalTypeFilter,
    setModalTypeFilter,
    modalYearFilter,
    setModalYearFilter,
    modalSearchFilter,
    setModalSearchFilter,
    achievementForm,
    setAchievementForm,
    filteredAchievementCriteria,
    handleSelectAchievementCriteria,
    handleOpenAchievementModal,
    handleSubmitAchievement,
  };
};
