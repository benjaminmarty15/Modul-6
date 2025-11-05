
elemen.classList.add("highlight");
}


function cekNama() {
    const nama = document.getElementById("nama");
    nama.classList.remove("highlight");

    if (nama.value.trim() === "") {
        nama.classList.add("error");
    } else {
        nama.classList.remove("error");
    }
}

// Cek validitas email setelah onblur
function cekEmail() {
    const email = document.getElementById("email");
    email.classList.remove("highlight");

    const polaEmail = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.value.match(polaEmail)) {
        email.classList.add("error");
    } else {
