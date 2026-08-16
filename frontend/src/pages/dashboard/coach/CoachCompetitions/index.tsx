import * as React from 'react';
import { Spinner } from '../../../../lib/components/shared/Spinner';
import { Layers, ShieldCheck, Users } from 'lucide-react';
import { useCoachCompetitions } from '../../../../lib/hooks/competitions/useCoachCompetitions';
import { CoachCompetitionsHeader } from '../../../../lib/components/coach/CoachCompetitionsHeader';
import { CoachCompetitionsMetrics } from '../../../../lib/components/coach/CoachCompetitionsMetrics';
import { CoachCriteriaTable } from '../../../../lib/components/coach/CoachCriteriaTable';
import { CoachPendingReviewsTable } from '../../../../lib/components/coach/CoachPendingReviewsTable';
import { CoachSquadRecordsTable } from '../../../../lib/components/coach/CoachSquadRecordsTable';
import { CoachCriteriaModal } from '../../../../lib/components/coach/CoachCriteriaModal';
import { CoachReviewModal } from '../../../../lib/components/coach/CoachReviewModal';
import { CoachDirectLogModal } from '../../../../lib/components/coach/CoachDirectLogModal';

export const CoachCompetitions: React.FC = () => {
  const {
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
    filteredCriteria,
    criteriaFilterSport,
    setCriteriaFilterSport,
    criteriaFilterType,
    setCriteriaFilterType,
    criteriaSearch,
    setCriteriaSearch,
    pendingAchievements,
    pendingCompetitions,
    reviewSubTab,
    setReviewSubTab,
    squadCompetitions,
    squadAchievements,
    squadSubTab,
    setSquadSubTab,
    isCriteriaModalOpen,
    setIsCriteriaModalOpen,
    editingCriteria,
    criteriaForm,
    setCriteriaForm,
    handleOpenCreateCriteria,
    handleOpenEditCriteria,
    handleSaveCriteria,
    handleDeleteCriteria,
    isReviewModalOpen,
    setIsReviewModalOpen,
    reviewingItem,
    reviewDecision,
    setReviewDecision,
    reviewComments,
    setReviewComments,
    submittingReview,
    handleOpenReview,
    handleSubmitReview,
    isDirectLogModalOpen,
    setIsDirectLogModalOpen,
    directLogType,
    directLogForm,
    setDirectLogForm,
    submittingDirectLog,
    handleOpenDirectLog,
    handleSelectCriteriaInDirectLog,
    handleSubmitDirectLog,
  } = useCoachCompetitions();

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-20 gap-3">
        <Spinner size="lg" />
        <p className="text-sm font-semibold text-slate-500">Loading competition management console...</p>
      </div>
    );
  }

  const totalPending = pendingAchievements.length + pendingCompetitions.length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <CoachCompetitionsHeader
        isAdmin={isAdmin}
        coachSport={coachSport}
        onOpenDirectLog={handleOpenDirectLog}
        onOpenCreateCriteria={handleOpenCreateCriteria}
      />

      <CoachCompetitionsMetrics
        criteriaCount={criteriaList.length}
        pendingAchievementsCount={pendingAchievements.length}
        pendingCompetitionsCount={pendingCompetitions.length}
      />

      {/* Tabs */}
      <div className="border-b border-slate-200 flex items-center justify-between gap-4">
        <div className="flex gap-2 sm:gap-6">
          <button
            onClick={() => setActiveTab('criteria')}
            className={`pb-3.5 text-sm font-bold transition-all relative ${
              activeTab === 'criteria' ? 'text-[#002147] border-b-2 border-[#002147]' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4" />
              <span>Criteria Catalog ({criteriaList.length})</span>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3.5 text-sm font-bold transition-all relative ${
              activeTab === 'reviews' ? 'text-[#002147] border-b-2 border-[#002147]' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Pending Verifications</span>
              {totalPending > 0 && (
                <span className="px-2 py-0.5 text-[10px] font-extrabold rounded-full bg-amber-500 text-white">
                  {totalPending}
                </span>
              )}
            </div>
          </button>

          <button
            onClick={() => setActiveTab('squad')}
            className={`pb-3.5 text-sm font-bold transition-all relative ${
              activeTab === 'squad' ? 'text-[#002147] border-b-2 border-[#002147]' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>Squad Honors Log</span>
            </div>
          </button>
        </div>
      </div>

      {activeTab === 'criteria' && (
        <CoachCriteriaTable
          criteria={filteredCriteria}
          types={types}
          sports={sports}
          isAdmin={isAdmin}
          coachSport={coachSport}
          search={criteriaSearch}
          onSearchChange={setCriteriaSearch}
          filterSport={criteriaFilterSport}
          onFilterSportChange={setCriteriaFilterSport}
          filterType={criteriaFilterType}
          onFilterTypeChange={setCriteriaFilterType}
          onEdit={handleOpenEditCriteria}
          onDelete={handleDeleteCriteria}
        />
      )}

      {activeTab === 'reviews' && (
        <CoachPendingReviewsTable
          pendingAchievements={pendingAchievements}
          pendingCompetitions={pendingCompetitions}
          subTab={reviewSubTab}
          onSubTabChange={setReviewSubTab}
          onOpenReview={handleOpenReview}
        />
      )}

      {activeTab === 'squad' && (
        <CoachSquadRecordsTable
          competitions={squadCompetitions}
          achievements={squadAchievements}
          subTab={squadSubTab}
          onSubTabChange={setSquadSubTab}
          onOpenDirectLog={handleOpenDirectLog}
        />
      )}

      <CoachCriteriaModal
        isOpen={isCriteriaModalOpen}
        onClose={() => setIsCriteriaModalOpen(false)}
        editingCriteria={editingCriteria}
        form={criteriaForm}
        setForm={setCriteriaForm}
        onSave={handleSaveCriteria}
        types={types}
        sports={sports}
        isCoach={isCoach}
        coachSport={coachSport}
      />

      <CoachReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        reviewingItem={reviewingItem}
        decision={reviewDecision}
        setDecision={setReviewDecision}
        comments={reviewComments}
        setComments={setReviewComments}
        submitting={submittingReview}
        onSubmit={handleSubmitReview}
      />

      <CoachDirectLogModal
        isOpen={isDirectLogModalOpen}
        onClose={() => setIsDirectLogModalOpen(false)}
        directLogType={directLogType}
        form={directLogForm}
        setForm={setDirectLogForm}
        submitting={submittingDirectLog}
        onSubmit={handleSubmitDirectLog}
        onSelectCriteria={handleSelectCriteriaInDirectLog}
        athletes={athletes}
        criteriaList={criteriaList}
        sports={sports}
        isCoach={isCoach}
        coachSport={coachSport}
      />
    </div>
  );
};
