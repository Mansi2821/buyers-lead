"use client";

import { useState } from "react";

export default function PropertyForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    propertyType: "",
    bhk: "",
    purpose: "",
    budgetMin: "",
    budgetMax: "",
    timeline: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const cities = ["Chandigarh", "Delhi", "Mumbai", "Bangalore", "Pune"];
  const propertyTypes = ["Apartment", "Villa", "Independent House", "Studio"];
  const purposes = ["Buy", "Rent"];
  const timelines = ["0-3m", "3-6m", "6-12m", "Flexible"];

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const validateForm = () => {
    const { fullName, email, phone, city, propertyType, bhk, purpose, budgetMin, budgetMax, timeline } = formData;
    if (!fullName || !email || !phone || !city || !propertyType || !bhk || !purpose || !budgetMin || !budgetMax || !timeline) return "All fields are required";
    if (!/^\d{10}$/.test(phone)) return "Phone must be 10 digits";
    if (!/^\S+@\S+\.\S+$/.test(email)) return "Invalid email format";
    if (isNaN(bhk) || bhk <= 0) return "BHK must be a positive number";
    if (isNaN(budgetMin) || isNaN(budgetMax) || budgetMin <= 0 || budgetMax <= 0) return "Budget must be positive numbers";
    if (Number(budgetMin) > Number(budgetMax)) return "Min budget cannot exceed max budget";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    const error = validateForm();
    if (error) return setStatus(`Error: ${error}`);

    setLoading(true);
    try {
      const res = await fetch("/api/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          bhk: Number(formData.bhk),
          budgetMin: Number(formData.budgetMin),
          budgetMax: Number(formData.budgetMax),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Submission failed");

      setShowModal(true);
      setFormData({ fullName:"", email:"", phone:"", city:"", propertyType:"", bhk:"", purpose:"", budgetMin:"", budgetMax:"", timeline:"" });
    } catch (err) {
      setStatus(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 shadow-lg rounded-xl animate-fadeIn relative">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-700">Submit Your Property Preferences</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-pink-400" required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-pink-400" required />
        <input type="text" name="phone" placeholder="Phone (10 digits)" value={formData.phone} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-pink-400" required />
        <select name="city" value={formData.city} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-pink-400" required>
          <option value="">Select City</option>
          {cities.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select name="propertyType" value={formData.propertyType} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-pink-400" required>
          <option value="">Select Property Type</option>
          {propertyTypes.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <input type="number" name="bhk" placeholder="BHK" value={formData.bhk} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-pink-400" required />
        <select name="purpose" value={formData.purpose} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-pink-400" required>
          <option value="">Select Purpose</option>
          {purposes.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        <input type="number" name="budgetMin" placeholder="Min Budget" value={formData.budgetMin} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-pink-400" required />
        <input type="number" name="budgetMax" placeholder="Max Budget" value={formData.budgetMax} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-pink-400" required />
        <select name="timeline" value={formData.timeline} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-pink-400" required>
          <option value="">Select Timeline</option>
          {timelines.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <button type="submit" disabled={loading} className="w-full bg-pink-500 text-white p-3 rounded-lg">{loading ? "Submitting..." : "Submit"}</button>
      </form>

      {status && <p className="mt-4 text-red-600">{status}</p>}

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-8 rounded-xl shadow-lg text-center animate-scaleUp">
            <h3 className="text-2xl font-bold text-green-600 mb-4">🎉 Submission Successful!</h3>
            <p className="mb-6">We will contact you soon.</p>
            <button onClick={() => setShowModal(false)} className="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
