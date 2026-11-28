/* Dibuat otomatis dari data/questions.json (agar bisa dibuka lewat file:// tanpa server). Jalankan: python3 gen_questions.py */
window.QUESTION_BANK=[
 {
  "type": "multiple_choice",
  "level": "basic",
  "question": "Tag HTML yang digunakan untuk membuat paragraf adalah...",
  "options": [
   {
    "id": "A",
    "text": "<p>"
   },
   {
    "id": "B",
    "text": "<h1>"
   },
   {
    "id": "C",
    "text": "<div>"
   },
   {
    "id": "D",
    "text": "<span>"
   }
  ],
  "correctAnswer": "A",
  "id": 1,
  "weight": 2,
  "explanation": "Tag <p> digunakan untuk membuat paragraf."
 },
 {
  "type": "multiple_choice",
  "level": "basic",
  "question": "Atribut yang berisi alamat tujuan pada tag <a> adalah...",
  "options": [
   {
    "id": "A",
    "text": "src"
   },
   {
    "id": "B",
    "text": "href"
   },
   {
    "id": "C",
    "text": "link"
   },
   {
    "id": "D",
    "text": "target"
   }
  ],
  "correctAnswer": "B",
  "id": 2,
  "weight": 2,
  "explanation": "Atribut href (hypertext reference) menyimpan URL tujuan tautan."
 },
 {
  "type": "multiple_choice",
  "level": "basic",
  "question": "Bootstrap adalah...",
  "options": [
   {
    "id": "A",
    "text": "Bahasa pemrograman server"
   },
   {
    "id": "B",
    "text": "Framework CSS front-end untuk membuat tampilan responsif"
   },
   {
    "id": "C",
    "text": "Sistem basis data"
   },
   {
    "id": "D",
    "text": "Editor kode"
   }
  ],
  "correctAnswer": "B",
  "id": 3,
  "weight": 2,
  "explanation": "Bootstrap adalah framework CSS/JS front-end berisi komponen dan grid responsif."
 },
 {
  "type": "multiple_choice",
  "level": "basic",
  "question": "Tag yang digunakan untuk menampilkan gambar adalah...",
  "options": [
   {
    "id": "A",
    "text": "<image>"
   },
   {
    "id": "B",
    "text": "<pic>"
   },
   {
    "id": "C",
    "text": "<img>"
   },
   {
    "id": "D",
    "text": "<src>"
   }
  ],
  "correctAnswer": "C",
  "id": 4,
  "weight": 2,
  "explanation": "Gambar ditampilkan dengan tag <img src=\"...\" alt=\"...\">."
 },
 {
  "type": "multiple_choice",
  "level": "basic",
  "question": "Class Bootstrap untuk pembungkus konten dengan lebar responsif dan berada di tengah halaman adalah...",
  "options": [
   {
    "id": "A",
    "text": "wrapper"
   },
   {
    "id": "B",
    "text": "box"
   },
   {
    "id": "C",
    "text": "content"
   },
   {
    "id": "D",
    "text": "container"
   }
  ],
  "correctAnswer": "D",
  "id": 5,
  "weight": 2,
  "explanation": "Class container membuat pembungkus responsif yang berada di tengah halaman."
 },
 {
  "type": "multiple_choice",
  "level": "basic",
  "question": "Deklarasi yang ditulis di baris pertama dokumen HTML5 adalah...",
  "options": [
   {
    "id": "A",
    "text": "<html5>"
   },
   {
    "id": "B",
    "text": "<!DOCTYPE html>"
   },
   {
    "id": "C",
    "text": "<head>"
   },
   {
    "id": "D",
    "text": "<meta charset>"
   }
  ],
  "correctAnswer": "B",
  "id": 6,
  "weight": 2,
  "explanation": "<!DOCTYPE html> memberi tahu browser bahwa dokumen menggunakan HTML5."
 },
 {
  "type": "multiple_choice",
  "level": "intermediate",
  "question": "Grid system Bootstrap membagi lebar baris menjadi berapa kolom?",
  "options": [
   {
    "id": "A",
    "text": "6"
   },
   {
    "id": "B",
    "text": "10"
   },
   {
    "id": "C",
    "text": "12"
   },
   {
    "id": "D",
    "text": "16"
   }
  ],
  "correctAnswer": "C",
  "id": 7,
  "weight": 2,
  "explanation": "Grid Bootstrap berbasis 12 kolom."
 },
 {
  "type": "multiple_choice",
  "level": "intermediate",
  "question": "Class untuk tombol berwarna biru utama pada Bootstrap adalah...",
  "options": [
   {
    "id": "A",
    "text": "btn btn-blue"
   },
   {
    "id": "B",
    "text": "button primary"
   },
   {
    "id": "C",
    "text": "btn-main"
   },
   {
    "id": "D",
    "text": "btn btn-primary"
   }
  ],
  "correctAnswer": "D",
  "id": 8,
  "weight": 2,
  "explanation": "Kombinasi btn dan btn-primary menghasilkan tombol biru utama."
 },
 {
  "type": "multiple_choice",
  "level": "intermediate",
  "question": "Class col-md-6 berarti...",
  "options": [
   {
    "id": "A",
    "text": "Lebar 6 piksel"
   },
   {
    "id": "B",
    "text": "Lebar setengah baris (6 dari 12 kolom) mulai layar medium (≥768px)"
   },
   {
    "id": "C",
    "text": "Hanya tampil di layar medium"
   },
   {
    "id": "D",
    "text": "Margin ukuran 6"
   }
  ],
  "correctAnswer": "B",
  "id": 9,
  "weight": 2,
  "explanation": "Suffix md adalah breakpoint ≥768px; 6 berarti 6 dari 12 kolom."
 },
 {
  "type": "multiple_choice",
  "level": "intermediate",
  "question": "Tag HTML yang digunakan untuk membuat judul paling besar adalah...",
  "options": [
   {
    "id": "A",
    "text": "<p>"
   },
   {
    "id": "B",
    "text": "<h1>"
   },
   {
    "id": "C",
    "text": "<title>"
   },
   {
    "id": "D",
    "text": "<head>"
   }
  ],
  "correctAnswer": "B",
  "id": 10,
  "weight": 2,
  "explanation": "<h1> adalah elemen untuk membuat judul paling besar."
 },
 {
  "type": "short_answer",
  "level": "basic",
  "question": "Tag heading yang menghasilkan judul berukuran terbesar adalah... (tulis nama tag)",
  "answers": [
   "h1",
   "<h1>"
  ],
  "id": 11,
  "weight": 3,
  "explanation": "<h1> adalah heading level tertinggi dan terbesar secara default."
 },
 {
  "type": "short_answer",
  "level": "basic",
  "question": "Apa fungsi atribut src pada tag <img>?",
  "answers": [
   "Menentukan sumber atau alamat file gambar yang ditampilkan"
  ],
  "id": 12,
  "weight": 3,
  "explanation": "Atribut src digunakan untuk memuat alamat gambar."
 },
 {
  "type": "short_answer",
  "level": "intermediate",
  "question": "Class utilities Bootstrap untuk memberi margin bawah ukuran 3 adalah...",
  "answers": [
   "mb-3"
  ],
  "id": 13,
  "weight": 3,
  "explanation": "m = margin, b = bottom, 3 = ukuran: mb-3."
 },
 {
  "type": "short_answer",
  "level": "intermediate",
  "question": "Class utilities Bootstrap untuk membuat teks rata tengah adalah...",
  "answers": [
   "text-center"
  ],
  "id": 14,
  "weight": 3,
  "explanation": "text-center membuat teks rata tengah."
 },
 {
  "type": "short_answer",
  "level": "intermediate",
  "question": "Class utilities Bootstrap untuk memberi warna latar hijau (sukses) adalah...",
  "answers": [
   "bg-success"
  ],
  "id": 15,
  "weight": 3,
  "explanation": "bg-success memberi latar hijau."
 },
   {
    "type": "matching",
    "level": "basic",
    "question": "Jodohkan class Bootstrap pada sistem grid dengan fungsinya.",
    "pairs": [
      {
        "left": "container",
        "right": "Pembungkus konten dengan lebar responsif"
      },
      {
        "left": "container-fluid",
        "right": "Pembungkus konten selebar penuh layar"
      },
      {
        "left": "row",
        "right": "Baris yang membungkus kolom pada grid"
      },
      {
        "left": "col-md-6",
        "right": "Kolom selebar setengah baris pada layar medium ke atas"
      }
    ],
    "id": 16,
    "weight": 4,
    "explanation": "container dan container-fluid membungkus konten, row membuat baris grid, dan col-md-6 membuat kolom selebar 6 dari 12 bagian pada layar medium ke atas."
  },
  {
    "type": "matching",
    "level": "basic",
    "question": "Jodohkan class Bootstrap dengan efeknya.",
    "pairs": [
      {
        "left": "btn-primary",
        "right": "Tombol berwarna biru"
      },
      {
        "left": "btn-success",
        "right": "Tombol berwarna hijau"
      },
      {
        "left": "alert-info",
        "right": "Kotak informasi berwarna biru muda"
      },
      {
        "left": "text-center",
        "right": "Teks rata tengah"
      }
    ],
    "id": 17,
    "weight": 4,
    "explanation": "btn-primary dan btn-success mewarnai tombol, alert-info menampilkan kotak informasi, dan text-center meratakan teks ke tengah."
  },
  {
    "type": "matching",
    "level": "intermediate",
    "question": "Jodohkan class Bootstrap dengan efeknya.",
    "pairs": [
      {
        "left": "btn-danger",
        "right": "Tombol berwarna merah"
      },
      {
        "left": "alert-warning",
        "right": "Kotak peringatan berwarna kuning"
      },
      {
        "left": "card-title",
        "right": "Judul di dalam card"
      },
      {
        "left": "navbar-expand-lg",
        "right": "Navbar melebar di layar besar"
      }
    ],
    "id": 18,
    "weight": 4,
    "explanation": "Setiap class memiliki fungsi khusus pada komponen Bootstrap."
  },
  {
    "type": "matching",
    "level": "intermediate",
    "question": "Jodohkan utilities Bootstrap dengan efeknya.",
    "pairs": [
      {
        "left": "p-4",
        "right": "Padding di semua sisi"
      },
      {
        "left": "mt-2",
        "right": "Margin bagian atas"
      },
      {
        "left": "text-uppercase",
        "right": "Huruf kapital semua"
      },
      {
        "left": "bg-light",
        "right": "Latar abu-abu terang"
      }
    ],
    "id": 19,
    "weight": 4,
    "explanation": "p = padding, m = margin, t = top; text-uppercase mengubah huruf menjadi kapital."
  },
  {
    "type": "matching",
    "level": "intermediate",
    "question": "Jodohkan class Bootstrap untuk tabel, formulir, dan gambar dengan efeknya.",
    "pairs": [
      {
        "left": "table-striped",
        "right": "Tabel dengan baris berselang-seling warna"
      },
      {
        "left": "form-control",
        "right": "Gaya input formulir selebar penuh"
      },
      {
        "left": "img-fluid",
        "right": "Gambar menyesuaikan lebar elemen induknya"
      },
      {
        "left": "rounded-pill",
        "right": "Sudut elemen membulat penuh seperti kapsul"
      }
    ],
    "id": 20,
    "weight": 4,
    "explanation": "table-striped membuat baris belang, form-control menata input, img-fluid membuat gambar responsif, dan rounded-pill membulatkan sudut secara penuh."
  },
 {
  "type": "coding",
  "level": "basic",
  "question": "Halaman web dasar",
  "instruction": "Buatlah dokumen HTML5 lengkap yang memuat satu judul <h1>, satu paragraf <p>, dan satu tautan <a> dengan atribut href.",
  "criteria": [
   {
    "label": "Deklarasi <!DOCTYPE html>",
    "weight": 2,
    "patterns": [
     "<!DOCTYPE\\s+html"
    ]
   },
   {
    "label": "Struktur html, head, body",
    "weight": 2,
    "patterns": [
     "<html[\\s\\S]*<head[\\s\\S]*<body[\\s\\S]*</body>[\\s\\S]*</html>"
    ]
   },
   {
    "label": "Elemen <h1>",
    "weight": 2,
    "patterns": [
     "<h1[\\s>]"
    ]
   },
   {
    "label": "Elemen <p>",
    "weight": 2,
    "patterns": [
     "<p[\\s>]"
    ]
   },
   {
    "label": "Tautan <a> dengan href",
    "weight": 2,
    "patterns": [
     "<a\\s[^>]*href\\s*=\\s*[\\\"'][^\\\"']+"
    ]
   }
  ],
  "solution": "<!DOCTYPE html>\n<html lang=\"id\">\n<head><meta charset=\"UTF-8\"><title>Halaman Saya</title></head>\n<body>\n<h1>Selamat Datang</h1>\n<p>Ini adalah paragraf pertama saya.</p>\n<a href=\"https://www.google.com\">Kunjungi Google</a>\n</body>\n</html>",
  "id": 21,
  "weight": 10,
  "explanation": "Dokumen HTML dasar memiliki doctype, html, head, body, dan elemen konten."
 },
 {
  "type": "coding",
  "level": "basic",
  "question": "List dan gambar",
  "instruction": "Buatlah heading <h2>, daftar tak berurut <ul> dengan tiga item <li>, dan sebuah gambar <img> yang memiliki atribut src dan alt.",
  "criteria": [
   {
    "label": "Elemen <h2>",
    "weight": 2,
    "patterns": [
     "<h2[\\s>]"
    ]
   },
   {
    "label": "Elemen <ul>",
    "weight": 2,
    "patterns": [
     "<ul[\\s>]"
    ]
   },
   {
    "label": "Tiga item <li>",
    "weight": 2,
    "patterns": [
     "(<li[\\s>][\\s\\S]*){3}"
    ]
   },
   {
    "label": "<img> dengan src",
    "weight": 2,
    "patterns": [
     "<img\\s[^>]*src\\s*=\\s*[\\\"'][^\\\"']+"
    ]
   },
   {
    "label": "<img> dengan alt",
    "weight": 2,
    "patterns": [
     "<img\\s[^>]*alt\\s*=\\s*[\\\"'][^\\\"']+"
    ]
   }
  ],
  "solution": "<h2>Daftar Belanja</h2>\n<ul>\n  <li>Apel</li>\n  <li>Jeruk</li>\n  <li>Mangga</li>\n</ul>\n<img src=\"buah.jpg\" alt=\"Gambar buah\">",
  "id": 22,
  "weight": 10,
  "explanation": "ul berisi li; img wajib memiliki src dan alt."
 },
 {
  "type": "coding",
  "level": "intermediate",
  "question": "Komponen card Bootstrap",
  "instruction": "Hubungkan Bootstrap 5 melalui CDN, lalu buatlah sebuah card yang berisi judul (card-title), deskripsi, dan tombol dengan class btn btn-primary.",
  "criteria": [
   {
    "label": "Bootstrap CSS terhubung",
    "weight": 2,
    "patterns": [
     "<link[^>]+bootstrap[^>]*\\.css"
    ]
   },
   {
    "label": "Class card",
    "weight": 2,
    "patterns": [
     "class\\s*=\\s*[\\\"'][^\\\"']*(?<![\\w-])card(?![\\w-])"
    ]
   },
   {
    "label": "Class card-body",
    "weight": 2,
    "patterns": [
     "class\\s*=\\s*[\\\"'][^\\\"']*(?<![\\w-])card\\-body(?![\\w-])"
    ]
   },
   {
    "label": "Class card-title",
    "weight": 2,
    "patterns": [
     "class\\s*=\\s*[\\\"'][^\\\"']*(?<![\\w-])card\\-title(?![\\w-])"
    ]
   },
   {
    "label": "Tombol btn btn-primary",
    "weight": 2,
    "patterns": [
     "class\\s*=\\s*[\\\"'][^\\\"']*(?<![\\w-])btn(?![\\w-])",
     "class\\s*=\\s*[\\\"'][^\\\"']*(?<![\\w-])btn\\-primary(?![\\w-])"
    ]
   }
  ],
  "solution": "<!DOCTYPE html>\n<html><head><link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css\" rel=\"stylesheet\"></head>\n<body class=\"p-4\">\n<div class=\"card\" style=\"width:18rem\">\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Judul Card</h5>\n    <p class=\"card-text\">Deskripsi singkat card.</p>\n    <a href=\"#\" class=\"btn btn-primary\">Selengkapnya</a>\n  </div>\n</div>\n</body></html>",
  "id": 23,
  "weight": 10,
  "explanation": "Card terdiri dari card > card-body > card-title, card-text, dan tombol."
 },
 {
  "type": "coding",
  "level": "intermediate",
  "question": "Grid system Bootstrap",
  "instruction": "Hubungkan Bootstrap CDN, lalu buatlah container berisi satu row dengan tiga kolom berukuran sama (col-md-4). Buat teks di dalamnya rata tengah dengan text-center.",
  "criteria": [
   {
    "label": "Bootstrap CSS terhubung",
    "weight": 2,
    "patterns": [
     "<link[^>]+bootstrap[^>]*\\.css"
    ]
   },
   {
    "label": "Class container",
    "weight": 2,
    "patterns": [
     "class\\s*=\\s*[\\\"'][^\\\"']*(?<![\\w-])container(?![\\w-])"
    ]
   },
   {
    "label": "Class row",
    "weight": 2,
    "patterns": [
     "class\\s*=\\s*[\\\"'][^\\\"']*(?<![\\w-])row(?![\\w-])"
    ]
   },
   {
    "label": "Tiga kolom col-md-4",
    "weight": 3,
    "patterns": [
     "class\\s*=\\s*[\\\"'][^\\\"']*(?<![\\w-])col\\-md\\-4(?![\\w-])[\\s\\S]*class\\s*=\\s*[\\\"'][^\\\"']*(?<![\\w-])col\\-md\\-4(?![\\w-])[\\s\\S]*class\\s*=\\s*[\\\"'][^\\\"']*(?<![\\w-])col\\-md\\-4(?![\\w-])"
    ]
   },
   {
    "label": "Class text-center",
    "weight": 1,
    "patterns": [
     "class\\s*=\\s*[\\\"'][^\\\"']*(?<![\\w-])text\\-center(?![\\w-])"
    ]
   }
  ],
  "solution": "<!DOCTYPE html>\n<html><head><link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css\" rel=\"stylesheet\"></head>\n<body>\n<div class=\"container text-center\">\n  <div class=\"row\">\n    <div class=\"col-md-4\">Kolom 1</div>\n    <div class=\"col-md-4\">Kolom 2</div>\n    <div class=\"col-md-4\">Kolom 3</div>\n  </div>\n</div>\n</body></html>",
  "id": 24,
  "weight": 10,
  "explanation": "container > row > kolom; tiga col-md-4 membagi 12 kolom menjadi tiga bagian sama."
 },
 {
  "type": "coding",
  "level": "intermediate",
  "question": "Navbar, alert, dan form",
  "instruction": "Hubungkan Bootstrap CDN, lalu buatlah sebuah navbar, sebuah alert, dan sebuah form berisi input dengan class form-control serta tombol (<button> dengan class btn).",
  "criteria": [
   {
    "label": "Class navbar",
    "weight": 2,
    "patterns": [
     "class\\s*=\\s*[\\\"'][^\\\"']*(?<![\\w-])navbar(?![\\w-])"
    ]
   },
   {
    "label": "Class alert",
    "weight": 2,
    "patterns": [
     "class\\s*=\\s*[\\\"'][^\\\"']*(?<![\\w-])alert(?![\\w-])"
    ]
   },
   {
    "label": "Elemen <form>",
    "weight": 2,
    "patterns": [
     "<form[\\s>]"
    ]
   },
   {
    "label": "Input dengan form-control",
    "weight": 2,
    "patterns": [
     "class\\s*=\\s*[\\\"'][^\\\"']*(?<![\\w-])form\\-control(?![\\w-])"
    ]
   },
   {
    "label": "Tombol <button> dengan class btn",
    "weight": 2,
    "patterns": [
     "<button[\\s>]",
     "class\\s*=\\s*[\\\"'][^\\\"']*(?<![\\w-])btn(?![\\w-])"
    ]
   }
  ],
  "solution": "<!DOCTYPE html>\n<html><head><link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css\" rel=\"stylesheet\"></head>\n<body>\n<nav class=\"navbar bg-primary navbar-dark px-3\"><a class=\"navbar-brand\" href=\"#\">Toko</a></nav>\n<div class=\"container mt-3\">\n  <div class=\"alert alert-success\">Selamat datang!</div>\n  <form>\n    <input type=\"text\" class=\"form-control mb-2\" placeholder=\"Nama\">\n    <button type=\"submit\" class=\"btn btn-primary\">Kirim</button>\n  </form>\n</div>\n</body></html>",
  "id": 25,
  "weight": 10,
  "explanation": "Navbar, alert, dan form memakai class bawaan Bootstrap (navbar, alert, form-control, btn)."
 }
];
