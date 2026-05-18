// Mengambil komponen modal dari HTML
const modal = document.getElementById("infoModal");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalImg = document.getElementById("modalImg");
const modalFullContent = document.getElementById("modalFullContent");
const closeBtn = document.querySelector(".close-btn");

// Menyimpan data cuaca global dari API agar bisa diakses saat widget diklik
let dataCuacaGlobal = null;

// ==========================================
// FUNGSI API: Mengambil Data dari Open-Meteo
// ==========================================
async function ambilDataCuaca() {
    // Koordinat Jakarta: Latitude -6.2088, Longitude 106.8456
    const urlAPI = "https://api.open-meteo.com/v1/forecast?latitude=-6.2088&longitude=106.8456&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m&timezone=Asia%2FJakarta";

    try {
        const respon = await fetch(urlAPI);
        const data = await respon.json();
        
        // Simpan data ke variabel global
        dataCuacaGlobal = data.current;

        // Update teks suhu di halaman utama secara otomatis dari API
        const elemenSuhu = document.querySelector(".weather-temp");
        const elemenDetail = document.querySelector(".weather-details");
        
        if (elemenSuhu) {
            elemenSuhu.innerHTML = `${Math.round(dataCuacaGlobal.temperature_2m)}°C ☁️`;
        }
        if (elemenDetail) {
            elemenDetail.innerHTML = `Kelembapan: ${dataCuacaGlobal.relative_humidity_2m}% <br> Angin: ${dataCuacaGlobal.wind_speed_10m} km/h`;
        }

    } catch (error) {
        console.error("Gagal mengambil data dari API Cuaca:", error);
        // Jika API gagal/offline, halaman tetap menggunakan data bawaan HTML Anda
    }
}

// Jalankan fungsi API cuaca saat halaman pertama kali dibuka
ambilDataCuaca();


// ==========================================
// EVENT LOGIK: KETIKA BERITA DIKLIK
// ==========================================
const newsItems = document.querySelectorAll(".news-item");

newsItems.forEach(item => {
    item.addEventListener("click", () => {
        const title = item.getAttribute("data-title");
        const category = item.getAttribute("data-category");
        const img = item.getAttribute("data-img");
        const content = item.getAttribute("data-content");

        modalTitle.innerText = title;
        modalCategory.innerText = category;
        modalFullContent.innerText = content;
        
        modalImg.src = img;
        modalImg.style.display = "block";

        modal.style.display = "flex";
    });
});


// ==========================================
// EVENT LOGIK: KETIKA WIDGET CUACA DIKLIK
// ==========================================
const weatherWidget = document.getElementById("weatherWidget");

if(weatherWidget) {
    weatherWidget.addEventListener("click", () => {
        modalTitle.innerText = "Informasi Cuaca Lengkap - Jakarta";
        modalCategory.innerText = "Live API Update";
        modalImg.style.display = "none"; 
        
        // Jika data API berhasil dimuat, tampilkan angka aslinya di dalam pop-up
        if (dataCuacaGlobal) {
            modalFullContent.innerHTML = `
                <strong>Kondisi Saat Ini:</strong> Berawan / Kondisi Lokal<br>
                <strong>Suhu Udara:</strong> ${dataCuacaGlobal.temperature_2m}°C<br>
                <strong>Suhu Terasa Seperti:</strong> ${dataCuacaGlobal.apparent_temperature}°C<br>
                <strong>Kelembapan Udara:</strong> ${dataCuacaGlobal.relative_humidity_2m}%<br>
                <strong>Kecepatan Angin:</strong> ${dataCuacaGlobal.wind_speed_10m} km/jam<br><br>
                <em>Sumber Data: Live Open-Meteo API (Real-time secara Geografis Jakarta).</em>
            `;
        } else {
            // Cadangan jika koneksi internet terputus saat mengambil API
            modalFullContent.innerHTML = `Memuat data cuaca gagal. Pastikan Anda terhubung ke internet.`;
        }
        
        modal.style.display = "flex";
    });
}


// ==========================================
// LOGIK MENUTUP MODAL POP-UP
// ==========================================
if(closeBtn) {
    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });
}

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});
