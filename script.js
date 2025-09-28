// Data Soal (Lengkap dan tidak berubah)
const quizData = {
    1: { // Kelas 1
    className: 'Kelas 1 SD',
    chapters: [
        {
            title: 'Bilangan 1-10',
            description: 'Mengenal, mengurutkan, dan membandingkan bilangan.',
            questions: [
                {
                    question: 'Urutkan bilangan berikut dari yang terkecil: 5, 2, 8, 1, 9',
                    image: null,
                    options: ['1, 2, 5, 8, 9', '9, 8, 5, 2, 1', '1, 5, 2, 8, 9', '2, 1, 5, 8, 9'],
                    correctAnswer: '1, 2, 5, 8, 9',
                    explanation: 'Urutan bilangan dari yang terkecil berarti dimulai dari angka dengan nilai paling rendah. Dari 5, 2, 8, 1, 9, angka yang paling rendah adalah 1, diikuti oleh 2, lalu 5, 8, dan terakhir 9.'
                },
                {
                    question: 'Manakah bilangan yang lebih besar dari 7?',
                    image: null,
                    options: ['5', '6', '7', '8'],
                    correctAnswer: '8',
                    explanation: 'Bilangan yang lebih besar dari 7 adalah bilangan yang datang setelahnya saat berhitung. Di antara pilihan, 8 adalah satu-satunya yang lebih besar dari 7.'
                },
                {
                    question: 'Angka yang tepat untuk mengisi urutan 3, 4, ..., 6, 7 adalah...',
                    image: null,
                    options: ['3', '5', '7', '8'],
                    correctAnswer: '5',
                    explanation: 'Ini adalah urutan berhitung maju. Setelah angka 4 dan sebelum angka 6 adalah angka 5.'
                },
                {
                    question: 'Lambang bilangan dari "sembilan" adalah...',
                    image: null,
                    options: ['6', '7', '8', '9'],
                    correctAnswer: '9',
                    explanation: 'Nama bilangan "sembilan" ditulis dengan lambang angka 9.'
                },
                {
                    question: 'Terdapat 8 buku dan 5 pensil. Manakah pernyataan yang benar?',
                    image: 'images/bukpen.png',
                    options: ['Buku lebih sedikit dari pensil', 'Buku sama banyak dengan pensil', 'Buku lebih banyak dari pensil', 'Jumlahnya 12'],
                    correctAnswer: 'Buku lebih banyak dari pensil',
                    explanation: 'Jumlah buku (8) lebih besar nilainya daripada jumlah pensil (5), jadi pernyataan yang benar adalah buku lebih banyak dari pensil.'
                }
            ]
        },
        {
            title: 'Penjumlahan',
            description: 'Konsep dasar penjumlahan dengan hasil hingga 10.',
            questions: [
                {
                    question: 'Rina punya 4 permen. Budi memberinya 2 permen lagi. Berapa jumlah permen Rina sekarang?',
                    image: null,
                    options: ['5', '6', '7', '8'],
                    correctAnswer: '6',
                    explanation: 'Ini adalah soal penjumlahan. Jumlah permen Rina adalah 4 permen awal ditambah 2 permen pemberian Budi. Jadi, 4 + 2 = 6.'
                },
                {
                    question: 'Hasil dari 5 + 3 adalah...',
                    image: null,
                    options: ['7', '8', '9', '10'],
                    correctAnswer: '8',
                    explanation: 'Penjumlahan 5 ditambah 3 menghasilkan 8. Anda bisa menggunakan jari: 5 jari ditambah 3 jari menjadi 8 jari.'
                },
                {
                    question: 'Di atas meja ada 3 buku. Ibu meletakkan 3 buku lagi. Jumlah buku sekarang adalah...',
                    image: null,
                    options: ['5', '6', '7', '33'],
                    correctAnswer: '6',
                    explanation: 'Soal cerita ini adalah bentuk lain dari penjumlahan 3 + 3, yang hasilnya adalah 6.'
                },
                {
                    question: 'Angka berapa yang harus diisi agar kalimat ini benar: ... + 4 = 7?',
                    image: null,
                    options: ['1', '2', '3', '4'],
                    correctAnswer: '3',
                    explanation: 'Untuk menemukan angka yang hilang, kita bisa melakukan operasi kebalikannya, yaitu pengurangan. 7 - 4 = 3. Jadi, 3 + 4 = 7.'
                },
                {
                    question: 'Hasil dari 8 + 0 adalah...',
                    image: null,
                    options: ['0', '1', '8', '80'],
                    correctAnswer: '8',
                    explanation: 'Setiap bilangan yang dijumlahkan dengan 0 (nol), hasilnya adalah bilangan itu sendiri. Ini disebut sifat identitas penjumlahan.'
                }
            ]
        },
        {
            title: 'Pengurangan',
            description: 'Konsep dasar pengurangan bilangan 1-10.',
            questions: [
                {
                    question: 'Adi memiliki 8 kelereng. Ia memberikan 3 kelereng kepada temannya. Berapa sisa kelereng Adi?',
                    image: null,
                    options: ['3', '4', '5', '6'],
                    correctAnswer: '5',
                    explanation: 'Soal ini menanyakan sisa, yang berarti pengurangan. Jumlah kelereng awal (8) dikurangi jumlah yang diberikan (3). Jadi, 8 - 3 = 5.'
                },
                {
                    question: 'Ada 7 burung di pohon. Jika 4 burung terbang, sisa burung di pohon adalah...',
                    image: null,
                    options: ['2', '3', '4', '11'],
                    correctAnswer: '3',
                    explanation: 'Kata "terbang" atau "pergi" menandakan operasi pengurangan. Jumlah awal 7 dikurangi 4 yang terbang. 7 - 4 = 3.'
                },
                {
                    question: 'Hasil dari 9 - 5 adalah...',
                    image: null,
                    options: ['3', '4', '5', '14'],
                    correctAnswer: '4',
                    explanation: 'Pengurangan 9 dengan 5 menghasilkan 4.'
                },
                {
                    question: 'Angka berapa yang harus diisi agar kalimat ini benar: 6 - ... = 2?',
                    image: null,
                    options: ['2', '3', '4', '8'],
                    correctAnswer: '4',
                    explanation: 'Untuk mencari angka yang hilang, kita bisa bertanya "6 dikurangi berapa agar hasilnya 2?". Jawabannya adalah 4, karena 6 - 4 = 2.'
                },
                {
                    question: 'Hasil dari 10 - 10 adalah...',
                    image: null,
                    options: ['0', '1', '10', '100'],
                    correctAnswer: '0',
                    explanation: 'Setiap bilangan yang dikurangi dengan bilangan itu sendiri hasilnya pasti 0 (nol).'
                }
            ]
        }
    ]
},
    2: { // Kelas 2
    className: 'Kelas 2 SD',
    chapters: [
        {
            title: 'Bilangan Cacah',
            description: 'Mengenal bilangan, nilai tempat, dan perbandingan hingga 500.',
            questions: [
                {
                    question: 'Pada bilangan 287, angka 8 menempati nilai tempat...',
                    image: null,
                    options: ['Satuan', 'Puluhan', 'Ratusan', 'Ribuan'],
                    correctAnswer: 'Puluhan',
                    explanation: 'Dalam bilangan 287: angka 7 adalah satuan (nilainya 7), angka 8 adalah puluhan (nilainya 80), dan angka 2 adalah ratusan (nilainya 200).'
                },
                {
                    question: 'Lambang bilangan dari "dua ratus tujuh puluh satu" adalah...',
                    image: null,
                    options: ['271', '217', '721', '172'],
                    correctAnswer: '271',
                    explanation: 'Dua ratus (200) + tujuh puluh (70) + satu (1) jika digabungkan menjadi 271.'
                },
                {
                    question: 'Tanda perbandingan yang tepat untuk mengisi titik-titik: 412 ... 214 adalah...',
                    image: null,
                    options: ['>', '<', '=', '≠'],
                    correctAnswer: '>',
                    explanation: 'Untuk membandingkan bilangan, lihat angka ratusannya terlebih dahulu. Angka 4 (pada 412) lebih besar dari angka 2 (pada 214), maka 412 lebih besar dari 214.'
                },
                {
                    question: 'Manakah bilangan yang paling besar dari kumpulan berikut: 156, 302, 289, 450, 320?',
                    image: null,
                    options: ['302', '289', '450', '320'],
                    correctAnswer: '450',
                    explanation: 'Dengan membandingkan angka ratusan dari setiap bilangan (1, 3, 2, 4, 3), angka 4 adalah yang terbesar. Jadi, 450 adalah bilangan paling besar.'
                },
                {
                    question: 'Dua bilangan selanjutnya dari pola loncat lima: 120, 125, 130, ... adalah...',
                    image: null,
                    options: ['131, 132', '140, 150', '135, 140', '135, 145'],
                    correctAnswer: '135, 140',
                    explanation: 'Pola ini adalah menambahkan 5 pada setiap bilangan. Setelah 130, bilangannya adalah 130 + 5 = 135, dan selanjutnya 135 + 5 = 140.'
                }
            ]
        },
        {
            title: 'Penjumlahan & Pengurangan',
            description: 'Operasi hitung bilangan hingga 500.',
            questions: [
                {
                    question: 'Hasil dari 247 - 115 adalah...',
                    image: null,
                    options: ['122', '132', '142', '152'],
                    correctAnswer: '132',
                    explanation: 'Pengurangan bersusun: 7-5=2 (satuan), 4-1=3 (puluhan), 2-1=1 (ratusan). Hasilnya adalah 132.'
                },
                {
                    question: 'Hasil dari 125 + 63 adalah...',
                    image: null,
                    options: ['188', '178', '198', '62'],
                    correctAnswer: '188',
                    explanation: 'Penjumlahan bersusun: 5+3=8 (satuan), 2+6=8 (puluhan), 1+0=1 (ratusan). Hasilnya adalah 188.'
                },
                {
                    question: 'Pak Budi panen 368 mangga, 122 di antaranya busuk. Mangga yang masih bagus berjumlah...',
                    image: null,
                    options: ['490', '246', '256', '146'],
                    correctAnswer: '246',
                    explanation: 'Ini adalah soal cerita pengurangan untuk mencari sisa. Jadi, 368 - 122 = 246 buah mangga.'
                },
                {
                    question: 'Angka yang tepat untuk mengisi titik-titik: 180 + ... = 250 adalah...',
                    image: null,
                    options: ['50', '60', '70', '80'],
                    correctAnswer: '70',
                    explanation: 'Untuk mencari bagian yang hilang dari penjumlahan, lakukan operasi sebaliknya: 250 - 180 = 70.'
                },
                {
                    question: 'Bentuk panjang 300 + 50 + 4 jika ditulis sebagai satu bilangan adalah...',
                    image: null,
                    options: ['354', '3054', '3504', '345'],
                    correctAnswer: '354',
                    explanation: 'Ini adalah cara menuliskan bilangan berdasarkan nilai tempatnya. 3 ratusan + 5 puluhan + 4 satuan menjadi 354.'
                }
            ]
        },
        {
            title: 'Pengukuran Waktu',
            description: 'Membaca jam analog dan konsep dasar waktu.',
            questions: [
                {
                    question: 'Satu jam sama dengan ...... menit.',
                    image: null,
                    options: ['30', '45', '60', '90'],
                    correctAnswer: '60',
                    explanation: 'Ini adalah konversi waktu dasar. Dalam 1 jam, terdapat 60 menit.'
                },
                {
                    question: 'Pada jam, jika jarum pendek menunjuk angka 8 dan jarum panjang menunjuk angka 12, maka waktu menunjukkan pukul...',
                    image: null,
                    options: ['08.12', '12.08', '08.00', '12.40'],
                    correctAnswer: '08.00',
                    explanation: 'Jarum panjang yang menunjuk angka 12 menandakan menit ke-0 atau jam "tepat". Jarum pendek yang menunjuk angka 8 menandakan jamnya. Jadi, pukul 08.00.'
                },
                {
                    question: 'Jika sekarang pukul 09.00, maka dua jam yang akan datang adalah pukul...',
                    image: null,
                    options: ['10.00', '11.00', '12.00', '07.00'],
                    correctAnswer: '11.00',
                    explanation: 'Ini adalah penjumlahan waktu sederhana. Pukul 09.00 ditambah 2 jam menjadi pukul 11.00.'
                },
                {
                    question: 'Pelajaran berlangsung dari pukul 07.00 sampai 09.00. Durasi pelajaran tersebut adalah...',
                    image: null,
                    options: ['1 jam', '2 jam', '3 jam', '16 jam'],
                    correctAnswer: '2 jam',
                    explanation: 'Durasi waktu adalah waktu selesai dikurangi waktu mulai. Jadi, 09.00 - 07.00 = 2 jam.'
                },
                {
                    question: 'Hari setelah hari Rabu adalah...',
                    image: null,
                    options: ['Selasa', 'Kamis', 'Jumat', 'Senin'],
                    correctAnswer: 'Kamis',
                    explanation: 'Urutan hari dalam seminggu adalah Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, Minggu. Maka, setelah Rabu adalah hari Kamis.'
                }
            ]
        }
    ]
},
    3: { // Kelas 3
    className: 'Kelas 3 SD',
    chapters: [
        {
            title: 'Sifat Operasi Hitung',
            description: 'Mengenal sifat komutatif, asosiatif, dan distributif.',
            questions: [
                {
                    question: 'Operasi hitung 45 x 10 = 10 x 45 menunjukkan sifat...',
                    image: null,
                    options: ['Asosiatif', 'Distributif', 'Komutatif', 'Identitas'],
                    correctAnswer: 'Komutatif',
                    explanation: 'Sifat Komutatif (pertukaran) menyatakan bahwa urutan dalam operasi penjumlahan atau perkalian tidak mengubah hasilnya (a x b = b x a).'
                },
                {
                    question: 'Sesuai sifat komutatif, isian yang tepat untuk 125 + 250 = 250 + ... adalah...',
                    image: null,
                    options: ['125', '250', '375', '0'],
                    correctAnswer: '125',
                    explanation: 'Sifat komutatif disebut juga sifat pertukaran. Jika 125 + 250, maka akan sama hasilnya dengan 250 + 125.'
                },
                {
                    question: 'Sesuai sifat asosiatif, isian yang tepat untuk (50 + 75) + 25 = 50 + (... + 25) adalah...',
                    image: null,
                    options: ['50', '25', '75', '100'],
                    correctAnswer: '75',
                    explanation: 'Sifat Asosiatif (pengelompokan) menyatakan bahwa pengelompokan operasi tidak mengubah hasil. Angka yang belum ada di sisi kanan adalah 75.'
                },
                {
                    question: 'Operasi 5 x (20 + 8) = (5 x 20) + (5 x 8) menunjukkan sifat...',
                    image: null,
                    options: ['Komutatif', 'Asosiatif', 'Distributif', 'Kompensasi'],
                    correctAnswer: 'Distributif',
                    explanation: 'Sifat Distributif adalah sifat penyebaran. Perkalian disebar ke setiap anggota dalam kurung: 5 dikalikan dengan 20, lalu 5 dikalikan dengan 8.'
                },
                {
                    question: 'Isian yang tepat untuk melengkapi 30 x (10 + 5) = (30 x ...) + (... x 5) adalah...',
                    image: null,
                    options: ['10 dan 5', '10 dan 30', '5 dan 10', '30 dan 10'],
                    correctAnswer: '10 dan 30',
                    explanation: 'Sesuai sifat distributif, 30 dikalikan dengan 10, lalu 30 dikalikan dengan 5. Jadi, isiannya adalah 10 dan 30.'
                }
            ]
        },
        {
            title: 'Garis Bilangan',
            description: 'Visualisasi penjumlahan dan pengurangan.',
            questions: [
                {
                    question: 'Seekor katak di titik 8 pada garis bilangan, lalu ia melompat mundur 5 satuan. Di titik berapakah katak itu sekarang?',
                    image: null,
                    options: ['2', '3', '4', '13'],
                    correctAnswer: '3',
                    explanation: 'Posisi awal adalah 8. "Melompat mundur" berarti operasi pengurangan. Jadi, 8 - 5 = 3. Katak sekarang berada di titik 3.'
                },
                {
                    question: 'Hasil dari 256 + 134 adalah...',
                    image: null,
                    options: ['380', '390', '400', '389'],
                    correctAnswer: '390',
                    explanation: 'Dengan penjumlahan bersusun: 6+4=10 (tulis 0, simpan 1), 1+5+3=9, 2+1=3. Hasilnya adalah 390.'
                },
                {
                    question: 'Hasil dari 478 - 259 adalah...',
                    image: null,
                    options: ['219', '229', '221', '119'],
                    correctAnswer: '219',
                    explanation: 'Dengan pengurangan bersusun: 8 tidak bisa dikurangi 9, jadi pinjam 1 dari puluhan. 18-9=9. Sisa puluhan 6-5=1. Ratusan 4-2=2. Hasilnya 219.'
                },
                {
                    question: 'Angka yang tepat untuk mengisi 500 - ... = 220 adalah...',
                    image: null,
                    options: ['250', '280', '380', '180'],
                    correctAnswer: '280',
                    explanation: 'Untuk mencari pengurang, kita bisa langsung mengurangi hasilnya dari bilangan awal: 500 - 220 = 280.'
                },
                {
                    question: 'Kereta api memiliki 458 penumpang. Turun 112, lalu naik 85. Jumlah penumpang sekarang adalah...',
                    image: null,
                    options: ['431', '261', '501', '346'],
                    correctAnswer: '431',
                    explanation: 'Ini adalah operasi dua langkah. Pertama, 458 - 112 = 346. Kemudian, 346 + 85 = 431 penumpang.'
                }
            ]
        },
        {
            title: 'Perkalian & Pembagian',
            description: 'Konsep dasar perkalian dan pembagian bilangan cacah.',
            questions: [
                {
                    question: 'Bentuk penjumlahan berulang dari 6 x 4 adalah...',
                    image: null,
                    options: ['6+6+6', '4+4+4+4+4+4', '6+4', '4x4x4x4x4x4'],
                    correctAnswer: '4+4+4+4+4+4',
                    explanation: 'Perkalian 6 x 4 artinya menjumlahkan angka 4 sebanyak 6 kali.'
                },
                {
                    question: 'Hasil dari 9 x 7 adalah...',
                    image: null,
                    options: ['56', '63', '72', '16'],
                    correctAnswer: '63',
                    explanation: 'Perkalian dasar, 9 dikali 7 sama dengan 63.'
                },
                {
                    question: 'Ibu membeli 8 kotak donat, setiap kotak berisi 6 donat. Jumlah semua donat adalah...',
                    image: null,
                    options: ['14', '42', '48', '56'],
                    correctAnswer: '48',
                    explanation: 'Soal cerita ini adalah operasi perkalian. 8 kotak dikalikan dengan 6 donat per kotak: 8 x 6 = 48 donat.'
                },
                {
                    question: 'Hasil dari 48 ÷ 6 adalah...',
                    image: null,
                    options: ['6', '7', '8', '9'],
                    correctAnswer: '8',
                    explanation: 'Pembagian adalah kebalikan dari perkalian. 6 dikali berapa agar hasilnya 48? Jawabannya adalah 8.'
                },
                {
                    question: 'Ayah membagikan 60 permen secara merata kepada 10 anak. Setiap anak akan menerima...',
                    image: null,
                    options: ['6 permen', '10 permen', '50 permen', '600 permen'],
                    correctAnswer: '6 permen',
                    explanation: 'Kata "membagikan secara merata" berarti operasi pembagian. 60 permen dibagi untuk 10 anak: 60 ÷ 10 = 6 permen.'
                }
            ]
        }
    ]
},
    4: { // Kelas 4
    className: 'Kelas 4 SD',
    chapters: [
        {
            title: 'Pecahan',
            description: 'Membandingkan, mengurutkan, dan menyederhanakan pecahan.',
            questions: [
                {
                    question: 'Bentuk paling sederhana dari pecahan 8/12 adalah...',
                    image: null,
                    options: ['4/6', '2/3', '1/2', '3/4'],
                    correctAnswer: '2/3',
                    explanation: 'Untuk menyederhanakan pecahan, bagi pembilang dan penyebut dengan FPB-nya. FPB dari 8 dan 12 adalah 4. Maka, 8 ÷ 4 = 2 dan 12 ÷ 4 = 3. Hasilnya 2/3.'
                },
                {
                    question: 'Tanda yang tepat untuk membandingkan pecahan 2/5 ... 4/5 adalah...',
                    image: null,
                    options: ['>', '<', '=', '≠'],
                    correctAnswer: '<',
                    explanation: 'Jika penyebut (angka bawah) sudah sama, kita hanya perlu membandingkan pembilangnya (angka atas). Karena 2 lebih kecil dari 4, maka 2/5 lebih kecil dari 4/5.'
                },
                {
                    question: 'Pecahan biasa dari 2 3/4 adalah...',
                    image: null,
                    options: ['11/4', '8/4', '9/4', '14/4'],
                    correctAnswer: '11/4',
                    explanation: 'Caranya adalah (Penyebut × Bilangan bulat) + Pembilang. Yaitu (4 × 2) + 3 = 8 + 3 = 11. Penyebutnya tetap sama, jadi hasilnya 11/4.'
                },
                {
                    question: 'Pecahan di bawah ini yang senilai dengan 1/3 adalah...',
                    image: null,
                    options: ['2/4', '3/9', '4/10', '5/12'],
                    correctAnswer: '3/9',
                    explanation: 'Pecahan senilai didapat dengan mengalikan pembilang dan penyebut dengan angka yang sama. 1/3 dikalikan dengan 3/3 menjadi (1×3)/(3×3) = 3/9.'
                },
                {
                    question: 'Bentuk pecahan campuran dari 9/4 adalah...',
                    image: null,
                    options: ['2 1/4', '1 5/4', '2 3/4', '3 1/4'],
                    correctAnswer: '2 1/4',
                    explanation: 'Caranya adalah 9 dibagi 4. Hasilnya adalah 2 dengan sisa 1. Jadi, bentuk campurannya adalah 2 (hasil bagi) dan 1/4 (sisa/penyebut).'
                }
            ]
        },
        {
            title: 'FPB & KPK',
            description: 'Faktor dan kelipatan bilangan.',
            questions: [
                {
                    question: 'Tentukan Kelipatan Persekutuan Terkecil (KPK) dari 12 dan 15!',
                    image: null,
                    options: ['30', '45', '60', '180'],
                    correctAnswer: '60',
                    explanation: 'Kelipatan 12: 12, 24, 36, 48, 60, ... Kelipatan 15: 15, 30, 45, 60, ... Kelipatan persekutuan (angka yang sama) yang terkecil adalah 60.'
                },
                {
                    question: 'Semua faktor dari bilangan 24 adalah...',
                    image: null,
                    options: ['1,2,3,4,6,8,12,24', '1,2,3,4,6,8,10,12', '2,4,6,8,12,24', '1,24'],
                    correctAnswer: '1,2,3,4,6,8,12,24',
                    explanation: 'Faktor adalah semua bilangan yang bisa membagi habis suatu bilangan. 24 bisa dibagi habis oleh 1, 2, 3, 4, 6, 8, 12, dan 24.'
                },
                {
                    question: 'Lima kelipatan pertama dari bilangan 7 adalah...',
                    image: null,
                    options: ['7,14,21,28,35', '7,14,20,27,34', '1,7,14,21,28', '5,10,15,20,25'],
                    correctAnswer: '7,14,21,28,35',
                    explanation: 'Kelipatan didapat dari hasil perkalian bilangan tersebut dengan 1, 2, 3, 4, 5, dan seterusnya. (7x1, 7x2, 7x3, 7x4, 7x5).'
                },
                {
                    question: 'Faktor Persekutuan Terbesar (FPB) dari 18 dan 24 adalah...',
                    image: null,
                    options: ['3', '6', '9', '12'],
                    correctAnswer: '6',
                    explanation: 'Faktor 18: {1,2,3,6,9,18}. Faktor 24: {1,2,3,4,6,8,12,24}. Faktor persekutuan (yang sama): {1,2,3,6}. Yang terbesar adalah 6.'
                },
                {
                    question: 'Manakah dari bilangan berikut yang merupakan bilangan prima?',
                    image: null,
                    options: ['15', '21', '13', '9'],
                    correctAnswer: '13',
                    explanation: 'Bilangan prima adalah bilangan yang hanya bisa dibagi oleh 1 dan dirinya sendiri. 15, 21, dan 9 bisa dibagi oleh angka lain (misal: 3), sedangkan 13 tidak bisa.'
                }
            ]
        },
        {
            title: 'Pengukuran Sudut',
            description: 'Mengenal jenis-jenis sudut (lancip, siku-siku, tumpul).',
            questions: [
                {
                    question: 'Jarum jam yang menunjukkan pukul 03.00 membentuk sudut...',
                    image: null,
                    options: ['Lancip', 'Siku-siku', 'Tumpul', 'Lurus'],
                    correctAnswer: 'Siku-siku',
                    explanation: 'Pada pukul 03.00, jarum jam panjang menunjuk angka 12 dan jarum pendek menunjuk angka 3. Sudut yang terbentuk adalah sudut siku-siku, yaitu tepat 90°.'
                },
                {
                    question: 'Sudut yang besarnya tepat 90° disebut sudut...',
                    image: null,
                    options: ['Lancip', 'Siku-siku', 'Tumpul', 'Lurus'],
                    correctAnswer: 'Siku-siku',
                    explanation: 'Sudut siku-siku (right angle) adalah sebutan untuk sudut yang besarnya pas 90 derajat.'
                },
                {
                    question: 'Sudut yang besarnya kurang dari 90° disebut sudut...',
                    image: null,
                    options: ['Lancip', 'Siku-siku', 'Tumpul', 'Refleks'],
                    correctAnswer: 'Lancip',
                    explanation: 'Sudut lancip (acute angle) adalah sebutan untuk semua sudut yang besarnya antara 0 dan 90 derajat.'
                },
                {
                    question: 'Sebuah sudut yang besarnya 125° termasuk jenis sudut...',
                    image: null,
                    options: ['Lancip', 'Siku-siku', 'Tumpul', 'Lurus'],
                    correctAnswer: 'Tumpul',
                    explanation: 'Sudut tumpul (obtuse angle) adalah sebutan untuk sudut yang besarnya lebih dari 90 derajat tetapi kurang dari 180 derajat.'
                },
                {
                    question: 'Besar sudut lurus adalah...',
                    image: null,
                    options: ['90°', '360°', '45°', '180°'],
                    correctAnswer: '180°',
                    explanation: 'Sudut lurus, seperti sebuah garis lurus, memiliki besar tepat 180 derajat.'
                }
            ]
        }
    ]
},
    5: { // Kelas 5
    className: 'Kelas 5 SD',
    chapters: [
        {
            title: 'Operasi Pecahan',
            description: 'Penjumlahan dan pengurangan berbagai bentuk pecahan.',
            questions: [
                {
                    question: 'Hasil dari 2/5 + 1/4 adalah...',
                    image: null,
                    options: ['3/9', '3/20', '13/20', '8/20'],
                    correctAnswer: '13/20',
                    explanation: 'Untuk menjumlahkan pecahan, samakan penyebutnya. KPK dari 5 dan 4 adalah 20. Maka, (2/5) menjadi (8/20) dan (1/4) menjadi (5/20). Hasilnya 8/20 + 5/20 = 13/20.'
                },
                {
                    question: 'Hasil dari 2 1/3 + 3/4 adalah...',
                    image: null,
                    options: ['3 1/12', '2 4/7', '3 1/7', '2 1/12'],
                    correctAnswer: '3 1/12',
                    explanation: 'Ubah ke pecahan biasa: 2 1/3 = 7/3. Samakan penyebut (KPK 3 & 4 adalah 12): 7/3 = 28/12 dan 3/4 = 9/12. Jumlahkan: 28/12 + 9/12 = 37/12. Ubah kembali ke pecahan campuran: 37 ÷ 12 = 3 sisa 1, jadi 3 1/12.'
                },
                {
                    question: 'Hasil pengurangan dari 7/8 - 1/2 adalah...',
                    image: null,
                    options: ['6/6', '3/8', '6/8', '1/2'],
                    correctAnswer: '3/8',
                    explanation: 'Samakan penyebutnya menjadi 8. Pecahan 1/2 menjadi 4/8. Maka, 7/8 - 4/8 = 3/8.'
                },
                {
                    question: 'Hasil dari 2,5 + 0,75 adalah...',
                    image: null,
                    options: ['2,80', '3,25', '9,00', '3,15'],
                    correctAnswer: '3,25',
                    explanation: 'Saat menjumlahkan desimal, luruskan tanda komanya. 2,50 + 0,75 = 3,25.'
                },
                {
                    question: 'Seutas tali panjangnya 5,8 meter. Tali tersebut dipotong 2,25 meter. Sisa panjang tali adalah...',
                    image: null,
                    options: ['3,55 meter', '3,65 meter', '3,05 meter', '8,05 meter'],
                    correctAnswer: '3,55 meter',
                    explanation: 'Luruskan tanda koma untuk pengurangan: 5,80 - 2,25 = 3,55 meter.'
                }
            ]
        },
        {
            title: 'Perkalian & Pembagian Pecahan',
            description: 'Operasi perkalian dan pembagian pecahan serta desimal.',
            questions: [
                {
                    question: 'Hasil dari 3/4 × 2/5 adalah...',
                    image: null,
                    options: ['5/9', '6/20', '3/10', '8/15'],
                    correctAnswer: '3/10',
                    explanation: 'Untuk perkalian pecahan, kalikan pembilang dengan pembilang (3×2=6) dan penyebut dengan penyebut (4×5=20). Hasilnya 6/20, yang bisa disederhanakan menjadi 3/10.'
                },
                {
                    question: 'Hasil dari 2 1/2 × 4/5 adalah...',
                    image: null,
                    options: ['2', '10/10', '1 1/2', '2 4/10'],
                    correctAnswer: '2',
                    explanation: 'Ubah pecahan campuran menjadi pecahan biasa: 2 1/2 = 5/2. Lalu kalikan: 5/2 × 4/5 = 20/10. Hasilnya adalah 2.'
                },
                {
                    question: 'Hasil dari 3,5 × 0,2 adalah...',
                    image: null,
                    options: ['7,0', '0,07', '0,7', '70'],
                    correctAnswer: '0,7',
                    explanation: 'Kalikan seperti biasa: 35 × 2 = 70. Karena ada total dua angka di belakang koma (satu dari 3,5 dan satu dari 0,2), maka hasilnya adalah 0,70 atau 0,7.'
                },
                {
                    question: 'Hasil dari 4,8 ÷ 0,6 adalah...',
                    image: null,
                    options: ['0,8', '8', '80', '0,08'],
                    correctAnswer: '8',
                    explanation: 'Untuk mempermudah, hilangkan koma dengan mengalikan keduanya dengan 10. Maka operasinya menjadi 48 ÷ 6, yang hasilnya adalah 8.'
                },
                {
                    question: 'Sebuah tong berisi 20 liter air akan dimasukkan ke botol bervolume 1/2 liter. Berapa botol yang dibutuhkan?',
                    image: null,
                    options: ['10 botol', '20 botol', '30 botol', '40 botol'],
                    correctAnswer: '40 botol',
                    explanation: 'Operasinya adalah 20 dibagi 1/2. Pembagian dengan pecahan sama dengan perkalian dengan kebalikannya: 20 × 2/1 = 40. Jadi, dibutuhkan 40 botol.'
                }
            ]
        },
        {
            title: 'Kecepatan, Jarak, Waktu',
            description: 'Hubungan antara kecepatan, jarak, dan waktu.',
            questions: [
                {
                    question: 'Sebuah mobil melaju dengan kecepatan 60 km/jam. Berapa jarak yang ditempuh dalam 3 jam?',
                    image: null,
                    options: ['20 km', '63 km', '120 km', '180 km'],
                    correctAnswer: '180 km',
                    explanation: 'Rumus Jarak = Kecepatan × Waktu. Jadi, jarak yang ditempuh adalah 60 km/jam × 3 jam = 180 km.'
                },
                {
                    question: 'Rumus untuk mencari kecepatan adalah...',
                    image: null,
                    options: ['Jarak ÷ Waktu', 'Jarak × Waktu', 'Waktu ÷ Jarak', 'Jarak + Waktu'],
                    correctAnswer: 'Jarak ÷ Waktu',
                    explanation: 'Kecepatan didefinisikan sebagai jarak yang ditempuh dalam satu satuan waktu, maka rumusnya adalah Jarak dibagi Waktu.'
                },
                {
                    question: 'Rina berlari 200 meter dalam 50 detik. Kecepatan lari Rina adalah...',
                    image: null,
                    options: ['4 m/detik', '5 m/detik', '10 m/detik', '40 m/detik'],
                    correctAnswer: '4 m/detik',
                    explanation: 'Kecepatan = Jarak ÷ Waktu. Jadi, 200 meter ÷ 50 detik = 4 meter/detik.'
                },
                {
                    question: 'Ayah pergi ke kantor berjarak 30 km dengan kecepatan 60 km/jam. Waktu yang dibutuhkan adalah...',
                    image: null,
                    options: ['1 jam', '2 jam', '30 menit', '15 menit'],
                    correctAnswer: '30 menit',
                    explanation: 'Waktu = Jarak ÷ Kecepatan. Jadi, 30 km ÷ 60 km/jam = 0,5 jam. Setengah jam sama dengan 30 menit.'
                },
                {
                    question: 'Ubahlah satuan kecepatan berikut: 36 km/jam = ... m/detik.',
                    image: null,
                    options: ['1 m/detik', '10 m/detik', '36 m/detik', '100 m/detik'],
                    correctAnswer: '10 m/detik',
                    explanation: 'Caranya: 36 km = 36.000 meter, dan 1 jam = 3.600 detik. Maka, 36.000 meter ÷ 3.600 detik = 10 m/detik.'
                }
            ]
        }
    ]
},
    6: { // Kelas 6
    className: 'Kelas 6 SD',
    chapters: [
        {
            title: 'Bilangan Bulat',
            description: 'Operasi hitung pada bilangan bulat positif dan negatif.',
            questions: [
                {
                    question: 'Hasil dari -8 + 15 adalah...',
                    image: null,
                    options: ['-23', '7', '-7', '23'],
                    correctAnswer: '7',
                    explanation: 'Bayangkan Anda punya hutang 8, lalu Anda membayar 15. Hutang Anda lunas dan Anda punya sisa 7.'
                },
                {
                    question: 'Hasil dari 7 - (-4) adalah...',
                    image: null,
                    options: ['3', '-3', '11', '-11'],
                    correctAnswer: '11',
                    explanation: 'Mengurangi bilangan negatif sama dengan menjumlahkan bilangan positifnya. Jadi, 7 - (-4) sama dengan 7 + 4 = 11.'
                },
                {
                    question: 'Hasil dari -6 × (-9) adalah...',
                    image: null,
                    options: ['-54', '54', '-15', '15'],
                    correctAnswer: '54',
                    explanation: 'Perkalian dua bilangan negatif akan menghasilkan bilangan positif. Jadi, 6 × 9 = 54.'
                },
                {
                    question: 'Hasil dari 50 ÷ (-5) adalah...',
                    image: null,
                    options: ['10', '-10', '45', '-45'],
                    correctAnswer: '-10',
                    explanation: 'Pembagian bilangan positif dengan bilangan negatif akan menghasilkan bilangan negatif. 50 dibagi 5 adalah 10, jadi hasilnya -10.'
                },
                {
                    question: 'Hasil dari -15 + (10 × 2) - (18 ÷ (-3)) adalah...',
                    image: null,
                    options: ['1', '-1', '11', '-11'],
                    correctAnswer: '11',
                    explanation: 'Kerjakan perkalian dan pembagian dulu: (10×2)=20 dan (18÷(-3))=-6. Maka menjadi -15 + 20 - (-6), yang sama dengan -15 + 20 + 6 = 11.'
                }
            ]
        },
        {
            title: 'Lingkaran',
            description: 'Menghitung keliling dan luas lingkaran.',
            questions: [
                {
                    question: 'Sebuah lingkaran memiliki jari-jari (r) 7 cm. Panjang diameternya (d) adalah...',
                    image: null,
                    options: ['3.5 cm', '7 cm', '14 cm', '49 cm'],
                    correctAnswer: '14 cm',
                    explanation: 'Diameter adalah dua kali panjang jari-jari (d = 2r). Jadi, 2 × 7 cm = 14 cm.'
                },
                {
                    question: 'Keliling sebuah roda dengan diameter 42 cm adalah... (π = 22/7)',
                    image: null,
                    options: ['132 cm', '88 cm', '154 cm', '1386 cm'],
                    correctAnswer: '132 cm',
                    explanation: 'Rumus Keliling = π × d. Maka, (22/7) × 42 cm = 22 × (42/7) cm = 22 × 6 cm = 132 cm.'
                },
                {
                    question: 'Luas sebuah taman lingkaran dengan jari-jari 10 meter adalah... (π = 3,14)',
                    image: null,
                    options: ['31,4 m²', '62,8 m²', '314 m²', '100 m²'],
                    correctAnswer: '314 m²',
                    explanation: 'Rumus Luas = π × r². Maka, 3,14 × 10 m × 10 m = 314 m².'
                },
                {
                    question: 'Sebuah jam dinding lingkaran memiliki keliling 88 cm. Jari-jarinya adalah... (π = 22/7)',
                    image: null,
                    options: ['7 cm', '14 cm', '22 cm', '28 cm'],
                    correctAnswer: '14 cm',
                    explanation: 'Dari rumus Keliling = 2 × π × r, kita dapat mencari r = Keliling / (2 × π). Maka, r = 88 / (2 × 22/7) = 88 / (44/7) = 14 cm.'
                },
                {
                    question: 'Garis lurus yang menghubungkan dua titik pada lingkaran dan melalui titik pusat disebut...',
                    image: null,
                    options: ['Jari-jari', 'Diameter', 'Tali Busur', 'Apotema'],
                    correctAnswer: 'Diameter',
                    explanation: 'Diameter adalah tali busur terpanjang pada sebuah lingkaran yang melewati titik pusat.'
                }
            ]
        },
        {
            title: 'Bangun Ruang',
            description: 'Menghitung volume kubus dan balok.',
            questions: [
                {
                    question: 'Volume sebuah kubus yang panjang sisinya 8 cm adalah...',
                    image: null,
                    options: ['64 cm³', '24 cm³', '512 cm³', '128 cm³'],
                    correctAnswer: '512 cm³',
                    explanation: 'Rumus Volume Kubus = sisi × sisi × sisi (s³). Jadi, 8 cm × 8 cm × 8 cm = 512 cm³.'
                },
                {
                    question: 'Volume akuarium berbentuk balok dengan panjang 50 cm, lebar 30 cm, dan tinggi 40 cm adalah...',
                    image: null,
                    options: ['120 cm³', '6.000 cm³', '60.000 cm³', '1.200 cm³'],
                    correctAnswer: '60.000 cm³',
                    explanation: 'Rumus Volume Balok = panjang × lebar × tinggi. Maka, 50 cm × 30 cm × 40 cm = 60.000 cm³.'
                },
                {
                    question: 'Volume sebuah kotak kado berbentuk kubus adalah 1.000 cm³. Panjang sisinya adalah...',
                    image: null,
                    options: ['100 cm', '30 cm', '10 cm', '1 cm'],
                    correctAnswer: '10 cm',
                    explanation: 'Untuk mencari sisi dari volume kubus, kita gunakan akar pangkat tiga (∛). Akar pangkat tiga dari 1.000 adalah 10, karena 10 × 10 × 10 = 1.000.'
                },
                {
                    question: 'Sebuah balok memiliki ... rusuk.',
                    image: null,
                    options: ['6', '8', '10', '12'],
                    correctAnswer: '12',
                    explanation: 'Sebuah balok memiliki 12 rusuk (4 rusuk panjang, 4 rusuk lebar, dan 4 rusuk tinggi).'
                },
                {
                    question: 'Volume bak mandi balok 2.400 dm³. Jika panjangnya 20 dm dan lebarnya 10 dm, tingginya adalah...',
                    image: null,
                    options: ['10 dm', '12 dm', '24 dm', '200 dm'],
                    correctAnswer: '12 dm',
                    explanation: 'Tinggi = Volume / (panjang × lebar). Maka, 2.400 / (20 × 10) = 2.400 / 200 = 12 dm.'
                }
            ]
        }
    ]
},
    7: { // Kelas 7
    className: 'Kelas 7 SMP',
    chapters: [
        {
            title: 'Bilangan',
            description: 'Operasi campuran pada bilangan bulat dan pecahan.',
            questions: [
                {
                    question: 'Hasil dari -25 + (-17) - 10 adalah...',
                    image: null,
                    options: ['-52', '-2', '2', '52'],
                    correctAnswer: '-52',
                    explanation: 'Ini adalah penjumlahan dan pengurangan bilangan negatif. -25 ditambah -17 menjadi -42, kemudian dikurangi 10 lagi menjadi -52.'
                },
                {
                    question: 'Hasil dari 12 × (-5) + 80 ÷ (-4) adalah...',
                    image: null,
                    options: ['-40', '-60', '-80', '80'],
                    correctAnswer: '-80',
                    explanation: 'Kerjakan perkalian dan pembagian terlebih dahulu: 12 × (-5) = -60 dan 80 ÷ (-4) = -20. Kemudian jumlahkan hasilnya: -60 + (-20) = -80.'
                },
                {
                    question: 'Hasil dari 2 1/4 + 2/3 - 1 1/6 adalah...',
                    image: null,
                    options: ['1 3/4', '2 1/12', '1 1/2', '2 1/4'],
                    correctAnswer: '1 3/4',
                    explanation: 'Samakan semua penyebut menjadi 12. Maka: (2 3/12) + (8/12) - (1 2/12) = (2 11/12) - (1 2/12) = 1 9/12. Disederhanakan menjadi 1 3/4.'
                },
                {
                    question: 'Urutan pecahan berikut dari yang terkecil adalah...',
                    image: null,
                    options: ['7/10; 0,75; 78%; 4/5', '4/5; 78%; 0,75; 7/10', '0,75; 7/10; 4/5; 78%', '7/10; 78%; 0,75; 4/5'],
                    correctAnswer: '7/10; 0,75; 78%; 4/5',
                    explanation: 'Untuk membandingkan, ubah semua ke bentuk desimal: 7/10=0,70; 0,75=0,75; 78%=0,78; dan 4/5=0,80. Urutan dari yang terkecil adalah 0,70; 0,75; 0,78; 0,80.'
                },
                {
                    question: 'Hasil dari 1,25 × 2/5 ÷ 25% adalah...',
                    image: null,
                    options: ['0.5', '1', '2', '4'],
                    correctAnswer: '2',
                    explanation: 'Ubah semua ke bentuk pecahan: 5/4 × 2/5 ÷ 1/4. Kerjakan dari kiri: (5/4 × 2/5) = 10/20 = 1/2. Lalu 1/2 ÷ 1/4 = 1/2 × 4/1 = 4/2 = 2.'
                }
            ]
        },
        {
            title: 'Himpunan',
            description: 'Konsep dasar, notasi, dan operasi pada himpunan.',
            questions: [
                {
                    question: 'Anggota dari himpunan P = {x | 2 < x ≤ 10, x adalah bilangan genap} adalah...',
                    image: null,
                    options: ['{2,4,6,8,10}', '{4,6,8}', '{4,6,8,10}', '{3,5,7,9}'],
                    correctAnswer: '{4,6,8,10}',
                    explanation: 'Kita mencari bilangan genap yang lebih besar dari 2 (berarti 2 tidak termasuk) dan kurang dari atau sama dengan 10 (berarti 10 termasuk).'
                },
                {
                    question: 'Jika A adalah himpunan huruf vokal pada kata "MATEMATIKA", maka n(A) adalah...',
                    image: null,
                    options: ['1', '2', '3', '5'],
                    correctAnswer: '3',
                    explanation: 'Huruf vokal dalam "MATEMATIKA" adalah A, E, I. Meskipun A muncul 3 kali, dalam himpunan, setiap anggota unik hanya dihitung sekali. Jadi, anggotanya {A, E, I} dan banyaknya anggota, n(A), adalah 3.'
                },
                {
                    question: 'Jika A = {1,2,3,4,5} dan B = {4,5,6,7}, maka A ∪ B (gabungan) adalah...',
                    image: null,
                    options: ['{4,5}', '{1,2,3,6,7}', '{1,2,3,4,5,6,7}', '{}'],
                    correctAnswer: '{1,2,3,4,5,6,7}',
                    explanation: 'Gabungan (Union) adalah himpunan yang berisi semua anggota dari himpunan A dan himpunan B, dengan anggota yang sama hanya ditulis sekali.'
                },
                {
                    question: 'Jika S = {1,2..10} dan A = {2,3,5,7}, maka komplemen A (Aᶜ) adalah...',
                    image: null,
                    options: ['{2,3,5,7}', '{1,4,6,8,9}', '{1,4,6,8,9,10}', '{1,9}'],
                    correctAnswer: '{1,4,6,8,9,10}',
                    explanation: 'Komplemen A adalah himpunan semua anggota Semesta (S) yang bukan merupakan anggota A.'
                },
                {
                    question: 'Dari 30 siswa, 18 gemar sepak bola, 15 gemar basket, dan 5 gemar keduanya. Banyak siswa yang tidak gemar keduanya adalah...',
                    image: null,
                    options: ['2 siswa', '3 siswa', '5 siswa', '7 siswa'],
                    correctAnswer: '2 siswa',
                    explanation: 'Yang hanya suka bola: 18-5=13. Yang hanya suka basket: 15-5=10. Total siswa yang suka salah satu atau keduanya: 13+10+5=28. Yang tidak suka keduanya: 30 (total siswa) - 28 = 2 siswa.'
                }
            ]
        },
        {
            title: 'Bentuk Aljabar',
            description: 'Operasi penjumlahan dan pengurangan bentuk aljabar.',
            questions: [
                {
                    question: 'Koefisien dari x pada bentuk aljabar 5x² - 3x + 7 adalah...',
                    image: null,
                    options: ['5', '-3', '3', '7'],
                    correctAnswer: '-3',
                    explanation: 'Koefisien adalah angka yang menempel pada variabel. Angka yang menempel pada variabel x adalah -3 (tanda negatifnya ikut serta).'
                },
                {
                    question: 'Bentuk sederhana dari 4p + 9q - 2p - 5q adalah...',
                    image: null,
                    options: ['2p + 4q', '6p + 14q', '2p - 4q', '6p - 14q'],
                    correctAnswer: '2p + 4q',
                    explanation: 'Kelompokkan suku sejenis: (4p - 2p) dan (9q - 5q). Hasilnya adalah 2p + 4q.'
                },
                {
                    question: 'Hasil pengurangan (2a - 5b) dari (8a + 3b) adalah...',
                    image: null,
                    options: ['6a - 2b', '6a + 8b', '-6a - 8b', '10a - 2b'],
                    correctAnswer: '6a + 8b',
                    explanation: 'Artinya: (8a + 3b) - (2a - 5b) = 8a + 3b - 2a + 5b. Kelompokkan suku sejenis menjadi (8a-2a) + (3b+5b) = 6a + 8b.'
                },
                {
                    question: 'Bentuk sederhana dari 5(2y - 3) adalah...',
                    image: null,
                    options: ['10y - 3', '10y - 8', '7y - 15', '10y - 15'],
                    correctAnswer: '10y - 15',
                    explanation: 'Gunakan sifat distributif. Kalikan 5 dengan setiap suku di dalam kurung: 5 × 2y = 10y, dan 5 × (-3) = -15.'
                },
                {
                    question: 'Jika p = -2 dan q = 3, maka nilai dari 4p + 2q - 1 adalah...',
                    image: null,
                    options: ['-3', '3', '-1', '1'],
                    correctAnswer: '-3',
                    explanation: 'Ganti (substitusi) setiap variabel dengan nilainya: 4(-2) + 2(3) - 1 = -8 + 6 - 1 = -3.'
                }
            ]
        }
    ]
},
    8: { // Kelas 8
    className: 'Kelas 8 SMP',
    chapters: [
        {
            title: 'Pola Bilangan',
            description: 'Menentukan suku berikutnya atau suku ke-n dari suatu barisan.',
            questions: [
                {
                    question: 'Dua suku berikutnya dari barisan bilangan 3, 5, 8, 12, ... adalah...',
                    image: null,
                    options: ['16, 20', '17, 22', '17, 23', '16, 21'],
                    correctAnswer: '17, 23',
                    explanation: 'Pola barisan ini adalah penjumlahan berurutan: 3(+2)=5, 5(+3)=8, 8(+4)=12. Selanjutnya adalah 12(+5)=17, dan 17(+6)=23.'
                },
                {
                    question: 'Rumus suku ke-n (Un) dari barisan 80, 75, 70, 65, ... adalah...',
                    image: null,
                    options: ['Un = 80 - 5n', 'Un = 85 - 5n', 'Un = 80 + 5n', 'Un = 75 + 5n'],
                    correctAnswer: 'Un = 85 - 5n',
                    explanation: 'Ini adalah barisan aritmetika dengan suku pertama (a)=80 dan beda (b)=-5. Rumus Un = a + (n-1)b = 80 + (n-1)(-5) = 80 - 5n + 5 = 85 - 5n.'
                },
                {
                    question: 'Suku ke-15 dari barisan aritmetika dengan suku pertama 7 dan beda 3 adalah...',
                    image: null,
                    options: ['45', '49', '52', '55'],
                    correctAnswer: '49',
                    explanation: 'Menggunakan rumus Un = a + (n-1)b. Maka, U15 = 7 + (15-1)×3 = 7 + (14×3) = 7 + 42 = 49.'
                },
                {
                    question: 'Jumlah bilangan pada baris ke-7 dari pola bilangan segitiga Pascal adalah...',
                    image: null,
                    options: ['16', '32', '64', '128'],
                    correctAnswer: '64',
                    explanation: 'Jumlah bilangan pada baris ke-n dari segitiga Pascal adalah 2^(n-1). Untuk baris ke-7, jumlahnya adalah 2^(7-1) = 2^6 = 64.'
                },
                {
                    question: 'Rasio (r) dari barisan geometri: 2, 6, 18, 54, ... adalah...',
                    image: null,
                    options: ['2', '3', '4', '6'],
                    correctAnswer: '3',
                    explanation: 'Rasio pada barisan geometri didapat dengan membagi suku setelahnya dengan suku sebelumnya. r = 6 ÷ 2 = 3.'
                }
            ]
        },
        {
            title: 'Koordinat Kartesius',
            description: 'Memahami posisi titik pada bidang Kartesius.',
            questions: [
                {
                    question: 'Pada titik koordinat A(-5, 7), angka 7 disebut sebagai...',
                    image: null,
                    options: ['Absis', 'Ordinat', 'Kuadran', 'Asal'],
                    correctAnswer: 'Ordinat',
                    explanation: 'Dalam koordinat (x, y), x disebut Absis dan y disebut Ordinat. Jadi, 7 adalah Ordinat.'
                },
                {
                    question: 'Jika titik P(2,3), Q(-4,3), R(-4,-1), dan S(2,-1) dihubungkan, bangun yang terbentuk adalah...',
                    image: null,
                    options: ['Persegi', 'Jajar Genjang', 'Persegi Panjang', 'Trapesium'],
                    correctAnswer: 'Persegi Panjang',
                    explanation: 'Dengan memvisualisasikan titik-titik tersebut, akan terbentuk sebuah bangun dengan sisi-sisi yang berhadapan sama panjang dan semua sudutnya 90°, yaitu persegi panjang.'
                },
                {
                    question: 'Titik yang berada di Kuadran III adalah...',
                    image: null,
                    options: ['(4, 5)', '(-4, 5)', '(-4, -5)', '(4, -5)'],
                    correctAnswer: '(-4, -5)',
                    explanation: 'Kuadran III adalah area pada bidang Kartesius di mana nilai koordinat x dan y keduanya negatif.'
                },
                {
                    question: 'Berapakah jarak titik C(6, 8) dari sumbu-Y?',
                    image: null,
                    options: ['2 satuan', '6 satuan', '8 satuan', '10 satuan'],
                    correctAnswer: '6 satuan',
                    explanation: 'Jarak sebuah titik dari sumbu-Y adalah nilai absolut dari koordinat x-nya. Jadi, jaraknya adalah 6 satuan.'
                },
                {
                    question: 'Garis yang melalui titik K(2, -5) dan L(-3, -5) adalah garis yang...',
                    image: null,
                    options: ['Sejajar sumbu-X', 'Sejajar sumbu-Y', 'Memotong sumbu-X dan Y', 'Melalui titik (0,0)'],
                    correctAnswer: 'Sejajar sumbu-X',
                    explanation: 'Karena kedua titik memiliki nilai ordinat (y) yang sama, yaitu -5, maka garis yang terbentuk adalah garis horizontal yang sejajar dengan sumbu-X.'
                }
            ]
        },
        {
            title: 'Relasi dan Fungsi',
            description: 'Membedakan relasi dan fungsi, domain, kodomain, range.',
            questions: [
                {
                    question: 'Manakah dari himpunan pasangan berurutan berikut yang merupakan fungsi dari A={1,2,3} ke B={a,b}?',
                    image: null,
                    options: ['{(1,a), (1,b), (2,a)}', '{(a,1), (b,2)}', '{(1,a), (2,b), (3,a)}', '{(1,a), (2,b)}'],
                    correctAnswer: '{(1,a), (2,b), (3,a)}',
                    explanation: 'Syarat sebuah fungsi dari A ke B adalah setiap anggota A harus memiliki pasangan tepat satu di B. Pilihan lain ada anggota A yang punya lebih dari satu pasangan atau tidak punya pasangan sama sekali.'
                },
                {
                    question: 'Diketahui suatu fungsi f(x) = 3x - 5. Nilai dari f(4) adalah...',
                    image: null,
                    options: ['7', '9', '12', '17'],
                    correctAnswer: '7',
                    explanation: 'Untuk mencari nilai f(4), ganti nilai x dengan 4 pada rumus fungsi: f(4) = 3(4) - 5 = 12 - 5 = 7.'
                },
                {
                    question: 'Diketahui relasi Sapi→Herbivora, Kucing→Karnivora, Elang→Karnivora. Range dari relasi tersebut adalah...',
                    image: null,
                    options: ['{Sapi, Kucing, Elang}', '{Herbivora, Karnivora, Omnivora}', '{Herbivora, Karnivora}', '{Sapi, Herbivora}'],
                    correctAnswer: '{Herbivora, Karnivora}',
                    explanation: 'Range (daerah hasil) adalah himpunan semua anggota kodomain (daerah kawan) yang memiliki pasangan di domain (daerah asal). Dalam kasus ini, hanya Herbivora dan Karnivora yang menjadi hasil pemetaan.'
                },
                {
                    question: 'Suatu fungsi didefinisikan g(x) = 10 - 2x. Jika g(a) = 4, maka nilai a adalah...',
                    image: null,
                    options: ['1', '2', '3', '4'],
                    correctAnswer: '3',
                    explanation: 'g(a) = 4 berarti 10 - 2a = 4. Pindahkan 10 ke kanan: -2a = 4 - 10 = -6. Maka, a = -6 / -2 = 3.'
                },
                {
                    question: 'Manakah dari relasi berikut yang BUKAN merupakan fungsi?',
                    image: null,
                    options: ['{(a,1), (b,1), (c,1)}', '{(1,a), (2,b), (3,c)}', '{(1,a), (2,a), (1,b)}', '{(a,1), (b,2), (c,3)}'],
                    correctAnswer: '{(1,a), (2,a), (1,b)}',
                    explanation: 'Relasi ini bukan fungsi karena anggota domain yaitu "1" memiliki dua pasangan yang berbeda di kodomain (yaitu a dan b). Ini melanggar aturan fungsi.'
                }
            ]
        }
    ]
},
    9: { // Kelas 9
    className: 'Kelas 9 SMP',
    chapters: [
        {
            title: 'Pangkat & Bentuk Akar',
            description: 'Menyederhanakan operasi bilangan berpangkat dan bentuk akar.',
            questions: [
                {
                    question: 'Hasil dari (2³)² × 2⁻⁵ adalah...',
                    image: null,
                    options: ['1', '2', '4', '8'],
                    correctAnswer: '2',
                    explanation: 'Gunakan sifat pangkat: (a^m)^n = a^(m×n) dan a^m × a^n = a^(m+n). Maka, (2³)² = 2⁶. Lalu, 2⁶ × 2⁻⁵ = 2^(6-5) = 2¹ = 2.'
                },
                {
                    question: 'Bentuk sederhana dari √75 + 2√12 - √27 adalah...',
                    image: null,
                    options: ['6√3', '5√3', '7√3', '12√3'],
                    correctAnswer: '6√3',
                    explanation: 'Sederhanakan setiap akar: √75=5√3, 2√12=2(2√3)=4√3, dan √27=3√3. Maka operasinya menjadi 5√3 + 4√3 - 3√3 = (5+4-3)√3 = 6√3.'
                },
                {
                    question: 'Nilai dari (81)^(3/4) adalah...',
                    image: null,
                    options: ['9', '18', '27', '36'],
                    correctAnswer: '27',
                    explanation: 'Pangkat (3/4) artinya akar pangkat 4, lalu hasilnya dipangkatkan 3. Akar pangkat 4 dari 81 adalah 3 (karena 3⁴=81). Kemudian 3 dipangkatkan 3 adalah 27.'
                },
                {
                    question: 'Bentuk rasional dari penyebut pecahan 6/√3 adalah...',
                    image: null,
                    options: ['2√3', '3√2', '√18', '6√3'],
                    correctAnswer: '2√3',
                    explanation: 'Kalikan pembilang dan penyebut dengan √3. Maka (6/√3) × (√3/√3) = 6√3 / 3. Kemudian 6 dibagi 3 adalah 2, sehingga hasilnya 2√3.'
                },
                {
                    question: 'Notasi ilmiah (bentuk baku) dari 23.080.000 adalah...',
                    image: null,
                    options: ['2,308 × 10⁷', '2,308 × 10⁶', '23,08 × 10⁶', '0,2308 × 10⁸'],
                    correctAnswer: '2,308 × 10⁷',
                    explanation: 'Bentuk baku mensyaratkan angka di depan koma hanya satu digit (bukan nol). Dari 23.080.000, koma digeser ke kiri sebanyak 7 kali untuk menjadi 2,308.'
                }
            ]
        },
        {
            title: 'Persamaan Kuadrat',
            description: 'Menentukan akar-akar persamaan kuadrat.',
            questions: [
                {
                    question: 'Himpunan penyelesaian dari persamaan kuadrat 2x² + 5x - 3 = 0 adalah...',
                    image: null,
                    options: ['{1/2, 3}', '{-1/2, 3}', '{1/2, -3}', '{-1/2, -3}'],
                    correctAnswer: '{1/2, -3}',
                    explanation: 'Persamaan tersebut dapat difaktorkan menjadi (2x - 1)(x + 3) = 0. Maka, akar-akarnya adalah 2x-1=0 -> x=1/2, dan x+3=0 -> x=-3.'
                },
                {
                    question: 'Jika x₁ dan x₂ adalah akar dari x² - 4x - 5 = 0, maka nilai x₁ + x₂ adalah...',
                    image: null,
                    options: ['-4', '4', '-5', '5'],
                    correctAnswer: '4',
                    explanation: 'Rumus jumlah akar-akar persamaan kuadrat (ax²+bx+c=0) adalah x₁+x₂ = -b/a. Dari persamaan, a=1 dan b=-4. Maka, -(-4)/1 = 4.'
                },
                {
                    question: 'Nilai diskriminan (D) dari persamaan kuadrat 3x² - 8x + 2 = 0 adalah...',
                    image: null,
                    options: ['40', '52', '76', '88'],
                    correctAnswer: '40',
                    explanation: 'Rumus diskriminan adalah D = b² - 4ac. Dari persamaan, a=3, b=-8, c=2. Maka, D = (-8)² - 4(3)(2) = 64 - 24 = 40.'
                },
                {
                    question: 'Persamaan kuadrat yang akar-akarnya 5 dan -2 adalah...',
                    image: null,
                    options: ['x² - 3x - 10 = 0', 'x² + 3x - 10 = 0', 'x² - 3x + 10 = 0', 'x² + 3x + 10 = 0'],
                    correctAnswer: 'x² - 3x - 10 = 0',
                    explanation: 'Gunakan rumus (x - x₁)(x - x₂) = 0. Maka, (x - 5)(x - (-2)) = (x - 5)(x + 2) = x² + 2x - 5x - 10 = x² - 3x - 10 = 0.'
                },
                {
                    question: 'Jenis akar dari persamaan x² + 6x + 9 = 0 adalah...',
                    image: null,
                    options: ['Real berbeda', 'Real kembar', 'Imajiner', 'Tidak punya akar'],
                    correctAnswer: 'Real kembar',
                    explanation: 'Cari nilai diskriminan D = b²-4ac = 6²-4(1)(9) = 36-36=0. Jika D=0, maka persamaan kuadrat memiliki akar-akar real yang kembar (sama).'
                }
            ]
        },
        {
            title: 'Fungsi Kuadrat',
            description: 'Menentukan sumbu simetri, titik puncak, dan grafik fungsi.',
            questions: [
                {
                    question: 'Persamaan sumbu simetri dari grafik fungsi f(x) = x² - 6x + 8 adalah...',
                    image: null,
                    options: ['x = -6', 'x = -3', 'x = 3', 'x = 6'],
                    correctAnswer: 'x = 3',
                    explanation: 'Rumus sumbu simetri untuk f(x) = ax² + bx + c adalah x = -b / 2a. Dari fungsi tersebut, a=1 dan b=-6. Maka, x = -(-6) / (2×1) = 6 / 2 = 3.'
                },
                {
                    question: 'Koordinat titik puncak dari grafik fungsi f(x) = 2x² - 4x + 1 adalah...',
                    image: null,
                    options: ['(1, -1)', '(-1, 1)', '(2, 1)', '(1, 2)'],
                    correctAnswer: '(1, -1)',
                    explanation: 'Sumbu simetri x = -b/2a = -(-4)/(2×2) = 1. Masukkan x=1 ke fungsi: y = 2(1)² - 4(1) + 1 = 2 - 4 + 1 = -1. Jadi titik puncaknya (1, -1).'
                },
                {
                    question: 'Grafik fungsi kuadrat f(x) = -x² + 2x + 3 memotong sumbu-Y di titik...',
                    image: null,
                    options: ['(0, -1)', '(0, 2)', '(3, 0)', '(0, 3)'],
                    correctAnswer: '(0, 3)',
                    explanation: 'Grafik memotong sumbu-Y saat nilai x = 0. Masukkan x=0 ke fungsi: y = -(0)² + 2(0) + 3 = 3. Jadi, titik potongnya adalah (0, 3).'
                },
                {
                    question: 'Berdasarkan nilai koefisien a pada f(x) = -3x² + 5x - 1, grafik parabola akan terbuka ke...',
                    image: null,
                    options: ['Atas', 'Bawah', 'Kanan', 'Kiri'],
                    correctAnswer: 'Bawah',
                    explanation: 'Nilai a (koefisien dari x²) adalah -3. Jika nilai a negatif (a < 0), maka grafik parabola akan terbuka ke bawah.'
                },
                {
                    question: 'Titik potong grafik f(x) = x² - x - 12 dengan sumbu-X adalah...',
                    image: null,
                    options: ['(-4,0) & (3,0)', '(4,0) & (-3,0)', '(-6,0) & (2,0)', '(6,0) & (-2,0)'],
                    correctAnswer: '(4,0) & (-3,0)',
                    explanation: 'Grafik memotong sumbu-X saat f(x)=0. Maka x² - x - 12 = 0 difaktorkan menjadi (x-4)(x+3)=0. Akarnya adalah x=4 dan x=-3. Titiknya (4,0) dan (-3,0).'
                }
            ]
        }
    ]
},
    10: { // Kelas 10
    className: 'Kelas 10 SMA/K',
    chapters: [
        {
            title: 'Eksponen & Logaritma',
            description: 'Menyelesaikan persamaan eksponen dan logaritma.',
            questions: [
                {
                    question: 'Nilai x yang memenuhi persamaan 5^(3x-2) = 625 adalah...',
                    image: null,
                    options: ['1', '2', '3', '4'],
                    correctAnswer: '2',
                    explanation: 'Samakan basisnya. 625 adalah 5⁴. Maka, 5^(3x-2) = 5⁴. Sehingga 3x - 2 = 4, yang berarti 3x = 6, dan x = 2.'
                },
                {
                    question: 'Nilai dari ²log 48 + ²log 3 - ²log 18 adalah...',
                    image: null,
                    options: ['2', '3', '4', '8'],
                    correctAnswer: '3',
                    explanation: 'Gunakan sifat logaritma: ²log((48 × 3) / 18) = ²log(144 / 18) = ²log 8. Karena 2³ = 8, maka hasilnya adalah 3.'
                },
                {
                    question: 'Nilai x yang memenuhi persamaan logaritma ³log(2x-1) = 2 adalah...',
                    image: null,
                    options: ['3', '4', '5', '6'],
                    correctAnswer: '5',
                    explanation: 'Ubah bentuk logaritma ke bentuk pangkat: 3² = 2x - 1. Maka, 9 = 2x - 1. Sehingga 10 = 2x, dan x = 5.'
                },
                {
                    question: 'Bentuk sederhana dari (q¹⁰)/(p¹²r⁴) adalah hasil dari penyederhanaan...',
                    image: null,
                    options: ['(p⁵q⁻²r³ / p⁻¹q³r)⁻²', '(p⁶q⁻⁵r²)²', '(p⁻¹²q¹⁰r⁻⁴)', '(p/q)¹⁰'],
                    correctAnswer: '(p⁵q⁻²r³ / p⁻¹q³r)⁻²',
                    explanation: 'Sederhanakan di dalam kurung dulu menjadi p⁶q⁻⁵r². Kemudian pangkatkan dengan -2 menjadi p⁻¹²q¹⁰r⁻⁴, atau (q¹⁰)/(p¹²r⁴).'
                },
                {
                    question: 'Jika ²log 3 = p dan ²log 5 = q, maka nilai dari ²log 45 adalah...',
                    image: null,
                    options: ['p² + q', '2p + q', 'p + 2q', 'pq²'],
                    correctAnswer: '2p + q',
                    explanation: 'Gunakan sifat logaritma: ²log 45 = ²log(9×5) = ²log(3²) + ²log 5 = 2(²log 3) + ²log 5 = 2p + q.'
                }
            ]
        },
        {
            title: 'SPLTV',
            description: 'Sistem Persamaan Linear Tiga Variabel.',
            questions: [
                {
                    question: 'Jika x+y=1, y+z=2, dan x+z=3, maka nilai dari x+y+z adalah...',
                    image: null,
                    options: ['3', '4', '5', '6'],
                    correctAnswer: '3',
                    explanation: 'Jumlahkan ketiga persamaan: (x+y)+(y+z)+(x+z) = 1+2+3 -> 2x+2y+2z = 6. Bagi kedua sisi dengan 2, didapat x+y+z = 3.'
                },
                {
                    question: 'Dari sistem persamaan: x+y=1, y+z=2, dan x+z=3, nilai z adalah...',
                    image: null,
                    options: ['0', '1', '2', '3'],
                    correctAnswer: '2',
                    explanation: 'Kita tahu x+y+z=3. Karena x+y=1, maka (x+y)+z=3 -> 1+z=3. Jadi, z=2.'
                },
                {
                    question: 'Harga 2 buku, 1 pensil = 9rb. Harga 1 buku, 2 pensil = 7.5rb. Harga 1 buku dan 1 pensil adalah...',
                    image: null,
                    options: ['4.500', '5.000', '5.500', '6.000'],
                    correctAnswer: '5.500',
                    explanation: 'Misal 2b+p=9000 dan b+2p=7500. Jumlahkan keduanya: 3b+3p=16500. Bagi 3, maka b+p=5500. Jadi harga 1 buku dan 1 pensil adalah Rp 5.500.'
                },
                {
                    question: 'Umur Adi, Budi, dan Cici jika dijumlahkan 54 tahun. Umur Adi 2 tahun lebih muda dari Budi. Umur Cici 5 tahun lebih tua dari Budi. Berapa umur Budi?',
                    image: null,
                    options: ['15 tahun', '17 tahun', '19 tahun', '22 tahun'],
                    correctAnswer: '17 tahun',
                    explanation: 'Misal A, B, C. A+B+C=54, A=B-2, C=B+5. Substitusi: (B-2)+B+(B+5)=54 -> 3B+3=54 -> 3B=51. Maka B = 17 tahun.'
                },
                {
                    question: 'Jika 1/x = 3, 1/y = -1, dan 1/z = 1, maka nilai dari x+y+z adalah...',
                    image: null,
                    options: ['1/3', '3', '-1/3', '5'],
                    correctAnswer: '1/3',
                    explanation: 'Jika 1/x=3 maka x=1/3. Jika 1/y=-1 maka y=-1. Jika 1/z=1 maka z=1. Jumlahnya: 1/3 + (-1) + 1 = 1/3.'
                }
            ]
        },
        {
            title: 'Fungsi Komposisi & Invers',
            description: 'Operasi komposisi dan menentukan invers suatu fungsi.',
            questions: [
                {
                    question: 'Diketahui f(x) = 3x - 1 dan g(x) = 2x² + 2. Maka (g ∘ f)(x) adalah...',
                    image: null,
                    options: ['18x²-12x+4', '6x²+5', '18x²-12x+2', '6x³-2x²+6x-2'],
                    correctAnswer: '18x²-12x+4',
                    explanation: '(g ∘ f)(x) = g(f(x)) = 2(3x-1)² + 2 = 2(9x²-6x+1) + 2 = 18x²-12x+2+2 = 18x²-12x+4.'
                },
                {
                    question: 'Invers dari fungsi f(x) = 2x + 5 adalah...',
                    image: null,
                    options: ['(x - 5) / 2', '(x + 5) / 2', '2x - 5', '5x - 2'],
                    correctAnswer: '(x - 5) / 2',
                    explanation: 'Misal y = 2x + 5. Ubah menjadi x = ... -> y - 5 = 2x -> x = (y - 5) / 2. Ganti y dengan x, maka f⁻¹(x) = (x - 5) / 2.'
                },
                {
                    question: 'Jika (f ∘ g)(x) = 4x + 6 dan f(x) = 2x - 4, maka g(x) adalah...',
                    image: null,
                    options: ['2x + 5', '2x + 10', '4x + 10', '4x - 5'],
                    correctAnswer: '2x + 5',
                    explanation: 'f(g(x)) = 4x+6 -> 2(g(x)) - 4 = 4x+6 -> 2(g(x)) = 4x+10. Maka g(x) = (4x+10)/2 = 2x+5.'
                },
                {
                    question: 'Jika f⁻¹(x) adalah invers dari f(x) = (x+4)/5, maka nilai f⁻¹(2) adalah...',
                    image: null,
                    options: ['4', '5', '6', '1.2'],
                    correctAnswer: '6',
                    explanation: 'Cari inversnya dulu: y=(x+4)/5 -> 5y=x+4 -> x=5y-4. Jadi f⁻¹(x)=5x-4. Maka f⁻¹(2) = 5(2)-4 = 10-4 = 6.'
                },
                {
                    question: 'Jika g(x) = x-2 dan (f ∘ g)(x) = x²-4x+1, maka f(x) adalah...',
                    image: null,
                    options: ['x² - 3', 'x² + 2', 'x² - 4x - 2', 'x² + 1'],
                    correctAnswer: 'x² - 3',
                    explanation: 'Misal y=g(x)=x-2, maka x=y+2. Ganti x di (f∘g)(x) dengan (y+2): f(y) = (y+2)²-4(y+2)+1 = y²+4y+4-4y-8+1 = y²-3. Jadi f(x)=x²-3.'
                }
            ]
        }
    ]
}
};

