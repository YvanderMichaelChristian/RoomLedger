import * as readline from 'readline-sync'; // Import modul readline-sync


const standardRoomPrice: number = 300000; // Deklarasi harga per malam kamar Standard (Rp300.000)
const deluxeRoomPrice: number = 500000; // Deklarasi harga per malam kamar Deluxe (Rp500.000)
const suiteRoomPrice: number = 800000; // Deklarasi harga per malam kamar Suite (Rp800.000)
const spaPrice: number = 150000; // Deklarasi harga tetap layanan spa (Rp150.000)
const membershipDiscountsSilver: number = 50000; // Deklarasi potongan harga tetap untuk member Silver (Rp50.000)
const membershipDiscountsGold: number = 100000; // Deklarasi potongan harga tetap untuk member Gold (Rp100.000)
const membershipDiscountsPlatinum: number = 150000; // Deklarasi potongan harga tetap untuk member Platinum (Rp150.000)
const sevenNightsDiscount: number = 0.05; // Deklarasi diskon menginap lama sebesar 5% (berlaku untuk menginap 7 malam atau lebih)

interface Booking { // definisikan struktur data untuk satu data Booking
    id: number; // Nomor yang unik
    guestName: string; // Nama tamu
    roomType: string; // Tipe kamar: standard / deluxe / suite
    nights: number; // Jumlah hari menginap
    spaSelected: boolean; // benar jika spa dipilih
    membershipTier: string; // Membership: silver / gold / platinum
    totalPrice: number; // Harga akhir hasil perhitungan
} // Menutup definisi interface Booking

const bookings: Booking[] = []; // Array yang menyimpan semua data booking
let nextId: number = 1; // VAriabel penghitung ID

const asciiArt: string[] = [ // Deklarasi array string bernama asciiArt yang berisi baris-baris gambar
  "....................................................................................................",
  ".........                                                                                  .........",
  "...                                           +*++:       .. .....                               ...",
  "...                                      -+++**=:=+=---.                                         ...",
  "...                              -*****+-=++++====-----.-======.  :::....                        ...",
  "...                              =*-::::.....................-=: -######*.                       ...",
  "...                              =*-:-::-:-=====-:::..::-.::.-=: -%%##%%#.                       ...",
  "...                              =*-:::::..::...........:...  . .=-%%###*.                       ...",
  "...                              =+::+*#*-+#####***+++#*-.*####+=--                              ...",
  "...                              =+:.----:-------------:=##%*:+#=::**-  .-.                      ...",
  "...                              -+::=+*+-=*****+++===-.**#-+*#*.:*%%*#.                         ...",
  "...                              -+:.::::.:::::::::::...=++-*#%%##+*##*#                         ...",
  "...                              -+:.-=+-:-=====------::*#+:#*%#*==+###+=                        ...",
  "...                          =:  -=:....:..............=+**--*#++====-+*=.                       ...",
  "...                              :=...:-:..------:::..*+#+=. +**-=+*****+-    .                  ...",
  "...                        --==++===-.............. =++*+    .+******+=*++.                      ...",
  "...                        -+==+:=--:.:::.:------:.+=#+:.::.  -+*+==+===++:                      ...",
  "...                        =**+*-=---.............+=++       ..==+++++++=-                       ...",
  "...                        :--:-.:.:... :.......  --:  .- .. .:.:-=====-.                        ...",
  "...                              -=.                         .-.                                 ...",
  "...                              :--------------:::::::::::::::.  :                              ...",
  "..                                 ..............                 .                               ..",
  "                                                                                                    ",
  "                .====-                         .:              :+.                                  ",
  "                :@#  #%:.*@%-  -%@*: +**%*-%%= :*.    -++-  :++=*: -++=+. -++- .+-+.                ",
  "                :@@%@@*=@+  @%#@  =@+*@ :%# -@-:*.  .**==*++*  -*-++  =*:+*==*+:*:                  ",
  "                :@# =@+.#@#%@=-@%#@%.*% :%* -@-:*+++--*==+::*+=**::**+**:-*==+.:*.                  ",
  "                                                                  -=-=*+                            ",
  "                      ==.:.- .. =:.:   --:.::. :. -.-=.:.:  :-..= := .. =: =--                      "
]; // Menutup array asciiArt

function displayMainMenu(art: string[]): void { // Deklarasi fungsi yang menerima array string dan tidak mengembalikan nilai
  console.log(art.join("\n")); // Menggabungkan semua baris gambar dengan pemisah newline lalu print
} // Menutup fungsi displayMainMenu

displayMainMenu(asciiArt); // Memanggil fungsi untuk menampilkan gambar ASCII art di awal program

function showMenu(): void { // Fungsi TANPA parameter dan tidak mengembalikan nilai (void)
    console.log("\n========== HOTEL BOOKING MENU =========="); // Print judul menu
    console.log("1. Add Booking"); // Opsi 1: menambah Booking (Create)
    console.log("2. View All Bills"); // Opsi 2: melihat semua tagihan (Read)
    console.log("3. Update Booking"); // Opsi 3: mengubah Booking (Update)
    console.log("4. Cancel Booking"); // Opsi 4: membatalkan Booking (Delete)
    console.log("5. Find Booking"); // Opsi 5: mencari Booking (Find)
    console.log("6. Exit"); // Opsi 6: keluar dari program
    console.log("========================================"); // Print garis penutup menu
} // Menutup fungsi showMenu

function askMenuChoice(): string { // Fungsi yang mengembalikan pilihan menu User dalam bentuk string
    return readline.question("Choose an option (1-6): ").trim(); // Tanya input pilihan, hapus spasi di awal dan akhir, lalu mengembalikannya
} // Menutup fungsi askMenuChoice

function calculateTotalPrice(roomType: string, nights: number, spaSelected: boolean, tier: string): number { // Fungsi menghitung harga total dari tipe kamar, jumlah hari, pilihan spa, dan tingkat member
    let pricePerNight: number = 0; // Variabel untuk menyimpan harga kamar per hari, awalnya 0
    if (roomType === 'standard') pricePerNight = standardRoomPrice; // Jika tipe standard, pakai harga kamar Standard
    else if (roomType === 'deluxe') pricePerNight = deluxeRoomPrice; // Jika tipe deluxe, pakai harga kamar Deluxe
    else if (roomType === 'suite') pricePerNight = suiteRoomPrice; // Jika tipe suite, pakai harga kamar Suite

    let membershipDiscount: number = 0; // Variabel untuk menyimpan potongan harga member, awalnya 0
    if (tier === 'silver') membershipDiscount = membershipDiscountsSilver; // Jika member silver, pakai diskon Silver
    else if (tier === 'gold') membershipDiscount = membershipDiscountsGold; // Jika member gold, pakai diskon Gold
    else if (tier === 'platinum') membershipDiscount = membershipDiscountsPlatinum; // Jika member platinum, pakai diskon Platinum

    const roomSubtotal: number = pricePerNight * nights; // Subtotal kamar = harga per hari x jumlah hari
    const longStayDiscount: number = nights >= 7 ? roomSubtotal * sevenNightsDiscount : 0; // Jika menginap 7 hari atau lebih, diskon 5% dari subtotal kamar; jika tidak, 0
    const spaFee: number = spaSelected ? spaPrice : 0; // Biaya spa: sebesar harga spa jika dipilih, jika tidak 0
    return roomSubtotal - membershipDiscount - longStayDiscount + spaFee; // Mengembalikan total = subtotal - diskon member - diskon menginap lama + biaya spa
} // Menutup fungsi calculateTotalPrice

