import { useState } from 'react';
import { toast } from 'sonner';
import { achievementsApi } from '../../api/achievements';
import { competitionsApi } from '../../api/competitions';
import type { ReviewStatusType } from '../../types';

interface UseCoachReviewQueueProps {
  refreshData: () => Promise<void>;
}

export const useCoachReviewQueue = ({
  refreshData,
}: UseCoachReviewQueueProps) => {
  const [reviewSubTab, setReviewSubTab] = useState<'achievements' | 'competitions'>('achievements');
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewingItem, setReviewingItem] = useState<{ item: any; type: 'achievement' | 'competition' } | null>(null);
  const [reviewDecision, setReviewDecision] = useState<ReviewStatusType>('approved');
  const [reviewComments, setReviewComments] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const handleOpenReview = (item: any, type: 'achievement' | 'competition') => {
    setReviewingItem({ item, type });
    setReviewDecision('approved');
    setReviewComments('');
    setIsReviewModalOpen(true);
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewingItem) return;
    setSubmittingReview(true);
    try {
      if (reviewingItem.type === 'achievement') {
        await achievementsApi.review(reviewingItem.item.id, {
          status: reviewDecision,
          reviewComments,
        });
      } else {
        await competitionsApi.review(reviewingItem.item.id, {
          status: reviewDecision,
          reviewComments,
        });
      }
      setIsReviewModalOpen(false);
      toast.success('Review submitted successfully.');
      await refreshData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to submit review decision');
    } finally {
      setSubmittingReview(false);
    }
  };

  return {
    reviewSubTab,
    setReviewSubTab,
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
  };
};
