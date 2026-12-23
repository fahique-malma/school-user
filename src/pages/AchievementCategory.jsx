import React, { useEffect, useState } from 'react';
import { Calendar, Trophy, Sparkles, BookOpen } from 'lucide-react';
import PageBanner from '../components/common/PageBanner';
import Container from '../components/common/Container';
import Breadcrumb from '../components/common/Breadcrumb';
import api, { imageUrl } from '../services/api';

const CATEGORY_META = {
  academic: {
    eyebrow: 'Excellence in Learning',
    title: 'Academic Achievements',
    subtitle:
      'Celebrating scholarly excellence, board examination toppers, science fairs, and academic distinctions at Stracey Memorial.',
    icon: BookOpen,
  },
  cultural: {
    eyebrow: 'Arts, Music & Heritage',
    title: 'Cultural Achievements',
    subtitle:
      'Showcasing student talent in classical dance, music, drama, literary competitions, and cultural festivals.',
    icon: Sparkles,
  },
  sports: {
    eyebrow: 'Athletics & Team Spirit',
    title: 'Sports Achievements',
    subtitle:
      'Honoring sportsmanship, inter-school championships, athletics, cricket, and volleyball victories.',
    icon: Trophy,
  },
};

export default function AchievementCategory({ category = 'academic' }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const meta = CATEGORY_META[category] || CATEGORY_META.academic;
  const Icon = meta.icon;

  const fetchAchievements = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/achievements', { params: { category } });
      if (res.data?.success) {
        setItems(res.data.data || []);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load achievements right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAchievements();
  }, [category]);

  return (
    <div>
      <PageBanner
        eyebrow={meta.eyebrow}
        title={meta.title}
        subtitle={meta.subtitle}
      />

      <Breadcrumb
        items={[
          { label: 'Achievements', to: '/achievements/academic' },
          { label: meta.title },
        ]}
      />

      <section className="py-16 bg-white">
        <Container>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-gray-200 overflow-hidden bg-white shadow-sm"
                >
                  <div className="h-56 bg-gray-200 animate-pulse" />
                  <div className="p-6 space-y-3">
                    <div className="h-4 w-28 bg-gray-200 rounded animate-pulse" />
                    <div className="h-6 w-3/4 bg-gray-200 rounded animate-pulse" />
                    <div className="h-4 w-full bg-gray-200 rounded animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12 space-y-3">
              <p className="text-sm text-red-600">{error}</p>
              <button
                onClick={fetchAchievements}
                className="px-4 py-2 rounded-lg bg-[#234E78] text-white text-xs font-semibold hover:bg-[#17344E] cursor-pointer"
              >
                Try Again
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 bg-[#FAFAF7] rounded-2xl border border-gray-200">
              <Icon className="w-10 h-10 text-[#C9A66B] mx-auto mb-3" />
              <h3 className="font-serif text-xl font-bold text-[#17344E]">
                No {meta.title} Yet
              </h3>
              <p className="text-sm text-[#646B73] mt-1">
                New achievement highlights will appear here once published by the school administration.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {items.map((item) => (
                <article
                  key={item._id}
                  className="group rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div className="h-56 overflow-hidden bg-gray-100 relative">
                    <img
                      src={imageUrl(`/achievements/${item._id}/image`, {
                        width: 720,
                        version: item.updatedAt,
                      })}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#17344E]/90 text-[#C9A66B] text-[11px] font-bold uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-1.5 text-xs text-[#9A7B45] font-semibold mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>
                        {new Date(item.eventDate).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-[#17344E] leading-snug">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#646B73] leading-relaxed flex-1">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
