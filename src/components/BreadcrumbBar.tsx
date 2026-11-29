import { ArrowLeft, ChevronRight, Home } from 'lucide-react';
import { BreadcrumbItem, PageId } from '../utils/pageNavigation';

interface BreadcrumbBarProps {
  items: BreadcrumbItem[];
  previousPage: { page: PageId; label: string } | null;
  onSelectBreadcrumb: (item: BreadcrumbItem) => void;
  onReturnPrevious: () => void;
}

export function BreadcrumbBar({
  items,
  previousPage,
  onSelectBreadcrumb,
  onReturnPrevious,
}: BreadcrumbBarProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      data-testid="breadcrumb-navigation"
      className="bg-stone-50 border-b border-stone-200 no-print"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-stone-600 min-w-0">
          {items.map((item, idx) => {
            const isFirst = idx === 0;
            const isCurrent = item.actionType === 'current';

            return (
              <li key={item.id} className="inline-flex items-center gap-1.5 min-w-0">
                {!isFirst && (
                  <ChevronRight
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-stone-400 shrink-0"
                  />
                )}

                {isCurrent ? (
                  <span
                    aria-current="page"
                    className="inline-flex items-center gap-1.5 font-semibold text-forest-950 truncate"
                  >
                    {isFirst && <Home aria-hidden="true" className="w-3.5 h-3.5 text-forest-800 shrink-0" />}
                    <span className="truncate">{item.label}</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectBreadcrumb(item)}
                    className="inline-flex items-center gap-1.5 font-medium text-forest-800 hover:text-forest-950 hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isFirst && <Home aria-hidden="true" className="w-3.5 h-3.5 text-forest-800 shrink-0" />}
                    <span>{item.label}</span>
                  </button>
                )}
              </li>
            );
          })}
        </ol>

        {previousPage && (
          <button
            type="button"
            onClick={onReturnPrevious}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-forest-900 bg-white border border-stone-300 hover:border-forest-800 hover:bg-forest-50 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-forest-800" />
            <span>Previous: {previousPage.label}</span>
          </button>
        )}
      </div>
    </nav>
  );
}
