
import "./App.css";

function App() {
  return (
    <main className="landing-page">

      <picture className="announcement">
        <source
          media="(max-width: 600px)"
          srcSet="/images/poster_new_location.jpg"
        />

        <img
          src="/images/poster_header.jpg"
          alt="Iglesia Cristiana de Norwood - Nueva ubicación 2027"
        />
      </picture>

      <a
        className="facebook-button"
        href="https://www.facebook.com/profile.php?id=100064846384317"
        target="_blank"
        rel="noopener noreferrer"
      >
        Síguenos en Facebook ↗
      </a>

    </main>
  );
}

export default App;
