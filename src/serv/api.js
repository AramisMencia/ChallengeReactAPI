const BASE_URL = "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

// Funcion para obtener mis datos de candidato via email
export async function get_candidatoViaEmail(email) {
  try {
    const response = await fetch(
      `${BASE_URL}/api/candidate/get-by-email?email=${encodeURIComponent(email)}`
    );

    if (!response.ok) {
      throw new Error("No se pudo obtener el candidato");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
}

//Funcion para obtener la lista de posiciones abiertas
export async function get_posicionesAbiertas() {
  try {
    const response = await fetch(
      `${BASE_URL}/api/jobs/get-list`
    );

    if (!response.ok) {
      throw new Error("No se pudieron obtener los jobs");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
}