function calculateAveragePerNight(totalPrice: number, nights: number): number { // Fungsi menghitung rata-rata harga per hari
    return Math.round(totalPrice / nights); // Membagi total harga dengan jumlah hari lalu membulatkan ke bilangan bulat terdekat
} // Menutup fungsi calculateAveragePerNight

function printReceipt(guestName: string, roomType: string, nights: number, spaSelected: boolean, tier: string, totalPrice: number): void { // Fungsi mencetak struk berdasarkan data Booking
    console.log("==RECEIPT=="); // Print judul struk
    console.log("Guest Name: " + guestName); // Print nama tamu
    console.log("Room Type: " + roomType); // Print tipe kamar
    console.log("Number of Nights: " + nights); // Print jumlah malam
    console.log("Spa Service: " + (spaSelected ? "Yes" : "No")); // Print "Yes" jika spa dipilih, "No" jika tidak
    console.log("Membership Tier: " + tier); // Print tingkat member
    console.log("Average Price per Night: Rp" + calculateAveragePerNight(totalPrice, nights)); // Print rata-rata harga per malam hasil fungsi calculateAveragePerNight
    console.log("Total Price: Rp" + totalPrice); // Print total harga
} // Menutup fungsi printReceipt

function addBooking(): void { // Fungsi untuk menambah Booking baru
    let roomType: string, // Deklarasi variabel untuk menyimpan tipe kamar sebagai string (teks)
    numberOfNights: number, // Deklarasi variabel untuk menyimpan jumlah malam sebagai number (angka)
    spaSelected: boolean, // Deklarasi variabel untuk menyimpan pilihan spa sebagai boolean (true/false)
    membershipTier: string, // Deklarasi variabel untuk menyimpan tingkat member yang diketik User sebagai string (teks)
    guestName: string; // Deklarasi variabel untuk menyimpan nama tamu sebagai string (teks)

    guestName = readline.question("Enter Guest Name: ").trim(); // Tanya nama tamu dan membuang spasi di awal/akhir
        while (guestName === "") { // Memeriksa apakah nama tamu kosong
            console.log("Guest name must not be empty."); // Beri tahu bahwa nama tidak boleh kosong
            readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
            guestName = readline.question("Enter Guest Name: ").trim(); // Tanya nama tamu lagi
        } // Menutup blok validasi nama tamu

        console.log("==PRICES=="); // Print judul daftar harga
    console.log("1. Standard Room - Rp" + standardRoomPrice); // Print harga kamar Standard
    console.log("2. Deluxe Room - Rp" + deluxeRoomPrice); // Print harga kamar Deluxe
    console.log("3. Suite Room - Rp" + suiteRoomPrice); // Print harga kamar Suite
    console.log("4. Spa - Rp" + spaPrice); // Print harga spa

    roomType = readline.question("Enter room type (Standard/Deluxe/Suite): ").trim().toLowerCase(); // Tanya tipe kamar, membuang spasi, dan mengubah ke huruf kecil untuk cocok dengan case pada switch
        while (roomType !== 'standard' && roomType !== 'deluxe' && roomType !== 'suite') { // Memeriksa apakah input bukan salah satu tipe kamar yang valid
        console.log("Please Enter A Valid Room Type"); // Beri tahu User untuk memasukkan tipe kamar yang valid
        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
        roomType = readline.question("Enter room type (Standard/Deluxe/Suite): ").trim().toLowerCase(); // Tanya tipe kamar lagi
        } // Menutup blok validasi tipe kamar

    numberOfNights = Number(readline.question("Enter number of nights: ").trim()); // Tanya jumlah malam lalu mengubah teks menjadi angka (NaN jika bukan angka)
        while (!Number.isInteger(numberOfNights) || numberOfNights < 1) { // Memeriksa apakah bukan bilangan bulat atau kurang dari 1
        console.log("Please Enter A Valid Number"); // Beri tahu User untuk memasukkan angka yang valid
        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
        numberOfNights = Number(readline.question("Enter number of nights: ").trim()); // Tanya jumlah malam lagi
        } // Menutup blok validasi jumlah malam

    let spaAnswer = readline.question("Do you want to include spa service? (yes/no): ").trim().toLowerCase(); // Menanyakan apakah ingin spa, membuang spasi, dan mengubah jawaban ke huruf kecil
        while (spaAnswer !== 'yes' && spaAnswer !== 'no') { // Memeriksa apakah input bukan "yes" atau "no"
        console.log("Please Enter A Valid Answer"); // Beri tahu User untuk memasukkan jawaban yang valid
        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
        spaAnswer = readline.question("Do you want to include spa service? (yes/no): ").trim().toLowerCase(); // Tanya jawaban spa lagi
        } // Menutup blok validasi jawaban spa
    spaSelected = (spaAnswer === 'yes'); // Mengubah jawaban menjadi boolean: true jika "yes", false jika "no"

    console.log("Membership Tiers:"); // Print judul daftar tingkat member
    console.log("1. Silver"); // Print opsi member Silver
    console.log("2. Gold"); // Print opsi member Gold
    console.log("3. Platinum"); // Print opsi member Platinum

        membershipTier = readline.question("Enter membership tier (Silver/Gold/Platinum): ").trim().toLowerCase(); // Tanya tingkat member dan mengubah ke huruf kecil untuk cocok dengan case pada switch
        while (membershipTier !== 'silver' && membershipTier !== 'gold' && membershipTier !== 'platinum') { // Memeriksa apakah input bukan salah satu tingkat member yang valid
        console.log("Please Enter A Valid Membership Tier"); // Beri tahu User untuk memasukkan tingkat member yang valid
        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
        membershipTier = readline.question("Enter membership tier (Silver/Gold/Platinum): ").trim().toLowerCase(); // Tanya tingkat member lagi
        } // Menutup blok validasi tingkat member
    let totalPrice: number = 0; // Deklarasi variabel yang akan menyimpan harga akhir yang harus dibayar
    let roomPrice: number; // Deklarasi variabel yang akan menyimpan subtotal kamar (harga per malam x jumlah malam)
                    switch (roomType) { // Memilih cabang berdasarkan tipe kamar yang dimasukkan
                        case 'standard': // Dijalankan jika tipe kamar adalah "standard"
                            roomPrice = standardRoomPrice * numberOfNights; // Subtotal kamar = harga Standard x jumlah malam
                            switch (membershipTier) { // Memilih cabang berdasarkan tingkat member
                            case 'silver': { // Dijalankan jika tingkat member adalah "silver"
                                if (numberOfNights >= 7) { // Memeriksa apakah menginap 7 malam atau lebih (diskon menginap lama berlaku)
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsSilver + spaPrice - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Silver + spa - 5% dari kamar
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika 7+ malam dan tanpa spa
                                        totalPrice = roomPrice - membershipDiscountsSilver - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Silver - 5% dari kamar (tanpa biaya spa)
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk 7+ malam
                                } else { // Dijalankan jika menginap kurang dari 7 malam
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsSilver + spaPrice; // Total = kamar - diskon Silver + spa (tanpa diskon menginap lama)
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika kurang dari 7 malam dan tanpa spa
                                        totalPrice = roomPrice -= membershipDiscountsSilver; // Mengurangi roomPrice dengan diskon Silver (mengubah nilai roomPrice) lalu hasilnya disimpan ke totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk kurang dari 7 malam
                                } // Menutup if/else 7 malam
                            } // Menutup blok case 'silver'
                            break; // Keluar dari switch member untuk eksekusi tidak jatuh ke case berikutnya
                            case 'gold': { // Dijalankan jika tingkat member adalah "gold"
                                if (numberOfNights >= 7) { // Memeriksa apakah menginap 7 malam atau lebih
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsGold + spaPrice - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Gold + spa - 5% dari kamar
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika 7+ malam dan tanpa spa
                                        totalPrice = roomPrice - membershipDiscountsGold - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Gold - 5% dari kamar
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk 7+ malam
                                } else { // Dijalankan jika menginap kurang dari 7 malam
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsGold + spaPrice; // Total = kamar - diskon Gold + spa
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika kurang dari 7 malam dan tanpa spa
                                        totalPrice = roomPrice -= membershipDiscountsGold; // Mengurangi roomPrice dengan diskon Gold lalu hasilnya disimpan ke totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk kurang dari 7 malam
                                } // Menutup if/else 7 malam
                            } // Menutup blok case 'gold'
                            break; // Keluar dari switch member
                            case 'platinum': { // Dijalankan jika tingkat member adalah "platinum"
                                if (numberOfNights >= 7) { // Memeriksa apakah menginap 7 malam atau lebih
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum + spaPrice - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Platinum + spa - 5% dari kamar
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika 7+ malam dan tanpa spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Platinum - 5% dari kamar
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk 7+ malam
                                } else { // Dijalankan jika menginap kurang dari 7 malam
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum + spaPrice; // Total = kamar - diskon Platinum + spa
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika kurang dari 7 malam dan tanpa spa
                                        totalPrice = roomPrice -= membershipDiscountsPlatinum; // Mengurangi roomPrice dengan diskon Platinum lalu hasilnya disimpan ke totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk kurang dari 7 malam
                                } // Menutup if/else 7 malam
                            } // Menutup blok case 'platinum'
                            break; // Keluar dari switch member
                        default: // Dijalankan jika tingkat member bukan silver, gold, atau platinum
                                console.log("Invalid membership tier."); // Beri tahu User bahwa tingkat member tidak valid
                                break; // Keluar dari switch member
                            } // Menutup switch member (di dalam case kamar 'standard')
                            break; // Keluar dari switch tipe kamar untuk eksekusi tidak jatuh ke 'deluxe'
                        case 'deluxe': // Dijalankan jika tipe kamar adalah "deluxe"
                            roomPrice = deluxeRoomPrice * numberOfNights; // Subtotal kamar = harga Deluxe x jumlah malam
                            switch (membershipTier) { // Memilih cabang berdasarkan tingkat member
                            case 'silver': { // Dijalankan jika tingkat member adalah "silver"
                                if (numberOfNights >= 7) { // Memeriksa apakah menginap 7 malam atau lebih
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsSilver + spaPrice - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Silver + spa - 5% dari kamar
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika 7+ malam dan tanpa spa
                                        totalPrice = roomPrice - membershipDiscountsSilver - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Silver - 5% dari kamar
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk 7+ malam
                                } else { // Dijalankan jika menginap kurang dari 7 malam
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsSilver + spaPrice; // Total = kamar - diskon Silver + spa
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika kurang dari 7 malam dan tanpa spa
                                        totalPrice = roomPrice -= membershipDiscountsSilver; // Mengurangi roomPrice dengan diskon Silver lalu hasilnya disimpan ke totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk kurang dari 7 malam
                                } // Menutup if/else 7 malam
                            } // Menutup blok case 'silver'
                            break; // Keluar dari switch member
                            case 'gold': { // Dijalankan jika tingkat member adalah "gold"
                                if (numberOfNights >= 7) { // Memeriksa apakah menginap 7 malam atau lebih
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsGold + spaPrice - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Gold + spa - 5% dari kamar
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika 7+ malam dan tanpa spa
                                        totalPrice = roomPrice - membershipDiscountsGold - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Gold - 5% dari kamar
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk 7+ malam
                                } else { // Dijalankan jika menginap kurang dari 7 malam
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsGold + spaPrice; // Total = kamar - diskon Gold + spa
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika kurang dari 7 malam dan tanpa spa
                                        totalPrice = roomPrice -= membershipDiscountsGold; // Mengurangi roomPrice dengan diskon Gold lalu hasilnya disimpan ke totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk kurang dari 7 malam
                                } // Menutup if/else 7 malam
                            } // Menutup blok case 'gold'
                            break; // Keluar dari switch member
                            case 'platinum': { // Dijalankan jika tingkat member adalah "platinum"
                                if (numberOfNights >= 7) { // Memeriksa apakah menginap 7 malam atau lebih
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum + spaPrice - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Platinum + spa - 5% dari kamar
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika 7+ malam dan tanpa spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Platinum - 5% dari kamar
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk 7+ malam
                                } else { // Dijalankan jika menginap kurang dari 7 malam
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum + spaPrice; // Total = kamar - diskon Platinum + spa
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika kurang dari 7 malam dan tanpa spa
                                        totalPrice = roomPrice -= membershipDiscountsPlatinum; // Mengurangi roomPrice dengan diskon Platinum lalu hasilnya disimpan ke totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk kurang dari 7 malam
                                } // Menutup if/else 7 malam
                            }break; // Menutup blok case 'platinum' dan keluar dari switch member
                            default: // Dijalankan jika tingkat member bukan silver, gold, atau platinum
                                console.log("Invalid membership tier."); // Beri tahu User bahwa tingkat member tidak valid
                                break; // Keluar dari switch member
                        }break; // Menutup switch member (di dalam 'deluxe') dan keluar dari switch tipe kamar
                            
                        case 'suite': // Dijalankan jika tipe kamar adalah "suite"
                            roomPrice = suiteRoomPrice * numberOfNights; // Subtotal kamar = harga Suite x jumlah malam
                            switch (membershipTier) { // Memilih cabang berdasarkan tingkat member
                            case 'silver': { // Dijalankan jika tingkat member adalah "silver"
                                if (numberOfNights >= 7) { // Memeriksa apakah menginap 7 malam atau lebih
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsSilver + spaPrice - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Silver + spa - 5% dari kamar
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika 7+ malam dan tanpa spa
                                        totalPrice = roomPrice - membershipDiscountsSilver - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Silver - 5% dari kamar
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk 7+ malam
                                } else { // Dijalankan jika menginap kurang dari 7 malam
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsSilver + spaPrice; // Total = kamar - diskon Silver + spa
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika kurang dari 7 malam dan tanpa spa
                                        totalPrice = roomPrice -= membershipDiscountsSilver; // Mengurangi roomPrice dengan diskon Silver lalu hasilnya disimpan ke totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk kurang dari 7 malam
                                } // Menutup if/else 7 malam
                            } // Menutup blok case 'silver'
                            break; // Keluar dari switch member
                            case 'gold': { // Dijalankan jika tingkat member adalah "gold"
                                if (numberOfNights >= 7) { // Memeriksa apakah menginap 7 malam atau lebih
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsGold + spaPrice - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Gold + spa - 5% dari kamar
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika 7+ malam dan tanpa spa
                                        totalPrice = roomPrice - membershipDiscountsGold - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Gold - 5% dari kamar
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk 7+ malam
                                } else { // Dijalankan jika menginap kurang dari 7 malam
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsGold + spaPrice; // Total = kamar - diskon Gold + spa
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika kurang dari 7 malam dan tanpa spa
                                        totalPrice = roomPrice -= membershipDiscountsGold; // Mengurangi roomPrice dengan diskon Gold lalu hasilnya disimpan ke totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk kurang dari 7 malam
                                } // Menutup if/else 7 malam
                            } // Menutup blok case 'gold'
                            break; // Keluar dari switch member
                            case 'platinum': { // Dijalankan jika tingkat member adalah "platinum"
                                if (numberOfNights >= 7) { // Memeriksa apakah menginap 7 malam atau lebih
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum + spaPrice - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Platinum + spa - 5% dari kamar
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika 7+ malam dan tanpa spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum - (roomPrice * sevenNightsDiscount); // Total = kamar - diskon Platinum - 5% dari kamar
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk 7+ malam
                                } else { // Dijalankan jika menginap kurang dari 7 malam
                                    if (spaSelected) { // Memeriksa apakah tamu memilih spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum + spaPrice; // Total = kamar - diskon Platinum + spa
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } else { // Dijalankan jika kurang dari 7 malam dan tanpa spa
                                        totalPrice = roomPrice -= membershipDiscountsPlatinum; // Mengurangi roomPrice dengan diskon Platinum lalu hasilnya disimpan ke totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice); // Print struk Booking
                                        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                                    } // Menutup if/else spa untuk kurang dari 7 malam
                                } // Menutup if/else 7 malam
                            }break; // Menutup blok case 'platinum' dan keluar dari switch member
                            default: // Dijalankan jika tingkat member bukan silver, gold, atau platinum
                                console.log("Invalid membership tier."); // Beri tahu User bahwa tingkat member tidak valid
                                break; // Keluar dari switch member
                        }break; // Menutup switch member (di dalam 'suite') dan keluar dari switch tipe kamar
                            
                        default: // Dijalankan jika tipe kamar bukan standard, deluxe, atau suite
                            console.log("Invalid room type."); // Beri tahu User bahwa tipe kamar tidak valid
                            break; // Keluar dari switch tipe kamar
                    } // Menutup switch tipe kamar
                    const newBooking: Booking = { // Membuat satu data Booking dari input yang sudah divalidasi
                        id: nextId++, // Memakai ID saat ini, lalu menaikkan penghitung sebanyak 1
                        guestName: guestName, // Mengisi nama tamu
                        roomType: roomType, // Mengisi tipe kamar
                        nights: numberOfNights, // Mengisi jumlah malam
                        spaSelected: spaSelected, // Mengisi pilihan spa
                        membershipTier: membershipTier, // Mengisi tingkat member
                        totalPrice: totalPrice // Mengisi total harga hasil perhitungan
                    }; // Menutup objek newBooking
                    bookings.push(newBooking); // push: menambahkan data Booking ke akhir array bookings
                    console.log(bookings); // Print seluruh isi array bookings ke konsol
                    console.log("Booking added successfully, Booking ID: " + newBooking.id); // Beri tahu bahwa Booking berhasil ditambahkan beserta ID-nya
                    readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                } // Menutup fungsi addBooking
