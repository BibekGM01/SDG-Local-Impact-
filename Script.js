const recordsContainer = document.getElementById("records");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("category");
const sortFilter = document.getElementById("sort");
async function loadRecords() {
  try {
    const response = await fetch("data.json");

    if (!response.ok) throw new Error("Failed to load data");

    const records = await response.json();

    // Update statistics
    document.getElementById("total-records").textContent = records.length;
    document.getElementById("total-areas").textContent =
      new Set(records.map(record => record.area)).size;
    document.getElementById("total-types").textContent =
      new Set(records.map(record => record.wasteType)).size;

    // Add categories to filter
    const categories = [...new Set(records.map(record => record.wasteType))];

    categories.forEach(type => {
      const option = document.createElement("option");
      option.value = type;
      option.textContent = type;
      categoryFilter.appendChild(option);
    });

    // Display records
    function displayRecords(data) {
      recordsContainer.innerHTML = "";
      const totalFrequency = data.reduce((total, record) => {
  return total + Number(record.collectionFrequency);
}, 0);

const averageFrequency = data.length
  ? (totalFrequency / data.length).toFixed(1)
  : 0;

document.getElementById("visible-records").textContent = data.length;

document.getElementById("average-frequency").textContent =
  averageFrequency;

      if (data.length === 0) {
        recordsContainer.textContent = "No matching records found.";
        return;
      }

      data.forEach(record => {
        const card = document.createElement("article");
        card.className = "card";

        const title = document.createElement("h3");
        title.textContent = record.name;

        const details = document.createElement("p");
        details.textContent = `Area: ${record.area} | Type: ${record.wasteType}`;

        const frequency = document.createElement("p");
        frequency.textContent = `Collection: ${record.collectionFrequency} times per week`;

        const method = document.createElement("p");
        method.textContent = `Disposal: ${record.disposalMethod}`;

        const date = document.createElement("small");
        date.textContent = `Last checked: ${record.lastChecked}`;


let favourites = JSON.parse(localStorage.getItem("favourites")) || [];

const favButton = document.createElement("button");
favButton.className = "fav-button";
favButton.dataset.id = record.id;

function updateFavButton() {
  if (favourites.includes(record.id)) {
    favButton.textContent = "★ Added to Favourites";
  } else {
    favButton.textContent = "☆ Add to Favourites";
  }
}

updateFavButton();

recordsContainer.addEventListener("click", (event) => {
  if (!event.target.classList.contains("fav-button")) return;

  const id = Number(event.target.dataset.id);
  let favourites = JSON.parse(localStorage.getItem("favourites")) || [];

  if (favourites.includes(id)) {
    favourites = favourites.filter(favId => favId !== id);
  } else {
    favourites.push(id);
  }

  localStorage.setItem("favourites", JSON.stringify(favourites));

  event.target.textContent = favourites.includes(id)
    ? "★ Added to Favourites"
    : "☆ Add to Favourites";
});

        card.append(title, details, frequency, method, date, favButton);
        recordsContainer.appendChild(card);
      });
    }

    // Search and filter
function filterRecords() {
  const search = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;

  let filtered = records.filter(record => {
    const matchesSearch = Object.values(record).some(value =>
      String(value).toLowerCase().includes(search)
    );

    const matchesCategory =
      category === "all" || record.wasteType === category;

    return matchesSearch && matchesCategory;
  });

  // Sort by collection frequency
  if (sortFilter.value === "low") {
    filtered.sort((a, b) =>
      a.collectionFrequency - b.collectionFrequency
    );
  }

  if (sortFilter.value === "high") {
    filtered.sort((a, b) =>
      b.collectionFrequency - a.collectionFrequency
    );
  }

  displayRecords(filtered);
}

searchInput.addEventListener("input", filterRecords);
categoryFilter.addEventListener("change", filterRecords);
sortFilter.addEventListener("change", filterRecords);

displayRecords(records);

} catch (error) {
  recordsContainer.textContent = "Unable to load records.";
  console.error(error);
}
}

loadRecords();
const reportForm = document.getElementById("report-form");

reportForm.addEventListener("submit", function(event) {
  event.preventDefault();

const report = {
  name: document.getElementById("report-name").value.trim(),
  area: document.getElementById("report-area").value.trim(),
  type: document.getElementById("report-type").value,
  collectionPerMonth: Number(
    document.getElementById("report-frequency").value
  ),
  date: document.getElementById("report-date").value
};

  if (
  !report.name ||
  !report.area ||
  !report.type ||
  !report.date ||
  report.collectionPerMonth < 0 ||
  document.getElementById("report-frequency").value === ""
) {
  document.getElementById("form-message").textContent =
    "Please fill in all fields correctly.";
  return;
}

  let reports = JSON.parse(localStorage.getItem("reports")) || [];

  reports.push(report);

  localStorage.setItem("reports", JSON.stringify(reports));

  document.getElementById("form-message").textContent =
    "Your report has been submitted successfully!";

  reportForm.reset();
});