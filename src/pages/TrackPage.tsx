import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Lock, Play, ChevronRight } from 'lucide-react';
import { useLanguageMultilingual } from '../hooks/useLanguageMultilingual';
import { usePageSeo } from '../lib/seo';
import { getTrack } from '../lib/content/loader';
import ClayAvatar from '../components/ClayAvatar';

export default function TrackPage() {
  const { trackSlug = '' } = useParams();
  const { lang } = useLanguageMultilingual();
  const track = useMemo(() => getTrack(trackSlug, lang), [trackSlug, lang]);

  usePageSeo({
    title: track ? track.title : 'Track not found',
    description: track?.description,
    path: track ? `/tracks/${track.slug}` : undefined,
    noIndex: !track,
  });

  if (!track) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold">Track not found</h1>
        <Link to="/tracks" className="mt-6 inline-flex rounded-md border-2 border-[#0B1020] bg-[#FF7A45] px-5 py-3 font-bold shadow-[3px_3px_0_#0B1020]">Browse tracks</Link>
      </div>
    );
  }

  const allArticles = track.courses.flatMap((course) => course.chapters.flatMap((chapter) => chapter.articles));

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020] sm:p-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-xs text-[#414658]">
          <Link to="/" className="hover:underline">Home</Link>
          <span>/</span>
          <Link to="/tracks" className="hover:underline">Tracks</Link>
          <span>/</span>
          <span className="text-[#0B1020]">{track.title}</span>
        </nav>

        <div className="mt-5 grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-sm border-2 border-[#0B1020] bg-[#F3EEFF] px-3 py-1 font-mono text-xs text-[#2900A0]">$ intermediate</span>
              <span className="rounded-sm border-2 border-[#0B1020] bg-[#EFECE4] px-3 py-1 font-mono text-xs">// {track.readingMinutes} hrs</span>
              <span className="rounded-sm border-2 border-[#0B1020] bg-[#BEFFDD] px-3 py-1 font-mono text-xs text-[#003825]">&lt;/&gt; {track.articleCount} chapters</span>
              <span className="rounded-sm border-2 border-[#0B1020] bg-[#FFEDE7] px-3 py-1 font-mono text-xs text-[#5B1B00]">+650 XP</span>
            </div>
            <h1 className="mt-4 text-[32px] font-bold leading-[38px] tracking-[-0.02em] sm:text-[44px] sm:leading-[52px]">{track.title}</h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-[#414658]">{track.description}</p>
          </div>
          <div className="lg:col-span-4">
            <Link to={allArticles[0] ? `/articles/${allArticles[0].slug}` : '/tracks'} className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#0B1020] bg-[#FF7A45] px-5 py-3 text-sm font-bold shadow-[3px_3px_0_#0B1020]">
              Start Track <Play className="h-5 w-5" fill="currentColor" />
            </Link>
          </div>
        </div>

        <div className="mt-6 rounded-md border-2 border-[#0B1020] bg-[#EFECE4] p-4">
          <div className="flex items-center justify-between font-mono text-xs"><span>Track Progress · 8 of {track.articleCount} chapters completed</span><span>45%</span></div>
          <div className="mt-2 h-4 overflow-hidden rounded-full border-2 border-[#0B1020] bg-white"><div className="h-full w-[45%] border-r-2 border-[#0B1020] bg-[#2EE6A6]" /></div>
        </div>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        <section className="space-y-8 lg:col-span-8" aria-label="Course roadmap">
          {track.courses.map((course, courseIndex) => {
            const completed = courseIndex === 0;
            const locked = courseIndex > 1;
            return (
              <div key={course.slug}>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className={`rounded-sm border-2 border-[#0B1020] px-3 py-1 font-mono text-[11px] ${completed ? 'bg-[#2EE6A6]' : locked ? 'bg-[#EFECE4] text-[#414658]' : 'bg-[#F3EEFF] text-[#2900A0]'}`}>COURSE {String(courseIndex + 1).padStart(2, '0')}</span>
                    <h2 className="text-[24px] font-bold tracking-[-0.01em]">{course.title}</h2>
                  </div>
                  <span className="hidden rounded-full border-2 border-[#0B1020] bg-[#BEFFDD] px-3 py-1 font-mono text-[11px] sm:block">{completed ? 'Completed' : locked ? 'Locked' : 'In Progress'}</span>
                </div>

                <div className="relative mt-5 flex flex-col gap-4 pl-8">
                  <div className="absolute bottom-6 left-4 top-6 w-1 bg-[#0B1020]" aria-hidden="true" />
                  {course.chapters.flatMap((chapter) => chapter.articles).map((article, articleIndex) => {
                    const isActive = courseIndex === 1 && articleIndex === 1;
                    const isLocked = locked || (courseIndex === 1 && articleIndex > 1);
                    const isCompleted = completed;
                    return (
                      <article key={article.slug} className={`relative flex flex-col justify-between gap-3 rounded-lg border-2 border-[#0B1020] p-4 sm:flex-row sm:items-center ${isLocked ? 'bg-[#EFECE4] opacity-80' : isActive ? 'bg-[#FFEDE7]' : 'bg-white shadow-[4px_4px_0_#0B1020]'}`}>
                        <div className={`absolute -left-10 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0B1020] ${isLocked ? 'bg-[#EFECE4] text-[#414658]' : isCompleted ? 'bg-[#2EE6A6]' : isActive ? 'bg-[#FF7A45]' : 'bg-white'}`}>
                          {isLocked ? <Lock className="h-4 w-4" /> : isCompleted ? <Check className="h-4 w-4" /> : isActive ? <Play className="h-4 w-4" fill="currentColor" /> : <span className="h-2.5 w-2.5 rounded-full bg-[#0B1020]" />}
                        </div>
                        <div>
                          <p className="font-mono text-[11px] text-[#414658]">CH {String(articleIndex + 1).padStart(2, '0')} · {article.difficulty}</p>
                          <h3 className="mt-1 text-base font-bold">{article.title}</h3>
                          <p className="mt-1 text-sm text-[#414658]">{article.description}</p>
                        </div>
                        {!isLocked ? (
                          <Link to={`/articles/${article.slug}`} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border-2 border-[#0B1020] bg-white px-3 py-2 text-sm font-bold shadow-[3px_3px_0_#0B1020]">
                            {isActive ? 'Resume Chapter' : 'Open'} <ChevronRight className="h-4 w-4" />
                          </Link>
                        ) : <span className="shrink-0 font-mono text-[11px] text-[#414658]">// locked</span>}
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>

        <aside className="space-y-5 lg:col-span-4">
          <article className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020]">
            <h2 className="text-lg font-bold">What you'll learn</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {['Build a mental model of data and models', 'Spot overfitting and data leakage early', 'Pick the right metric for the task', 'Explain decisions in plain language'].map((item) => (
                <li key={item} className="flex items-start gap-2"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border border-[#0B1020] bg-[#2EE6A6]"><Check className="h-3.5 w-3.5" /></span><span>{item}</span></li>
              ))}
            </ul>
          </article>

          <article className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020]">
            <h2 className="text-lg font-bold">Prerequisites</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-sm border border-[#0B1020] bg-[#EFECE4] px-2 py-1 font-mono text-[11px]">Python basics</span>
              <span className="rounded-sm border border-[#0B1020] bg-[#EFECE4] px-2 py-1 font-mono text-[11px]">High-school math</span>
              <span className="rounded-sm border border-[#0B1020] bg-[#BEFFDD] px-2 py-1 font-mono text-[11px]">Zero ML needed</span>
            </div>
          </article>

          <article className="rounded-lg border-2 border-[#0B1020] bg-[#FFEDE7] p-5 shadow-[4px_4px_0_#0B1020]">
            <div className="flex items-center gap-3"><ClayAvatar size={48} /><div><h2 className="text-base font-bold">Clay's Study Tip</h2><p className="font-mono text-[11px]">// chapter hint</p></div></div>
            <p className="mt-3 text-sm leading-6 text-[#5B1B00]">Don't memorize formulas first. Follow the pattern, run the example, and the math will click.</p>
          </article>

          <article className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020]">
            <h2 className="text-lg font-bold">Top Resources</h2>
            <Link to="/resources" className="mt-3 flex items-center justify-between rounded-md border-2 border-[#0B1020] bg-[#EFECE4] px-3 py-2.5 text-sm font-bold">Resource library <ArrowRight className="h-4 w-4" /></Link>
          </article>
        </aside>
      </div>
    </div>
  );
}
