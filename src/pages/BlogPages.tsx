import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, Check, Search } from 'lucide-react';
import { BLOG_ARTICLES, DOCTORS } from '../data/clinicData';
import { AppLink } from '../context/RouterContext';
import { Breadcrumb } from '../components/Layout';
import { ClinicImage } from '../components/BrandVisuals';

const BLOG_CATEGORIES = [
  'All Topics',
  'Vaccinations',
  'Nutrition',
  'Dental Hygiene',
  'Senior Wellness',
  'Grooming & Skin',
  'Preventive Care',
  'Seasonal Care',
  'Pet Health',
] as const;

export function BlogListPage() {
  const [category, setCategory] = useState<(typeof BLOG_CATEGORIES)[number]>('All Topics');
  const [query, setQuery] = useState('');

  const filtered = BLOG_ARTICLES.filter((article) => {
    const matchesCat = category === 'All Topics' || article.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const leadArticle = filtered[0];
  const restArticles = filtered.slice(1);

  return (
    <div className="bg-[#FAF5E8] text-[#0A1128]">
      <section className="pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Pet Health Knowledge Hub' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#00A676]">Veterinary Education</p>
              <h1 className="mt-3 font-display font-extrabold text-[clamp(2.25rem,4vw,3.6rem)] leading-[1.08] tracking-[-0.03em]">
                Small Steps Today.{' '}
                <span className="italic font-semibold text-[#00A676]">Healthier Tomorrows.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <label htmlFor="blog-search" className="sr-only">
                Search pet health articles
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#505B78] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="blog-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search nutrition, dental, vaccines, senior care..."
                  className="w-full rounded-full bg-[#FFFDF8] border border-[#0A1128]/15 pl-11 pr-5 py-3 text-sm text-[#0A1128] placeholder:text-[#505B78] focus:border-[#00A676] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Interactive Topic Filters */}
          <div className="mt-9 flex flex-wrap items-center gap-2">
            {BLOG_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#0A1128] text-[#FAF5E8]'
                      : 'bg-[#F1E9D6]/80 text-[#2A3452] hover:bg-[#F1E9D6] hover:text-[#0A1128]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          {filtered.length === 0 ? (
            <div className="rounded-3xl bg-[#FFFDF8] border border-[#0A1128]/10 p-12 text-center">
              <p className="font-display text-xl font-bold text-[#0A1128]">No matching articles found</p>
              <p className="mt-2 text-sm text-[#505B78]">
                Try clearing your search or selecting another pet wellness topic.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All Topics');
                  setQuery('');
                }}
                className="mt-5 px-5 py-2.5 rounded-full bg-[#0A1128] text-[#FAF5E8] text-sm font-semibold cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <>
              {/* Lead Editorial Feature */}
              {leadArticle && (
                <article className="rounded-[2rem] bg-[#FFFDF8] border border-[#0A1128]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch mb-12 group">
                  <div className="lg:col-span-6 min-h-[280px]">
                    <AppLink to={`/blog/${leadArticle.slug}`} className="block w-full h-full">
                      <ClinicImage
                        src={leadArticle.image}
                        alt={leadArticle.imageAlt}
                        priority
                        wrapperClassName="w-full h-full"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </AppLink>
                  </div>
                  <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#505B78]">
                        <span className="font-semibold text-[#00A676]">{leadArticle.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{leadArticle.publishedDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>{leadArticle.readTime}</span>
                      </div>
                      <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0A1128] leading-tight">
                        <AppLink
                          to={`/blog/${leadArticle.slug}`}
                          className="hover:text-[#00A676] transition-colors"
                        >
                          {leadArticle.title}
                        </AppLink>
                      </h2>
                      <p className="mt-4 text-base text-[#2A3452] leading-relaxed">
                        {leadArticle.excerpt}
                      </p>
                    </div>
                    <div className="mt-8">
                      <AppLink
                        to={`/blog/${leadArticle.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A1128] hover:text-[#00A676] transition-colors"
                      >
                        <span>Read full article</span>
                        <ArrowRight className="w-4 h-4" />
                      </AppLink>
                    </div>
                  </div>
                </article>
              )}

              {/* Editorial Grid for Remaining Articles */}
              {restArticles.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                  {restArticles.map((article) => (
                    <article key={article.slug} className="group flex flex-col">
                      <AppLink
                        to={`/blog/${article.slug}`}
                        className="block rounded-[1.75rem] overflow-hidden border border-[#0A1128]/10 aspect-[4/3]"
                      >
                        <ClinicImage
                          src={article.image}
                          alt={article.imageAlt}
                          wrapperClassName="w-full h-full"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </AppLink>
                      <div className="mt-4 flex-1 flex flex-col">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#505B78]">
                          <span className="font-semibold text-[#00A676]">{article.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.publishedDate}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.readTime}</span>
                        </div>
                        <h3 className="mt-2 font-display text-xl font-bold text-[#0A1128] leading-snug">
                          <AppLink
                            to={`/blog/${article.slug}`}
                            className="hover:text-[#00A676] transition-colors"
                          >
                            {article.title}
                          </AppLink>
                        </h3>
                        <p className="mt-2.5 text-sm text-[#2A3452] leading-relaxed flex-1">
                          {article.excerpt}
                        </p>
                        <AppLink
                          to={`/blog/${article.slug}`}
                          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A1128] hover:text-[#00A676] transition-colors"
                        >
                          <span>Read article</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </AppLink>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export function BlogArticlePage({ slug }: { slug: string }) {
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-[#0A1128]">Article not found</h1>
        <AppLink
          to="/blog"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A1128] text-[#FAF5E8] text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Knowledge Hub</span>
        </AppLink>
      </div>
    );
  }

  const reviewer = DOCTORS.find((d) => d.slug === article.reviewerSlug) || DOCTORS[0];
  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="bg-[#FAF5E8] text-[#0A1128]">
      <article className="pt-10 pb-20 lg:pt-14 lg:pb-24">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Pet Health Blog', to: '/blog' },
              { label: article.category },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#505B78]">
            <span className="font-semibold text-[#00A676]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="mt-3 font-display font-extrabold text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.1] tracking-[-0.025em] text-[#0A1128]">
            {article.title}
          </h1>

          <p className="mt-5 text-lg text-[#2A3452] leading-relaxed max-w-[65ch]">
            {article.excerpt}
          </p>

          {/* Clinical reviewer line */}
          <div className="mt-7 flex items-center gap-3.5 pb-8 border-b border-[#0A1128]/10">
            <div className="w-11 h-11 rounded-full overflow-hidden border border-[#0A1128]/15 shrink-0">
              <ClinicImage
                src={reviewer.image}
                alt={reviewer.imageAlt}
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="text-sm">
              <p className="text-[#505B78] text-xs">Clinically Reviewed By</p>
              <AppLink
                to={`/doctors/${reviewer.slug}`}
                className="font-semibold text-[#0A1128] hover:text-[#00A676] transition-colors"
              >
                {reviewer.name}, {reviewer.credentials} · {reviewer.role}
              </AppLink>
            </div>
          </div>

          {/* Hero photograph */}
          <div className="mt-8 rounded-[2rem] overflow-hidden border border-[#0A1128]/10 aspect-[16/10]">
            <ClinicImage
              src={article.image}
              alt={article.imageAlt}
              priority
              wrapperClassName="w-full h-full"
            />
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 rounded-3xl bg-[#FFFDF8] border border-[#0A1128]/10 p-7 sm:p-8">
            <h2 className="font-display text-lg font-bold text-[#0A1128]">Key Clinical Takeaways</h2>
            <ul className="mt-4 space-y-3 text-sm sm:text-base text-[#2A3452]">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#00A676] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Body */}
          <div className="mt-10 space-y-9 max-w-[68ch]">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl sm:text-[1.75rem] font-bold text-[#0A1128]">
                  {section.heading}
                </h2>
                <div className="mt-3.5 space-y-4 text-base sm:text-[1.0625rem] text-[#2A3452] leading-[1.75]">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Contextual CTA */}
          <div className="mt-14 rounded-3xl bg-[#0A1128] text-[#FAF5E8] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-[#FFBF69]">Have Questions About Your Pet?</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold">
                Discuss This Topic With Our Veterinary Team
              </h2>
              <p className="mt-2 text-sm text-[#FAF5E8]/75 max-w-xl">
                Educational guides complement—never replace—an individual physical examination.
              </p>
            </div>
            <AppLink
              to="/book"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#00A676] hover:bg-[#008760] text-[#FAF5E8] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Calendar className="w-4 h-4" />
              <span>Book an Appointment</span>
            </AppLink>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-16 bg-[#FFFDF8] border-t border-[#0A1128]/8">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-bold text-[#0A1128]">Continue Reading</h2>
            <AppLink
              to="/blog"
              className="text-sm font-semibold text-[#00A676] hover:underline inline-flex items-center gap-1"
            >
              <span>All articles</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((item) => (
              <AppLink key={item.slug} to={`/blog/${item.slug}`} className="group block">
                <div className="rounded-2xl overflow-hidden border border-[#0A1128]/10 aspect-[4/3]">
                  <ClinicImage
                    src={item.image}
                    alt={item.imageAlt}
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 text-xs text-[#505B78]">
                  <span className="font-semibold text-[#00A676]">{item.category}</span> ·{' '}
                  {item.readTime}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#0A1128] group-hover:text-[#00A676] transition-colors">
                  {item.title}
                </h3>
              </AppLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
