import { useState } from "react";

export default function App() {
  const [form, setForm] = useState({
    nama: "",
    umur: "",
    jenisKelamin: "",
    gulaDarah: "",
    tekananDarah: "",
    diagnosis: "",
    terapi: "",
  });

  const [data, setData] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    setData([...data, form]);
    setForm({
      nama: "",
      umur: "",
      jenisKelamin: "",
      gulaDarah: "",
      tekananDarah: "",
      diagnosis: "",
      terapi: "",
    });
  };

  return (
    <div className="container">

      {/* HEADER */}
      <div className="header">
        <div className="illustration">
          <div className="hospital"></div>
          <div className="doctor"></div>
          <div className="patient"></div>
        </div>
        <h1>Audit Klinis Diabetes</h1>
        <p>Dashboard Sistem Audit Klinik Modern</p>
      </div>

      {/* DASHBOARD STATS */}
      <div className="stats">
        <div className="stat-card">Total Pasien: {data.length}</div>
        <div className="stat-card">Status: Aktif</div>
        <div className="stat-card">Audit: Berjalan</div>
      </div>

      <div className="grid">

        {/* FORM */}
        <div className="card">
          <h2>Form Input Pasien</h2>

          {Object.keys(form).map((key) => (
            key === "jenisKelamin" ? (
              <select key={key} name={key} value={form[key]} onChange={handleChange} className="input">
                <option value="">Jenis Kelamin</option>
                <option>Laki-laki</option>
                <option>Perempuan</option>
              </select>
            ) : (
              <input
                key={key}
                name={key}
                placeholder={key}
                value={form[key]}
                onChange={handleChange}
                className="input"
              />
            )
          ))}

          <button onClick={handleSubmit} className="btn">
            Simpan Data
          </button>
        </div>

        {/* TABLE */}
        <div className="card">
          <h2>Data Audit</h2>

          <table className="table">
            <thead>
              <tr>
                <th>Nama</th>
                <th>Umur</th>
                <th>JK</th>
                <th>Gula</th>
                <th>Tekanan</th>
                <th>Diagnosis</th>
                <th>Terapi</th>
              </tr>
            </thead>
            <tbody>
              {data.map((d, i) => (
                <tr key={i}>
                  <td>{d.nama}</td>
                  <td>{d.umur}</td>
                  <td>{d.jenisKelamin}</td>
                  <td>{d.gulaDarah}</td>
                  <td>{d.tekananDarah}</td>
                  <td>{d.diagnosis}</td>
                  <td>{d.terapi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .container {
          min-height: 100vh;
          background: linear-gradient(135deg, #e0f7fa, #fff3e0);
          font-family: 'Segoe UI', sans-serif;
          padding: 20px;
        }

        .header {
          text-align: center;
          margin-bottom: 20px;
        }

        .illustration {
          position: relative;
          height: 120px;
          margin-bottom: 10px;
        }

        .hospital {
          width: 80px;
          height: 80px;
          background: #0288d1;
          position: absolute;
          left: 45%;
          border-radius: 10px;
          animation: float 4s infinite ease-in-out;
        }

        .doctor {
          width: 25px;
          height: 60px;
          background: #4caf50;
          position: absolute;
          left: 30%;
          bottom: 0;
          border-radius: 5px;
          animation: walk 2s infinite alternate;
        }

        .patient {
          width: 25px;
          height: 60px;
          background: #ff7043;
          position: absolute;
          right: 30%;
          bottom: 0;
          border-radius: 5px;
          animation: walk 2s infinite alternate-reverse;
        }

        .stats {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }

        .stat-card {
          flex: 1;
          background: white;
          padding: 15px;
          border-radius: 15px;
          text-align: center;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }

        .grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .card {
          background: white;
          padding: 20px;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }

        .input {
          display: block;
          width: 100%;
          margin-top: 10px;
          padding: 10px;
          border-radius: 10px;
          border: 1px solid #ccc;
        }

        .btn {
          margin-top: 15px;
          width: 100%;
          padding: 12px;
          background: #0288d1;
          color: white;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: 0.3s;
        }

        .btn:hover {
          transform: scale(1.05);
        }

        .table {
          width: 100%;
          border-collapse: collapse;
          text-align: center;
        }

        .table th {
          background: #0288d1;
          color: white;
          padding: 10px;
        }

        .table td {
          padding: 8px;
        }

        .table tr:nth-child(even) {
          background: #f9f9f9;
        }

        @keyframes float {
          0% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0); }
        }

        @keyframes walk {
          0% { transform: translateY(0); }
          100% { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  );
}