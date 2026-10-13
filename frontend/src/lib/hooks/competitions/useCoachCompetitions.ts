import { useState, useEffect } from 'react';
import { competitionsApi } from '../../api/competitions';
import { achievementsApi } from '../../api/achievements';
import { sportsApi } from '../../api/sports';
import { athletesApi } from '../../api/athletes';
import { useAuthStore } from '../../stores/authStore';
import { apiClient } from '../../api/client';
import { useCoachCriteriaCatalog } from './useCoachCriteriaCatalog';
import { useCoachReviewQueue } from './useCoachReviewQueue';
import { useCoachDirectLog } from './useCoachDirectLog';
import type {
  CompetitionType,
  CompetitionCriteria,
  Competition,
  Achievement,
  Sport,
} from '../../types';

export const useCoachCompetitions = () => {
  const { user } = useAuthStore();
  const isAdmin = user?.role === 'sports_admin';
  const isCoach = user?.role === 'coach';

  const [activeTab, setActiveTab] = useState<'criteria' | 'reviews' | 'squad'>('criteria');
  const [loading, setLoading] = useState(true);

  // Coach's assigned sport
  const [coachSport, setCoachSport] = useState<Sport | null>(null);

  // Reference Data
  const [types, setTypes] = useState<CompetitionType[]>([]);
  const [sports, setSports] = useState<Sport[]>([]);
  const [athletes, setAthletes] = useState<any[]>([]);

  // Criteria Catalog State
  const [criteriaList, setCriteriaList] = useState<CompetitionCriteria[]>([]);

  // Pending Verifications State
  const [pendingAchievements, setPendingAchievements] = useState<Achievement[]>([]);
  const [pendingCompetitions, setPendingCompetitions] = useState<Competition[]>([]);

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      let activeCoachSport: Sport | null = null;
      if (isCoach && user?.coachProfileId) {
        try {
          const coachRes = await apiClient.get(`/coaches/${user.coachProfileId}`);
          const coachSportData = coachRes.data?.sport;
          if (coachSportData?.id) {
            activeCoachSport = coachSportData;
            setCoachSport(coachSportData);
          }
        } catch (e) {
          console.error('Failed to fetch coach profile sport', e);
        }
      }

      const [typesData, sportsData, criteriaData] = await Promise.all([
        competitionsApi.getAllTypes(),
        sportsApi.getAll(),
        competitionsApi.getAllCriteria(
          isCoach && activeCoachSport?.id ? { sportId: activeCoachSport.id } : undefined
        ),
      ]);

      setTypes(typesData || []);
      setSports(sportsData || []);
      setCriteriaList(criteriaData || []);

      if (isCoach && activeCoachSport?.id) {
        const [pendingAch, pendingComp, squadComp, squadAch, athletesData] = await Promise.all([
          achievementsApi.getPending({ sportId: activeCoachSport.id }),
          competitionsApi.getPending({ sportId: activeCoachSport.id }),
          competitionsApi.getSportRecords(activeCoachSport.id),
          achievementsApi.getSportAchievements(activeCoachSport.id),
          athletesApi.getSportAthletes(activeCoachSport.id),
        ]);
        setPendingAchievements(pendingAch || []);
        setPendingCompetitions(pendingComp || []);
        directLog.setSquadCompetitions(squadComp || []);
        directLog.setSquadAchievements(squadAch || []);
        setAthletes(athletesData || []);
      } else if (isAdmin) {
        const [pendingAch, pendingComp, allAthletes] = await Promise.all([
          achievementsApi.getPending(),
          competitionsApi.getPending(),
          athletesApi.getAllAthletes(),
        ]);
        setPendingAchievements(pendingAch || []);
        setPendingCompetitions(pendingComp || []);
        setAthletes(allAthletes || []);
      }
    } catch (err) {
      console.error('Failed to load coach competitions data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, [user]);

  // Sub-hooks
  const criteriaCatalog = useCoachCriteriaCatalog({
    criteriaList,
    refreshData: fetchInitialData,
    coachSport,
    isCoach,
  });

  const reviewQueue = useCoachReviewQueue({
    refreshData: fetchInitialData,
  });

  const directLog = useCoachDirectLog({
    criteriaList,
    coachSport,
    isCoach,
    refreshData: fetchInitialData,
  });

  return {
    isAdmin,
    isCoach,
    coachSport,
    activeTab,
    setActiveTab,
    loading,
    types,
    sports,
    athletes,
    criteriaList,
    ...criteriaCatalog,
    pendingAchievements,
    pendingCompetitions,
    ...reviewQueue,
    ...directLog,
  };
};
