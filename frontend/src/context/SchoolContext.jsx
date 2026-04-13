import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../api/api';

const SchoolContext = createContext(null);

const normalizeSchool = (school) => ({
  ...school,
  id: school.id || school._id,
});

export const SchoolProvider = ({ children }) => {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSchools = async () => {
    try {
      const data = await api.get('/schools');
      setSchools(data.map(normalizeSchool));
    } catch (error) {
      console.error('Failed to fetch schools:', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchools();
  }, []);

  const getSchoolsByCity = (cityId) => schools.filter((school) => school.cityId === cityId);
  const getSchoolById = (id) => schools.find((school) => school.id === id) || null;

  const addSchool = async (schoolData) => {
    const createdSchool = await api.post('/schools', schoolData);
    const normalized = normalizeSchool(createdSchool);
    setSchools((prev) => [normalized, ...prev]);
    return normalized;
  };

  const editSchool = async (id, updates) => {
    const updatedSchool = await api.put(`/schools/${id}`, updates);
    const normalized = normalizeSchool(updatedSchool);
    setSchools((prev) => prev.map((school) => (school.id === id ? normalized : school)));
    return normalized;
  };

  const deleteSchool = async (id) => {
    await api.delete(`/schools/${id}`);
    setSchools((prev) => prev.filter((school) => school.id !== id));
  };

  const value = useMemo(
    () => ({
      schools,
      loading,
      refreshSchools: fetchSchools,
      getSchoolsByCity,
      getSchoolById,
      addSchool,
      editSchool,
      deleteSchool,
    }),
    [schools, loading]
  );

  return <SchoolContext.Provider value={value}>{children}</SchoolContext.Provider>;
};

export const useSchools = () => {
  const ctx = useContext(SchoolContext);
  if (!ctx) throw new Error('useSchools must be used within <SchoolProvider>');
  return ctx;
};

export default SchoolContext;
