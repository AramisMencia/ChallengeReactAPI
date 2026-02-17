import JobItem from "./jobItem";

// Componente para mostrar la lista de trabajos disponibles
function JobLista({ jobs, candidate }) {
  return (
    <div style={{ marginTop: "2rem" }}>
      <h3>Posiciones abiertas:</h3>

      {jobs.map((job) => (
        <JobItem key={job.id} job={job} candidate={candidate} />
      ))}
    </div>
  );
}

export default JobLista;
