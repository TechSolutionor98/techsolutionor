"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAdminNotifications } from '@/components/Admin/AdminNotificationContext';
import { BadgeCheck, CircleAlert, Download, Eye, LoaderCircle, Phone, Search, X, ChevronDown } from 'lucide-react';

const STATUS_OPTIONS = ['Pending review', 'In review', 'Contacted', 'Approved', 'Rejected', 'Archived'];

function display(value) {
  return value || '—';
}

function Detail({ label, value }) {
  return <div className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"><dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</dt><dd className="mt-1 break-words text-sm text-slate-900">{display(value)}</dd></div>;
}

function SignatureDetail({ signature }) {
  return <div className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Electronic signature</dt>
    {signature?.imageDataUrl ? <dd className="mt-2 overflow-hidden rounded-lg border border-slate-200 bg-white"><img src={signature.imageDataUrl} alt="Applicant's drawn electronic signature" className="h-24 w-full object-contain" /></dd> : <dd className="mt-1 break-words text-sm text-slate-900">{display(signature?.typedName)}</dd>}
  </div>;
}

function getStatusStyle(status) {
  if (status === 'Approved') return 'bg-emerald-50 text-emerald-800 border-emerald-300';
  if (status === 'Rejected') return 'bg-red-50 text-red-800 border-red-300';
  if (status === 'Archived') return 'bg-slate-100 text-slate-700 border-slate-300';
  if (status === 'Contacted') return 'bg-sky-50 text-sky-800 border-sky-300';
  if (status === 'In review') return 'bg-blue-50 text-blue-800 border-blue-300';
  return 'bg-amber-50 text-amber-800 border-amber-300';
}

