import School from "../models/School.js";

const normalizeSchoolPayload = (payload) => ({
  district: payload.district?.trim() || "Mianwali",
  cityId: payload.cityId?.trim(),
  type: payload.type,
  name: payload.name?.trim(),
  email: payload.email?.trim().toLowerCase(),
  principalName: payload.principalName?.trim(),
  principalContact: payload.principalContact?.trim(),
  monthlyFee: Number(payload.monthlyFee),
  teachers: Number(payload.teachers),
  students: Number(payload.students),
  rating: Number(payload.rating) || 3,
  description: payload.description?.trim() || "",
  facilities: Array.isArray(payload.facilities) ? payload.facilities : [],
  established: payload.established ? Number(payload.established) : new Date().getFullYear()
});

export const getSchools = async (_req, res) => {
  try {
    const schools = await School.find().sort({ createdAt: -1 });
    return res.json(schools);
  } catch (error) {
    return res.status(500).json({ message: "Unable to fetch schools." });
  }
};

export const getSchoolById = async (req, res) => {
  try {
    const school = await School.findById(req.params.id);

    if (!school) {
      return res.status(404).json({ message: "School not found." });
    }

    return res.json(school);
  } catch (error) {
    return res.status(500).json({ message: "Unable to fetch school details." });
  }
};

export const addSchool = async (req, res) => {
  try {
    const school = await School.create(normalizeSchoolPayload(req.body));
    return res.status(201).json(school);
  } catch (error) {
    return res.status(400).json({ message: "Unable to add school.", error: error.message });
  }
};

export const updateSchool = async (req, res) => {
  try {
    const school = await School.findByIdAndUpdate(
      req.params.id,
      normalizeSchoolPayload(req.body),
      { new: true, runValidators: true }
    );

    if (!school) {
      return res.status(404).json({ message: "School not found." });
    }

    return res.json(school);
  } catch (error) {
    return res.status(400).json({ message: "Unable to update school.", error: error.message });
  }
};

export const deleteSchool = async (req, res) => {
  try {
    const school = await School.findByIdAndDelete(req.params.id);

    if (!school) {
      return res.status(404).json({ message: "School not found." });
    }

    return res.json({ message: "School deleted successfully." });
  } catch (error) {
    return res.status(500).json({ message: "Unable to delete school." });
  }
};
