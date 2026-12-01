// TODO: check date structure of patient

export function createPatientRow(patient) {
  const row = document.createElement("tr");

  for (let d of patient) {
    if (d === "prescription") {
      row.appendChild(
        `<td scope="row"><buton onclick="openModal('viewPrescription')" class="prescription-btn">📋</buton></td>`,
      );
      continue;
    }
    row.appendChild(`<td scope="row">${d}</td>`);
  }

  return row;
}
