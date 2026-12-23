import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Newspaper } from 'lucide-react';
import PageBanner from '../components/common/PageBanner';
import Container from '../components/common/Container';
import Breadcrumb from '../components/common/Breadcrumb';
import api, { imageUrl } from '../services/api';

export default function News() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/news')
      .then((res) => setItems(res.data?.data || []))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load news.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageBanner eyebrow="Campus Updates" title="School News" subtitle="Latest stories, announcements, and milestones from Stracey Memorial." />
      <Breadcrumb items={[{ label: 'News & Events', to: '/news' }, { label: 'News' }]} />
      <div className="py-16 bg-white">
        <Container>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => <div key={i} className="h-80 rounded-2xl bg-gray-200/70 animate-pulse" />)}
            </div>
          ) : error ? (
            <p className="text-center text-sm text-red-600 py-12">{error}</p>
          ) : items.length === 0 ? (
            <div className="text-center py-14 rounded-2xl bg-[#FAFAF7] border border-gray-200 text-[#646B73]">
              <Newspaper className="w-9 h-9 text-[#C9A66B] mx-auto mb-2" />
              <p className="text-sm font-medium">No news articles published yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item) => (
                <article key={item._id} className="group rounded-2xl bg-[#FAFAF7] border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col">
                  {item.hasImage && (
                    <div className="h-48 overflow-hidden bg-gray-100">
                      <img src={imageUrl(`/news/${item._id}/image`, { width: 720, version: item.updatedAt })} alt={item.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-1.5 text-xs text-[#9A7B45] font-semibold mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{new Date(item.publishedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#17344E]">{item.title}</h3>
                    <p className="mt-2 text-xs text-[#646B73] leading-relaxed flex-1">{item.shortDescription}</p>
                    <Link to={`/news/${item._id}`} className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#234E78] hover:underline">
                      Read More <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Container>
      </div>
    </div>
  );
}