// --- LOGIKA APLIKASI ---

// PERBAIKAN: Variabel baru untuk melacak soal yang sudah dijawab
let answeredStatus = {};

const screens = {
    classSelection: document.getElementById('class-selection-screen'),
    chapterSelection: document.getElementById('chapter-selection-screen'),
    questionNumber: document.getElementById('question-number-screen'),
    quiz: document.getElementById('quiz-screen')
};

const classGrid = document.getElementById('class-grid');
const chapterGrid = document.getElementById('chapter-grid');
const chapterTitle = document.getElementById('chapter-title');
const questionNumberGrid = document.getElementById('question-number-grid');
const questionNumberTitle = document.getElementById('question-number-title');
const backToChaptersButton = document.getElementById('back-to-chapters-button');
const backToClassesButton = document.getElementById('back-to-classes-button');
const questionBox = document.getElementById('question-box');
const questionText = document.getElementById('question-text');
const questionImage = document.getElementById('question-image');
const optionsGrid = document.getElementById('options-grid');
const explanationBox = document.getElementById('explanation-box');
const explanationTitle = document.getElementById('explanation-title');
const explanationText = document.getElementById('explanation-text');
const nextButton = document.getElementById('next-question-button');
const homeButton = document.getElementById('home-button');

let currentClass = null;
let currentChapter = null;
let currentQuestionIndex = 0;
let currentQuestions = [];
const colors = ['#1abc9c', '#3498db', '#9b59b6', '#e74c3c', '#f1c40f', '#2ecc71', '#e67e22', '#16a085', '#2980b9', '#8e44ad'];

