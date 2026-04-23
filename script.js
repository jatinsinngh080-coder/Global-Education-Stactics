// Global variable (IMPORTANT for search + modal)
let educationData = [];

// --- FETCH DATA FROM BACKEND ---
fetch("http://localhost:5000/countries")
  .then(res => res.json())
  .then(data => {

      // Save data globally
      educationData = data;

      // ✅ Table render
      renderTable(data);

      // ✅ Charts create (IMPORTANT FIX)
      const top10Data = data.slice(0, 12);

      // 🔵 Literacy Chart
      const ctx1 = document.getElementById('literacyChart').getContext('2d');
      new Chart(ctx1, {
          type: 'bar',
          data: {
              labels: top10Data.map(d => d.country),
              datasets: [{
                  label: 'Literacy Rate (%)',
                  data: top10Data.map(d => d.literacy),
                  backgroundColor: '#4e73df',
                  borderRadius: 5,
              }]
          },
          options: {
              responsive: true,
              plugins: { legend: { display: false } },
              scales: { y: { beginAtZero: true, max: 100 } }
          }
      });

      // 🟢 Budget Chart
      const ctx2 = document.getElementById('digitalChart').getContext('2d');
      new Chart(ctx2, {
          type: 'line',
          data: {
              labels: top10Data.map(d => d.country),
              datasets: [{
                  label: 'Govt Budget (% of GDP)',
                  data: top10Data.map(d => d.budget),
                  borderColor: '#1cc88a',
                  backgroundColor: 'rgba(28, 200, 138, 0.1)',
                  fill: true,
                  tension: 0.3
              }]
          },
          options: {
              responsive: true,
              plugins: { legend: { position: 'top' } },
              scales: { y: { beginAtZero: true } }
          }
      });

  })
  .catch(err => console.error(err));


// --- TABLE RENDER ---
const tableBody = document.querySelector('#statsTable tbody');

function renderTable(data) {
    tableBody.innerHTML = '';

    if(data.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No Country Found</td></tr>';
        return;
    }

    data.forEach(row => {
        const tr = document.createElement('tr');

        let statusClass = 'low';
        if(row.status === 'High') statusClass = 'high';
        else if(row.status === 'Medium') statusClass = 'medium';

        tr.innerHTML = `
           <td><a href="#" onclick="openModal('${row.country}')" style="color:var(--primary); text-decoration:none;"><strong>${row.country}</strong></a></td>
            <td>${row.literacy}%</td>
            <td>${row.budget}% of GDP</td>
            <td>${row.digital}%</td>
            <td><span class="status ${statusClass}">${row.status} Access</span></td>
        `;
        tableBody.appendChild(tr);
    });
}


// --- SEARCH ---
const searchInput = document.getElementById('searchInput');

searchInput.addEventListener('keyup', (e) => {
    const searchTerm = e.target.value.toLowerCase();

    const filteredData = educationData.filter(item =>
        item.country.toLowerCase().includes(searchTerm)
    );

    renderTable(filteredData);
});


// --- USER PROFILE CLICK ---
document.querySelector('.user-profile').addEventListener('click', () => {
    alert("You are currently logged in as Admin.");
});


// --- PDF DOWNLOAD ---
function downloadPDF() {
    const element = document.querySelector('.main-content');
    const opt = {
      margin: 10,
      filename: 'GlobalEd_Report.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' }
    };

    html2pdf().set(opt).from(element).save();
}


// --- MODAL ---
const modal = document.getElementById('countryModal');
const closeBtn = document.querySelector('.close-btn');

function openModal(countryName) {
    const country = educationData.find(c => c.country === countryName);

    document.getElementById('modalTitle').innerText = country.country;
    document.getElementById('modalLiteracy').innerText = country.literacy;
    document.getElementById('modalBudget').innerText = country.budget;
    document.getElementById('modalDigital').innerText = country.digital;
    document.getElementById('modalStatus').innerText = country.status;

    document.getElementById('modalBar').style.width = country.literacy + "%";

    modal.style.display = "flex";
}

closeBtn.onclick = function() {
    modal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}