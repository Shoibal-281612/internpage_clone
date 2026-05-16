import { useState, useMemo } from "react";
import { useInternships } from "./hooks/useInternships";
import { filterInternships } from "./utils/filterInternships";
import Navbar from "./components/Navbar";
import TrainingBanner from "./components/TrainingBanner";
import FilterSidebar from "./components/FilterSidebar";
import InternshipCard from "./components/InternshipCard";

function App() {
  const { internships, loading, error } = useInternships();
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [filters, setFilters] = useState({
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

  const uniqueDurations = useMemo(() => {
    const durations = internships.map((i) => i.duration).filter(Boolean);
    return [...new Set(durations)];
  }, [internships]);

  const filteredInternships = useMemo(() => {
    return filterInternships(internships, filters);
  }, [internships, filters]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex justify-center items-center h-64">
          <div className="text-xl text-gray-600">Loading internships...</div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="text-center text-red-600 mt-10">
          Failed to load internships: {error}
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 pt-4 pb-2">
        <div className="text-sm text-gray-500">Home / Internships</div>
      </div>
      <TrainingBanner />

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="md:hidden mb-4">
          <button
            onClick={() => setShowMobileFilters(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center gap-2 w-full justify-center"
          >
            <svg
              className="w-5 h-5"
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
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          <div className="hidden md:block">
            <FilterSidebar
              filters={filters}
              setFilters={setFilters}
              uniqueDurations={uniqueDurations}
            />
          </div>

          {showMobileFilters && (
            <div className="fixed inset-0 z-50 md:hidden">
              <div
                className="absolute inset-0 bg-black bg-opacity-50"
                onClick={() => setShowMobileFilters(false)}
              ></div>
              {/* Sidebar panel */}
              <div className="absolute right-0 top-0 h-full w-4/5 max-w-sm bg-white shadow-xl overflow-y-auto">
                <div className="p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Filters</h2>
                    <button
                      onClick={() => setShowMobileFilters(false)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                  <FilterSidebar
                    filters={filters}
                    setFilters={setFilters}
                    uniqueDurations={uniqueDurations}
                  />
                </div>
              </div>
            </div>
          )}

          <div className="flex-1">
            <div className="mb-4">
              <h1 className="text-2xl font-bold">
                Internships{" "}
                <span className="text-gray-500 text-lg">
                  ({filteredInternships.length})
                </span>
              </h1>
            </div>
            {filteredInternships.length === 0 ? (
              <div className="bg-white p-10 text-center text-gray-500 rounded-lg shadow">
                No internships match your filters. Try adjusting the criteria.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredInternships.map((internship) => (
                  <InternshipCard key={internship.id} internship={internship} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
