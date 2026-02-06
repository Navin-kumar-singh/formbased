// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//    <h1 className="text-3xl font-bold underline">
//       Hello world!
//     </h1>
//   )
// }

// export default App


import { useEffect, useState } from "react";
import "./App.css";

function App() {
  // FORM STATE
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    role: "",
    prevComName: "",
  });

  // DASHBOARD DATA STATE (ARRAY ONLY)
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  // ================== GET API ==================
  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/");
      const result = await res.json();

      console.log("API RESPONSE 👉", result);

      // ✅ HANDLE ALL RESPONSE TYPES SAFELY
      if (Array.isArray(result)) {
        setData(result);
      } else if (Array.isArray(result.data)) {
        setData(result.data);
      } else {
        setData([]);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ================== INPUT CHANGE ==================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ================== POST API ==================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/a", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          mobile: Number(formData.mobile),
        }),
      });

      if (res.ok) {
        alert("Data submitted successfully");
        setFormData({
          name: "",
          email: "",
          mobile: "",
          role: "",
          prevComName: "",
        });
        fetchData(); // refresh dashboard
      } else {
        alert("Failed to submit data");
      }
    } catch (error) {
      console.error("Submit error:", error);
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "auto", padding: "20px" }}>
      <h1>Employee Dashboard</h1>

      {/* ================= FORM ================= */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
        <input
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          name="mobile"
          placeholder="Mobile"
          value={formData.mobile}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          name="role"
          placeholder="Role"
          value={formData.role}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          name="prevComName"
          placeholder="Previous Company"
          value={formData.prevComName}
          onChange={handleChange}
          required
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>

      {/* ================= DASHBOARD ================= */}
      <h2>Submitted Data</h2>

      {loading ? (
        <p>Loading...</p>
      ) : Array.isArray(data) && data.length > 0 ? (
        <table border="1" cellPadding="10" width="100%">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Role</th>
              <th>Previous Company</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.mobile}</td>
                <td>{item.role}</td>
                <td>{item.prevComName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No data found</p>
      )}
    </div>
  );
}

export default App;
