export default function TrainingBanner() {
  return (
    <div className="max-w-7xl mx-auto px-4 my-4">
      <div className="bg-linear-to-r from-purple-600 to-blue-600 rounded-lg text-white p-4 flex flex-col md:flex-row justify-between items-center shadow-lg">
        <div>
          <div className="font-bold text-lg">Get Internship and Job Preparation training FREE!</div>
          <div className="text-sm opacity-90">By enrolling in trainings at 55% + 10% OFF!</div>
          <div className="text-sm mt-1">
            Use coupon: <span className="font-mono bg-white text-purple-800 px-2 py-0.5 rounded">YEAR5510</span>
            <span className="ml-2">⏱️ Offer ends in 01d : 07h : 47m : 09s</span>
          </div>
          <div className="text-xs mt-1">Choose from Web Dev, Python, Data Science, Marketing & more</div>
          <div className="text-xs font-semibold">✓ Government Certified Trainings</div>
        </div>
        <button className="mt-2 md:mt-0 bg-yellow-500 text-gray-900 px-5 py-2 rounded-md font-bold hover:bg-yellow-400 transition">
          Enroll now
        </button>
      </div>
    </div>
  );
}