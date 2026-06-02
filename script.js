// LOGIN
const loginForm = document.getElementById("loginForm");

if(loginForm){
loginForm.onsubmit=e=>{
e.preventDefault();

let u=username.value.trim();
let p=password.value.trim();

if(
(u==="Hibert" && p==="111111") ||
(u==="Nesa" && p==="000000")
){
window.location="dashboard.html";
}else{
errorMsg.innerText="Login salah!";
}
}
}

// NAVIGASI
function showPage(id){
document.querySelectorAll(".page").forEach(p=>p.classList.add("hidden"));
document.getElementById(id).classList.remove("hidden");
}

// LOGOUT
function logout(){window.location="index.html";}

// DATA
let pasien=JSON.parse(localStorage.getItem("pasien"))||[];
let antrian=JSON.parse(localStorage.getItem("antrian"))||[];

// UMUR
if(tgl){
tgl.onchange=()=>{
let l=new Date(tgl.value);
let s=new Date();
umur.value=s.getFullYear()-l.getFullYear();
}
}

// DAFTAR
if(formDaftar){
formDaftar.onsubmit=e=>{
e.preventDefault();

let data={
no:String(pasien.length+1).padStart(3,'0'),
nama:nama.value,
kriteria:kriteria.value,
status:"menunggu"
};

pasien.push(data);
antrian.push(data);

localStorage.setItem("pasien",JSON.stringify(pasien));
localStorage.setItem("antrian",JSON.stringify(antrian));

formDaftar.reset();
showPage("antrian");

tampilAntrian();
tampilRekap();
}
}

// ANTRIAN
function tampilAntrian(){
listAntrian.innerHTML="";
antrian.forEach(p=>{
listAntrian.innerHTML+=`<li>${p.no} - ${p.nama}</li>`;
});
}

let current=null;

function panggil(){
if(antrian.length===0)return;

current=antrian.shift();

let teks=`Pasien nomor ${current.no} ${current.nama} silakan masuk`;
panggilan.innerText=teks;

speechSynthesis.speak(new SpeechSynthesisUtterance(teks));

localStorage.setItem("antrian",JSON.stringify(antrian));

showPage("dokter");
tampilAntrian();
}

// SELESAI
function selesaiPeriksa(){
if(!current)return;

let p=pasien.find(x=>x.no===current.no);

p.status="diperiksa";
p.diagnosa=diagnosa.value;
p.resep=resep.value;

localStorage.setItem("pasien",JSON.stringify(pasien));

tampilRekap();
}

// REKAP + EDIT HAPUS
function tampilRekap(){
rekapContainer.innerHTML="";
pasien.forEach((p,i)=>{
rekapContainer.innerHTML+=`
<div class="rekap-card">
<b>${p.nama}</b><br>
Status: ${p.status}<br>
Diagnosa: ${p.diagnosa||"-"}<br>
Resep: ${p.resep||"-"}<br>

<button class="btn edit" onclick="editData(${i})">Edit</button>
<button class="btn delete" onclick="hapusData(${i})">Hapus</button>
</div>`;
});
}

// EDIT
function editData(i){
let p=pasien[i];

let diag=prompt("Edit diagnosa:",p.diagnosa||"");
let res=prompt("Edit resep:",p.resep||"");

if(diag!==null) p.diagnosa=diag;
if(res!==null) p.resep=res;

localStorage.setItem("pasien",JSON.stringify(pasien));
tampilRekap();
}

// HAPUS
function hapusData(i){
if(confirm("Hapus data?")){
pasien.splice(i,1);
localStorage.setItem("pasien",JSON.stringify(pasien));
tampilRekap();
}
}

// LOAD
tampilAntrian();
tampilRekap();