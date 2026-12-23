import PageBanner from '../components/common/PageBanner';
import React, { useEffect, useState } from 'react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import Breadcrumb from '../components/common/Breadcrumb';
import Button from '../components/common/Button';
import api, { imageUrl } from '../services/api';
import { GraduationCap, ArrowRight } from 'lucide-react';

export default function Alumni() {
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAlumni = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/alumni');
      if (res.data?.success) {
        setAlumni(res.data.data || []);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load alumni profiles right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlumni();
  }, []);

  return (
    <div>
      <PageBanner
        eyebrow="Global Network"
        title="Stracey Alumni Network"
        subtitle="Over 15,000 alumni across the world carrying forward the heritage, values, and memories of St. Mark's Road."
      />

      <Breadcrumb items={[{ label: 'Community', to: '/staff' }, { label: 'Alumni Network' }]} />

      <div className="py-16 bg-white">
        <Container>
          <div className="max-w-5xl mx-auto space-y-12">
            <SectionHeading
              badge="Enduring Bonds"
              primaryPart="A Proud Legacy"
              highlightPart="Across Generations"
              subtitle="Stracey graduates contribute to governance, medicine, engineering, law, and education across India and globally."
              centered
            />

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <div key={idx} className="h-80 rounded-2xl bg-gray-200/70 animate-pulse" />
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-12 space-y-3">
                <p className="text-sm text-red-600">{error}</p>
                <button
                  onClick={fetchAlumni}
                  className="px-4 py-2 rounded-lg bg-[#234E78] text-white text-xs font-semibold hover:bg-[#17344E] cursor-pointer"
                >
                  Try Again
                </button>
              </div>
            ) : alumni.length === 0 ? (
              <div className="text-center py-14 rounded-2xl bg-[#FAFAF7] border border-gray-200 text-[#646B73]">
                <GraduationCap className="w-9 h-9 text-[#C9A66B] mx-auto mb-2" />
                <p className="text-sm font-medium">
                  Alumni profiles will be featured here soon.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {alumni.map((alum) => (
                  <div
                    key={alum._id}
                    className="group rounded-2xl bg-[#FAFAF7] border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
                  >
                    <div className="h-52 bg-gray-100 overflow-hidden relative">
                      <img
                        src={imageUrl(`/alumni/${alum._id}/image`, {
                          width: 480,
                          version: alum.updatedAt,
                        })}
                        alt={alum.name}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 space-y-2 flex-1 flex flex-col">
                      <h3 className="font-serif text-xl font-bold text-[#17344E]">
                        {alum.name}
                      </h3>
                      <span className="text-xs font-semibold text-[#C9A66B] block">
                        {alum.qualification}
                      </span>
                      {alum.profession && (
                        <span className="text-xs font-medium text-[#234E78] block">
                          {alum.profession}
                        </span>
                      )}
                      <p className="text-xs text-[#646B73] leading-relaxed pt-1 flex-1">
                        {alum.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Connect Box */}
            <div className="p-8 rounded-2xl bg-gradient-to-r from-[#234E78] to-[#17344E] text-white text-center space-y-4">
              <h3 className="font-serif text-2xl font-bold">
                Are You a Stracey Alumnus?
              </h3>
              <p className="text-sm text-gray-300 max-w-xl mx-auto">
                Reconnect with your teachers, mentor current pupils, and participate in our Diamond Jubilee alumni gatherings.
              </p>
              <div>
                <Button to="/contact" variant="gold" icon={ArrowRight}>
                  Register With Alumni Association
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
