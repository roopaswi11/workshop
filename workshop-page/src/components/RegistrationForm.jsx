import { useState } from "react";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone
    ) {
      alert("Please fill all fields");
      return;
    }

    console.log("Submitting:", formData);

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/enquiry",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      console.log("Status:", response.status);

      const data = await response.json();

      console.log("Response Data:", data);

      alert(data.message);
    } catch (error) {
      console.error("Fetch Error:", error);
      alert("Server Error");
    }

    setLoading(false);
  };

  return (
    <section className="py-16 px-6">
      <div className="max-w-lg mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">
          Register Now
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 bg-white p-8 rounded-xl shadow-md"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="w-full border p-3 rounded-lg"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="w-full border p-3 rounded-lg"
            onChange={handleChange}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            className="w-full border p-3 rounded-lg"
            onChange={handleChange}
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg"
          >
            {loading ? "Submitting..." : "Register Now"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default RegistrationForm;