import School from "../models/School.js";
import { schoolsSeed } from "../data/schoolsSeed.js";

const seedSchools = async () => {
  const count = await School.countDocuments();

  if (count > 0) {
    return;
  }

  await School.insertMany(schoolsSeed);
  console.log("Default schools data inserted");
};

export default seedSchools;
