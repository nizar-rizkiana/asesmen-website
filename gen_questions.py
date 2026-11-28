import json,re
def C(c): return r"class\s*=\s*[\"'][^\"']*(?<![\w-])"+re.escape(c)+r"(?![\w-])"
Q=[]
def mc(q,o,k,l,e): Q.append(dict(type="multiple_choice",level=l,question=q,options=[{"id":"ABCD"[i],"text":t} for i,t in enumerate(o)],correctAnswer=k,weight=2,explanation=e))
def sa(q,a,l,e): Q.append(dict(type="short_answer",level=l,question=q,answers=a,weight=3,explanation=e))
def mt(q,p,l,e): Q.append(dict(type="matching",level=l,question=q,pairs=[{"left":a,"right":b} for a,b in p],weight=4,explanation=e))
def cd(t,ins,cr,sol,l,e): Q.append(dict(type="coding",level=l,question=t,instruction=ins,criteria=[{"label":a,"weight":w,"patterns":p} for a,w,p in cr],solution=sol,weight=sum(w for _,w,_ in cr),explanation=e))
B="basic";M="intermediate"
mc("Tag HTML yang digunakan untuk membuat paragraf adalah...",["<p>","<h1>","<div>","<span>"],"A",B,"Tag <p> digunakan untuk membuat paragraf.")
mc("Atribut yang berisi alamat tujuan pada tag <a> adalah...",["src","href","link","target"],"B",B,"Atribut href (hypertext reference) menyimpan URL tujuan tautan.")
mc("Bootstrap adalah...",["Bahasa pemrograman server","Framework CSS front-end untuk membuat tampilan responsif","Sistem basis data","Editor kode"],"B",B,"Bootstrap adalah framework CSS/JS front-end berisi komponen dan grid responsif.")
mc("Tag yang digunakan untuk menampilkan gambar adalah...",["<image>","<pic>","<img>","<src>"],"C",B,"Gambar ditampilkan dengan tag <img src=\"...\" alt=\"...\">.")
mc("Class Bootstrap untuk pembungkus konten dengan lebar responsif dan berada di tengah halaman adalah...",["wrapper","box","content","container"],"D",B,"Class container membuat pembungkus responsif yang berada di tengah halaman.")
mc("Deklarasi yang ditulis di baris pertama dokumen HTML5 adalah...",["<html5>","<!DOCTYPE html>","<head>","<meta charset>"],"B",B,"<!DOCTYPE html> memberi tahu browser bahwa dokumen menggunakan HTML5.")
mc("Grid system Bootstrap membagi lebar baris menjadi berapa kolom?",["6","10","12","16"],"C",M,"Grid Bootstrap berbasis 12 kolom.")
mc("Class untuk tombol berwarna biru utama pada Bootstrap adalah...",["btn btn-blue","button primary","btn-main","btn btn-primary"],"D",M,"Kombinasi btn dan btn-primary menghasilkan tombol biru utama.")
mc("Class col-md-6 berarti...",["Lebar 6 piksel","Lebar setengah baris (6 dari 12 kolom) mulai layar medium (≥768px)","Hanya tampil di layar medium","Margin ukuran 6"],"B",M,"Suffix md adalah breakpoint ≥768px; 6 berarti 6 dari 12 kolom.")
mc("Elemen semantik HTML5 untuk kumpulan tautan navigasi utama adalah...",["<aside>","<section>","<menu>","<nav>"],"D",M,"<nav> adalah elemen semantik untuk navigasi.")
sa("Tag heading yang menghasilkan judul berukuran terbesar adalah... (tulis nama tag)",["h1","<h1>"],B,"<h1> adalah heading level tertinggi dan terbesar secara default.")
sa("Atribut pada tag <img> yang berfungsi sebagai teks alternatif adalah...",["alt"],B,"Atribut alt tampil bila gambar gagal dimuat dan dibaca screen reader.")
sa("Class utilities Bootstrap untuk memberi margin bawah ukuran 3 adalah...",["mb-3"],M,"m = margin, b = bottom, 3 = ukuran: mb-3.")
sa("Class utilities Bootstrap untuk membuat teks rata tengah adalah...",["text-center"],M,"text-center membuat teks rata tengah.")
sa("Class utilities Bootstrap untuk memberi warna latar hijau (sukses) adalah...",["bg-success"],M,"bg-success memberi latar hijau.")
mt("Jodohkan tag HTML dengan fungsinya.",[("<ul>","Daftar tidak berurut"),("<ol>","Daftar berurut"),("<li>","Item daftar"),("<table>","Tabel")],B,"ul = unordered list, ol = ordered list, li = list item, table = tabel.")
mt("Jodohkan tag HTML dengan fungsinya.",[("<tr>","Baris tabel"),("<td>","Sel data tabel"),("<th>","Sel judul kolom"),("<form>","Formulir isian")],B,"tr = table row, td = table data, th = table header, form = formulir.")
mt("Jodohkan class Bootstrap dengan efeknya.",[("btn-danger","Tombol berwarna merah"),("alert-warning","Kotak peringatan berwarna kuning"),("card-title","Judul di dalam card"),("navbar-expand-lg","Navbar melebar di layar besar")],M,"Setiap class memiliki fungsi khusus pada komponen Bootstrap.")
mt("Jodohkan utilities Bootstrap dengan efeknya.",[("p-4","Padding di semua sisi"),("mt-2","Margin bagian atas"),("text-uppercase","Huruf kapital semua"),("bg-light","Latar abu-abu terang")],M,"p = padding, m = margin, t = top; text-uppercase mengubah huruf menjadi kapital.")
mt("Jodohkan elemen semantik HTML5 dengan perannya.",[("<header>","Kepala halaman/bagian"),("<footer>","Kaki halaman/bagian"),("<main>","Konten utama dokumen"),("<section>","Pengelompokan bagian tematik")],M,"Elemen semantik memberi makna struktur pada halaman.")
CDN=r"<link[^>]+bootstrap[^>]*\.css"
S21="""<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Halaman Saya</title></head>
<body>
<h1>Selamat Datang</h1>
<p>Ini adalah paragraf pertama saya.</p>
<a href="https://www.google.com">Kunjungi Google</a>
</body>
</html>"""
cd("Halaman web dasar","Buatlah dokumen HTML5 lengkap yang memuat satu judul <h1>, satu paragraf <p>, dan satu tautan <a> dengan atribut href.",
 [("Deklarasi <!DOCTYPE html>",2,[r"<!DOCTYPE\s+html"]),("Struktur html, head, body",2,[r"<html[\s\S]*<head[\s\S]*<body[\s\S]*</body>[\s\S]*</html>"]),("Elemen <h1>",2,[r"<h1[\s>]"]),("Elemen <p>",2,[r"<p[\s>]"]),("Tautan <a> dengan href",2,[r"<a\s[^>]*href\s*=\s*[\"'][^\"']+"])],S21,B,"Dokumen HTML dasar memiliki doctype, html, head, body, dan elemen konten.")
