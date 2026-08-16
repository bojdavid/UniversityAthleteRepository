import * as React from 'react';
import { Button } from '../../../lib/components/shared/Button';
import { Spinner } from '../../../lib/components/shared/Spinner';
import { Plus, Trophy, Layers } from 'lucide-react';
import { useAdminSportsManagement } from '../../../lib/hooks/admin/useAdminSportsManagement';
import { AdminSportsList } from '../../../lib/components/admin/AdminSportsList';
import { AdminCompetitionTypesList } from '../../../lib/components/admin/AdminCompetitionTypesList';
import { AdminSportModal } from '../../../lib/components/admin/AdminSportModal';
import { AdminCompetitionTypeModal } from '../../../lib/components/admin/AdminCompetitionTypeModal';

export const AdminSportsManagement: React.FC = () => {
  const {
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
  } = useAdminSportsManagement();

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-20 gap-3">
        <Spinner size="lg" />
        <p className="text-sm font-semibold text-slate-500">Loading sports & competition architecture...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E4F1FF] text-[#002147] text-xs font-bold uppercase tracking-wider mb-2">
            <Trophy className="w-3.5 h-3.5" />
            University Sporting Administration
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002147] tracking-tight">
            Sports & Competition Architecture
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Configure active university sports divisions and standard tournament types (NUGA, FISU, WAUG, etc.).
          </p>
        </div>

        {activeTab === 'types' ? (
          <Button
            variant="primary"
            size="sm"
            onClick={handleOpenCreateType}
            className="font-bold text-xs shrink-0 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Competition Type</span>
          </Button>
        ) : (
          <Button
            variant="primary"
            size="sm"
            onClick={handleOpenCreateSport}
            className="font-bold text-xs shrink-0 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Sport Code</span>
          </Button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('sports')}
          className={`pb-3 text-xs sm:text-sm font-bold transition-all relative flex items-center gap-2 ${
            activeTab === 'sports'
              ? 'text-[#002147] border-b-2 border-[#002147]'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>Sporting Codes ({sports.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('types')}
          className={`pb-3 text-xs sm:text-sm font-bold transition-all relative flex items-center gap-2 ${
            activeTab === 'types'
              ? 'text-[#002147] border-b-2 border-[#002147]'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Competition Types ({competitionTypes.length})</span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'sports' && (
        <AdminSportsList
          sports={sports}
          onEdit={handleOpenEditSport}
          onDelete={handleDeleteSport}
        />
      )}

      {activeTab === 'types' && (
        <AdminCompetitionTypesList
          types={competitionTypes}
          onEdit={handleOpenEditType}
        />
      )}

      {/* Modals */}
      <AdminSportModal
        isOpen={isSportModalOpen}
        onClose={() => setIsSportModalOpen(false)}
        editingSport={editingSport}
        form={sportForm}
        setForm={setSportForm}
        onSave={handleSaveSport}
      />

      <AdminCompetitionTypeModal
        isOpen={isTypeModalOpen}
        onClose={() => setIsTypeModalOpen(false)}
        editingType={editingType}
        form={typeForm}
        setForm={setTypeForm}
        onSave={handleSaveType}
      />
    </div>
  );
};