function showScreen(screenKey) {
    Object.values(screens).forEach(screen => screen.classList.add('hidden'));
    screens[screenKey].classList.remove('hidden');
}

function createClassSelection() {
    classGrid.innerHTML = '';
    for (const classId in quizData) {
        const classInfo = quizData[classId];
        const classBox = document.createElement('div');
        classBox.className = 'grid-item';
        classBox.textContent = classInfo.className;
        classBox.style.backgroundColor = colors[classId % colors.length];
        classBox.onclick = () => selectClass(classId);
        classGrid.appendChild(classBox);
    }
}

function selectClass(classId) {
    currentClass = classId;
    const classInfo = quizData[classId];
    chapterTitle.textContent = `Pilih Bab - ${classInfo.className}`;
    chapterGrid.innerHTML = '';
    classInfo.chapters.forEach((chapter, index) => {
        const chapterBox = document.createElement('div');
        chapterBox.className = 'grid-item chapter-item';
        chapterBox.innerHTML = `<strong>${chapter.title}</strong><p>${chapter.description}</p>`;
        chapterBox.style.backgroundColor = colors[(index + 3) % colors.length];
        chapterBox.onclick = () => selectChapter(index);
        chapterGrid.appendChild(chapterBox);
    });
    showScreen('chapterSelection');
}

