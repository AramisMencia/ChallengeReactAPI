import { useState } from "react";

const BASE_URL = "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

function JobItem({ job, candidate }) {

    // Estados para manejo de la postulación
    const [repoUrl, setRepoUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);

    // Función para manejar la postulación a un trabajo
    const manejoApply = async () => {
        if (!repoUrl) {
            setError("La URL del repositorio es obligatoria");
            return;
        }

        try {
            setLoading(true);
            setError(null);
            setMessage(null);

            console.log("candidate.uuid:", candidate.uuid);
            console.log("job.id:", job.id);
            console.log("candidate.candidateId:", candidate.candidateId);
            console.log("repoUrl:", repoUrl);

            // Enviar la postulación a la API
            const response = await fetch(
                `${BASE_URL}/api/candidate/apply-to-job`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        uuid: candidate.uuid,
                        jobId: job.id,
                        candidateId: candidate.candidateId,
                        repoUrl: repoUrl,
                    }),
                }
            );

            if (!response.ok) {
                throw new Error("Error al enviar la postulación");
            }

            const data = await response.json();

            if (data.ok) {
                setMessage("Postulación enviada correctamente ✅");
            } else {
                setError("La API respondió pero no fue exitosa");
            }
        } catch (err) {
            setError("Error al enviar la postulación");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ border: "1px solid #ccc", padding: "1rem", marginBottom: "1rem" }}>
            <h4>{job.title}</h4>

            <input
                type="text"
                placeholder="URL de tu repositorio GitHub"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                style={{ width: "60%", marginRight: "8px", padding: "6px" }}
            />

            <button onClick={manejoApply} disabled={loading}>
                {loading ? "Enviando..." : "Submit"}
            </button>

            {message && <p style={{ color: "green" }}>{message}</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}

export default JobItem;
