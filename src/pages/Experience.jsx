import { useState, useEffect } from "react";

function Experience() {
  const [judul, setJudul] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Ambil data dari localStorage saat pertama kali komponen dijalankan
  const [dataExp, setDataExp] = useState(() => {
    const simpanExp = localStorage.getItem("dataExperience");

    return simpanExp ? JSON.parse(simpanExp) : [];
  });

  // Simpan ke localStorage setiap data berubah
  useEffect(() => {
    localStorage.setItem(
      "dataExperience",
      JSON.stringify(dataExp)
    );
  }, [dataExp]);

  const tambahExp = () => {
    if (judul.trim() === "" || deskripsi.trim() === "") {
      alert("Input tidak boleh kosong");
      return;
    }

    const expBaru = {
      judul,
      deskripsi,
    };

    if (editIndex !== null) {
      const updateData = [...dataExp];
      updateData[editIndex] = expBaru;

      setDataExp(updateData);
      setEditIndex(null);
    } else {
      setDataExp([...dataExp, expBaru]);
    }

    setJudul("");
    setDeskripsi("");
  };

  const hapusExp = (index) => {
    const konfirmasi = window.confirm(
      "Yakin ingin menghapus data ini?"
    );

    if (!konfirmasi) return;

    const newData = dataExp.filter(
      (_, i) => i !== index
    );

    setDataExp(newData);
  };

  const editExp = (index) => {
    setJudul(dataExp[index].judul);
    setDeskripsi(dataExp[index].deskripsi);
    setEditIndex(index);
  };

  return (
    <div className="container">

      {/* EXPERIENCE SHOWCASE */}
      <div className="project-title">
        <h1>Achievements & Experience</h1>
      </div>

      <div className="project-showcase">

        <div className="showcase-card">
          <img
            src="/images/lks.png"
            alt="LKS"
          />

          <h3>LKS Provinsi Jawa Tengah</h3>

          <p>
            Juara 3 bidang Artificial
            Intelligence pada ajang
            LKS Provinsi Jawa Tengah
            tahun 2026.
          </p>
        </div>

        <div className="showcase-card">
          <img
            src="/images/ikmc.jpeg"
            alt="Kangaroo"
          />

          <h3>
            International Kangaroo
            Mathematics Contest
          </h3>

          <p>
            Meraih medali Silver pada
            International Kangaroo
            Mathematics Contest tahun 2023.
          </p>
        </div>

        <div className="showcase-card">
          <img
            src="/images/ksm.jpeg"
            alt="KSM"
          />

          <h3>Kompetisi Sains Madrasah</h3>

          <p>
            Meraih Harapan 3 bidang
            Ilmu Pengetahuan Sosial
            pada Kompetisi Sains
            Madrasah tahun 2023.
          </p>
        </div>

      </div>

      {/* CRUD EXPERIENCE */}
      <div className="layout">

        <div className="form-box">
          <h1>Experience</h1>

          <input
            type="text"
            placeholder="Judul Experience"
            value={judul}
            onChange={(e) =>
              setJudul(e.target.value)
            }
          />

          <textarea
            placeholder="Deskripsi Experience"
            value={deskripsi}
            onChange={(e) =>
              setDeskripsi(e.target.value)
            }
          />

          <button onClick={tambahExp}>
            {editIndex !== null
              ? "Update"
              : "Tambah"}
          </button>

        </div>

        <div className="output-box">

          {dataExp.length === 0 ? (
            <p>Belum ada data experience.</p>
          ) : (
            dataExp.map((item, index) => (
              <div
                key={index}
                className="card"
              >
                <h2>{item.judul}</h2>

                <p>{item.deskripsi}</p>

                <div className="button-group">

                  <button
                    onClick={() =>
                      editExp(index)
                    }
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      hapusExp(index)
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

export default Experience;