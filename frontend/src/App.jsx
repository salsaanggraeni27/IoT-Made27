import React, { useEffect, useState } from "react";
import axios from "axios";
import "./index.css";

const App = () => {
  const [dataSensor, setDataSensor] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Ganti URL ini sesuai endpoint API backend kamu
  const API_URL = "http://localhost:3000/api/data_sensor";

  // Fetch data dari backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(API_URL);
        setDataSensor(response.data);
      } catch (err) {
        setError("Gagal mengambil data sensor. Pastikan backend berjalan!");
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Auto refresh setiap 5 detik (opsional)
    const interval = setInterval(fetchData, 5173);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading data sensor...</h2>;
  }

  if (error) {
    return <h2 style={{ textAlign: "center", color: "red" }}>{error}</h2>;
  }

  return (
    <div className="container">
      <h1>📡 Data Sensor IoT</h1>
      {dataSensor.length === 0 ? (
        <p style={{ textAlign: "center" }}>Tidak ada data sensor ditemukan.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Suhu (°C)</th>
              <th>Kelembapan (%)</th>
              <th>Waktu</th>
            </tr>
          </thead>
          <tbody>
            {dataSensor.map((data, index) => (
              <tr key={index}>
                <td>{data.id}</td>
                <td>{data.suhu}</td>
                <td>{data.humidity}</td>
                <td>{data.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default App;