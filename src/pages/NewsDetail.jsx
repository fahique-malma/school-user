import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, ArrowLeft, User } from 'lucide-react';
import PageBanner from '../components/common/PageBanner';
import Container from '../components/common/Container';
import Breadcrumb from '../components/common/Breadcrumb';
import api, { imageUrl } from '../services/api';

export default function NewsDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/news/${id}`)
      .then((res) => setArticle(res.data?.data))
      .catch((err) => setError(err.response?.data?.message || 'News article not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div>
      <PageBanner eyebrow="School News" title={article?.title || 'News Article'} subtitle={article?.shortDescription || ''} />
      <Breadcrumb items={[{ label: 'News', to: '/news' }, { label: article?.title || 'Article' }]} />
      <div className="py-16 bg-white">
        <Container>
          {loading ? (
            <div className="max-w-3xl mx-auto h-64 rounded-2xl bg-gray-200/70 animate-pulse" />
          ) : error || !article ? (
            <div className="text-center py-12 space-y-3">
              <p className="text-sm text-red-600">{error || 'Article not found.'}</p>
              <Link to="/news" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#234E78]">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to News
              </Link>
            </div>
          ) : (
            <article className="max-w-3xl mx-auto space-y-6">
              <Link to="/news" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#234E78] hover:underline">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to All News
              </Link>
              {article.hasImage && (
                <img src={imageUrl(`/news/${article._id}/image`, { width: 1200, version: article.updatedAt })} alt={article.title} decoding="async" className="w-full max-h-[420px] object-cover rounded-2xl border border-gray-200" />
              )}
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#646B73]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#C9A66B]" />
                  {new Date(article.publishedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
                {article.author && (
                  <span className="inline-flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#C9A66B]" />
                    {article.author}
                  </span>
                )}
              </div>
              <div className="prose max-w-none text-sm text-[#222831] leading-relaxed whitespace-pre-wrap">
                {article.content}
              </div>
            </article>
          )}
        </Container>
      </div>
    </div>
  );
}
