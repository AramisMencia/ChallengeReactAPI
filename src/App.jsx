import { useState } from "react";
import { get_candidatoViaEmail, get_posicionesAbiertas } from "./serv/api";
import JobLista from "./comp/jobLista";


function App() {

  // Aqui todos los estados necesarios
  const [email, setEmail] = useState("");
  const [candidato, setCandidato] = useState(null);
  const [cargar, setCargar] = useState(false);
  const [error, setError] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [jobsLoading, setJobsLoading] = useState(false);


  // Función para manejo del submit
  const manejoSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      setError("El email es obligatorio");
      return;
    }

    try {
      setCargar(true);
      setError(null);

      // Obtener mis datos de candidato via email
      const data = await get_candidatoViaEmail(email);
      setCandidato(data);

      // Obtener posiciones abiertas de la API
      setJobsLoading(true);
      const jobsData = await get_posicionesAbiertas();
      setJobs(jobsData);
      setJobsLoading(false);

    } catch (err) {
      setError("Error al obtener datos del candidato");
      setCandidato(null);
    } finally {
      setCargar(false);
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h2>Buscar Candidato</h2>

      <form onSubmit={manejoSubmit}>
        <input
          type="email"
          placeholder="Ingresá tu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "8px", marginRight: "8px" }}
        />

        <button type="submit" disabled={cargar}>
          {cargar ? "Buscando..." : "Buscar"}
        </button>
      </form>

      {error && (
        <p style={{ color: "red", marginTop: "1rem" }}>{error}</p>
      )}

      {candidato && (
        <div style={{ marginTop: "1rem" }}>
          <h3>Datos del candidato:</h3>
          <pre>{JSON.stringify(candidato, null, 2)}</pre>
        </div>
      )}

      {jobsLoading && <p>Cargando posiciones...</p>}

      {jobsLoading && <p>Cargando posiciones...</p>}

      {jobs.length > 0 && candidato && (
        <JobLista jobs={jobs} candidate={candidato} />
      )}

    </div>
  );
}

export default App;
