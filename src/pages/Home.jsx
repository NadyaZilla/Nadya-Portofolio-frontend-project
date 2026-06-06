import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import foto from "../assets/foto.png";

function Home() {
  const navigate = useNavigate();

  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Ambil data dari localStorage
  const [dataSiswa, setDataSiswa] = useState(() => {
    const simpanData =
      localStorage.getItem("dataSiswa");

    return simpanData
      ? JSON.parse(simpanData)
      : [];
  });

  // Simpan ke localStorage setiap data berubah
  useEffect(() => {
    localStorage.setItem(
      "dataSiswa",
      JSON.stringify(dataSiswa)
    );
  }, [dataSiswa]);

  // Tambah & Edit
  const tambahData = () => {
    if (
      nama.trim() === "" ||
      kelas.trim() === ""
    ) {
      alert("Input tidak boleh kosong");
      return;
    }

    // Maksimal 5 siswa
    if (
      dataSiswa.length >= 5 &&
      editIndex === null
    ) {
      alert("Maksimal hanya 5 data siswa");
      return;
    }

    const siswaBaru = {
      nama,
      kelas,
    };

    // Edit
    if (editIndex !== null) {
      const updateData = [...dataSiswa];

      updateData[editIndex] = siswaBaru;

      setDataSiswa(updateData);

      setEditIndex(null);
    } else {
      // Tambah
      setDataSiswa([
        ...dataSiswa,
        siswaBaru,
      ]);
    }

    setNama("");
    setKelas("");
  };

  // Hapus satu data
  const hapusData = (index) => {
    const konfirmasi = window.confirm(
      "Yakin ingin menghapus data ini?"
    );

    if (!konfirmasi) return;

    const newData = dataSiswa.filter(
      (_, i) => i !== index
    );

    setDataSiswa(newData);
  };

  // Edit data
  const editData = (index) => {
    setNama(dataSiswa[index].nama);

    setKelas(dataSiswa[index].kelas);

    setEditIndex(index);
  };

  // Hapus semua data
  const hapusSemua = () => {
    const konfirmasi = window.confirm(
      "Yakin ingin menghapus semua data?"
    );

    if (!konfirmasi) return;

    setDataSiswa([]);

    localStorage.removeItem(
      "dataSiswa"
    );
  };

  return (
    <div className="container">

      {/* HERO */}
      <div className="hero">

        <div className="hero-left">

          <h1>Hello World!</h1>

          <h2>
            I'M <span>NADYA</span>
          </h2>

          <p className="job">
            AI Developer • Machine Learning • Computer Vision
          </p>

          <div className="about-card">
            <p>
              Saya Nadya Nurjzillani, seorang
              pelajar yang memiliki minat
              pada bidang Artificial
              Intelligence (AI), Machine
              Learning, Computer Vision,
              serta Front-End Development
              menggunakan React JS.
            </p>
          </div>

          <div className="skills">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>PHP</span>
            <span>Python</span>
            <span>React JS</span>
            <span>Machine Learning</span>
            <span>Computer Vision</span>
          </div>

          <div className="buttons">

            <button
              onClick={() => navigate("/project")}
            >
              MY PROJECTS
            </button>

            <button
              onClick={() => navigate("/experience")}
            >
              MY EXPERIENCE
            </button>

          </div>

        </div>

        <div className="hero-right">
          <img
            src={foto}
            alt="Nadya"
          />
        </div>

      </div>

      {/* CRUD DATA SISWA */}
      <div className="crud-section">

        <div className="form-box">

          <h1>Data Siswa</h1>

          <input
            type="text"
            placeholder="Nama"
            value={nama}
            onChange={(e) =>
              setNama(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="Kelas"
            value={kelas}
            onChange={(e) =>
              setKelas(e.target.value)
            }
          />

          <button onClick={tambahData}>
            {editIndex !== null
              ? "Update"
              : "Tambah"}
          </button>

          <button onClick={hapusSemua}>
            Hapus Semua
          </button>

        </div>

        <div className="output-box">

          {dataSiswa.length === 0 ? (
            <p>Belum ada data siswa.</p>
          ) : (
            dataSiswa.map((item, index) => (
              <div
                key={index}
                className="card"
              >
                <h3>{item.nama}</h3>

                <p>{item.kelas}</p>

                <div className="button-group">

                  <button
                    onClick={() =>
                      editData(index)
                    }
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      hapusData(index)
                    }
                  >
                    Hapus
                  </button>

                </div>
              </div>
            ))
          )}

        </div>

      </div>

    </div>
  );
}

export default Home;