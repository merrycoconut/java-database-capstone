// TODO-1: render prescription

export function createPatientRow(patient) {
  const row = document.createElement("tr");

  for (let d of patient) {
    row.appendChild(`<td scope="row">${d}</td>`);
    // TODO-1: if d == prescription
  }

  return row;
}