export default function PartnerApplicationsClient({ applicationId }) {
  const { unreadCounts, notifications, loading: notificationsLoading } = useAdminNotifications();
  const latestPartnerId = notifications.find((item) => item.type === 'partner')?.id;
  const openedId = useRef(null);
  const lastFeed = useRef(null);
  const requestId = useRef(0);
  const [rows, setRows] = useState([]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [active, setActive] = useState(null);
  const [updatingIds, setUpdatingIds] = useState([]);

  const refresh = useCallback(async () => {
    const id = ++requestId.current;
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/partner-applications', { cache: 'no-store' });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not load applications.');
      if (requestId.current === id) setRows(Array.isArray(result) ? result : []);
    } catch (fetchError) {
      if (requestId.current === id) setError(fetchError.message || 'Could not load applications.');
    } finally {
      if (requestId.current === id) setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    window.addEventListener('partner-applications-read', refresh);
    return () => window.removeEventListener('partner-applications-read', refresh);
  }, [refresh]);

  // A notification may arrive while this page is already open.
  useEffect(() => {
    if (notificationsLoading) return;
    const feed = `${unreadCounts.partnerApplications}:${latestPartnerId || ''}`;
    if (lastFeed.current !== null && lastFeed.current !== feed && unreadCounts.partnerApplications > 0) refresh();
    lastFeed.current = feed;
  }, [notificationsLoading, unreadCounts.partnerApplications, latestPartnerId, refresh]);

  const counts = useMemo(() => ({
    all: rows.length,
    unread: rows.filter((row) => !row.isRead).length,
    pending: rows.filter((row) => row.status === 'Pending review' || !row.status).length,
    inReview: rows.filter((row) => row.status === 'In review' || row.status === 'Contacted').length,
    approved: rows.filter((row) => row.status === 'Approved').length,
    rejected: rows.filter((row) => row.status === 'Rejected').length,
  }), [rows]);

  const filteredRows = useMemo(() => {
    const term = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (filter === 'unread' && row.isRead) return false;
      if (filter === 'pending' && row.status && row.status !== 'Pending review') return false;
      if (filter === 'inReview' && !['In review', 'Contacted'].includes(row.status)) return false;
      if (filter === 'approved' && row.status !== 'Approved') return false;
      if (filter === 'rejected' && row.status !== 'Rejected') return false;
      if (!term) return true;
      return [row.fullName, row.email, row.phone, row.country, row.companyName, row.jobTitle, row.partnerModel, row.applicantType, row.status]
        .some((value) => String(value || '').toLowerCase().includes(term));
    });
  }, [rows, query, filter]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const pageRows = filteredRows.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const updateApplication = useCallback(async (row, updates) => {
    try {
      const response = await fetch('/api/partner-applications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: row.id, ...updates }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not update application.');
      const changes = updates.status ? { status: updates.status, statusEmail: result.statusEmail, accountProvisioning: result.accountProvisioning } : updates;
      const merge = (item) => item?.id === row.id ? { ...item, ...changes, updatedAt: new Date().toISOString() } : item;
      setRows((current) => current.map(merge));
      setActive(merge);
      if (result.statusEmail === 'failed') {
        setError(`Status saved for ${row.fullName}, but the email failed. Use Retry email in the Status column.`);
      }
      if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('admin-notifications-refresh'));
      return true;
    } catch (updateError) {
      setError(updateError.message || 'Could not update application.');
      return false;
    }
  }, []);

  const openApplication = useCallback(async (row) => {
    setActive(row);
    if (!row.isRead) await updateApplication(row, { isRead: true });
  }, [updateApplication]);

  useEffect(() => {
    if (!applicationId) {
      openedId.current = null;
      return;
    }
    if (openedId.current === applicationId) return;
    const row = rows.find((item) => item.id === applicationId);
    if (!row) return;
    openedId.current = applicationId;
    openApplication(row);
  }, [applicationId, rows, openApplication]);

  const changeStatus = async (row, status, retryEmail = false) => {
    if ((!retryEmail && row.status === status) || updatingIds.includes(row.id)) return;
    setError('');
    setUpdatingIds((ids) => [...ids, row.id]);
    await updateApplication(row, { status, retryEmail });
    setUpdatingIds((ids) => ids.filter((id) => id !== row.id));
  };

  const markAllRead = async () => {
    setError('');
    try {
      const response = await fetch('/api/partner-applications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ markAll: true }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not mark applications as read.');
      setRows((current) => current.map((row) => ({ ...row, isRead: true })));
      if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('admin-notifications-refresh'));
    } catch (markError) {
      setError(markError.message || 'Could not mark applications as read.');
    }
  };

  const exportCsv = () => {
    const columns = ['Applicant', 'Type', 'Company', 'Email', 'Phone', 'Country', 'Partner model', 'Status', 'Submitted'];
    const values = filteredRows.map((row) => [row.fullName, row.applicantType, row.companyName, row.email, row.phone, row.country, row.partnerModel, row.status, row.createdAt]);
    const csv = [columns, ...values].map((line) => line.map((value) => `"${String(value || '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'partner-applications.csv';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const tabs = [
    { key: 'all', label: 'All Applications', count: counts.all },
    { key: 'unread', label: 'Unread', count: counts.unread, highlight: counts.unread > 0 },
    { key: 'pending', label: 'Pending Review', count: counts.pending },
    { key: 'inReview', label: 'In Progress', count: counts.inReview },
    { key: 'approved', label: 'Approved', count: counts.approved },
    { key: 'rejected', label: 'Rejected', count: counts.rejected },
  ];

  return (
    <div className="w-full md:pt-12">
      <div className="mb-1 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[26px] font-bold uppercase tracking-tight text-gray-900 sm:text-[28px]">Partner Applications</h1>
          <p className="mt-1 text-sm text-gray-500">Review agent and company partnership requests. Applicants receive an email when you change their status.</p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-center">
          <button type="button" onClick={refresh} className="rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-50">{loading ? 'Refreshing...' : 'Refresh'}</button>
          <button type="button" onClick={exportCsv} disabled={!filteredRows.length} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"><Download className="h-3.5 w-3.5" />Export CSV</button>
        </div>
      </div>

      <p className="mb-3 text-sm font-medium text-gray-600"><span className="font-bold text-gray-800">Total Applications:</span> {rows.length}</p>

      <div className="mb-3 flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-1 rounded-lg bg-gray-100 p-1 text-xs font-semibold">
          {tabs.map((tab) => <button key={tab.key} type="button" onClick={() => { setFilter(tab.key); setPage(1); }} className={`flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 transition-all ${filter === tab.key ? 'bg-white font-bold text-[#34953C] shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}><span>{tab.label}</span><span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${tab.highlight ? 'bg-red-500 text-white' : filter === tab.key ? 'bg-gray-100 text-[#34953C]' : 'bg-gray-200 text-gray-600'}`}>{tab.count}</span></button>)}
        </div>
        {counts.unread > 0 && <button type="button" onClick={markAllRead} className="self-start rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700">Mark All Read</button>}
      </div>

      <div className="mb-3 flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center">
        <label className="relative flex w-full items-center sm:w-80 md:w-96"><Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-gray-400" /><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Search name, email, phone, company..." className="w-full rounded-lg border border-gray-300 bg-white py-1.5 pl-9 pr-3 text-xs outline-none transition-all focus:border-[#34953C] focus:ring-1 focus:ring-[#34953C]" /></label>
        <div className="flex items-center justify-between gap-3.5 text-xs sm:justify-end">
          <label className="flex items-center gap-2 text-gray-600">Rows per page:<select value={pageSize} onChange={(event) => { setPageSize(Number(event.target.value)); setPage(1); }} className="cursor-pointer rounded-md border border-gray-300 bg-white px-2 py-1 text-xs outline-none focus:border-[#34953C]">{[10, 25, 50, 100].map((size) => <option key={size} value={size}>{size}</option>)}</select></label>
          <span className="whitespace-nowrap font-medium text-gray-500">Showing {filteredRows.length ? (page - 1) * pageSize + 1 : 0} - {Math.min(filteredRows.length, page * pageSize)} of {filteredRows.length} applications</span>
        </div>
      </div>

      {error && <div role="alert" className="mb-3 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-700"><CircleAlert className="h-4 w-4 shrink-0" />{error}<button type="button" onClick={() => setError('')} className="ml-auto font-bold" aria-label="Dismiss error">×</button></div>}

      <div className="max-h-[620px] w-full overflow-auto rounded-lg border border-gray-200">
        <table className="w-full min-w-[900px] whitespace-nowrap text-left text-xs">
          <thead className="sticky top-0 z-10 bg-[#34953C] text-white"><tr><th className="min-w-[215px] px-4 py-2.5 font-semibold">Applicant</th><th className="min-w-[155px] px-4 py-2.5 font-semibold">Applicant Type</th><th className="min-w-[205px] px-4 py-2.5 font-semibold">Partnership Model</th><th className="w-[150px] px-4 py-2.5 font-semibold">Status</th><th className="w-36 px-4 py-2.5 font-semibold">Submitted At</th><th className="w-28 px-4 py-2.5 text-right font-semibold">Actions</th></tr></thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {loading && rows.length === 0 ? <tr><td colSpan={6} className="px-4 py-12 text-center font-medium text-gray-400"><LoaderCircle className="mx-auto mb-2 h-5 w-5 animate-spin" />Loading applications...</td></tr> : pageRows.length === 0 ? <tr><td colSpan={6} className="px-4 py-12 text-center font-medium text-gray-400">No applications found matching the current filters.</td></tr> : pageRows.map((row, index) => {
              const submitted = row.createdAt ? new Date(row.createdAt) : null;
              const status = row.status || 'Pending review';
              const isUpdating = updatingIds.includes(row.id);
              const isUnread = !row.isRead;
              return <tr key={row.id || index} className={`align-middle transition-colors ${isUnread ? 'bg-green-50/50 hover:bg-green-50/80 font-medium' : 'hover:bg-gray-50/80'}`}>
                <td className="min-w-[215px] px-4 py-2.5 align-middle"><div className="flex min-w-0 items-center gap-2"><div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-200 text-xs font-bold text-gray-700">{row.fullName?.charAt(0)?.toUpperCase() || 'A'}</div><div className="min-w-0"><div className="flex items-center gap-1.5"><span className={`truncate text-xs leading-tight ${isUnread ? 'font-extrabold text-gray-950' : 'font-bold text-gray-900'}`}>{display(row.fullName)}</span>{isUnread && <span className="shrink-0 rounded border border-emerald-200 bg-emerald-100 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#2b7e32]">New</span>}</div><a href={`mailto:${row.email}`} className="mt-0.5 block max-w-[210px] truncate font-mono text-[11px] leading-normal text-gray-500 hover:text-[#2b7e32]">{display(row.email)}</a></div></div><a href={`tel:${row.phone || ''}`} className="ml-9 mt-0.5 inline-flex items-center gap-1 text-[10px] text-gray-500 hover:text-[#2b7e32]"><Phone className="h-3 w-3" />{display(row.phone)}</a></td>
                <td className="px-4 py-2.5 align-middle"><div className="font-bold text-gray-900">{row.applicantType === 'company' ? 'Company' : 'Individual'}</div><div className="max-w-[170px] truncate text-[11px] text-gray-500" title={row.companyName || row.country}>{row.companyName || display(row.country)}</div></td>
                <td className="px-4 py-2.5 align-middle"><div className="max-w-[205px] whitespace-normal font-bold leading-tight text-gray-900">{display(row.partnerModel)}</div><div className="mt-0.5 text-[11px] leading-normal text-gray-500">{display(row.country)}</div></td>
                <td className="whitespace-nowrap px-4 py-2.5 align-middle"><div className={`relative inline-flex items-center rounded-full border shadow-sm ${getStatusStyle(status)} ${isUpdating ? 'opacity-60' : ''}`}><select aria-label={`Status for ${row.fullName}`} value={status} disabled={isUpdating} onChange={(event) => changeStatus(row, event.target.value)} className="cursor-pointer appearance-none bg-transparent py-1 pl-2.5 pr-7 text-[11px] font-bold outline-none"><option value={status}>{status}</option>{STATUS_OPTIONS.filter((option) => option !== status).map((option) => <option key={option} value={option} className="bg-white font-semibold text-gray-800">{option}</option>)}</select><span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">{isUpdating ? <LoaderCircle className="h-3 w-3 animate-spin" /> : <ChevronDown className="h-3 w-3" />}</span></div>
                  <div role="status" className="mt-1 text-[11px] font-medium empty:hidden">
                    {isUpdating || row.statusEmail === 'sending' ? <span className="text-slate-600">Sending email…</span>
                      : row.statusEmail === 'sent' ? <span className="text-emerald-700">Email sent</span>
                      : row.statusEmail === 'failed' ? <button type="button" className="font-semibold text-red-700 underline underline-offset-2"
                        onClick={() => changeStatus(row, status, true)} aria-label={`Retry email for ${row.fullName}`}>Retry email</button> : null}
                  </div>
                </td>
                <td className="whitespace-nowrap px-4 py-2.5 align-middle text-[11px] text-gray-500"><div className="font-semibold leading-tight text-gray-700">{submitted ? submitted.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}</div><div className="text-[10px] leading-tight text-gray-400">{submitted ? submitted.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : ''}</div></td>
                <td className="whitespace-nowrap px-4 py-2.5 text-right align-middle"><button type="button" onClick={() => openApplication(row)} className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#34953C] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#2b7e32]"><Eye className="h-3 w-3" />View Details</button></td>
              </tr>;
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between"><p className="text-xs text-gray-500">Page {page} of {totalPages}</p><div className="flex items-center gap-2"><button type="button" disabled={page <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))} className="cursor-pointer rounded border border-gray-300 bg-white px-3 py-1.5 text-xs transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40">Previous</button><span className="rounded bg-gray-100 px-3 py-1.5 text-xs font-bold text-gray-800">{page}</span><button type="button" disabled={page >= totalPages} onClick={() => setPage((current) => Math.min(totalPages, current + 1))} className="cursor-pointer rounded border border-gray-300 bg-white px-3 py-1.5 text-xs transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40">Next</button></div></div>

      {active && <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-5" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActive(null); }}>
        <section role="dialog" aria-modal="true" aria-labelledby="partner-detail-title" className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl">
          <header className="sticky top-0 z-10 flex items-start justify-between border-b border-slate-100 bg-white px-5 py-4 sm:px-7"><div><p className="text-xs font-semibold uppercase tracking-wide text-[#2E8234]">Partner application</p><h2 id="partner-detail-title" className="mt-1 text-xl font-bold text-slate-900">{active.fullName}</h2></div><button type="button" onClick={() => setActive(null)} aria-label="Close application details" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X className="h-5 w-5" /></button></header>
          <div className="space-y-6 p-5 sm:p-7">
            <div><h3 className="mb-3 text-sm font-bold text-slate-900">Applicant profile</h3><dl className="grid gap-3 sm:grid-cols-2"><Detail label="Applicant type" value={active.applicantType} /><Detail label="Full legal name" value={active.fullName} /><Detail label="Email" value={active.email} /><Detail label="Phone" value={active.phone} /><Detail label="Residence / registration country" value={active.country} /><Detail label="City" value={active.companyProfile?.city || active.individualProfile?.city} /><Detail label="Partnership category" value={active.categoryId} /><Detail label="Partnership model" value={active.partnerModel} /><Detail label="Company" value={active.companyName} /><Detail label="Role" value={active.jobTitle} /><Detail label="Website" value={active.website || active.individualProfile?.professionalProfile} /><Detail label="Occupation" value={active.individualProfile?.occupation} /><Detail label="Professional experience" value={active.individualProfile?.professionalExperience} /><Detail label="Preferred market" value={active.individualProfile?.preferredBusinessMarket} /><Detail label="Submitted" value={active.createdAt ? new Date(active.createdAt).toLocaleString() : ''} /></dl></div>
            {active.applicantType === 'company' && <div><h3 className="mb-3 text-sm font-bold text-slate-900">Company details</h3><dl className="grid gap-3 sm:grid-cols-2"><Detail label="Registration number" value={active.companyProfile?.registrationNumber} /><Detail label="Business address" value={active.companyProfile?.businessAddress} /><Detail label="Business type" value={active.companyProfile?.businessType} /><Detail label="Industry" value={active.companyProfile?.industry} /><Detail label="Company size" value={active.companyProfile?.companySize} /><Detail label="Representative designation" value={active.companyProfile?.representativeDesignation} /></dl></div>}
            {active.categoryData && Object.keys(active.categoryData).length > 0 && <div><h3 className="mb-3 text-sm font-bold text-slate-900">Partnership details</h3><dl className="grid gap-3 sm:grid-cols-2">{Object.entries(active.categoryData).map(([key, value]) => <Detail key={key} label={key.replace(/([A-Z])/g, ' $1')} value={value} />)}</dl></div>}
            <div><h3 className="mb-3 text-sm font-bold text-slate-900">Payout information</h3><dl className="grid gap-3 sm:grid-cols-2"><Detail label="Bank" value={active.bankDetails?.bankName} /><Detail label="Account holder" value={active.bankDetails?.accountHolder} /><Detail label="Account number" value={active.bankDetails?.accountNumber} /><Detail label="IBAN" value={active.bankDetails?.iban} /><Detail label="SWIFT / BIC" value={active.bankDetails?.swift} /><Detail label="Bank country" value={active.bankDetails?.bankCountry} /><Detail label="Payout currency" value={active.bankDetails?.currency} /></dl></div>
            <div><h3 className="mb-3 text-sm font-bold text-slate-900">Agreement acknowledgements</h3><dl className="grid gap-3 sm:grid-cols-2"><Detail label="Policies accepted" value={active.acknowledgements?.acceptsTerms ? 'Yes' : 'No'} /><Detail label="Authority confirmed" value={active.acknowledgements?.confirmsAuthority ? 'Yes' : 'No'} /><Detail label="Privacy acknowledged" value={active.acknowledgements?.acceptsPrivacy ? 'Yes' : 'No'} /><SignatureDetail signature={active.electronicSignature} /><Detail label="Signed at" value={active.electronicSignature?.signedAt ? new Date(active.electronicSignature.signedAt).toLocaleString() : ''} /><Detail label="Review status" value={active.status} /></dl></div>
            <div><h3 className="mb-3 text-sm font-bold text-slate-900">Partner account</h3><dl className="grid gap-3 sm:grid-cols-2"><Detail label="Account reference" value={active.accountSummary?.accountReference || active.accountProvisioning?.accountReference || 'Not provisioned'} /><Detail label="Account role" value={active.accountSummary?.role || '—'} /><Detail label="Account status" value={active.accountSummary?.status || (active.accountProvisioning?.ok === false ? 'Provisioning needs retry' : '—')} /><Detail label="Activation email" value={active.accountSummary ? (active.accountSummary.emailVerified ? 'Email verified' : 'Pending activation') : (active.accountProvisioning?.invitationSent ? 'Sent' : 'Not sent')} /><Detail label="Last login" value={active.accountSummary?.lastLoginAt ? new Date(active.accountSummary.lastLoginAt).toLocaleString() : 'Not yet'} /></dl></div>
            <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800"><BadgeCheck className="mt-0.5 h-4 w-4 shrink-0" />Payout details are sensitive. Share them only with staff who need them to administer approved partner payments.</div>
          </div>
        </section>
      </div>}
    </div>
  );
}