S22="""<h2>Daftar Belanja</h2>
<ul>
  <li>Apel</li>
  <li>Jeruk</li>
  <li>Mangga</li>
</ul>
<img src="buah.jpg" alt="Gambar buah">"""
cd("List dan gambar","Buatlah heading <h2>, daftar tak berurut <ul> dengan tiga item <li>, dan sebuah gambar <img> yang memiliki atribut src dan alt.",
 [("Elemen <h2>",2,[r"<h2[\s>]"]),("Elemen <ul>",2,[r"<ul[\s>]"]),("Tiga item <li>",2,[r"(<li[\s>][\s\S]*){3}"]),("<img> dengan src",2,[r"<img\s[^>]*src\s*=\s*[\"'][^\"']+"]),("<img> dengan alt",2,[r"<img\s[^>]*alt\s*=\s*[\"'][^\"']+"])],S22,B,"ul berisi li; img wajib memiliki src dan alt.")
LINK='<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">'
S23=f"""<!DOCTYPE html>
<html><head>{LINK}</head>
<body class="p-4">
<div class="card" style="width:18rem">
  <div class="card-body">
    <h5 class="card-title">Judul Card</h5>
    <p class="card-text">Deskripsi singkat card.</p>
    <a href="#" class="btn btn-primary">Selengkapnya</a>
  </div>
</div>
</body></html>"""
cd("Komponen card Bootstrap","Hubungkan Bootstrap 5 melalui CDN, lalu buatlah sebuah card yang berisi judul (card-title), deskripsi, dan tombol dengan class btn btn-primary.",
 [("Bootstrap CSS terhubung",2,[CDN]),("Class card",2,[C("card")]),("Class card-body",2,[C("card-body")]),("Class card-title",2,[C("card-title")]),("Tombol btn btn-primary",2,[C("btn"),C("btn-primary")])],S23,M,"Card terdiri dari card > card-body > card-title, card-text, dan tombol.")
