import PageBanner from '../components/common/PageBanner';
import React, { useEffect, useState } from 'react';
import Container from '../components/common/Container';
import Breadcrumb from '../components/common/Breadcrumb';
import api, { imageUrl } from '../services/api';
import { Search, Users } from 'lucide-react';

const isCommitteeCategory = (categoryName) =>
  categoryName?.trim().toLowerCase() === 'management committee';

const getCategoryDisplayName = (name) =>
  name?.trim().toLowerCase() === 'school leadership' ? 'Staff' : name;

const getStaffDetailsDisplayName = (name) =>
  name?.trim().toLowerCase() === 'school leadership' ? 'Staff' : name;

const isSchoolLeadership = (staff) => {
  const department = String(staff?.department || '').trim().toLowerCase();
  const designation = String(staff?.designation || '').trim().toLowerCase();
  return (
    department === 'school leadership' ||
    ['principal', 'head master', 'headmaster', 'head mistress', 'headmistress'].includes(designation)
  );
};

const isCommitteeCategoryName = (category) => isCommitteeCategory(category.name);

export default function StaffDirectory() {
  const [staffList, setStaffList] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCat, setSelectedCat] = useState('management-committee');
  const [search, setSearch] = useState('');

  useEffect(() => {
    Promise.all([api.get('/staff'), api.get('/staff-categories')])
      .then(([staffRes, categoryRes]) => {
        setStaffList(staffRes.data?.data || []);
        const loadedCategories = categoryRes.data?.data || [];
        setCategories(loadedCategories);
        const managementCategory = loadedCategories.find(isCommitteeCategoryName);
        if (managementCategory) setSelectedCat(String(managementCategory._id));
      })
      .catch((err) => setError(err.response?.data?.message || 'Unable to load faculty directory.'))
      .finally(() => setLoading(false));
  }, []);

  const visibleCategories = [
    { _id: 'all-staff', name: 'All Staff' },
    ...(categories.some(isCommitteeCategoryName)
      ? categories
      : [{ _id: 'management-committee', name: 'Management Committee' }, ...categories]),
  ];
  const categoryNameById = new Map(
    categories.map((category) => [String(category._id), getCategoryDisplayName(category.name)])
  );

  const selectedCategoryName = categoryNameById.get(String(selectedCat)) || '';
  const isAllStaffView = selectedCat === 'all-staff';
  const isCommitteeView =
    selectedCat === 'management-committee' || isCommitteeCategory(selectedCategoryName);

  const filteredStaff = staffList
    .map((staff, index) => {
      const categoryId = String(staff.category?._id || staff.category || '');
      const categoryName = categoryNameById.get(categoryId) || getCategoryDisplayName(staff.section) || '';
      return { staff, categoryId, categoryName, index };
    })
    .filter(({ staff, categoryId, categoryName }) => {
      const matchesCat =
        selectedCat === 'all-staff'
          ? true
          : selectedCat === 'management-committee'
            ? isCommitteeCategory(categoryName)
            : categoryId === selectedCat;
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        staff.name?.toLowerCase().includes(q) ||
        staff.designation?.toLowerCase().includes(q) ||
        staff.department?.toLowerCase().includes(q) ||
        staff.institution?.toLowerCase().includes(q) ||
        categoryName.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    })
    .sort((a, b) => {
      if (selectedCat === 'all-staff' || isCommitteeView) {
        const getRank = (entry) => {
          if (isCommitteeCategory(entry.categoryName) && !isSchoolLeadership(entry.staff)) return 0;
          if (isSchoolLeadership(entry.staff)) return 1;
          return 2;
        };
        const rankDiff = getRank(a) - getRank(b);
        if (rankDiff !== 0) return rankDiff;
      }
      return a.index - b.index;
    })
    .map(({ staff }) => staff);

  const getStaffCategoryName = (staff) => {
    const categoryId = String(staff.category?._id || staff.category || '');
    return categoryNameById.get(categoryId) || getCategoryDisplayName(staff.section) || '';
  };

  const committeeStaff = isAllStaffView
    ? filteredStaff.filter((staff) => isCommitteeCategory(getStaffCategoryName(staff)))
    : [];
  const otherStaff = isAllStaffView
    ? filteredStaff.filter((staff) => !isCommitteeCategory(getStaffCategoryName(staff)))
    : [];
  const showAllStaffBreak =
    isAllStaffView && committeeStaff.length > 0 && otherStaff.length > 0;

  const renderStaffCard = (staff) => {
    const categoryName = getStaffCategoryName(staff);
    const isCommittee = isCommitteeCategory(categoryName);
    const biography = staff.biography?.trim();

    return isCommittee ? (
      <article
        key={staff._id}
        tabIndex={0}
        className="group rounded-2xl border border-gray-200 bg-[#FAFAF7] shadow-sm transition-shadow duration-300 hover:shadow-xl focus-within:shadow-xl"
      >
        <div className="relative h-72 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-300">
          {staff.hasImage ? (
            <img
              src={imageUrl(`/staff/${staff._id}/image`, {
                width: 480,
                version: staff.updatedAt,
              })}
              alt={staff.name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-[#234E78] text-3xl font-bold text-white shadow-lg">
                {staff.name?.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || <Users className="h-8 w-8" />}
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#17344E]/70 via-transparent to-transparent" />
          <div className="absolute inset-x-4 bottom-4 text-xs font-bold uppercase tracking-wider text-[#E8BC70]">
            {categoryName}
          </div>
        </div>
        <div className="p-5">
          <h3 className="font-serif text-xl font-bold text-[#17344E]">{staff.name}</h3>
          <p className="mt-1 text-sm font-semibold text-[#234E78]">{staff.designation}</p>
          {staff.department && (
            <p className="mt-1 text-sm text-[#646B73]">
              <strong>Department:</strong> {getStaffDetailsDisplayName(staff.department)}
            </p>
          )}
          {biography && (
            <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-in-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100">
              <div className="min-h-0 overflow-hidden">
                <p className="mt-3 border-t border-gray-200 pt-3 text-sm leading-relaxed text-[#646B73]">
                  {biography}
                </p>
              </div>
            </div>
          )}
        </div>
      </article>
    ) : (
      <article
        key={staff._id}
        className="rounded-2xl border border-gray-200 bg-[#FAFAF7] p-6 shadow-sm transition-shadow hover:shadow-lg"
      >
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#C9A66B]">{categoryName}</p>
        <h3 className="mt-2 font-serif text-xl font-bold text-[#17344E]">{staff.name}</h3>
        <p className="mt-1 text-sm font-semibold text-[#234E78]">{staff.designation}</p>
        {staff.department && (
          <p className="mt-2 text-sm text-[#646B73]">
            <strong>Department:</strong> {getStaffDetailsDisplayName(staff.department)}
          </p>
        )}
        {staff.qualification && (
          <p className="mt-3 border-t border-gray-200 pt-3 text-xs text-[#646B73]">
            <strong>Qualification:</strong> {staff.qualification}
          </p>
        )}
        {staff.experience && <p className="mt-1 text-xs text-[#646B73]"><strong>Experience:</strong> {staff.experience}</p>}
        {staff.busNumber && <p className="mt-1 text-xs text-[#646B73]"><strong>Bus:</strong> {staff.busNumber}</p>}
        {staff.routeInfo && <p className="mt-1 text-xs text-[#646B73]"><strong>Route:</strong> {staff.routeInfo}</p>}
      </article>
    );
  };

  const renderStaffGrid = (list) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {list.map(renderStaffCard)}
    </div>
  );

  return (
    <div>
      <PageBanner
        eyebrow="Educators & Mentors"
        title="Faculty & Staff Directory"
        subtitle="Meet the experienced principals, headmistresses, lecturers, and teachers dedicated to student progress at Stracey."
      />

      <Breadcrumb items={[{ label: 'Community', to: '/staff' }, { label: 'Faculty Directory' }]} />

      <div className="py-16 bg-white">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
            <div className="flex flex-wrap items-center gap-2">
              {visibleCategories.map((cat) => (
                <button
                  key={cat._id}
                  onClick={() => setSelectedCat(String(cat._id))}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    selectedCat === String(cat._id)
                      ? 'bg-[#234E78] text-white'
                      : 'bg-[#F1F3F0] text-[#646B73] hover:bg-gray-200'
                  }`}
                >
                  {getCategoryDisplayName(cat.name)}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search faculty..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-full border border-gray-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#234E78]"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-96 rounded-2xl bg-gray-200/70 animate-pulse" />
              ))}
            </div>
          ) : error ? (
            <p className="text-center text-sm text-red-600 py-12">{error}</p>
          ) : filteredStaff.length === 0 ? (
            <div className="text-center py-14 rounded-2xl bg-[#FAFAF7] border border-gray-200 text-[#646B73]">
              <Users className="w-9 h-9 text-[#C9A66B] mx-auto mb-2" />
              <p className="text-sm font-medium">No staff members found.</p>
            </div>
          ) : showAllStaffBreak ? (
            <div className="space-y-10">
              {renderStaffGrid(committeeStaff)}

              <div className="flex items-center justify-center gap-4 py-2" aria-hidden="true">
                <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#C9A66B]/60 sm:w-36" />
                <span className="h-2.5 w-2.5 rotate-45 border border-[#C9A66B] bg-[#C9A66B]/20" />
                <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#C9A66B]/60 sm:w-36" />
              </div>

              {renderStaffGrid(otherStaff)}
            </div>
          ) : (
            renderStaffGrid(filteredStaff)
          )}
        </Container>
      </div>
    </div>
  );
}