function selectChapter(chapterIndex) {
    currentChapter = chapterIndex;
    const chapter = quizData[currentClass].chapters[currentChapter];
    questionNumberTitle.textContent = `Pilih Soal - ${chapter.title}`;
    questionNumberGrid.innerHTML = '';

    // PERBAIKAN: Inisialisasi catatan jawaban untuk bab ini jika belum ada
    const chapterKey = `c${currentClass}-ch${currentChapter}`;
    if (!answeredStatus[chapterKey]) {
        answeredStatus[chapterKey] = new Array(chapter.questions.length).fill(false);
    }
    
    chapter.questions.forEach((q, index) => {
        const numberBox = document.createElement('div');
        numberBox.className = 'grid-item number-item';
        numberBox.textContent = `Soal ${index + 1}`;
        numberBox.style.backgroundColor = colors[(index + 6) % colors.length];
        
        // PERBAIKAN: Tambahkan class 'answered' jika soal sudah dijawab
        if (answeredStatus[chapterKey][index]) {
            numberBox.classList.add('answered');
        } else {
            // Hanya tambahkan fungsi klik jika soal belum dijawab
            numberBox.onclick = () => startQuizAt(index);
        }

        questionNumberGrid.appendChild(numberBox);
    });

    showScreen('questionNumber');
}

