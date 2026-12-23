import React, { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, CalendarDays } from 'lucide-react';
import PageBanner from '../components/common/PageBanner';
import Container from '../components/common/Container';
import Breadcrumb from '../components/common/Breadcrumb';
import api, { imageUrl } from '../services/api';

export default function Events() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/events')
      .then((res) => setItems(res.data?.data || []))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load events.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageBanner eyebrow="Campus Happenings" title="School Events" subtitle="Upcoming celebrations, competitions, and institutional programs at Stracey Memorial." />
      <Breadcrumb items={[{ label: 'News & Events', to: '/events' }, { label: 'Events' }]} />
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
              <CalendarDays className="w-9 h-9 text-[#C9A66B] mx-auto mb-2" />
              <p className="text-sm font-medium">No upcoming events scheduled at the moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item) => (
                <article key={item._id} className="group rounded-2xl bg-[#FAFAF7] border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col">
                  {item.hasImage && (
                    <div className="h-48 overflow-hidden bg-gray-100">
                      <img src={imageUrl(`/events/${item._id}/image`, { width: 720, version: item.updatedAt })} alt={item.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-[#9A7B45] font-semibold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{new Date(item.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#17344E]">{item.title}</h3>
                    <p className="text-xs text-[#646B73] leading-relaxed flex-1">{item.description}</p>
                    {(item.startTime || item.venue) && (
                      <div className="pt-2 border-t border-gray-200 space-y-1 text-xs text-[#646B73]">
                        {item.startTime && (
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-[#234E78]" />
                            <span>{item.startTime}{item.endTime ? ` – ${item.endTime}` : ''}</span>
                          </div>
                        )}
                        {item.venue && (
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#234E78]" />
                            <span>{item.venue}</span>
                          </div>
                        )}
                      </div>
                    )}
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
