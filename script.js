const nama = document.getElementById("nama");
const nis = document.getElementById("nis");
const kelas = document.getElementById("kelas");
const foto = document.getElementById("foto");

const prevNama = document.getElementById("prevNama");
const prevNis = document.getElementById("prevNis");
const prevKelas = document.getElementById("prevKelas");
const previewFoto = document.getElementById("previewFoto");

let db = JSON.parse(localStorage.getItem("db")) || [];

function submitData() {
  if (!nama.value || !nis.value || !kelas.value) {
    showToast("Isi semua data!");
    return;
  }

  if (db.find((s) => s.nis === nis.value)) {
    showToast("NIS sudah ada!");
    return;
  }

  let data = {
    nama: nama.value,
    nis: nis.value,
    kelas: kelas.value,
  };

  db.push(data);
  localStorage.setItem("db", JSON.stringify(db));

  prevNama.textContent = data.nama;
  prevNis.textContent = "NIS: " + data.nis;
  prevKelas.textContent = "Kelas: " + data.kelas;

  document.getElementById("downloadBtn").style.display = "block";

  let url = `verify.html?nis=${data.nis}`;
  document.getElementById("qrcode").innerHTML = "";
  new QRCode(document.getElementById("qrcode"), {
    text: url,
    width: 70,
    height: 70,
  });

  showToast("Data berhasil!");
}

/* FOTO */
foto.addEventListener("change", (e) => {
  let file = e.target.files[0];
  let reader = new FileReader();
  reader.onload = (ev) => (previewFoto.src = ev.target.result);
  reader.readAsDataURL(file);
});

/* DOWNLOAD HD */
function downloadCard() {
  html2canvas(document.getElementById("card"), {
    scale: 4,
    useCORS: true,
  }).then((canvas) => {
    let link = document.createElement("a");
    link.download = "card.PDF";
    link.href = canvas.toDataURL("image/pdf");
    link.click();
  });
}

/* EXPORT EXCEL */
function exportExcel() {
  if (db.length === 0) {
    showToast("Belum ada data!");
    return;
  }

  let ws = XLSX.utils.json_to_sheet(db);
  let wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Siswa");

  XLSX.writeFile(wb, "data_siswa.xlsx");
}

/* TOAST */
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}
