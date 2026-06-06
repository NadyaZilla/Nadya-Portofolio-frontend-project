import { useState, useEffect } from "react";

function Project() {
  const [judul, setJudul] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const [dataProject, setDataProject] =
    useState(() => {
      const simpanProject =
        localStorage.getItem(
          "dataProject"
        );

      return simpanProject
        ? JSON.parse(simpanProject)
        : [];
    });

  useEffect(() => {
    localStorage.setItem(
      "dataProject",
      JSON.stringify(dataProject)
    );
  }, [dataProject]);

  const tambahProject = () => {
    if (
      judul.trim() === "" ||
      deskripsi.trim() === ""
    ) {
      alert("Input tidak boleh kosong");
      return;
    }

    const projectBaru = {
      judul,
      deskripsi,
    };

    if (editIndex !== null) {
      const updateData = [...dataProject];

      updateData[editIndex] =
        projectBaru;

      setDataProject(updateData);

      setEditIndex(null);
    } else {
      setDataProject([
        ...dataProject,
        projectBaru,
      ]);
    }

    setJudul("");
    setDeskripsi("");
  };

  const hapusProject = (index) => {
    const konfirmasi =
      window.confirm(
        "Yakin ingin menghapus project ini?"
      );

    if (!konfirmasi) return;

    const newData =
      dataProject.filter(
        (_, i) => i !== index
      );

    setDataProject(newData);
  };

  const editProject = (index) => {
    setJudul(
      dataProject[index].judul
    );

    setDeskripsi(
      dataProject[index].deskripsi
    );

    setEditIndex(index);
  };

  return (
    <div className="container">

      {/* PROJECT SHOWCASE */}
      <div className="project-title">
        <h1>Project</h1>
      </div>
      
      <div className="project-showcase">

        <div className="showcase-card">
          <img
            src="/images/nl2sql.png"
            alt="NL2SQL"
          />

          <h3>
            NL2SQL Chatbot Agent
          </h3>

          <p>
            Membuat chatbot yang
            dapat mengubah bahasa
            sehari-hari menjadi
            query SQL sehingga
            menghasilkan data
            berdasarkan database
            universitas.
          </p>
        </div>

        <div className="showcase-card">
          <img
            src="/images/anpr.png"
            alt="ANPR"
          />

          <h3>
            Automatic Number Plate
            Recognition
          </h3>

          <p>
            Aplikasi berbasis
            Computer Vision yang
            dapat mendeteksi nomor
            plat kendaraan dari
            foto.
          </p>
        </div>

        <div className="showcase-card">
          <img
            src="/images/xray.png"
            alt="X-Ray"
          />

          <h3>
            Image Classification
            X-Ray Paru-Paru
          </h3>

          <p>
            Sistem klasifikasi
            citra X-Ray untuk
            mendeteksi pneumonia,
            maupun kondisi normal.
          </p>
        </div>

      </div>

      {/* CRUD PROJECT */}

      <div className="layout">

        <div className="form-box">

          <h1>Project</h1>

          <input
            type="text"
            placeholder="Judul Project"
            value={judul}
            onChange={(e) =>
              setJudul(
                e.target.value
              )
            }
          />

          <textarea
            placeholder="Deskripsi Project"
            value={deskripsi}
            onChange={(e) =>
              setDeskripsi(
                e.target.value
              )
            }
          />

          <button
            onClick={
              tambahProject
            }
          >
            {editIndex !== null
              ? "Update"
              : "Tambah"}
          </button>

        </div>

        <div className="output-box">

          {dataProject.length ===
          0 ? (
            <p>
              Belum ada data
              project.
            </p>
          ) : (
            dataProject.map(
              (
                item,
                index
              ) => (
                <div
                  key={index}
                  className="card"
                >
                  <h2>
                    {item.judul}
                  </h2>

                  <p>
                    {
                      item.deskripsi
                    }
                  </p>

                  <div className="button-group">

                    <button
                      onClick={() =>
                        editProject(
                          index
                        )
                      }
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        hapusProject(
                          index
                        )
                      }
                    >
                      Hapus
                    </button>

                  </div>
                </div>
              )
            )
          )}

        </div>

      </div>

    </div>
  );
}

export default Project;