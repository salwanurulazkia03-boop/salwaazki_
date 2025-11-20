
        // Kode ini digunakan untuk menjalankan seluruh script setelah halaman web selesai dimuat, agar elemen-elemen HTML sudah siap digunakan. 
        document.addEventListener('DOMContentLoaded', function() {
            
            //  Kode ini digunakan untuk mengambil elemen layar kalkulator, gambar status, dan semua tombol kalkulator agar bisa diakses dan dimanipulasi lewat JavaScript. 
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  Kode ini digunakan untuk menyimpan URL gambar status kalkulator sesuai kondisinya (normal, sukses, atau error).
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              Fungsi ini digunakan untuk mengubah gambar status kalkulator sesuai kondisi yang diberikan (success, error, atau normal). 
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    // Bagian ini mengatur agar gambar kembali ke tampilan normal dengan teks “Status Kalkulator.” 
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              Digunakan untuk menghapus isi layar kalkulator dan mengembalikan gambar status ke normal. 
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              Digunakan untuk menghapus satu karakter terakhir dari layar kalkulator. 
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Digunakan untuk menambahkan angka atau simbol baru ke layar kalkulator sesuai tombol yang ditekan. 
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              Digunakan untuk menghitung hasil operasi matematika yang ada di layar kalkulator. 
             */
            function calculateResult() {
                //  Mengecek apakah layar kosong; jika ya, maka menampilkan gambar error dan pesan “Kosong!”. 
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  Menghapus layar secara otomatis setelah 1,5 detik dan menghentikan proses perhitungan. 
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  Mengubah simbol persen menjadi operasi /100 lalu menghitung hasil ekspresi matematika menggunakan eval().
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  Jelaskan Kodingan ini apa 
                    ); 
                    
                    //  Mengecek apakah hasilnya valid (bukan tak hingga atau error); jika valid, tampilkan hasil dan ubah gambar menjadi “sukses. 
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); // Menangkap kesalahan selama perhitungan, menampilkan pesan error di layar dan mengganti gambar status menjadi “error.” 
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); // Menghapus layar secara otomatis setelah 1,5 detik dan menghentikan proses perhitungan.
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  Memberikan fungsi klik pada setiap tombol kalkulator, agar tiap tombol melakukan aksi sesuai nilainya. 
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  Mengatur aksi berdasarkan tombol yang ditekan: C untuk hapus semua, DEL untuk hapus satu karakter, = untuk hitung hasil, dan default untuk menambah angka atau simbol ke layar. 
                    switch(value) {
                        case 'C':
                            //  berfungsi menghapus seluruh isi layar kalkulator.
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  berfungsi menghapus satu karakter terakhir dari layar. 
                            deleteLastChar();
                            break;
                        case '=':
                            //  berfungsi menghitung hasil operasi matematika yang ada di layar. 
                            calculateResult();
                            break;
                        default:
                            //  Kode ini mengecek apakah status gambar menunjukkan sukses atau error; jika ya, layar dikosongkan dulu, lalu menambahkan nilai tombol yang ditekan ke layar kalkulator. 
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Kode ini memungkinkan pengguna mengoperasikan kalkulator lewat keyboard. Jika tombol angka atau operator ditekan, nilainya ditampilkan; jika *Enter* atau `=` ditekan, hasil dihitung; tombol *Backspace* menghapus satu karakter; dan tombol *Escape* atau `C` menghapus seluruh tampilan.
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });