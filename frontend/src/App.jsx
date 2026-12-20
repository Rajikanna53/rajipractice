import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:5000/api/students';

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    rollNo: '',
    name: '',
    className: '10A',
    math: '',
    science: '',
    english: '',
  });
  const [error, setError] = useState('');

  const loadStudents = () => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setError('');
      })
      .catch(() => setError('Could not connect to backend on port 5000'));
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.rollNo || !form.name) return;

    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setForm({ rollNo: '', name: '', className: '10A', math: '', science: '', english: '' });
      loadStudents();
    }
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadStudents();
  };

  return (
    <div style={{ maxWidth: '900px', margin: '30px auto', fontFamily: 'sans-serif', padding: '0 16px' }}>
      <h1>School Student Results</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
          gap: '8px',
          marginBottom: '24px',
          padding: '16px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          background: '#fafafa',
        }}
      >
        <input
          placeholder="Roll No"
          value={form.rollNo}
          onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
          required
          style={{ padding: '8px' }}
        />
        <input
          placeholder="Student Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          style={{ padding: '8px' }}
        />
        <input
          placeholder="Class (e.g. 10A)"
          value={form.className}
          onChange={(e) => setForm({ ...form, className: e.target.value })}
          required
          style={{ padding: '8px' }}
        />
        <input
          type="number"
          placeholder="Math"
          min="0"
          max="100"
          value={form.math}
          onChange={(e) => setForm({ ...form, math: e.target.value })}
          required
          style={{ padding: '8px' }}
        />
        <input
          type="number"
          placeholder="Science"
          min="0"
          max="100"
          value={form.science}
          onChange={(e) => setForm({ ...form, science: e.target.value })}
          required
          style={{ padding: '8px' }}
        />
        <input
          type="number"
          placeholder="English"
          min="0"
          max="100"
          value={form.english}
          onChange={(e) => setForm({ ...form, english: e.target.value })}
          required
          style={{ padding: '8px' }}
        />
        <button
          type="submit"
          style={{ padding: '8px 14px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
        >
          Add Result
        </button>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ background: '#f1f5f9', borderBottom: '2px solid #cbd5e1' }}>
            <th style={{ padding: '10px' }}>Roll No</th>
            <th style={{ padding: '10px' }}>Name</th>
            <th style={{ padding: '10px' }}>Class</th>
            <th style={{ padding: '10px' }}>Math</th>
            <th style={{ padding: '10px' }}>Science</th>
            <th style={{ padding: '10px' }}>English</th>
            <th style={{ padding: '10px' }}>Total</th>
            <th style={{ padding: '10px' }}>Avg</th>
            <th style={{ padding: '10px' }}>Status</th>
            <th style={{ padding: '10px' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
              <td style={{ padding: '10px' }}>{s.rollNo}</td>
              <td style={{ padding: '10px', fontWeight: 'bold' }}>{s.name}</td>
              <td style={{ padding: '10px' }}>{s.className}</td>
              <td style={{ padding: '10px' }}>{s.math}</td>
              <td style={{ padding: '10px' }}>{s.science}</td>
              <td style={{ padding: '10px' }}>{s.english}</td>
              <td style={{ padding: '10px' }}>{s.total}</td>
              <td style={{ padding: '10px' }}>{s.average}%</td>
              <td style={{ padding: '10px' }}>
                <span
                  style={{
                    padding: '4px 10px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    background: s.status === 'Pass' ? '#dcfce7' : '#fee2e2',
                    color: s.status === 'Pass' ? '#166534' : '#991b1b',
                  }}
                >
                  {s.status}
                </span>
              </td>
              <td style={{ padding: '10px' }}>
                <button
                  onClick={() => handleDelete(s.id)}
                  style={{ padding: '4px 8px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;