function viewBookings(): void { // Fungsi untuk menampilkan semua tagihan Booking
    if (bookings.length === 0) { // Memeriksa apakah belum ada Booking sama sekali
        console.log("\nNo bookings available."); // Beri tahu bahwa belum ada Booking
        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
        return; // Keluar dari fungsi dan kembali ke menu
    } // Menutup blok pemeriksaan array kosong

    console.log("\n========== ALL HOTEL BILLS =========="); // Print judul daftar tagihan

    let totalRevenue: number = 0; // Variabel untuk menjumlahkan total pendapatan, awalnya 0

    console.log("ID".padEnd(6) + "Guest".padEnd(20) + "Room".padEnd(11) + "Nights".padEnd(8) + "Spa".padEnd(6) + "Tier".padEnd(11) + "Total"); // Print baris judul kolom dengan lebar tetap memakai padEnd
    console.log("-".repeat(75)); // Print garis pemisah sepanjang 75 karakter

    for (let i = 0; i < bookings.length; i++) { // Perulangan untuk setiap Booking di array bookings
        const b: Booking = bookings[i]!; // Mengambil Booking ke-i (tanda ! menegaskan bahwa nilainya pasti ada)
        console.log( // Print satu baris data Booking
            String(b.id).padEnd(6) + // Kolom ID: diubah ke string lalu diratakan kiri selebar 6 karakter
            b.guestName.slice(0, 18).padEnd(20) + // Kolom nama: dipotong maksimal 18 karakter lalu diratakan selebar 20 karakter
            b.roomType.padEnd(11) + // Kolom tipe kamar selebar 11 karakter
            String(b.nights).padEnd(8) + // Kolom jumlah malam selebar 8 karakter
            (b.spaSelected ? "Yes" : "No").padEnd(6) + // Kolom spa: "Yes" atau "No" selebar 6 karakter
            b.membershipTier.padEnd(11) + // Kolom tingkat member selebar 11 karakter
            "Rp" + b.totalPrice.toLocaleString("id-ID") // Kolom total: awalan "Rp" dan angka dengan format Indonesia (pemisah titik)
        ); // Menutup pemanggilan console.log
        totalRevenue += b.totalPrice; // Menambahkan total harga Booking ini ke total pendapatan
    } // Menutup perulangan for

    console.log("-".repeat(75)); // Print garis pemisah sepanjang 75 karakter
    console.log("Total Bookings: " + bookings.length); // Print jumlah seluruh Booking
    console.log("Total Revenue: Rp" + totalRevenue.toLocaleString("id-ID")); // Print total pendapatan dengan format angka Indonesia
    console.log("====================================="); // Print garis penutup

    const input: string = readline.question("\nEnter a booking ID to see its details (or press Enter to go back): ").trim(); // Tanya ID Booking untuk dilihat detailnya (atau Enter untuk kembali)
    if (input !== "") { // Memeriksa apakah User mengisi sesuatu (tidak kosong)
        const booking = bookings.find((b) => b.id === Number(input)); // Mencari Booking yang ID-nya sama dengan input (diubah ke angka)
        if (booking === undefined) { // Memeriksa apakah Booking tidak ditemukan
            console.log("Booking with ID " + input + " was not found."); // Beri tahu bahwa Booking dengan ID tersebut tidak ditemukan
        } else { // Dijalankan jika Booking ditemukan
            printReceipt(booking.guestName, booking.roomType, booking.nights, booking.spaSelected, booking.membershipTier, booking.totalPrice); // Print struk dari Booking yang ditemukan
        } // Menutup if/else Booking ditemukan atau tidak
    } // Menutup blok pemeriksaan input tidak kosong

    readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
} // Menutup fungsi viewBookings
function updateBooking(): void {     if (bookings.length === 0) { // Fungsi untuk mengubah Booking; baris ini juga memeriksa apakah belum ada Booking sama sekali
        console.log("\nNo bookings available."); // Beri tahu bahwa belum ada Booking
        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
        return; // Keluar dari fungsi dan kembali ke menu
    } // Menutup blok pemeriksaan array kosong

    console.log("\n========== ALL HOTEL BILLS =========="); // Print judul daftar tagihan

    let totalRevenue: number = 0; // Variabel untuk menjumlahkan total pendapatan, awalnya 0

    console.log("ID".padEnd(6) + "Guest".padEnd(20) + "Room".padEnd(11) + "Nights".padEnd(8) + "Spa".padEnd(6) + "Tier".padEnd(11) + "Total"); // Print baris judul kolom dengan lebar tetap memakai padEnd
    console.log("-".repeat(75)); // Print garis pemisah sepanjang 75 karakter

    for (let i = 0; i < bookings.length; i++) { // Perulangan untuk setiap Booking di array bookings
        const b: Booking = bookings[i]!; // Mengambil Booking ke-i (tanda ! menegaskan bahwa nilainya pasti ada)
        console.log( // Print satu baris data Booking
            String(b.id).padEnd(6) + // Kolom ID: diubah ke string lalu diratakan kiri selebar 6 karakter
            b.guestName.slice(0, 18).padEnd(20) + // Kolom nama: dipotong maksimal 18 karakter lalu diratakan selebar 20 karakter
            b.roomType.padEnd(11) + // Kolom tipe kamar selebar 11 karakter
            String(b.nights).padEnd(8) + // Kolom jumlah malam selebar 8 karakter
            (b.spaSelected ? "Yes" : "No").padEnd(6) + // Kolom spa: "Yes" atau "No" selebar 6 karakter
            b.membershipTier.padEnd(11) + // Kolom tingkat member selebar 11 karakter
            "Rp" + b.totalPrice.toLocaleString("id-ID") // Kolom total: awalan "Rp" dan angka dengan format Indonesia (pemisah titik)
        ); // Menutup pemanggilan console.log
        totalRevenue += b.totalPrice; // Menambahkan total harga Booking ini ke total pendapatan
    } // Menutup perulangan for

    let targetIndex: number = -1; // Variabel untuk menyimpan posisi (indeks) Booking di array; -1 berarti belum ditemukan

    while (targetIndex === -1) { // Terus meminta ID selama Booking belum ditemukan
        const IDInput: string = readline.question("\nEnter Booking ID to update (or 0 to go back): ").trim();

        if (IDInput === "0") { // Opsi keluar jika user batal mengubah
            return; // Keluar dari fungsi updateBooking dan kembali ke menu utama
        } // Menutup blok pemeriksaan opsi keluar

        const inputId: number = Number(IDInput); // Mengubah input menjadi angka

        if (!Number.isInteger(inputId) || inputId < 1) { // Validasi jika bukan angka bulat positif
            console.log("Invalid ID. Please enter a valid Booking ID number."); // Beri tahu bahwa ID tidak valid
            continue; // Ulangi loop dari awal
        }

        for (let i = 0; i < bookings.length; i++) { // Cari ID di dalam array
            const currentBooking: Booking = bookings[i]!; // Mengambil Booking ke-i (tanda ! menegaskan bahwa nilainya pasti ada)
            if (currentBooking.id === inputId) { // Jika ID Booking sama dengan input, simpan indeksnya
                targetIndex = i; // Menyimpan indeks Booking yang ditemukan
                break; // Keluar dari loop for karena sudah ketemu
            } // Menutup blok pemeriksaan ID sama
        } // Menutup perulangan for untuk mencari ID

        if (targetIndex === -1) { // Jika tidak ketemu, beri pesan dan ulangi loop 
            console.log("Booking ID " + inputId + " not found. Please try again."); // Beri tahu bahwa ID Booking tidak ditemukan
        } // Menutup blok pemeriksaan targetIndex
    } // Menutup perulangan while untuk mencari ID Booking

    const booking: Booking = bookings[targetIndex]!; // Mengambil objek Booking yang akan diubah (referensi langsung ke data di array)
    let keepUpdating: boolean = true; // Penanda perulangan menu ubah; selama true menu akan terus ditampilkan
    let changesMade: boolean = false; // Penanda apakah sudah ada perubahan yang dilakukan, awalnya false

    while (keepUpdating) { // Perulangan menu ubah: berjalan terus sampai keepUpdating menjadi false
        console.log("\nCurrent booking:"); // Print judul data Booking saat ini
        printReceipt(booking.guestName, booking.roomType, booking.nights, booking.spaSelected, booking.membershipTier, booking.totalPrice); // Print struk Booking dengan data terbaru
        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter

        console.log("\nWhat would you like to change?"); // Menanyakan bagian mana yang ingin diubah
        console.log("1. Room Type"); // Opsi 1: ubah tipe kamar
        console.log("2. Number of Nights"); // Opsi 2: ubah jumlah malam
        console.log("3. Membership Tier"); // Opsi 3: ubah tingkat member
        console.log("4. Spa Service"); // Opsi 4: ubah layanan spa
        console.log("5. Cancel"); // Opsi 5: batal / keluar dari menu ubah

        let fieldChoice: string = readline.question("Choose an option (1-5): ").trim(); // Tanya pilihan bagian yang diubah dan membuang spasi di awal/akhir
        while (fieldChoice !== '1' && fieldChoice !== '2' && fieldChoice !== '3' && fieldChoice !== '4' && fieldChoice !== '5') { // Mengulang selama pilihan bukan 1 sampai 5
            console.log("Invalid option. Please enter 1-5."); // Beri tahu bahwa pilihan tidak valid
            fieldChoice = readline.question("Choose an option (1-5): ").trim(); // Tanya pilihan lagi
        } // Menutup perulangan validasi pilihan

        if (fieldChoice === '1') { // Jika User memilih 1 (ubah tipe kamar)
            let newRoomType: string = readline.question("Enter new room type (Standard/Deluxe/Suite): ").trim().toLowerCase(); // Tanya tipe kamar baru, membuang spasi, dan mengubah ke huruf kecil
            while (newRoomType !== 'standard' && newRoomType !== 'deluxe' && newRoomType !== 'suite') { // Mengulang selama input bukan tipe kamar yang valid
                console.log("Invalid room type."); // Beri tahu bahwa tipe kamar tidak valid
                newRoomType = readline.question("Enter new room type (Standard/Deluxe/Suite): ").trim().toLowerCase(); // Tanya tipe kamar baru lagi
            } // Menutup perulangan validasi tipe kamar
            booking.roomType = newRoomType; // Menyimpan tipe kamar baru ke data Booking
            changesMade = true; // Menandai bahwa sudah ada perubahan
        } else if (fieldChoice === '2') { // Jika User memilih 2 (ubah jumlah malam)
            let newNights: number = Number(readline.question("Enter new number of nights: ").trim()); // Tanya jumlah malam baru lalu mengubahnya menjadi angka
            while (!Number.isInteger(newNights) || newNights < 1) { // Mengulang selama bukan bilangan bulat atau kurang dari 1
                console.log("Invalid number of nights. Must be at least 1."); // Beri tahu bahwa jumlah malam tidak valid (minimal 1)
                newNights = Number(readline.question("Enter new number of nights: ").trim()); // Tanya jumlah malam baru lagi
            } // Menutup perulangan validasi jumlah malam
            booking.nights = newNights; // Menyimpan jumlah malam baru ke data Booking
            changesMade = true; // Menandai bahwa sudah ada perubahan
        } else if (fieldChoice === '3') { // Jika User memilih 3 (ubah tingkat member)
            let newTier: string = readline.question("Enter new membership tier (Silver/Gold/Platinum): ").trim().toLowerCase(); // Tanya tingkat member baru, membuang spasi, dan mengubah ke huruf kecil
            while (newTier !== 'silver' && newTier !== 'gold' && newTier !== 'platinum') { // Mengulang selama input bukan tingkat member yang valid
                console.log("Invalid membership tier."); // Beri tahu bahwa tingkat member tidak valid
                newTier = readline.question("Enter new membership tier (Silver/Gold/Platinum): ").trim().toLowerCase(); // Tanya tingkat member baru lagi
            } // Menutup perulangan validasi tingkat member
            booking.membershipTier = newTier; // Menyimpan tingkat member baru ke data Booking
            changesMade = true; // Menandai bahwa sudah ada perubahan
        } else if (fieldChoice === '4') { // Jika User memilih 4 (ubah layanan spa)
            let newSpaAnswer: string = readline.question("Do you want to include spa service? (yes/no): ").trim().toLowerCase(); // Menanyakan apakah ingin spa, membuang spasi, dan mengubah ke huruf kecil
            while (newSpaAnswer !== 'yes' && newSpaAnswer !== 'no') { // Mengulang selama jawaban bukan "yes" atau "no"
                console.log("Invalid answer. Please enter yes or no."); // Beri tahu bahwa jawaban tidak valid
                newSpaAnswer = readline.question("Do you want to include spa service? (yes/no): ").trim().toLowerCase(); // Menanyakan lagi apakah ingin spa
            } // Menutup perulangan validasi jawaban spa
            booking.spaSelected = (newSpaAnswer === 'yes'); // Menyimpan true jika jawaban "yes", false jika "no"
            changesMade = true; // Menandai bahwa sudah ada perubahan
        } else if (fieldChoice === '5') { // Jika User memilih 5 (batal / selesai)
            console.log("Update cancelled."); // Beri tahu bahwa proses ubah dihentikan
            keepUpdating = false; // Mengatur penanda untuk perulangan menu ubah berhenti
            continue; // Melewati sisa isi perulangan (termasuk hitung ulang harga) lalu mengecek kondisi while lagi
        } // Menutup rangkaian if/else pilihan bagian yang diubah

        // Recalculate right after each change so the menu always shows the current price
        booking.totalPrice = calculateTotalPrice( // Menghitung ulang total harga dan menyimpannya ke data Booking
            booking.roomType, // Argumen 1: tipe kamar saat ini
            booking.nights, // Argumen 2: jumlah malam saat ini
            booking.spaSelected, // Argumen 3: pilihan spa saat ini
            booking.membershipTier // Argumen 4: tingkat member saat ini
        ); // Menutup pemanggilan calculateTotalPrice

        console.log("\nBooking updated successfully"); // Beri tahu bahwa Booking berhasil diperbarui
    } // Menutup perulangan while menu ubah

    if (changesMade) { // Memeriksa apakah ada perubahan yang dilakukan
        console.log("\nFinal booking:"); // Print judul data Booking akhir
        printReceipt(booking.guestName, booking.roomType, booking.nights, booking.spaSelected, booking.membershipTier, booking.totalPrice); // Print struk akhir setelah semua perubahan
    } else { // Dijalankan jika tidak ada perubahan sama sekali
        console.log("No changes were made."); // Beri tahu bahwa tidak ada perubahan
    } // Menutup if/else changesMade
    readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
} // Menutup fungsi updateBooking

