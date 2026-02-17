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

            // Imprimir los datos que se envian. DEBUG
            // console.log("candidate.uuid:", candidate.uuid);
            // console.log("job.id:", job.id);
            // console.log("job.title:", job.title);
            // console.log("candidate.candidateId:", candidate.candidateId);
            // console.log("repoUrl:", repoUrl);

            console.log({
                uuid: candidate.uuid,
                jobId: job.id,
                candidateId: candidate.candidateId,
                repoUrl: repoUrl.trim(),
            });

            console.log("Candidate:", candidate);
            console.log("Job:", job);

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
                        repoUrl: repoUrl.trim(),
                        applicationId: candidate.applicationId,
                    }),
                }
            );

            // Imprimir la respuesta de la API. DEBUG
            // Gracias a este bloque vi que el error es que la API espera que se envie tambien el applicationId, el cual no aparecia en las instrucciones proporcionadas por Email.
            const errorText = await response.text();
            console.log(response);

            if (response.ok != true) {
                throw new Error("Error al enviar la postulación");
            }

            if (response.ok === true && response.status === 200) {
                setMessage("Postulación enviada correctamente ✅");
            } else {
                setError("La API respondió pero no fue exitosa");
            }
        } catch (err) {
            setError("Error al enviar la postulación");
            // Imprimir el error. DEBUG
            console.log("Error:", err);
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
