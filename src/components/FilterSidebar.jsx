import { useState } from "react";

export default function FilterSidebar({
  filters,
  setFilters,
  uniqueDurations,
}) {
  const [stipendValue, setStipendValue] = useState(filters.stipendMin || 2000);

  const handleStipendChange = (e) => {
    const val = Number(e.target.value);
    setStipendValue(val);
    setFilters((prev) => ({ ...prev, stipendMin: val }));
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setFilters((prev) => ({ ...prev, [name]: checked }));
  };

  const handleDateChange = (e) => {
    setFilters((prev) => ({ ...prev, startDateAfter: e.target.value }));
  };

  const handleMaxDurationChange = (e) => {
    setFilters((prev) => ({ ...prev, maxDurationMonths: e.target.value }));
  };

  const clearFilters = () => {
    setFilters({
      profile: "",
      location: "",
      workFromHome: false,
      partTime: false,
      stipendMin: 2000,
      duration: "",
      startDateAfter: "",
      maxDurationMonths: "",
      withJobOffer: false,
      fastResponse: false,
      earlyApplicant: false,
      forWomen: false,
    });
    setStipendValue(2000);
  };

  return (
    <aside className="w-full md:w-80 bg-white p-5 rounded-xl shadow-sm h-fit sticky top-20 border border-gray-200">
      {/* Filter sticker with icon */}
      <div className="flex items-center gap-2 mb-5 pb-2 border-b border-gray-200">
        <span className="bg-blue-100 text-blue-700 text-sm font-semibold px-3 py-1 rounded-full flex items-center gap-1">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
            />
          </svg>
          Filters
        </span>
        <span className="text-xs text-gray-400"> refine your search</span>
      </div>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Profile
          </label>
          <input
            type="text"
            name="profile"
            value={filters.profile}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, profile: e.target.value }))
            }
            placeholder="e.g. Marketing"
            className="mt-1 w-full p-2 border rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Location
          </label>
          <input
            type="text"
            name="location"
            value={filters.location}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, location: e.target.value }))
            }
            placeholder="e.g. Delhi"
            className="mt-1 w-full p-2 border rounded-md"
          />
        </div>

        <div className="flex gap-4 flex-wrap">
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              name="workFromHome"
              checked={filters.workFromHome}
              onChange={handleCheckboxChange}
            />
            Work from home
          </label>
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              name="partTime"
              checked={filters.partTime}
              onChange={handleCheckboxChange}
            />
            Part-time
          </label>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Desired minimum monthly stipend (₹): ₹{stipendValue.toLocaleString()}
          </label>
          <input
            type="range"
            min="2000"
            max="10000"
            step="2000"
            value={stipendValue}
            onChange={handleStipendChange}
            className="w-full mt-2"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>₹2k</span>
            <span>₹10k</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Starting from (or after)
          </label>
          <input
            type="date"
            name="startDateAfter"
            value={filters.startDateAfter || ""}
            onChange={handleDateChange}
            className="mt-1 w-full p-2 border rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Max Duration (Months)
          </label>
          <select
            name="maxDurationMonths"
            value={filters.maxDurationMonths || ""}
            onChange={handleMaxDurationChange}
            className="mt-1 w-full p-2 border rounded-md bg-white"
          >
            <option value="">Any</option>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((month) => (
              <option key={month} value={month}>
                {month} month{month > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2 pt-2 border-t border-gray-100">
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              name="withJobOffer"
              checked={filters.withJobOffer}
              onChange={handleCheckboxChange}
            />
            Internships with job offer
          </label>
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              name="fastResponse"
              checked={filters.fastResponse}
              onChange={handleCheckboxChange}
            />
            Fast Response
          </label>
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              name="earlyApplicant"
              checked={filters.earlyApplicant}
              onChange={handleCheckboxChange}
            />
            Early Applicant
          </label>
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              name="forWomen"
              checked={filters.forWomen}
              onChange={handleCheckboxChange}
            />
            Internships for women
          </label>
        </div>

        <button
          onClick={clearFilters}
          className="w-full bg-gray-200 text-gray-800 py-2 rounded-md hover:bg-gray-300 transition mt-2"
        >
          Clear all filters
        </button>
      </div>
    </aside>
  );
}
