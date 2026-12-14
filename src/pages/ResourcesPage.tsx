import { useMemo, useState } from 'react';
import {
  BookOpen,
  Clock3,
  ExternalLink,
  FileText,
  GraduationCap,
  Youtube,
  type LucideIcon,
} from 'lucide-react';
import {
  aiToolsResources,
  familyTreeResources,
  generativeAIResources,
  promptingRAGResources,
  whatIsAIResources,
  type Resource,
} from '../data/resourcesData';
import { usePageTitle } from '../hooks/usePageTitle';
import { EmptyState, PageHeader } from '../components/ui/PageState';

const SOURCES: Array<{ label: string; data: Record<string, Resource[]> }> = [
  { label: 'AI basics', data: whatIsAIResources },
  { label: 'AI family tree', data: familyTreeResources },
  { label: 'Generative AI', data: generativeAIResources },
  { label: 'Prompting & RAG', data: promptingRAGResources },
  { label: 'AI tools', data: aiToolsResources },
];

const TYPE_META: Record<Resource['type'], { label: string; icon: LucideIcon; className: string }> = {
  youtube: { label: 'Video', icon: Youtube, className: 'bg-rose-50 text-rose-700 ring-rose-200' },
  article: { label: 'Article', icon: FileText, className: 'bg-teal-50 text-teal-700 ring-teal-200' },
  course: {
    label: 'Course',
    icon: GraduationCap,
    className: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  },
  documentation: {
    label: 'Docs',
    icon: BookOpen,
    className: 'bg-cyan-50 text-cyan-700 ring-cyan-200',
  },
};

const FILTERS: Array<{ value: Resource['type'] | 'all'; label: string }> = [
  { value: 'all', label: 'All resources' },
  { value: 'youtube', label: 'Videos' },
  { value: 'article', label: 'Articles' },
  { value: 'course', label: 'Courses' },
  { value: 'documentation', label: 'Docs' },
];

type ResourceWithSource = Resource & { sourceLabel: string; topicId: string };

export default function ResourcesPage() {
  usePageTitle('Learning resources', 'Curated videos, articles, courses, and documentation that pair with the Clayverse learning tracks.');
  const [filter, setFilter] = useState<Resource['type'] | 'all'>('all');

  const resources = useMemo(() => {
    const byId = new Map<string, ResourceWithSource>();
    for (const source of SOURCES) {
      for (const [topicId, items] of Object.entries(source.data)) {
        for (const resource of items) {
          if (!byId.has(resource.id)) {
            byId.set(resource.id, { ...resource, sourceLabel: source.label, topicId });
          }
        }
      }
    }
    return [...byId.values()];
  }, []);

  const visible = filter === 'all' ? resources : resources.filter((item) => item.type === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Resource library"
        title="Good places to keep learning"
        description="A curated set of videos, articles, courses, and documentation that pair with the tracks. Free wherever possible, and always linked at the source."
      />

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter resources by type">
        {FILTERS.map((option) => {
          const active = filter === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setFilter(option.value)}
              aria-pressed={active}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ring-1 transition-colors ${
                active
                  ? 'bg-teal-700 text-white ring-teal-700'
                  : 'bg-white text-slate-600 ring-slate-200 hover:ring-teal-300'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-slate-500" aria-live="polite">
        Showing {visible.length} of {resources.length} resources
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((resource) => {
          const meta = TYPE_META[resource.type];
          const Icon = meta.icon;
          return (
            <a
              key={resource.id}
              href={resource.url}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${meta.className}`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {meta.label}
                </span>
                <ExternalLink
                  className="h-4 w-4 text-slate-300 transition-colors group-hover:text-teal-600"
                  aria-hidden="true"
                />
              </div>

              <h2 className="mt-3 font-display text-base font-bold leading-snug text-slate-900 group-hover:text-teal-800">
                {resource.title}
              </h2>
              <p className="mt-1.5 flex-1 text-sm leading-6 text-slate-600">{resource.description}</p>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-400">
                <span className="rounded-full bg-slate-100 px-2 py-0.5 capitalize text-slate-500">
                  {resource.difficulty}
                </span>
                {resource.duration ? (
                  <span className="inline-flex items-center gap-1">
                    <Clock3 className="h-3 w-3" aria-hidden="true" />
                    {resource.duration}
                  </span>
                ) : null}
                <span className="ml-auto text-slate-400">{resource.sourceLabel}</span>
              </div>
            </a>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="No resources in this category yet"
            description="Try another filter. New resources are added as the learning tracks grow."
            action={
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-teal-300 hover:text-teal-800"
              >
                Show all resources
              </button>
            }
          />
        </div>
      ) : null}
    </div>
  );
}