function cancelBooking(): void { // Fungsi untuk membatalkan (menghapus) Booking
    if (bookings.length === 0) { // Memeriksa apakah belum ada Booking sama sekali
        console.log("\nNo bookings available."); // Beri tahu bahwa belum ada Booking
        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
        return; // Keluar dari fungsi dan kembali ke menu
    } // Menutup blok pemeriksaan array kosong

    console.log("\n========== ALL HOTEL BILLS =========="); // Print judul daftar tagihan

    let totalRevenue: number = 0; // Variabel untuk menjumlahkan total pendapatan, awalnya 0

    console.log("ID".padEnd(6) + "Guest".padEnd(20) + "Room".padEnd(11) + "Nights".padEnd(8) + "Spa".padEnd(6) + "Tier".padEnd(11) + "Total"); // Print baris judul kolom dengan lebar tetap memakai padEnd
    console.log("-".repeat(75)); // Print garis pemisah sepanjang 75 karakter

    for (let i = 0; i < bookings.length; i++) { // Perulangan untuk setiap Booking di array bookings
        const b: Booking = bookings[i]!; // Mengambil Booking ke-i (tanda ! menegaskan bahwa nilainya pasti ada)
        console.log( // Print satu baris data Booking
            String(b.id).padEnd(6) + // Kolom ID: diubah ke string lalu diratakan kiri selebar 6 karakter
            b.guestName.slice(0, 18).padEnd(20) + // Kolom nama: dipotong maksimal 18 karakter lalu diratakan selebar 20 karakter
            b.roomType.padEnd(11) + // Kolom tipe kamar selebar 11 karakter
            String(b.nights).padEnd(8) + // Kolom jumlah malam selebar 8 karakter
            (b.spaSelected ? "Yes" : "No").padEnd(6) + // Kolom spa: "Yes" atau "No" selebar 6 karakter
            b.membershipTier.padEnd(11) + // Kolom tingkat member selebar 11 karakter
            "Rp" + b.totalPrice.toLocaleString("id-ID") // Kolom total: awalan "Rp" dan angka dengan format Indonesia (pemisah titik)
        ); // Menutup pemanggilan console.log
        totalRevenue += b.totalPrice; // Menambahkan total harga Booking ini ke total pendapatan
    } // Menutup perulangan for

    let targetIndex: number = -1; // Menyimpan posisi Booking di array; -1 berarti belum ditemukan

    while (targetIndex === -1) { // Terus meminta ID selama Booking belum ditemukan
        const IDInput: string = readline.question("\nEnter Booking ID to cancel (or 0 to go back): ").trim();

        if (IDInput === "0") { // Opsi keluar jika user batal membatalkan
            return;
        }

        const inputId: number = Number(IDInput);

        if (!Number.isInteger(inputId) || inputId < 1) { // Validasi jika bukan angka bulat positif
            console.log("Invalid ID. Please enter a valid Booking ID number.");
            continue; // Ulangi loop dari awal
        }

        targetIndex = bookings.findIndex((b) => b.id === inputId); // Cari posisi ID

        if (targetIndex === -1) { // Jika tidak ketemu, beri pesan dan ulangi loop
            console.log("Booking ID " + inputId + " not found. Please try again.");
        }
    }

    const booking: Booking = bookings[targetIndex]!; // Mengambil data Booking yang ditemukan
    printReceipt(booking.guestName, booking.roomType, booking.nights, booking.spaSelected, booking.membershipTier, booking.totalPrice); // Print struk Booking

    let confirm: string = readline.question("Are you sure you want to cancel this booking? (Y/N): ").trim().toUpperCase(); // Tanya  dan mengubah ke huruf besar
    while (confirm !== 'Y' && confirm !== 'N') { // Mengulang selama jawaban bukan Y atau N
        console.log("Invalid answer. Please enter Y or N."); // Beri tahu bahwa jawaban tidak valid
        confirm = readline.question("Are you sure you want to cancel this booking? (Y/N): ").trim().toUpperCase(); // Tanya konfirmasi lagi
    } // Menutup perulangan validasi konfirmasi

    if (confirm === 'Y') { // Jika User setuju membatalkan
        bookings.splice(targetIndex, 1); // splice: menghapus 1 data mulai dari posisi targetIndex
        console.log("Booking cancelled."); // Beri tahu bahwa Booking sudah dibatalkan
    } else { // Jika User menjawab N
        console.log("Cancellation aborted."); // Beri tahu bahwa pembatalan tidak jadi dilakukan
    } // Menutup if/else 

    readline.question("Press Enter to continue..."); // Menunggu User ketik Enter, lalu fungsi selesai
} // Menutup fungsi cancelBooking

