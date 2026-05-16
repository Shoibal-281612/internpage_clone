export default function InternshipCard({ internship }) {
  const {
    id,
    profile_name,
    company_name,
    company_logo,
    location_names,
    duration,
    stipend,
    work_from_home,
    part_time,
    is_premium,
    application_status_message,
  } = internship;

  const stipendText = stipend?.salary || "Unpaid";
  const locations =
    location_names?.join(", ") || (work_from_home ? "Remote" : "Not specified");
  const activelyHiring =
    is_premium || application_status_message?.to_show === true;

  const getSkills = () => {
    const profile = profile_name?.toLowerCase() || "";
    if (profile.includes("seo") || profile.includes("marketing"))
      return ["Google Analytics", "SEO Tools", "Keyword Research"];
    if (profile.includes("data") || profile.includes("analytics"))
      return ["Python", "SQL", "Tableau"];
    if (profile.includes("android"))
      return ["Java", "Kotlin", "Android Studio"];
    if (profile.includes("administration"))
      return ["MS Office", "Communication", "Time Management"];
    return ["Communication", "Teamwork", "Problem Solving"];
  };
  const skills = getSkills();

  return (
    <div className="bg-white p-5 rounded-lg shadow-sm border hover:shadow-md transition">
      <div className="flex justify-between items-start">
        <div className="flex gap-3">
          {company_logo && (
            <img
              src={`https://internshala.com/${company_logo}`}
              alt={company_name}
              className="w-12 h-12 object-contain rounded"
              onError={(e) => (e.target.style.display = "none")}
            />
          )}
          <div>
            <h3 className="text-xl font-semibold text-blue-700">
              {profile_name}
            </h3>
            <p className="text-gray-600">{company_name}</p>
          </div>
        </div>
        {activelyHiring && (
          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-semibold">
            Actively hiring
          </span>
        )}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-gray-600">
        <div>📍 {locations}</div>
        <div>💰 {stipendText}</div>
        <div>⏱️ {duration}</div>
        <div>
          🏢 {work_from_home ? "Remote" : "Onsite"} {part_time && "· Part time"}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {skills.map((skill, idx) => (
          <span
            key={idx}
            className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-4">
        <a href="#" className="text-blue-600 text-sm hover:underline">
          View details →
        </a>
      </div>
    </div>
  );
}
