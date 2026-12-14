import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Filter, Gauge, Tags } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import { EmptyState, PageHeader } from '../components/ui/PageState';

const PLANNED_FILTERS = [
  { label: 'Difficulty', icon: Gauge },
  { label: 'Topic', icon: Tags },
  { label: 'Company', icon: Filter },
  { label: 'Solved status', icon: Code2 },
];

export default function PracticePage() {
  usePageTitle('Practice', 'Practice AI and machine learning concepts with short checks, coding drills, and interview-style problems.');

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Practice"
        title="Read it. Then prove you can use it."
        description="A practice library for AI and ML fundamentals: short concept checks, coding drills, and interview-style problems with worked editorials."
        actions={
          <Link
            to="/tracks"
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
          >
            Revise a track
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      <div className="mt-8 flex flex-wrap gap-2">
        {PLANNED_FILTERS.map((filter) => {
          const Icon = filter.icon;
          return (
            <span
              key={filter.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-500"
            >
              <Icon className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
              {filter.label}
            </span>
          );
        })}
      </div>

      <div className="mt-8">
        <EmptyState
          icon={<Code2 className="h-6 w-6" aria-hidden="true" />}
          title="The problem set is being written"
          description="Practice problems, filters, and a runnable editor arrive in the next milestone. The structure is in place; the first problems are being reviewed for accuracy."
          action={
            <Link
              to="/glossary"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-teal-300 hover:text-teal-800"
            >
              Brush up on terms
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
      </div>
    </div>
  );
}