function startQuizAt(questionIndex) {
    currentQuestions = quizData[currentClass].chapters[currentChapter].questions;
    currentQuestionIndex = questionIndex;
    showScreen('quiz');
    displayQuestion();
}


function displayQuestion() {
    explanationBox.classList.add('hidden');
    
    const question = currentQuestions[currentQuestionIndex];
    questionBox.style.backgroundColor = colors[currentQuestionIndex % colors.length];
    questionText.textContent = question.question;

    if (question.image) {
        questionImage.src = question.image;
        questionImage.classList.remove('hidden');
    } else {
        questionImage.classList.add('hidden');
    }

    optionsGrid.innerHTML = '';
    question.options.forEach(option => {
        const optionButton = document.createElement('button');
        optionButton.className = 'option-button';
        optionButton.textContent = option;
        optionButton.style.borderColor = colors[currentQuestionIndex % colors.length];
        optionButton.onclick = () => checkAnswer(option, question.correctAnswer, question.explanation);
        optionsGrid.appendChild(optionButton);
    });
}

function checkAnswer(selectedAnswer, correctAnswer, explanation) {
    let isCorrect = selectedAnswer === correctAnswer;

    // PERBAIKAN: Tandai soal ini sebagai sudah dijawab
    const chapterKey = `c${currentClass}-ch${currentChapter}`;
    answeredStatus[chapterKey][currentQuestionIndex] = true;

    const optionButtons = optionsGrid.querySelectorAll('.option-button');
    optionButtons.forEach(button => {
        button.disabled = true;
        if (button.textContent === correctAnswer) {
            button.style.backgroundColor = '#d4efdf';
            button.style.borderColor = 'var(--correct-color)';
        }
        if (button.textContent === selectedAnswer && !isCorrect) {
            button.style.backgroundColor = '#fbeee6';
             button.style.borderColor = 'var(--wrong-color)';
        }
    });

    explanationTitle.textContent = isCorrect ? 'Jawaban Benar!' : 'Jawaban Kurang Tepat!';
    explanationText.innerHTML = explanation;
    explanationBox.style.backgroundColor = isCorrect ? '#e8f8f5' : '#fdedec';
    explanationBox.style.borderColor = isCorrect ? 'var(--correct-color)' : 'var(--wrong-color)';
    
    explanationBox.classList.remove('hidden');

    // Teks tombol akan selalu kembali ke pilihan soal setelah menjawab
    nextButton.textContent = "Kembali ke Pilihan Soal";
}

// PERBAIKAN: Fungsi tombol lanjut sekarang selalu kembali ke pilihan soal
nextButton.onclick = () => {
    // Memanggil ulang fungsi selectChapter untuk merefresh tampilan nomor soal
    selectChapter(currentChapter);
};

homeButton.onclick = () => {
    showScreen('classSelection');
};

backToClassesButton.onclick = () => {
    showScreen('classSelection');
};

backToChaptersButton.onclick = () => {
    showScreen('chapterSelection');
};

// Inisialisasi aplikasi
createClassSelection();