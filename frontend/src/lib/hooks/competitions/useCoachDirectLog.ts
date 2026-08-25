import { useState } from 'react';
import { toast } from 'sonner';
import { achievementsApi } from '../../api/achievements';
import { competitionsApi } from '../../api/competitions';
import type { Competition, Achievement, CompetitionCriteria, MedalResultType, Sport } from '../../types';

interface UseCoachDirectLogProps {
  criteriaList: CompetitionCriteria[];
  coachSport: Sport | null;
  isCoach: boolean;
  refreshData: () => Promise<void>;
}

export const useCoachDirectLog = ({
  criteriaList,
  coachSport,
  isCoach,
  refreshData,
}: UseCoachDirectLogProps) => {
  const [squadCompetitions, setSquadCompetitions] = useState<Competition[]>([]);
  const [squadAchievements, setSquadAchievements] = useState<Achievement[]>([]);
  const [squadSubTab, setSquadSubTab] = useState<'competitions' | 'achievements'>('competitions');

  const [isDirectLogModalOpen, setIsDirectLogModalOpen] = useState(false);
  const [directLogType, setDirectLogType] = useState<'competition' | 'achievement'>('competition');
  const [directLogForm, setDirectLogForm] = useState({
    athleteProfileId: '',
    sportId: '',
    competitionCriteriaId: '',
    name: '',
    title: '',
    medalResult: 'gold' as MedalResultType,
    resultPosition: '1st Place',
    resultTimeScore: '',
    year: new Date().getFullYear(),
    month: '',
    location: '',
    issuer: 'University of Ibadan Sports Council',
    description: '',
  });
  const [submittingDirectLog, setSubmittingDirectLog] = useState(false);

  const handleOpenDirectLog = (type: 'competition' | 'achievement') => {
    setDirectLogType(type);
    setDirectLogForm({
      athleteProfileId: '',
      sportId: isCoach && coachSport?.id ? coachSport.id : '',
      competitionCriteriaId: '',
      name: '',
      title: '',
      medalResult: 'gold',
      resultPosition: '1st Place',
      resultTimeScore: '',
      year: new Date().getFullYear(),
      month: '',
      location: '',
      issuer: 'University of Ibadan Sports Council',
      description: '',
    });
    setIsDirectLogModalOpen(true);
  };

  const handleSelectCriteriaInDirectLog = (criteriaId: string) => {
    const selected = criteriaList.find((c) => c.id === criteriaId);
    if (selected) {
      setDirectLogForm((prev) => ({
        ...prev,
        competitionCriteriaId: selected.id,
        sportId: selected.sport?.id || prev.sportId,
        name: selected.name,
        title: selected.name,
        year: selected.year,
        month: String(selected.month || ''),
        location: selected.location || '',
      }));
    } else {
      setDirectLogForm((prev) => ({
        ...prev,
        competitionCriteriaId: criteriaId,
      }));
    }
  };

  const handleSubmitDirectLog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!directLogForm.athleteProfileId || !directLogForm.sportId) {
      toast.error('Please select an athlete and a sport.');
      return;
    }
    setSubmittingDirectLog(true);
    try {
      if (directLogType === 'achievement') {
        await achievementsApi.directCreate({
          athleteProfileId: directLogForm.athleteProfileId,
          sportId: directLogForm.sportId,
          competitionCriteriaId: directLogForm.competitionCriteriaId || undefined,
          title: directLogForm.title || directLogForm.name,
          medalResult: directLogForm.medalResult,
          year: Number(directLogForm.year),
          month: directLogForm.month || undefined,
          issuer: directLogForm.issuer || 'University of Ibadan Sports Council',
          description: directLogForm.description || undefined,
        });
      } else {
        await competitionsApi.directCreate({
          athleteProfileId: directLogForm.athleteProfileId,
          sportId: directLogForm.sportId,
          competitionCriteriaId: directLogForm.competitionCriteriaId || undefined,
          name: directLogForm.name || directLogForm.title,
          year: Number(directLogForm.year),
          month: directLogForm.month || undefined,
          location: directLogForm.location || undefined,
          resultPosition: directLogForm.resultPosition || undefined,
          resultTimeScore: directLogForm.resultTimeScore || undefined,
          description: directLogForm.description || undefined,
        });
      }
      setIsDirectLogModalOpen(false);
      toast.success('Athlete record logged successfully.');
      await refreshData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to directly log record for athlete');
    } finally {
      setSubmittingDirectLog(false);
    }
  };

  return {
    squadCompetitions,
    setSquadCompetitions,
    squadAchievements,
    setSquadAchievements,
    squadSubTab,
    setSquadSubTab,
    isDirectLogModalOpen,
    setIsDirectLogModalOpen,
    directLogType,
    directLogForm,
    setDirectLogForm,
    submittingDirectLog,
    handleOpenDirectLog,
    handleSelectCriteriaInDirectLog,
    handleSubmitDirectLog,
  };
};
