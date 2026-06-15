function WorkshopDetails() {
  const details = [
    { title: "Age Group", value: "8–14 Years" },
    { title: "Duration", value: "4 Weeks" },
    { title: "Mode", value: "Online" },
    { title: "Fee", value: "₹2,999" },
    { title: "Start Date", value: "15 July 2026" },
  ];

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">
          Workshop Details
        </h2>

        <div className="grid md:grid-cols-5 gap-6">
          {details.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md text-center"
            >
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p>{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WorkshopDetails;