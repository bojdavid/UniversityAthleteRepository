import * as React from 'react';
import { Spinner } from '../../../../lib/components/shared/Spinner';
import { Award, Activity, TrendingUp } from 'lucide-react';
import { useAthleteCompetitions } from '../../../../lib/hooks/competitions/useAthleteCompetitions';
import { AthleteCompetitionsHeader } from '../../../../lib/components/athlete/AthleteCompetitionsHeader';
import { AthleteCompetitionsScorecard } from '../../../../lib/components/athlete/AthleteCompetitionsScorecard';
import { AthleteAchievementsTable } from '../../../../lib/components/athlete/AthleteAchievementsTable';
import { AthleteCompetitionsTable } from '../../../../lib/components/athlete/AthleteCompetitionsTable';
import { AthletePerformanceView } from '../../../../lib/components/athlete/AthletePerformanceView';
import { AthleteSubmitAchievementModal } from '../../../../lib/components/athlete/AthleteSubmitAchievementModal';
import { AthleteRecordCompetitionModal } from '../../../../lib/components/athlete/AthleteRecordCompetitionModal';

export const AthleteCompetitions: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    loading,
    sports,
    achievements,
    competitions,
    performance,
    isAchievementModalOpen,
    setIsAchievementModalOpen,
    isCompetitionModalOpen,
    setIsCompetitionModalOpen,
    submitting,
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
    filteredAchievementCriteria,
    filteredCompetitionCriteria,
    handleSelectAchievementCriteria,
    handleSelectCompetitionCriteria,
    handleOpenAchievementModal,
    handleOpenCompetitionModal,
    handleSubmitAchievement,
    handleSubmitCompetition,
  } = useAthleteCompetitions();

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-20 gap-3">
        <Spinner size="lg" />
        <p className="text-sm font-semibold text-slate-500">Loading competition records & honors...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <AthleteCompetitionsHeader
        onOpenCompetitionModal={handleOpenCompetitionModal}
        onOpenAchievementModal={handleOpenAchievementModal}
      />

      <AthleteCompetitionsScorecard
        performance={performance}
        achievementsCount={achievements.length}
        competitionsCount={competitions.length}
      />

      {/* Navigation Tabs */}
      <div className="border-b border-slate-200 flex items-center justify-between gap-4">
        <div className="flex gap-2 sm:gap-6">
          <button
            onClick={() => setActiveTab('achievements')}
            className={`pb-3.5 text-sm font-bold transition-all relative ${
              activeTab === 'achievements'
                ? 'text-[#002147] border-b-2 border-[#002147]'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>Achievements & Medals ({achievements.length})</span>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('competitions')}
            className={`pb-3.5 text-sm font-bold transition-all relative ${
              activeTab === 'competitions'
                ? 'text-[#002147] border-b-2 border-[#002147]'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              <span>Competition History ({competitions.length})</span>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('performance')}
            className={`pb-3.5 text-sm font-bold transition-all relative ${
              activeTab === 'performance'
                ? 'text-[#002147] border-b-2 border-[#002147]'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              <span>Performance Analytics</span>
            </div>
          </button>
        </div>
      </div>

      {activeTab === 'achievements' && (
        <AthleteAchievementsTable achievements={achievements} />
      )}

      {activeTab === 'competitions' && (
        <AthleteCompetitionsTable competitions={competitions} />
      )}

      {activeTab === 'performance' && (
        <AthletePerformanceView performance={performance} />
      )}

      <AthleteSubmitAchievementModal
        isOpen={isAchievementModalOpen}
        onClose={() => setIsAchievementModalOpen(false)}
        form={achievementForm}
        setForm={setAchievementForm}
        selectedSportId={selectedSportId}
        setSelectedSportId={setSelectedSportId}
        selectedCriteriaId={selectedCriteriaId}
        onSelectCriteria={handleSelectAchievementCriteria}
        modalTypeFilter={modalTypeFilter}
        setModalTypeFilter={setModalTypeFilter}
        modalYearFilter={modalYearFilter}
        setModalYearFilter={setModalYearFilter}
        modalSearchFilter={modalSearchFilter}
        setModalSearchFilter={setModalSearchFilter}
        criteriaList={filteredAchievementCriteria}
        sports={sports}
        submitting={submitting}
        onSubmit={handleSubmitAchievement}
      />

      <AthleteRecordCompetitionModal
        isOpen={isCompetitionModalOpen}
        onClose={() => setIsCompetitionModalOpen(false)}
        form={competitionForm}
        setForm={setCompetitionForm}
        compSportId={compSportId}
        setCompSportId={setCompSportId}
        compCriteriaId={compCriteriaId}
        onSelectCriteria={handleSelectCompetitionCriteria}
        compTypeFilter={compTypeFilter}
        setCompTypeFilter={setCompTypeFilter}
        compYearFilter={compYearFilter}
        setCompYearFilter={setCompYearFilter}
        compSearchFilter={compSearchFilter}
        setCompSearchFilter={setCompSearchFilter}
        criteriaList={filteredCompetitionCriteria}
        sports={sports}
        submitting={submitting}
        onSubmit={handleSubmitCompetition}
      />
    </div>
  );
};
