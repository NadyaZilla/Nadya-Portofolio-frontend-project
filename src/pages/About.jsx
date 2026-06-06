import foto from "../assets/foto.png"

function About() {
  return (
    <div className="container">

      <h1>About Me</h1>

      <div className="about-card">

        <img
          src={foto}
          alt="foto"
          className="about-img"
        />

        <h2>Nadya Nurjzillani</h2>

        <div className="about-info">

          <p>
            📧 Email :
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=nadyanurjzillani@gmail.com"
              target="_blank"
              rel="noreferrer"
            >
              nadyanurjzillani@gmail.com
            </a>
          </p>

          <p>
            📱 Nomor :
            0857-2855-3651
          </p>

          <p>
            🌍 Alamat :
            Selabaya, Kalimanah, Purbalingga
          </p>

          <p>
            💻 GitHub :
            <a
              href="https://github.com/NadyaZilla"
              target="_blank"
              rel="noreferrer"
            >
              github.com/NadyaZilla
            </a>
          </p>

          <p>
            📸 Instagram :
            <a
              href="https://instagram.com/nadya_zilla"
              target="_blank"
              rel="noreferrer"
            >
              @nadya_zilla
            </a>
          </p>

        </div>

      </div>

    </div>
  )
}

export default About