function findBooking(): void { if (bookings.length === 0) { // Fungsi untuk mencari Booking
        console.log("\nNo bookings available."); // Beri tahu bahwa belum ada Booking
        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
        return; // Keluar dari fungsi dan kembali ke menu
    } // Menutup blok pemeriksaan array kosong

    console.log("\nSearch by:"); // Menampilkan opsi pencarian
    console.log("1. Guest name only"); // Opsi 1: cari berdasarkan nama tamu saja
    console.log("2. Filter only"); // Opsi 2: cari berdasarkan filter saja
    console.log("3. Guest name and filter"); // Opsi 3: cari berdasarkan nama tamu dan filter
    console.log("4. Cancel Find"); // Opsi 4: keluar dari menu pencarian
    let mode: string = readline.question("Choose a search mode (1-4): ").trim(); // Tanya mode pencarian dan membuang spasi di awal/akhir

    while (mode !== '1' && mode !== '2' && mode !== '3' && mode !== '4') { // Mengulang selama mode bukan 1, 2, 3, atau 4
        console.log("Invalid Choice."); // Beri tahu bahwa pilihan tidak valid
        mode = readline.question("Choose a search mode (1-4): ").trim(); // Tanya mode pencarian lagi
    } // Menutup perulangan validasi mode

    let keyword: string = ""; // Variabel string kosong untuk menyimpan kata kunci pencarian nama tamu
    let DefaultFilter: (b: Booking) => boolean = () => true;   // Variabel fungsi filter default yang selalu mengembalikan true (tidak memfilter apa pun)

    if (mode === '1' || mode === '3') { // Jika mode adalah 1 (nama tamu) atau 3 (nama tamu + filter)
        keyword = readline.question("\nEnter guest name keyword: ").trim().toLowerCase(); // Tanya kata kunci nama tamu, membuang spasi, dan mengubah ke huruf kecil
        while (keyword === "") { // Memeriksa apakah kata kunci kosong
            console.log("Keyword must not be empty."); // Beri tahu bahwa kata kunci tidak boleh kosong
            keyword = readline.question("\nEnter guest name keyword: ").trim().toLowerCase(); // Tanya kata kunci nama tamu, membuang spasi, dan mengubah ke huruf kecil
        } // Menutup blok pemeriksaan kata kunci kosong
    } //

    if (mode === '4') { // Jika mode adalah 4 (batal)
        console.log("Find cancelled."); // Beri tahu bahwa pencarian dibatalkan
        readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
        return; // Keluar dari fungsi dan kembali ke menu
    } // Menutup blok pemeriksaan mode 4

    if (mode === '2' || mode === '3') { // Jika mode adalah 2 (filter) atau 3 (nama tamu + filter)
        console.log("\nFilter by:"); // Menampilkan opsi filter
        console.log("1. Room Type"); // Opsi 1: filter berdasarkan tipe kamar
        console.log("2. Membership Tier"); // Opsi 2: filter berdasarkan tingkat member
        console.log("3. Total Price Range"); // Opsi 3: filter berdasarkan rentang harga total
        let filterChoice: string = readline.question("Choose a filter (1-3): ").trim(); // Tanya pilihan filter dan membuang spasi di awal/akhir
        while (filterChoice !== '1' && filterChoice !== '2' && filterChoice !== '3') { // Mengulang selama pilihan filter bukan 1, 2, atau 3
            console.log("Invalid filter option."); // Beri tahu bahwa pilihan filter tidak valid
            filterChoice = readline.question("Choose a filter (1-3): ").trim(); // Tanya pilihan filter lagi
        } // Menutup perulangan validasi pilihan filter

        switch (filterChoice) { // Memilih case berdasarkan pilihan filter
            case '1': { // Dijalankan jika filter adalah 1 (tipe kamar)
                let roomType: string = readline.question("Enter room type (Standard/Deluxe/Suite): ").trim().toLowerCase(); // Tanya tipe kamar, membuang spasi, dan mengubah ke huruf kecil
                while (roomType !== 'standard' && roomType !== 'deluxe' && roomType !== 'suite') { // Memeriksa apakah tipe kamar valid
                    console.log("Invalid room type."); // Beri tahu bahwa tipe kamar tidak valid
                    roomType= readline.question("Enter room type (Standard/Deluxe/Suite): ").trim().toLowerCase(); // Tanya tipe kamar, membuang spasi, dan mengubah ke huruf kecil
                } // Menutup blok pemeriksaan tipe kamar valid
                DefaultFilter = (b: Booking) => b.roomType === roomType; // Menetapkan fungsi filter untuk memeriksa apakah tipe kamar sama dengan input
                break; // Keluar dari switch filterChoice
            } // Menutup blok case '1'
            case '2': { // Dijalankan jika filter adalah 2 (tingkat member)
                let tier: string = readline.question("Enter membership tier (Silver/Gold/Platinum): ").trim().toLowerCase(); // Tanya tingkat member, membuang spasi, dan mengubah ke huruf kecil
                while (tier !== 'silver' && tier !== 'gold' && tier !== 'platinum') { // Memeriksa apakah tingkat member valid
                    console.log("Invalid membership tier."); // Beri tahu bahwa tingkat member tidak valid
                    tier = readline.question("Enter membership tier (Silver/Gold/Platinum): ").trim().toLowerCase(); // Tanya tingkat member, membuang spasi, dan mengubah ke huruf kecil
                } // Menutup blok pemeriksaan tingkat member valid
                DefaultFilter = (b: Booking) => b.membershipTier === tier; // Menetapkan fungsi filter untuk memeriksa apakah tingkat member sama dengan input
                break; // Keluar dari switch filterChoice
            }
            case '3': { // Dijalankan jika filter adalah 3 (rentang harga total)
                const minPrice: number = Number(readline.question("Enter minimum total price: ").trim()); // Tanya harga minimum, membuang spasi, dan mengubah ke angka
                const maxPrice: number = Number(readline.question("Enter maximum total price: ").trim()); // Tanya harga maksimum, membuang spasi, dan mengubah ke angka
                if (isNaN(minPrice) || isNaN(maxPrice) || minPrice < 0 || maxPrice < minPrice) { // Memeriksa apakah harga minimum/maksimum valid
                    console.log("Invalid price range."); // Beri tahu bahwa rentang harga tidak valid
                    readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
                    return; // Keluar dari fungsi dan kembali ke menu
                } // Menutup blok pemeriksaan rentang harga valid
                DefaultFilter = (b: Booking) => b.totalPrice >= minPrice && b.totalPrice <= maxPrice; // Menetapkan fungsi filter untuk memeriksa apakah harga total berada dalam rentang yang diberikan
                break; // Keluar dari switch filterChoice
            }
        }
    }

    const results: Booking[] = bookings.filter((b) => b.guestName.toLowerCase().includes(keyword) && DefaultFilter(b)); // Menggunakan filter untuk mencari Booking yang sesuai dengan kata kunci nama tamu dan fungsi filter yang ditentukan

    if (results.length === 0) { // Memeriksa apakah tidak ada hasil pencarian
        console.log("\nNo results found."); // Beri tahu bahwa tidak ada hasil yang ditemukan
    } else { // Dijalankan jika ada hasil pencarian 
        console.log("\nFound " + results.length + " booking(s):"); // Print jumlah hasil pencarian
        console.log("ID".padEnd(6) + "Guest".padEnd(20) + "Room".padEnd(11) + "Nights".padEnd(8) + "Spa".padEnd(6) + "Tier".padEnd(11) + "Total"); // Print baris judul kolom dengan lebar tetap memakai padEnd
        console.log("-".repeat(75)); // Print garis pemisah sepanjang 75 karakter
        results.forEach((b) => { // Perulangan untuk setiap Booking yang ditemukan
            console.log( // Print satu baris data Booking 
                String(b.id).padEnd(6) + // Kolom ID: diubah ke string lalu diratakan kiri selebar 6 karakter
                b.guestName.slice(0, 18).padEnd(20) + // Kolom nama: dipotong maksimal 18 karakter lalu diratakan selebar 20 karakter
                b.roomType.padEnd(11) + // Kolom tipe kamar selebar 11 karakter
                String(b.nights).padEnd(8) + // Kolom jumlah malam selebar 8 karakter
                (b.spaSelected ? "Yes" : "No").padEnd(6) + // Kolom spa: "Yes" atau "No" selebar 6 karakter
                b.membershipTier.padEnd(11) + // Kolom tingkat member selebar 11 karakter
                "Rp" + b.totalPrice.toLocaleString("id-ID") // Kolom total: awalan "Rp" dan angka dengan format Indonesia (pemisah titik)
            ); // Menutup pemanggilan console.log
        }); // Menutup perulangan forEach 
    } // Menutup if/else hasil pencarian

    readline.question("Press Enter to continue..."); // Menunggu User ketik Enter, lalu fungsi selesai
} // Menutup fungsi findBooking

