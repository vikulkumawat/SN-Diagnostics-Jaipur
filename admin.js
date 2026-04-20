// ================= LOGIN =================
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "admin" && pass === "1234") {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    loadBookings();
    loadFeedback();
  } else {
    alert("Wrong login ❌");
  }
}

// ================= LOGOUT =================
function logout() {
  document.getElementById("dashboard").style.display = "none";
  document.getElementById("loginBox").style.display = "block";
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
}

// ================= LOAD BOOKINGS =================
async function loadBookings() {
  try {
    const res = await fetch("http://localhost:7000/booking");
    const data = await res.json();

    document.getElementById("totalBookings").innerText = data.length;

    const container = document.getElementById("dataList");
    container.innerHTML = "";

    if (data.length === 0) {
      container.innerHTML = "<p class='text-muted'>No bookings yet.</p>";
      return;
    }

    const reversed = [...data].reverse();
    reversed.forEach((item) => {
    const realIndex = data.indexOf(item);
    container.innerHTML += `
    <div class="admin-card">
      <div>
        <p>👤 <b>${item.name}</b></p>
        <p>💬 ${item.message}</p>
      </div>
      <button onclick="deleteFeedback(${realIndex})">Delete 🗑️</button>
    </div>
  `;
});
    renderChart(data);

  } catch (err) {
    console.log("BOOKING ERROR:", err);
  }
}

// ================= DELETE BOOKING =================
async function deleteBooking(index) {
  if (!confirm("Delete this booking?")) return;

  await fetch(`http://localhost:7000/delete-booking/${index}`, {
    method: "DELETE"
  });

  loadBookings();
}

// ================= LOAD FEEDBACK =================
async function loadFeedback() {
  try {
    const res = await fetch("http://localhost:7000/feedback");
    const data = await res.json();

    document.getElementById("totalFeedback").innerText = data.length;

    const container = document.getElementById("feedbackList");
    container.innerHTML = "";

    if (data.length === 0) {
      container.innerHTML = "<p class='text-muted'>No feedback yet.</p>";
      return;
    }

    data.reverse().forEach((item, index) => {
      container.innerHTML += `
        <div class="admin-card">
          <div>
            <p>👤 <b>${item.name}</b></p>
            <p>💬 ${item.message}</p>
          </div>
          <button onclick="deleteFeedback(${index})">Delete 🗑️</button>
        </div>
      `;
    });

  } catch (err) {
    console.log("FEEDBACK ERROR:", err);
  }
}

// ================= DELETE FEEDBACK =================
async function deleteFeedback(index) {
  if (!confirm("Delete this feedback?")) return;

  await fetch(`http://localhost:7000/delete-feedback/${index}`, {
    method: "DELETE"
  });

  loadFeedback();
}

// ================= CHART =================
let chartInstance = null;

function renderChart(data) {
  const testCount = {};

  data.forEach(item => {
    const test = item.test || "Unknown";
    testCount[test] = (testCount[test] || 0) + 1;
  });

  const labels = Object.keys(testCount);
  const values = Object.values(testCount);

  const ctx = document.getElementById("myChart").getContext("2d");

  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [{
        label: "Bookings",
        data: values,
        backgroundColor: [
          "#0d6efd", "#74ebd5", "#ff6a00",
          "#198754", "#ee0979", "#ACB6E5"
        ],
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: { beginAtZero: true, ticks: { stepSize: 1 } }
      }
    }
  });
}