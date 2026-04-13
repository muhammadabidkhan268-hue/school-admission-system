import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  School, MapPin, User, Mail, Phone, DollarSign,
  Users, BookOpen, CheckSquare, Save, RotateCcw,
} from 'lucide-react';
import { useSchools } from '../context/SchoolContext';
import { useToast } from '../components/Toast';
import { CITIES, SCHOOL_TYPES, ALL_FACILITIES } from '../data/schoolsData';
import StarRating from '../components/StarRating';
import { isValidEmail, isValidPhone } from '../utils/helpers';

// ─── Add School Page ──────────────────────────────────────────────────────────
const EMPTY = {
  district: 'Mianwali',
  cityId: '',
  type: '',
  name: '',
  email: '',
  principalName: '',
  principalContact: '',
  monthlyFee: '',
  teachers: '',
  students: '',
  rating: 3,
  description: '',
  facilities: [],
};

const AddSchool = () => {
  const { addSchool } = useSchools();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const set = (k) => (e) => {
    const val = e.target ? e.target.value : e;
    setForm((p) => ({ ...p, [k]: val }));
    setErrors((p) => ({ ...p, [k]: '' }));
  };

  const toggleFacility = (f) => {
    setForm((p) => ({
      ...p,
      facilities: p.facilities.includes(f)
        ? p.facilities.filter((x) => x !== f)
        : [...p.facilities, f],
    }));
  };

  const validate = () => {
    const e = {};
    if (!form.cityId)                          e.cityId          = 'Select a city.';
    if (!form.type)                            e.type            = 'Select school type.';
    if (!form.name.trim())                     e.name            = 'School name is required.';
    if (!form.email)                           e.email           = 'Email is required.';
    else if (!isValidEmail(form.email))        e.email           = 'Enter a valid email.';
    if (!form.principalName.trim())            e.principalName   = 'Principal name is required.';
    if (!form.principalContact)                e.principalContact= 'Contact is required.';
    else if (!isValidPhone(form.principalContact)) e.principalContact = 'Enter a valid Pakistan phone number.';
    if (!form.monthlyFee || isNaN(form.monthlyFee) || Number(form.monthlyFee) < 0)
                                               e.monthlyFee      = 'Enter a valid fee (≥0).';
    if (!form.teachers || isNaN(form.teachers) || Number(form.teachers) < 1)
                                               e.teachers        = 'Enter number of teachers (≥1).';
    if (!form.students || isNaN(form.students) || Number(form.students) < 1)
                                               e.students        = 'Enter number of students (≥1).';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      toast.error('Please fix the errors below.');
      return;
    }
    setSubmitting(true);
    try {
      const newSchool = await addSchool(form);
      toast.success(`"${newSchool.name}" has been added successfully!`);
      navigate(`/school/${newSchool.id}`);
    } catch (error) {
      toast.error(error.message || 'Unable to save school right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(EMPTY);
    setErrors({});
  };

  return (
    <div className="page-enter" style={{ background: 'var(--slate-50)', minHeight: '100vh' }}>

      {/* ── Page header ─────────────────────────────────────────────────────── */}
      <div style={{ background: '#fff', borderBottom: '1px solid var(--slate-100)', padding: '28px 24px' }}>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 6 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--blue-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <School size={22} color="#fff" />
            </div>
            <div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 400, color: 'var(--slate-900)', margin: 0 }}>
                Add New School
              </h1>
              <p style={{ fontSize: 14, color: 'var(--slate-500)', margin: 0 }}>
                Fill in the details to register a school in the Mianwali EduHub system.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Form ─────────────────────────────────────────────────────────────── */}
      <div style={{ maxWidth: 860, margin: '32px auto', padding: '0 24px 72px' }}>
        <form onSubmit={handleSubmit} noValidate>

          {/* ── Section: Location ─────────────────────────────────────────── */}
          <FormSection title="Location" icon={<MapPin size={17} />}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
              <Field label="District" required>
                <input
                  type="text"
                  value="Mianwali"
                  readOnly
                  className="input-field"
                  style={{ background: 'var(--slate-50)', color: 'var(--slate-500)', cursor: 'not-allowed' }}
                />
              </Field>
              <Field label="City" required error={errors.cityId}>
                <select value={form.cityId} onChange={set('cityId')} className={`input-field ${errors.cityId ? 'error' : ''}`}>
                  <option value="">— Select City —</option>
                  {CITIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </Field>
            </div>
          </FormSection>

          {/* ── Section: Basic Info ───────────────────────────────────────── */}
          <FormSection title="Basic Information" icon={<School size={17} />}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
              <Field label="School Type" required error={errors.type}>
                <select value={form.type} onChange={set('type')} className={`input-field ${errors.type ? 'error' : ''}`}>
                  <option value="">— Select Type —</option>
                  {SCHOOL_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </Field>
              <Field label="Monthly Fee (PKR)" required error={errors.monthlyFee}>
                <div style={{ position: 'relative' }}>
                  <DollarSign size={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-400)' }} />
                  <input
                    type="number"
                    placeholder="e.g. 2500"
                    value={form.monthlyFee}
                    onChange={set('monthlyFee')}
                    min="0"
                    className={`input-field ${errors.monthlyFee ? 'error' : ''}`}
                    style={{ paddingLeft: 30 }}
                  />
                </div>
              </Field>
            </div>
            <Field label="School Name" required error={errors.name} style={{ marginTop: 18 }}>
              <input
                type="text"
                placeholder="e.g. Government Boys High School Gamrashani"
                value={form.name}
                onChange={set('name')}
                className={`input-field ${errors.name ? 'error' : ''}`}
              />
            </Field>
            <Field label="Short Description" style={{ marginTop: 18 }}>
              <textarea
                placeholder="Brief description of the school…"
                value={form.description}
                onChange={set('description')}
                className="input-field"
                rows={3}
                style={{ resize: 'vertical' }}
              />
            </Field>
          </FormSection>

          {/* ── Section: Contact ──────────────────────────────────────────── */}
          <FormSection title="Contact Details" icon={<User size={17} />}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
              <Field label="Principal Name" required error={errors.principalName}>
                <div style={{ position: 'relative' }}>
                  <User size={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-400)' }} />
                  <input
                    type="text"
                    placeholder="Mr. / Mrs. Full Name"
                    value={form.principalName}
                    onChange={set('principalName')}
                    className={`input-field ${errors.principalName ? 'error' : ''}`}
                    style={{ paddingLeft: 30 }}
                  />
                </div>
              </Field>
              <Field label="Principal Contact" required error={errors.principalContact}>
                <div style={{ position: 'relative' }}>
                  <Phone size={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-400)' }} />
                  <input
                    type="tel"
                    placeholder="03XX-XXXXXXX"
                    value={form.principalContact}
                    onChange={set('principalContact')}
                    className={`input-field ${errors.principalContact ? 'error' : ''}`}
                    style={{ paddingLeft: 30 }}
                  />
                </div>
              </Field>
              <Field label="School Email" required error={errors.email} style={{ gridColumn: '1 / -1' }}>
                <div style={{ position: 'relative' }}>
                  <Mail size={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-400)' }} />
                  <input
                    type="email"
                    placeholder="school@edu.pk"
                    value={form.email}
                    onChange={set('email')}
                    className={`input-field ${errors.email ? 'error' : ''}`}
                    style={{ paddingLeft: 30 }}
                  />
                </div>
              </Field>
            </div>
          </FormSection>

          {/* ── Section: Stats ────────────────────────────────────────────── */}
          <FormSection title="School Statistics" icon={<Users size={17} />}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
              <Field label="Number of Teachers" required error={errors.teachers}>
                <input
                  type="number"
                  placeholder="e.g. 30"
                  value={form.teachers}
                  onChange={set('teachers')}
                  min="1"
                  className={`input-field ${errors.teachers ? 'error' : ''}`}
                />
              </Field>
              <Field label="Student Strength" required error={errors.students}>
                <input
                  type="number"
                  placeholder="e.g. 600"
                  value={form.students}
                  onChange={set('students')}
                  min="1"
                  className={`input-field ${errors.students ? 'error' : ''}`}
                />
              </Field>
            </div>

            {/* Rating */}
            <div style={{ marginTop: 18 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--slate-700)', marginBottom: 8 }}>
                Rating <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <StarRating
                  rating={form.rating}
                  size={28}
                  interactive
                  onChange={(v) => setForm((p) => ({ ...p, rating: v }))}
                />
                <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--slate-600)' }}>
                  {form.rating} / 5
                </span>
              </div>
            </div>
          </FormSection>

          {/* ── Section: Facilities ───────────────────────────────────────── */}
          <FormSection title="Facilities" icon={<CheckSquare size={17} />}>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {ALL_FACILITIES.map((f) => {
                const checked = form.facilities.includes(f);
                return (
                  <label
                    key={f}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      padding: '9px 18px',
                      borderRadius: 99,
                      border: `1.5px solid ${checked ? 'var(--blue-600)' : 'var(--slate-200)'}`,
                      background: checked ? 'var(--blue-50)' : '#fff',
                      color: checked ? 'var(--blue-700)' : 'var(--slate-600)',
                      cursor: 'pointer',
                      fontSize: 14, fontWeight: 500,
                      transition: 'all 0.18s',
                      userSelect: 'none',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleFacility(f)}
                      style={{ display: 'none' }}
                    />
                    {checked && <BookOpen size={13} />}
                    {f}
                  </label>
                );
              })}
            </div>
            <p style={{ fontSize: 12, color: 'var(--slate-400)', margin: '10px 0 0' }}>
              Select all available facilities at this school.
            </p>
          </FormSection>

          {/* ── Action buttons ─────────────────────────────────────────────── */}
          <div style={{ display: 'flex', gap: 14, justifyContent: 'flex-end', padding: '24px 0 0' }}>
            <button
              type="button"
              onClick={handleReset}
              className="btn-outline"
              style={{ gap: 7 }}
            >
              <RotateCcw size={15} /> Reset
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={submitting}
              style={{ minWidth: 160, justifyContent: 'center', opacity: submitting ? 0.75 : 1 }}
            >
              {submitting ? (
                <><span className="spinner" style={{ width: 17, height: 17, borderWidth: 2 }} /> Saving…</>
              ) : (
                <><Save size={16} /> Save School</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ─── Sub-components ───────────────────────────────────────────────────────────
const FormSection = ({ title, icon, children }) => (
  <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--slate-100)', padding: '24px 28px', marginBottom: 20 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 20, paddingBottom: 14, borderBottom: '1px solid var(--slate-100)' }}>
      <div style={{ color: 'var(--blue-600)' }}>{icon}</div>
      <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--slate-800)', margin: 0 }}>{title}</h2>
    </div>
    {children}
  </div>
);

const Field = ({ label, required, error, children, style }) => (
  <div style={style}>
    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--slate-700)', marginBottom: 6 }}>
      {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
    </label>
    {children}
    {error && <p style={{ fontSize: 12, color: '#ef4444', margin: '5px 0 0' }}>{error}</p>}
  </div>
);

export default AddSchool;
