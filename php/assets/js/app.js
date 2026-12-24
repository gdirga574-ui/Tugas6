document.getElementById('formMahasiswa').addEventListener('submit', function(e) {
  e.preventDefault();
  let valid = true;

  const nim = document.getElementById('nim').value.trim();
  const nama = document.getElementById('nama').value.trim();
  const email = document.getElementById('email').value.trim();
  const prodi = document.getElementById('prodi').value;

  document.getElementById('errorNim').textContent = nim === '' ? 'NIM tidak boleh kosong!' : '';
  document.getElementById('errorNama').textContent = nama === '' ? 'Nama tidak boleh kosong!' : '';
  document.getElementById('errorEmail').textContent = email === '' ? 'Email tidak boleh kosong!' : '';
  document.getElementById('errorProdi').textContent = prodi === '' ? 'Pilih Prodi!' : '';

  if (nim === '' || nama === '' || email === '' || prodi === '') valid = false;

  if (valid) {
    alert('Data valid, siap disimpan! Nama: ' + nama);
  }
});

const inputCari = document.getElementById('cari');
if (inputCari) {
  inputCari.addEventListener('input', function() {
    const kata = inputCari.value.toLowerCase();
    document.querySelectorAll('#tabelMahasiswa tbody tr').forEach(function(tr) {
      tr.style.display = tr.textContent.toLowerCase().includes(kata) ? '' : 'none';
    });
  });
}