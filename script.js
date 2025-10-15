// Tombol Dark Mode
const btn = document.getElementById('darkModeBtn');
const body = document.body;

if (localStorage.getItem('mode') === 'dark') {
    body.classList.add('dark');
    btn.textContent = '☀️ Mode Terang';
}

btn.addEventListener('click', () => {
    body.classList.toggle('dark');
    if (body.classList.contains('dark')) {
        btn.textContent = '☀️ Mode Terang';
        localStorage.setItem('mode', 'dark');
    } else {
        btn.textContent = '🌙 Mode Gelap';
        localStorage.setItem('mode', 'light');
    }
});

// Cerita interaktif sederhana
const teksCerita = document.getElementById("teksCerita");

function pilih(pilihan) {
    if (pilihan === 1) {
        teksCerita.textContent = "Kamu terus berjalan dan menemukan rumah tua di tengah hutan. Pintu sedikit terbuka...";
        document.querySelector(".pilihan").innerHTML = `
            <button onclick="pilih(3)">Masuk ke rumah</button>
            <button onclick="pilih(4)">Lanjut berjalan</button>
        `;
    } else if (pilihan === 2) {
        teksCerita.textContent = "Kamu berhenti. Terdengar suara ranting patah di belakangmu...";
        document.querySelector(".pilihan").innerHTML = `
            <button onclick="pilih(5)">Menoleh ke belakang</button>
            <button onclick="pilih(6)">Lari secepatnya</button>
        `;
    } else if (pilihan === 3) {
        teksCerita.textContent = "Di dalam rumah kamu menemukan buku tua bertuliskan 'Pintu ke Dunia Lain'...";
        document.querySelector(".pilihan").innerHTML = `<button onclick="resetCerita()">Mulai Ulang</button>`;
    } else if (pilihan === 4) {
        teksCerita.textContent = "Kamu terus berjalan sampai menemukan jalan keluar dari hutan. Kamu selamat!";
        document.querySelector(".pilihan").innerHTML = `<button onclick="resetCerita()">Mulai Ulang</button>`;
    } else if (pilihan === 5) {
        teksCerita.textContent = "Ternyata hanya seekor kucing hitam yang lewat. Tapi... matanya bersinar merah.";
        document.querySelector(".pilihan").innerHTML = `<button onclick="resetCerita()">Mulai Ulang</button>`;
    } else if (pilihan === 6) {
        teksCerita.textContent = "Kamu berlari tanpa arah dan tersesat semakin jauh ke dalam hutan...";
        document.querySelector(".pilihan").innerHTML = `<button onclick="resetCerita()">Mulai Ulang</button>`;
    }
}

function resetCerita() {
    teksCerita.textContent = "Kamu berjalan di hutan yang gelap. Suara angin berdesir lembut di telingamu...";
    document.querySelector(".pilihan").innerHTML = `
        <button onclick="pilih(1)">Terus berjalan</button>
        <button onclick="pilih(2)">Berhenti dan mendengarkan</button>
    `;
}