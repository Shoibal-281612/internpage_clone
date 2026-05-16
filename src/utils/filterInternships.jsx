export function filterInternships(internships, filters) {
  const { profile, location, workFromHome, partTime, stipendMin, duration } =
    filters;

  return internships.filter((internship) => {
    // Profile
    if (
      profile &&
      !internship.profile_name?.toLowerCase().includes(profile.toLowerCase())
    ) {
      return false;
    }
    // Location
    if (location) {
      const locLower = location.toLowerCase();
      const hasLocation = internship.location_names?.some((loc) =>
        loc.toLowerCase().includes(locLower),
      );
      if (!hasLocation) return false;
    }
    // Work from home
    if (workFromHome && !internship.work_from_home) return false;
    // Part-time
    if (partTime && !internship.part_time) return false;
    // Duration
    if (duration && internship.duration !== duration) return false;
    // Minimum stipend
    const stipendValue = internship.stipend?.salaryValue1 || 0;
    if (stipendMin && stipendValue < Number(stipendMin)) return false;

    return true;
  });
}
