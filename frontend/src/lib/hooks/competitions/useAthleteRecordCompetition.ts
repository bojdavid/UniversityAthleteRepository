import { useState, useMemo } from 'react';
import { toast } from 'sonner';
import { competitionsApi } from '../../api/competitions';
import type { CompetitionCriteria, Sport } from '../../types';

interface UseAthleteRecordCompetitionProps {
  sports: Sport[];
  criteriaList: CompetitionCriteria[];
  refreshData: () => Promise<void>;
}

export const useAthleteRecordCompetition = ({
  sports,
  criteriaList,
  refreshData,
}: UseAthleteRecordCompetitionProps) => {
  const [isCompetitionModalOpen, setIsCompetitionModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [compSportId, setCompSportId] = useState('');
  const [compCriteriaId, setCompCriteriaId] = useState('');
  const [compTypeFilter, setCompTypeFilter] = useState('');
  const [compYearFilter, setCompYearFilter] = useState('');
  const [compSearchFilter, setCompSearchFilter] = useState('');

  const [competitionForm, setCompetitionForm] = useState({
    name: '',
    sportId: '',
    competitionCriteriaId: '',
    year: new Date().getFullYear(),
    month: '',
    location: '',
    resultPosition: '1st Place',
    resultTimeScore: '',
    description: '',
  });

  const filteredCompetitionCriteria = useMemo(() => {
    return criteriaList.filter((c) => {
      const matchesSport = !compSportId || c.sport?.id === compSportId;
      const matchesType = !compTypeFilter || compTypeFilter === 'all' || c.competitionType?.id === compTypeFilter;
      const matchesYear = !compYearFilter || compYearFilter === 'all' || String(c.year) === compYearFilter;
      const matchesSearch = !compSearchFilter || c.name?.toLowerCase().includes(compSearchFilter.toLowerCase()) || c.location?.toLowerCase().includes(compSearchFilter.toLowerCase());
      return matchesSport && matchesType && matchesYear && matchesSearch;
    });
  }, [criteriaList, compSportId, compTypeFilter, compYearFilter, compSearchFilter]);

  const handleSelectCompetitionCriteria = (criteriaId: string) => {
    setCompCriteriaId(criteriaId);
    const criteria = criteriaList.find((c) => c.id === criteriaId);
    if (criteria) {
      setCompetitionForm((prev) => ({
        ...prev,
        competitionCriteriaId: criteria.id,
        sportId: criteria.sport?.id || prev.sportId,
        name: criteria.name,
        year: criteria.year,
        month: String(criteria.month || ''),
        location: criteria.location || '',
      }));
    } else {
      setCompetitionForm((prev) => ({
        ...prev,
        competitionCriteriaId: criteriaId,
      }));
    }
  };

  const handleOpenCompetitionModal = () => {
    const defaultSport = sports.length > 0 ? sports[0].id : '';
    setCompSportId(defaultSport);
    setCompCriteriaId('');
    setCompTypeFilter('');
    setCompYearFilter('');
    setCompSearchFilter('');
    setCompetitionForm({
      name: '',
      sportId: defaultSport,
      competitionCriteriaId: '',
      year: new Date().getFullYear(),
      month: '',
      location: '',
      resultPosition: '1st Place',
      resultTimeScore: '',
      description: '',
    });
    setIsCompetitionModalOpen(true);
  };

  const handleSubmitCompetition = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!competitionForm.sportId) {
      toast.error('Please select a sport before submitting.');
      return;
    }
    setSubmitting(true);
    try {
      await competitionsApi.submit({
        ...competitionForm,
        year: Number(competitionForm.year),
        competitionCriteriaId: competitionForm.competitionCriteriaId || undefined,
        month: competitionForm.month || undefined,
        location: competitionForm.location || undefined,
        resultPosition: competitionForm.resultPosition || undefined,
        resultTimeScore: competitionForm.resultTimeScore || undefined,
        description: competitionForm.description || undefined,
      });
      setIsCompetitionModalOpen(false);
      toast.success('Competition record submitted for coach review.');
      await refreshData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to submit competition participation record');
    } finally {
      setSubmitting(false);
    }
  };

  return {
    isCompetitionModalOpen,
    setIsCompetitionModalOpen,
    submittingCompetition: submitting,
    compSportId,
    setCompSportId,
    compCriteriaId,
    compTypeFilter,
    setCompTypeFilter,
    compYearFilter,
    setCompYearFilter,
    compSearchFilter,
    setCompSearchFilter,
    competitionForm,
    setCompetitionForm,
    filteredCompetitionCriteria,
    handleSelectCompetitionCriteria,
    handleOpenCompetitionModal,
    handleSubmitCompetition,
  };
};
