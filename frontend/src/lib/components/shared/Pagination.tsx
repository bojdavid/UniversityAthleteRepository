import * as React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  page: number; // 1-based
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
  className?: string;
}

/** Build a compact page list like: 1 … 4 5 6 … 12 */
function getPageItems(current: number, totalPages: number): (number | 'ellipsis')[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const items: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(totalPages - 1, current + 1);
  if (start > 2) items.push('ellipsis');
  for (let p = start; p <= end; p++) items.push(p);
  if (end < totalPages - 1) items.push('ellipsis');
  items.push(totalPages);
  return items;
}

export const Pagination: React.FC<PaginationProps> = ({
  page,
  pageSize,
  total,
  onPageChange,
  disabled = false,
  className = '',
}) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  const baseBtn =
    'inline-flex items-center justify-center min-w-8 h-8 px-2 rounded-lg text-xs font-bold border transition-colors disabled:opacity-40 disabled:cursor-not-allowed';

  return (
    <nav
      aria-label="Pagination"
      className={`flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 border-t border-slate-100 ${className}`}
    >
      <p className="text-xs text-slate-500">
        Showing <span className="font-bold text-[#002147]">{from}</span>–
        <span className="font-bold text-[#002147]">{to}</span> of{' '}
        <span className="font-bold text-[#002147]">{total}</span>
      </p>

      {totalPages > 1 && (
        <div className="flex items-center gap-1">
          <button
            id="pagination-prev"
            type="button"
            aria-label="Previous page"
            className={`${baseBtn} bg-white border-slate-200 text-slate-600 hover:border-[#002147] hover:text-[#002147]`}
            disabled={disabled || page <= 1}
            onClick={() => onPageChange(page - 1)}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {getPageItems(page, totalPages).map((item, i) =>
            item === 'ellipsis' ? (
              <span key={`e-${i}`} className="px-1 text-xs text-slate-400">
                …
              </span>
            ) : (
              <button
                key={item}
                id={`pagination-page-${item}`}
                type="button"
                aria-current={item === page ? 'page' : undefined}
                className={
                  item === page
                    ? `${baseBtn} bg-[#002147] border-[#002147] text-white`
                    : `${baseBtn} bg-white border-slate-200 text-slate-600 hover:border-[#002147] hover:text-[#002147]`
                }
                disabled={disabled}
                onClick={() => onPageChange(item)}
              >
                {item}
              </button>
            ),
          )}

          <button
            id="pagination-next"
            type="button"
            aria-label="Next page"
            className={`${baseBtn} bg-white border-slate-200 text-slate-600 hover:border-[#002147] hover:text-[#002147]`}
            disabled={disabled || page >= totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </nav>
  );
};
