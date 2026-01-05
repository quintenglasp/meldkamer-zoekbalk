const zoekInput = document.getElementById("zoek");
const resultaat = document.getElementById("resultaat");

zoekInput.addEventListener("input", () => {
  const zoekwaarde = zoekInput.value
    .toLowerCase()
    .replace("-", "")
    .trim();

  if (zoekwaarde === "") {
    resultaat.innerHTML = "";
    return;
  }

  const melding = meldingen.find(m =>
    m.code.includes(zoekwaarde) ||
    m.naam.toLowerCase().includes(zoekwaarde)
  );

  if (!melding) {
    resultaat.innerHTML = "<p>❌ Geen melding gevonden</p>";
    return;
  }

  resultaat.innerHTML = `
    <h2>${melding.code.toUpperCase()} | ${melding.naam}</h2>

    <h3>ℹ️ Info</h3>
    <p>${melding.info}</p>

    <h3>❓ Vragen</h3>
    <ul>
      ${melding.vragen.map(v => `<li>☐ ${v}</li>`).join("")}
    </ul>

    <h3>⚠️ Acties</h3>
    <ul>
      ${melding.acties.map(a => `<li>➡️ ${a}</li>`).join("")}
    </ul>
  `;
});
