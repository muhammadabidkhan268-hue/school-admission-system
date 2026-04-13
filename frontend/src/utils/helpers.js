// ─── Utility Helpers ──────────────────────────────────────────────────────────

/**
 * Check if a user is currently authenticated (from localStorage)
 */
export const isAuthenticated = () => {
  try {
    const user = localStorage.getItem('sas_user');
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

/**
 * Format a number as Pakistani currency
 */
export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(amount);

/**
 * Truncate text to a given length
 */
export const truncate = (str, max = 100) =>
  str && str.length > max ? str.slice(0, max).trim() + '…' : str;

/**
 * Generate a unique ID for new schools
 */
export const generateId = () =>
  'school-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/**
 * Get star array for a given rating
 */
export const getStars = (rating, max = 5) =>
  Array.from({ length: max }, (_, i) => i < rating);

/**
 * Validate email format
 */
export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

/**
 * Validate Pakistani phone number
 */
export const isValidPhone = (phone) =>
  /^(0|\+92)[0-9]{9,10}$/.test(phone.replace(/[\s\-]/g, ''));

/**
 * Format phone number for display
 */
export const formatPhone = (phone) => phone;

/**
 * Sort schools by field
 */
export const sortSchools = (schools, sortBy) => {
  const s = [...schools];
  switch (sortBy) {
    case 'rating-desc': return s.sort((a, b) => b.rating - a.rating);
    case 'rating-asc':  return s.sort((a, b) => a.rating - b.rating);
    case 'fee-asc':     return s.sort((a, b) => a.monthlyFee - b.monthlyFee);
    case 'fee-desc':    return s.sort((a, b) => b.monthlyFee - a.monthlyFee);
    case 'students':    return s.sort((a, b) => b.students - a.students);
    case 'name':        return s.sort((a, b) => a.name.localeCompare(b.name));
    default:            return s;
  }
};

/**
 * Filter schools by search term, city, type, and rating
 */
export const filterSchools = (schools, { search = '', cityId = '', type = '', rating = 0 }) => {
  return schools.filter((school) => {
    const matchSearch = !search ||
      school.name.toLowerCase().includes(search.toLowerCase()) ||
      school.principalName.toLowerCase().includes(search.toLowerCase()) ||
      school.description.toLowerCase().includes(search.toLowerCase());

    const matchCity   = !cityId || school.cityId === cityId;
    const matchType   = !type   || school.type === type;
    const matchRating = !rating || school.rating >= Number(rating);

    return matchSearch && matchCity && matchType && matchRating;
  });
};
