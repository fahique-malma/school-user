import PageBanner from '../components/common/PageBanner';
import React, { useEffect, useState } from 'react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import Breadcrumb from '../components/common/Breadcrumb';
import api from '../services/api';

const formatINR = (amount) =>
  amount === undefined || amount === null || amount === ''
    ? '—'
    : `₹${Number(amount).toLocaleString('en-IN')}`;

const getPucStreamLabels = (item) => {
  const label =
    item.particularsLabel ||
    item.streamName?.match(/\(([^)]+)\)/)?.[1] ||
    item.subjectCombination ||
    '';
  return label.split(/\s*\/\s*/).filter(Boolean);
};

export default function FeesStructure() {
  const [items, setItems] = useState([]);
  const [settings, setSettings] = useState({
    pageTitle: 'Fee Structure 2027-2028',
    pageDescription:
      'School and Pre-University fees for the 2027-2028 academic year.',
    feeNote:
      '* Note: Fee figures are approximate and subject to annual management resolution and board curriculum updates. Structured installments are available upon request at the accounts office.',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    const fetchFees = async () => {
      try {
        const res = await api.get('/fee-structure');
        if (mounted && res.data?.success) {
          setItems(res.data.data || []);
          if (res.data.settings) {
            setSettings((prev) => ({
              pageTitle: res.data.settings.pageTitle || prev.pageTitle,
              pageDescription: res.data.settings.pageDescription || prev.pageDescription,
              feeNote: res.data.settings.feeNote || prev.feeNote,
            }));
          }
        }
      } catch (err) {
        if (mounted) {
          setError(err.response?.data?.message || 'Unable to load fee structure right now.');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchFees();
    return () => {
      mounted = false;
    };
  }, []);

  // Split title so the last two words get the gold highlight when matching default style
  const titleWords = settings.pageTitle.trim().split(' ');
  const primaryPart =
    titleWords.length > 2 ? titleWords.slice(0, -2).join(' ') : settings.pageTitle;
  const highlightPart = titleWords.length > 2 ? titleWords.slice(-2).join(' ') : '';
  const academicYear = settings.pageTitle.match(/\d{4}-\d{4}/)?.[0] || '2027-2028';
  const academicStartYear = academicYear.slice(0, 4);
  const yearItems = items.filter(
    (item) => !item.academicYear || item.academicYear === academicYear
  );
  const schoolItems = yearItems
    .filter((item) => item.division === 'School' || (item.className && item.className !== 'PUC'))
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
  const streamOrder = ['CEBA', 'HEBA', 'SEBA', 'PCMB', 'PCMC'];
  const pucItems = yearItems
    .filter((item) => item.division === 'PUC' || item.streamName)
    .sort((a, b) => {
      const aOrder = streamOrder.indexOf(getPucStreamLabels(a)[0]);
      const bOrder = streamOrder.indexOf(getPucStreamLabels(b)[0]);
      return (aOrder < 0 ? streamOrder.length : aOrder) - (bOrder < 0 ? streamOrder.length : bOrder);
    });
  const pucStreams = pucItems.flatMap((item) =>
    getPucStreamLabels(item).map((label) => ({ item, label }))
  );
  const schoolGroups = schoolItems.reduce((groups, item) => {
    const className = item.className || item.streamName;
    const currentGroup = groups[groups.length - 1];
    if (currentGroup?.className === className) {
      currentGroup.items.push(item);
    } else {
      groups.push({ className, items: [item] });
    }
    return groups;
  }, []);
  const feeRows = [
    ...schoolItems.map((item) => ({
      key: item._id,
      className: item.className || item.streamName,
      groupKey: `school-${item.className || item.streamName}`,
      particulars: item.particularsLabel || item.particulars?.map((part) => part.name).join(', '),
      admission: item.admissionFee,
      firstInstalment: item.instalments?.[0]?.amount,
      secondInstalment: item.instalments?.[1]?.amount,
      total: item.total,
    })),
    ...['I PUC', 'II PUC'].flatMap((className) =>
      pucStreams.map(({ item, label }) => ({
        key: `${className}-${item._id}-${label}`,
        className,
        groupKey: `puc-${className}`,
        particulars: label,
        total: className === 'I PUC' ? item.firstPucFee : item.secondPucFee,
      }))
    ),
  ];

  return (
    <div>
      <PageBanner
        eyebrow="Transparent Tuition"
        title="Fee Structure & Guidelines"
        subtitle="Stracey Memorial is committed to moderate, accessible fees with installment facilities for all deserving students."
      />

      <Breadcrumb items={[{ label: 'Admissions', to: '/admissions' }, { label: 'Fee Structure' }]} />

      <div className="py-16 bg-white">
        <Container>
          <div className="max-w-7xl mx-auto space-y-8 sm:space-y-12">
            <SectionHeading
              badge="Moderate & Inclusive"
              primaryPart={primaryPart}
              highlightPart={highlightPart}
              subtitle={settings.pageDescription}
            />

            <div className="xl:hidden">
              {loading ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="h-40 animate-pulse rounded-xl bg-gray-200" />
                  ))}
                </div>
              ) : error ? (
                <p className="rounded-xl border border-red-200 bg-red-50 p-5 text-center text-sm text-red-600">
                  {error}
                </p>
              ) : feeRows.length === 0 ? (
                <p className="rounded-xl border border-gray-200 p-6 text-center text-sm text-[#646B73]">
                  No fee structure records available at the moment.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {schoolGroups.map((group) => (
                    <article
                      key={group.className}
                      className="min-w-0 space-y-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5"
                    >
                      <h3 className="font-serif text-lg font-bold text-[#17344E]">{group.className}</h3>
                      {group.items.map((item) => (
                        <section key={item._id} className="rounded-lg bg-slate-50 p-3 sm:p-4">
                          <h4 className="break-words text-sm font-semibold text-slate-800">
                            {item.particularsLabel || 'Fee'}
                          </h4>
                          <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-3 text-xs sm:text-sm">
                            <div>
                              <dt className="text-slate-500">Admission / Readmission</dt>
                              <dd className="mt-1 font-semibold text-slate-900">{formatINR(item.admissionFee)}</dd>
                            </div>
                            <div>
                              <dt className="text-slate-500">I Instalment</dt>
                              <dd className="mt-1 font-semibold text-slate-900">{formatINR(item.instalments?.[0]?.amount)}</dd>
                            </div>
                            <div>
                              <dt className="text-slate-500">II Instalment</dt>
                              <dd className="mt-1 font-semibold text-slate-900">{formatINR(item.instalments?.[1]?.amount)}</dd>
                            </div>
                            <div>
                              <dt className="text-slate-500">Total Fees</dt>
                              <dd className="mt-1 font-bold text-[#234E78]">{formatINR(item.total)}</dd>
                            </div>
                          </dl>
                        </section>
                      ))}
                    </article>
                  ))}
                  {['I PUC', 'II PUC'].map((className) => (
                    <article
                      key={className}
                      className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5"
                    >
                      <h3 className="font-serif text-lg font-bold text-[#17344E]">{className}</h3>
                      <ul className="mt-3 divide-y divide-slate-100">
                        {pucStreams.map(({ item, label }) => (
                          <li key={`${className}-${item._id}-${label}`} className="flex items-center justify-between gap-3 py-3">
                            <span className="break-words text-sm text-slate-600">{label}</span>
                            <span className="shrink-0 font-bold text-[#234E78]">
                              {formatINR(className === 'I PUC' ? item.firstPucFee : item.secondPucFee)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <div className="hidden xl:block">
              <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                <table className="w-full min-w-[1050px] text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#17344E] text-white">
                      <th className="p-3 font-serif">Class</th>
                      <th className="p-3 font-serif">Particulars</th>
                      <th className="p-3 font-serif">New Admission / Readmission</th>
                      <th className="p-3 font-serif">
                        I Instalment (tuition fees) on or before 10th September {academicStartYear}
                      </th>
                      <th className="p-3 font-serif">
                        II Instalment (tuition fees) on or before 10th December {academicStartYear}
                      </th>
                      <th className="p-3 font-serif">Total Fees</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {loading ? (
                      Array.from({ length: 4 }).map((_, index) => (
                        <tr key={index}>
                          <td colSpan={6} className="p-4">
                            <div className="h-5 animate-pulse rounded bg-gray-200/70" />
                          </td>
                        </tr>
                      ))
                    ) : error ? (
                      <tr>
                        <td colSpan={6} className="p-6 text-center text-xs text-red-600">{error}</td>
                      </tr>
                    ) : feeRows.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="p-6 text-center text-sm text-[#646B73]">
                          No fee structure records available at the moment.
                        </td>
                      </tr>
                    ) : (
                      feeRows.map((row, index) => {
                        const startsGroup = index === 0 || feeRows[index - 1].groupKey !== row.groupKey;
                        return (
                          <tr
                            key={row.key}
                            className={`hover:bg-[#FAFAF7] ${startsGroup && index > 0 ? 'border-t-4 border-sky-200' : ''}`}
                          >
                            <td className="p-3 font-semibold text-[#17344E]">
                              {startsGroup ? row.className : ''}
                            </td>
                            <td className="p-3 text-[#646B73]">{row.particulars || '—'}</td>
                            <td className="p-3 text-[#646B73]">{formatINR(row.admission)}</td>
                            <td className="p-3 text-[#646B73]">{formatINR(row.firstInstalment)}</td>
                            <td className="p-3 text-[#646B73]">{formatINR(row.secondInstalment)}</td>
                            <td className="p-3 font-bold text-[#234E78]">{formatINR(row.total)}</td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {settings.feeNote && (
              <p className="text-xs text-[#646B73] italic">{settings.feeNote}</p>
            )}

          </div>
        </Container>
      </div>
    </div>
  );
}
