function LearningOutcomes() {
  const outcomes = [
    "Understand AI fundamentals",
    "Learn robotics basics",
    "Build mini robotics projects",
    "Develop coding skills",
    "Improve logical thinking and problem-solving",
  ];

  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">
          Learning Outcomes
        </h2>

        <ul className="space-y-4">
          {outcomes.map((item, index) => (
            <li
              key={index}
              className="bg-blue-50 p-4 rounded-lg shadow"
            >
              ✅ {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default LearningOutcomes;