S24=f"""<!DOCTYPE html>
<html><head>{LINK}</head>
<body>
<div class="container text-center">
  <div class="row">
    <div class="col-md-4">Kolom 1</div>
    <div class="col-md-4">Kolom 2</div>
    <div class="col-md-4">Kolom 3</div>
  </div>
</div>
</body></html>"""
cd("Grid system Bootstrap","Hubungkan Bootstrap CDN, lalu buatlah container berisi satu row dengan tiga kolom berukuran sama (col-md-4). Buat teks di dalamnya rata tengah dengan text-center.",
 [("Bootstrap CSS terhubung",2,[CDN]),("Class container",2,[C("container")]),("Class row",2,[C("row")]),("Tiga kolom col-md-4",3,[C("col-md-4")+r"[\s\S]*"+C("col-md-4")+r"[\s\S]*"+C("col-md-4")]),("Class text-center",1,[C("text-center")])],S24,M,"container > row > kolom; tiga col-md-4 membagi 12 kolom menjadi tiga bagian sama.")
S25=f"""<!DOCTYPE html>
<html><head>{LINK}</head>
<body>
<nav class="navbar bg-primary navbar-dark px-3"><a class="navbar-brand" href="#">Toko</a></nav>
<div class="container mt-3">
  <div class="alert alert-success">Selamat datang!</div>
  <form>
    <input type="text" class="form-control mb-2" placeholder="Nama">
    <button type="submit" class="btn btn-primary">Kirim</button>
  </form>
</div>
</body></html>"""
cd("Navbar, alert, dan form","Hubungkan Bootstrap CDN, lalu buatlah sebuah navbar, sebuah alert, dan sebuah form berisi input dengan class form-control serta tombol (<button> dengan class btn).",
 [("Class navbar",2,[C("navbar")]),("Class alert",2,[C("alert")]),("Elemen <form>",2,[r"<form[\s>]"]),("Input dengan form-control",2,[C("form-control")]),("Tombol <button> dengan class btn",2,[r"<button[\s>]",C("btn")])],S25,M,"Navbar, alert, dan form memakai class bawaan Bootstrap (navbar, alert, form-control, btn).")
for i,q in enumerate(Q,1):
    q["id"]=i
    q.update({k:q.pop(k) for k in ["weight","explanation"]})
assert len(Q)==25 and sum(q["level"]==B for q in Q)==12
j=json.dumps(Q,ensure_ascii=False,indent=1)
open("data/questions.json","w",encoding="utf-8").write(j)
open("js/questions.js","w",encoding="utf-8").write("/* Dibuat otomatis dari data/questions.json (agar bisa dibuka lewat file:// tanpa server). Jalankan: python3 gen_questions.py */\nwindow.QUESTION_BANK="+j+";\n")
print("OK",len(Q))
