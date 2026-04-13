import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, BookOpen, LayoutGrid, List, X, Save, RotateCcw } from 'lucide-react';
import { useSchools } from '../context/SchoolContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import SchoolCard from '../components/SchoolCard';
import SearchBar from '../components/SearchBar';
import StarRating from '../components/StarRating';
import { CITIES, SCHOOL_TYPES, ALL_FACILITIES } from '../data/schoolsData';
import { filterSchools, sortSchools, isValidEmail, isValidPhone, formatCurrency } from '../utils/helpers';

// ─── Schools Listing Page ─────────────────────────────────────────────────────
const SchoolsListing = () => {
  const { schools, editSchool, deleteSchool } = useSchools();
  const { isAdmin } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [filters, setFilters] = useState({ search: '', cityId: '', type: '', rating: '' });
  const [sortBy, setSortBy] = useState('name');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  // Edit modal state
  const [editTarget, setEditTarget] = useState(null); // school being edited
  const [editForm, setEditForm] = useState({});
  const [editErrors, setEditErrors] = useState({});
  const [editSaving, setEditSaving] = useState(false);

  // Delete confirm state
  const [deleteTarget, setDeleteTarget] = useState(null);

  // ── Computed list ──
  const displayed = useMemo(() => {
    const filtered = filterSchools(schools, filters);
    return sortSchools(filtered, sortBy);
  }, [schools, filters, sortBy]);

  // ── Edit handlers ──
  const openEdit = (school) => {
    setEditTarget(school);
    setEditForm({ ...school });
    setEditErrors({});
  };

  const closeEdit = () => { setEditTarget(null); setEditForm({}); setEditErrors({}); };

  const setEF = (k) => (e) => {
    const val = e.target ? e.target.value : e;
    setEditForm((p) => ({ ...p, [k]: val }));
    setEditErrors((p) => ({ ...p, [k]: '' }));
  };

  const toggleFacility = (f) => {
    setEditForm((p) => ({
      ...p,
      facilities: p.facilities?.includes(f)
        ? p.facilities.filter((x) => x !== f)
        : [...(p.facilities || []), f],
    }));
  };

  const validateEdit = () => {
    const e = {};
    if (!editForm.name?.trim())                          e.name            = 'Required.';
    if (!editForm.email)                                 e.email           = 'Required.';
    else if (!isValidEmail(editForm.email))              e.email           = 'Invalid email.';
    if (!editForm.principalName?.trim())                 e.principalName   = 'Required.';
    if (!editForm.principalContact)                      e.principalContact= 'Required.';
    else if (!isValidPhone(editForm.principalContact))   e.principalContact= 'Invalid phone.';
    if (!editForm.monthlyFee || isNaN(editForm.monthlyFee)) e.monthlyFee  = 'Invalid fee.';
    if (!editForm.teachers || isNaN(editForm.teachers))  e.teachers       = 'Invalid.';
    if (!editForm.students || isNaN(editForm.students))  e.students       = 'Invalid.';
    return e;
  };

  const handleEditSave = async () => {
    const errs = validateEdit();
    if (Object.keys(errs).length) { setEditErrors(errs); return; }
    setEditSaving(true);
    try {
      await editSchool(editTarget.id, editForm);
      closeEdit();
      toast.success(`"${editForm.name}" updated successfully.`);
    } catch (error) {
      toast.error(error.message || 'Unable to update school right now.');
    } finally {
      setEditSaving(false);
    }
  };

  // ── Delete handlers ──
  const confirmDelete = (school) => setDeleteTarget(school);
  const cancelDelete  = ()        => setDeleteTarget(null);
  const handleDelete  = async () => {
    try {
      await deleteSchool(deleteTarget.id);
      toast.success(`"${deleteTarget.name}" deleted.`);
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error.message || 'Unable to delete school right now.');
    }
  };

  return (
    <div className="page-enter" style={{ background: 'var(--slate-50)', minHeight: '100vh' }}>

      {/* ── Page header ─────────────────────────────────────────────────────── */}
      <div className="schools-header" style={{ background: '#fff', borderBottom: '1px solid var(--slate-100)', padding: '28px 24px' }}>
        <div className="schools-header-row" style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 400, color: 'var(--slate-900)', margin: '0 0 4px' }}>
              All Schools
            </h1>
            <p style={{ fontSize: 14, color: 'var(--slate-500)', margin: 0 }}>
              {schools.length} schools across Mianwali district
            </p>
          </div>
          <div className="schools-header-actions" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {/* View toggle */}
            <div style={{ display: 'flex', background: 'var(--slate-100)', borderRadius: 8, padding: 3 }}>
              {[['grid', <LayoutGrid size={15} />], ['list', <List size={15} />]].map(([mode, icon]) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  style={{
                    width: 32, height: 32, border: 'none', borderRadius: 6,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', transition: 'all 0.15s',
                    background: viewMode === mode ? '#fff' : 'transparent',
                    color: viewMode === mode ? 'var(--blue-600)' : 'var(--slate-500)',
                    boxShadow: viewMode === mode ? 'var(--shadow-sm)' : 'none',
                  }}
                >
                  {icon}
                </button>
              ))}
            </div>
            {isAdmin && (
              <button onClick={() => navigate('/add-school')} className="btn-primary" style={{ gap: 7 }}>
                <Plus size={16} /> Add School
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="schools-shell" style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 24px 72px' }}>
        {/* Sort + Search row */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
          <SearchBar filters={filters} onChange={setFilters} resultCount={displayed.length} />
        </div>

        {/* Sort bar */}
        <div className="schools-sortbar" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--slate-500)' }}>Sort by:</span>
          {[
            ['name',        'Name A–Z'],
            ['rating-desc', 'Top Rated'],
            ['fee-asc',     'Lowest Fee'],
            ['fee-desc',    'Highest Fee'],
            ['students',    'Most Students'],
          ].map(([val, label]) => (
            <button
              key={val}
              onClick={() => setSortBy(val)}
              style={{
                padding: '6px 14px', borderRadius: 99, border: '1.5px solid', fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s',
                borderColor: sortBy === val ? 'var(--blue-600)' : 'var(--slate-200)',
                background:  sortBy === val ? 'var(--blue-600)' : '#fff',
                color:       sortBy === val ? '#fff' : 'var(--slate-600)',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* School grid / list */}
        {displayed.length > 0 ? (
          <div
            className="card-stagger schools-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: viewMode === 'grid'
                ? 'repeat(auto-fill, minmax(300px, 1fr))'
                : '1fr',
              gap: 20,
            }}
          >
            {displayed.map((school) => (
              <SchoolCard
                key={school.id}
                school={school}
                showActions={isAdmin}
                onEdit={() => openEdit(school)}
                onDelete={() => confirmDelete(school)}
              />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '80px 24px', color: 'var(--slate-400)' }}>
            <BookOpen size={52} style={{ marginBottom: 16, opacity: 0.35 }} />
            <p style={{ fontSize: 17, marginBottom: 12 }}>No schools match your filters.</p>
            <button className="btn-outline" onClick={() => setFilters({ search: '', cityId: '', type: '', rating: '' })}>
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* ── Edit Modal ─────────────────────────────────────────────────────── */}
      {editTarget && (
        <Modal title={`Edit: ${editTarget.name}`} onClose={closeEdit} wide>
          <div className="edit-modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 16, maxHeight: '70vh', overflowY: 'auto', paddingRight: 4 }}>
            <EF label="School Name" error={editErrors.name}>
              <input type="text" value={editForm.name || ''} onChange={setEF('name')} className={`input-field ${editErrors.name ? 'error' : ''}`} />
            </EF>
            <div className="edit-modal-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <EF label="City" error={editErrors.cityId}>
                <select value={editForm.cityId || ''} onChange={setEF('cityId')} className="input-field">
                  {CITIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </EF>
              <EF label="Type">
                <select value={editForm.type || ''} onChange={setEF('type')} className="input-field">
                  {SCHOOL_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </EF>
              <EF label="Email" error={editErrors.email}>
                <input type="email" value={editForm.email || ''} onChange={setEF('email')} className={`input-field ${editErrors.email ? 'error' : ''}`} />
              </EF>
              <EF label="Principal Name" error={editErrors.principalName}>
                <input type="text" value={editForm.principalName || ''} onChange={setEF('principalName')} className={`input-field ${editErrors.principalName ? 'error' : ''}`} />
              </EF>
              <EF label="Contact" error={editErrors.principalContact}>
                <input type="tel" value={editForm.principalContact || ''} onChange={setEF('principalContact')} className={`input-field ${editErrors.principalContact ? 'error' : ''}`} />
              </EF>
              <EF label="Monthly Fee (PKR)" error={editErrors.monthlyFee}>
                <input type="number" min="0" value={editForm.monthlyFee || ''} onChange={setEF('monthlyFee')} className={`input-field ${editErrors.monthlyFee ? 'error' : ''}`} />
              </EF>
              <EF label="Teachers" error={editErrors.teachers}>
                <input type="number" min="1" value={editForm.teachers || ''} onChange={setEF('teachers')} className={`input-field ${editErrors.teachers ? 'error' : ''}`} />
              </EF>
              <EF label="Students" error={editErrors.students}>
                <input type="number" min="1" value={editForm.students || ''} onChange={setEF('students')} className={`input-field ${editErrors.students ? 'error' : ''}`} />
              </EF>
            </div>
            <EF label="Rating">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
                <StarRating rating={editForm.rating || 3} size={24} interactive onChange={(v) => setEditForm((p) => ({ ...p, rating: v }))} />
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--slate-600)' }}>{editForm.rating || 3}/5</span>
              </div>
            </EF>
            <EF label="Description">
              <textarea rows={2} value={editForm.description || ''} onChange={setEF('description')} className="input-field" style={{ resize: 'vertical' }} />
            </EF>
            <EF label="Facilities">
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
                {ALL_FACILITIES.map((f) => {
                  const checked = editForm.facilities?.includes(f);
                  return (
                    <label key={f} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 14px', borderRadius: 99, border: `1.5px solid ${checked ? 'var(--blue-600)' : 'var(--slate-200)'}`, background: checked ? 'var(--blue-50)' : '#fff', color: checked ? 'var(--blue-700)' : 'var(--slate-600)', cursor: 'pointer', fontSize: 13, fontWeight: 500, transition: 'all 0.15s', userSelect: 'none' }}>
                      <input type="checkbox" checked={!!checked} onChange={() => toggleFacility(f)} style={{ display: 'none' }} />
                      {f}
                    </label>
                  );
                })}
              </div>
            </EF>
          </div>
          <div className="modal-actions" style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 24, paddingTop: 18, borderTop: '1px solid var(--slate-100)' }}>
            <button onClick={closeEdit} className="btn-outline"><X size={15} /> Cancel</button>
            <button onClick={handleEditSave} className="btn-primary" disabled={editSaving} style={{ opacity: editSaving ? 0.75 : 1 }}>
              {editSaving ? <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Saving…</> : <><Save size={15} /> Save Changes</>}
            </button>
          </div>
        </Modal>
      )}

      {/* ── Delete Confirm Modal ──────────────────────────────────────────── */}
      {deleteTarget && (
        <Modal title="Delete School" onClose={cancelDelete}>
          <p style={{ fontSize: 15, color: 'var(--slate-600)', marginBottom: 24, lineHeight: 1.6 }}>
            Are you sure you want to delete <strong>"{deleteTarget.name}"</strong>?
            This action cannot be undone.
          </p>
          <div className="modal-actions" style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button onClick={cancelDelete} className="btn-outline">Cancel</button>
            <button
              onClick={handleDelete}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '11px 22px', background: '#dc2626', color: '#fff', border: 'none', borderRadius: 'var(--radius-md)', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}
            >
              Yes, Delete
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── Modal ────────────────────────────────────────────────────────────────────
const Modal = ({ title, onClose, children, wide }) => (
  <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.55)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, backdropFilter: 'blur(4px)' }}
    onClick={(e) => e.target === e.currentTarget && onClose()}
  >
    <div className="modal-card" style={{ background: '#fff', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', width: '100%', maxWidth: wide ? 700 : 460, padding: '28px 32px', animation: 'pageIn 0.25s cubic-bezier(0.22,1,0.36,1) both' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 400, color: 'var(--slate-900)', margin: 0 }}>{title}</h2>
        <button onClick={onClose} style={{ background: 'var(--slate-100)', border: 'none', borderRadius: 8, width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--slate-600)' }}>
          <X size={16} />
        </button>
      </div>
      {children}
    </div>
  </div>
);

const EF = ({ label, error, children }) => (
  <div>
    <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--slate-600)', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</label>
    {children}
    {error && <p style={{ fontSize: 11, color: '#ef4444', margin: '4px 0 0' }}>{error}</p>}
  </div>
);

export default SchoolsListing;
