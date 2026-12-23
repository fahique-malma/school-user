import React, { useState, useEffect, useCallback } from 'react';
import Container from '../common/Container';
import Lightbox from '../gallery/Lightbox';
import api, { imageUrl } from '../../services/api';

const GALLERY_CATEGORIES = [
  'All',
  'Campus',
  'Academics',
  'Sports',
  'Cultural',
  'Events',
  'Memories Down the Lane',
  'Chemistry Lab',
  'Computer Lab',
  'Physics Lab',
  'Nursery',
  'Primary',
  'High School',
  'Pre University',
];
export default function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const fetchGallery = useCallback(async (category, pageNum, append = false) => {
    if (append) setLoadingMore(true);
    else setLoading(true);
    setError('');

    try {
      const params = { page: pageNum, limit: 12 };
      if (category && category !== 'All') {
        params.category = category;
      }

      const res = await api.get('/gallery', { params });
      if (res.data?.success) {
        const mapped = (res.data.data || []).map((item) => ({
          ...item,
          id: item._id,
          image: imageUrl(`/gallery/${item._id}/image`, {
            width: 800,
            version: item.updatedAt,
          }),
          caption: item.description || item.caption || '',
        }));

        setItems((prev) => (append ? [...prev, ...mapped] : mapped));
        setTotalPages(res.data.pagination?.totalPages || 1);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load gallery photos right now.');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    setPage(1);
    fetchGallery(selectedCategory, 1, false);
  }, [selectedCategory, fetchGallery]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchGallery(selectedCategory, nextPage, true);
  };

  const openLightbox = (index) => {
    setActivePhotoIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="py-12 bg-white">
      <Container>
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#234E78] text-white shadow-md'
                  : 'bg-[#F1F3F0] text-[#646B73] hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loading Skeletons */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-2xl aspect-[4/3] bg-gray-200 animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12 space-y-3">
            <p className="text-sm text-red-600">{error}</p>
            <button
              onClick={() => fetchGallery(selectedCategory, 1, false)}
              className="px-4 py-2 rounded-lg bg-[#234E78] text-white text-xs font-semibold hover:bg-[#17344E] cursor-pointer"
            >
              Try Again
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-16 text-[#646B73]">
            <p className="text-base font-medium">No photos found in {selectedCategory === 'All' ? 'the gallery' : selectedCategory}.</p>
            <p className="text-xs mt-1">Check back soon for new campus updates.</p>
          </div>
        ) : (
          <>
            {/* Responsive Gallery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item, index) => (
                <div
                  key={item.id}
                  onClick={() => openLightbox(index)}
                  className="cursor-pointer group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 aspect-[4/3] bg-gray-100"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17344E]/90 via-[#17344E]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
                    <span className="text-[11px] font-bold text-[#C9A66B] uppercase tracking-wider mb-1">
                      {item.category}
                    </span>
                    <h4 className="font-serif text-lg font-bold leading-snug">
                      {item.title}
                    </h4>
                    {item.caption && (
                      <p className="text-xs text-gray-200 mt-1 line-clamp-2">
                        {item.caption}
                      </p>
                    )}
                    <span className="mt-3 text-[11px] text-[#C9A66B] font-semibold underline">
                      Click to Expand
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {page < totalPages && (
              <div className="flex justify-center mt-10">
                <button
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                  className="px-6 py-2.5 rounded-full bg-[#234E78] text-white text-sm font-semibold hover:bg-[#17344E] disabled:opacity-60 cursor-pointer"
                >
                  {loadingMore ? 'Loading...' : 'Load More Photos'}
                </button>
              </div>
            )}
          </>
        )}

        <Lightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          items={items}
          activeIndex={activePhotoIndex}
          onIndexChange={setActivePhotoIndex}
        />
      </Container>
    </div>
  );
}
