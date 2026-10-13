import { useState, useEffect } from 'react';
import { competitionsApi } from '../../api/competitions';
import { achievementsApi } from '../../api/achievements';
import { sportsApi } from '../../api/sports';
import { useAuthStore } from '../../stores/authStore';
import { useAthleteSubmitAchievement } from './useAthleteSubmitAchievement';
import { useAthleteRecordCompetition } from './useAthleteRecordCompetition';
import type {
  CompetitionCriteria,
  Competition,
  Achievement,
  Sport,
  AthletePerformanceData,
} from '../../types';

export const useAthleteCompetitions = () => {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'achievements' | 'competitions' | 'performance'>('achievements');
  const [loading, setLoading] = useState(true);

  // Core Data State
  const [sports, setSports] = useState<Sport[]>([]);
  const [criteriaList, setCriteriaList] = useState<CompetitionCriteria[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [performance, setPerformance] = useState<AthletePerformanceData | null>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [sportsData, criteriaData, achievementsData, competitionsData, performanceData] = await Promise.all([
        sportsApi.getAll(),
        competitionsApi.getAllCriteria(),
        achievementsApi.getMyAchievements(user?.athleteProfileId),
        competitionsApi.getMyCompetitions(user?.athleteProfileId),
        user?.athleteProfileId ? achievementsApi.getMyPerformance(user.athleteProfileId) : Promise.resolve(null),
      ]);

      setSports(sportsData || []);
      setCriteriaList(criteriaData || []);
      setAchievements(achievementsData || []);
      setCompetitions(competitionsData || []);
      setPerformance(performanceData);
    } catch (err) {
      console.error('Failed to load athlete competitions and achievements data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  // Sub-hooks for modal forms & criteria selection
  const achievementModal = useAthleteSubmitAchievement({
    sports,
    criteriaList,
    refreshData: fetchData,
  });

  const competitionModal = useAthleteRecordCompetition({
    sports,
    criteriaList,
    refreshData: fetchData,
  });

  return {
    activeTab,
    setActiveTab,
    loading,
    sports,
    criteriaList,
    achievements,
    competitions,
    performance,
    submitting: achievementModal.submittingAchievement || competitionModal.submittingCompetition,
    ...achievementModal,
    ...competitionModal,
  };
};