let run: boolean = true; // Penanda perulangan program utama; selama true menu terus ditampilkan

while (run) { // Perulangan utama program: berjalan terus sampai run menjadi false
    showMenu(); // Menampilkan menu utama
    const choice: string = askMenuChoice(); // Tanya pilihan menu dari User dan menyimpannya

    switch (choice) { // Memilih aksi berdasarkan pilihan menu
        case '1': addBooking(); break; // Pilihan 1: menjalankan fungsi tambah Booking lalu keluar dari switch
        case '2': viewBookings(); break; // Pilihan 2: menjalankan fungsi lihat semua tagihan lalu keluar dari switch
        case '3': updateBooking(); break; // Pilihan 3: menjalankan fungsi ubah Booking lalu keluar dari switch
        case '4': cancelBooking(); break; // Pilihan 4: menjalankan fungsi batalkan Booking lalu keluar dari switch
        case '5': findBooking(); break; // Pilihan 5: menjalankan fungsi cari Booking lalu keluar dari switch
        case '6': // Pilihan 6: keluar dari program
            console.log("Goodbye!"); // Print pesan perpisahan
            run = false; // Mengatur penanda untuk perulangan utama berhenti
            break; // Keluar dari switch
        default: // Dijalankan jika pilihan bukan 1 sampai 6
            console.log("Invalid option. Please enter 1-6."); // Beri tahu bahwa pilihan tidak valid
            readline.question("Press Enter to continue..."); // Menunggu User ketik Enter
            break; // Keluar dari switch
    } // Menutup switch menu utama
} // Menutup perulangan utama while
