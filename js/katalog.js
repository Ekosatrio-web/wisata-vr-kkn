"use strict";


/* ==========================================
   DATA OUTLET KULINER UMKM
========================================== */

const catalogOutlets = [

    /* ======================================
       OUTLET 1
       WARUNG CEMIL IBU SINTA
    ====================================== */

    {
        id: 1,

        outletName: "Warung Cemil Ibu Sinta",

        ownerName: "Ibu Sinta",

        address: "Dusun Mayang RT 01/RW 05",

        openingHours: "11.00 WIB - selesai",

        status: "Buka setiap hari",

        orderSystem:
            "Pesan langsung atau online, pengambilan langsung di outlet",

        whatsapp: "6285784351653",

        image: "images/warung-cemil-ibu-sinta.jpeg",

        menus: [

            {
                name: "Cimol",
                type: "Makanan",
                price: 5000,
                status: "Tersedia"
            },

            {
                name: "Sosis",
                type: "Makanan",
                price: 5000,
                status: "Tersedia"
            },

            {
                name: "Mie Chili Oil",
                type: "Makanan",
                price: 5000,
                status: "Tersedia"
            },

            {
                name: "Takoyaki",
                type: "Makanan",
                price: 5000,
                status: "Tersedia"
            },

            {
                name: "Cireng Isi Ayam",
                type: "Makanan",
                price: 5000,
                priceLabel: "Rp5.000 - Rp10.000",
                status: "Tersedia"
            },

            {
                name: "Es Teh",
                type: "Minuman",
                price: 3000,
                status: "Tersedia"
            },

            {
                name: "Es Jeruk Peras",
                type: "Minuman",
                price: 5000,
                status: "Tersedia"
            },

            {
                name: "Es Lemon Tea",
                type: "Minuman",
                price: 5000,
                status: "Tersedia"
            },

            {
                name: "Pop Ice",
                type: "Minuman",
                price: 3000,
                priceLabel: "Rp3.000 - Rp5.000",
                status: "Tersedia"
            },

            {
                name: "Nutrisari",
                type: "Minuman",
                price: 4000,
                status: "Tersedia"
            },

            {
                name: "Teajus",
                type: "Minuman",
                price: 2000,
                status: "Tersedia"
            }

        ]

    },


    /* ======================================
       OUTLET 2
       CAFE KAMPUNG TUMO
    ====================================== */

    {
        id: 2,

        outletName: "Cafe Kampung Tumo",

        ownerName: "Priyo Martono",

        address: "RT 02/RW 01, Kedewan",

        openingHours: "Mulai pukul 12.00 WIB",

        status: "Buka setiap hari",

        orderSystem:
            "Pemesanan melalui WhatsApp dan tersedia layanan antar",

        whatsapp: "6285791515338",

        image: "images/cafe-kampung-tumo.jpeg",

        menus: [

            {
                name: "Alpugan",
                type: "Minuman",
                price: 20000,
                status: "Tersedia"
            },

            {
                name: "Kopsus Gula Aren",
                type: "Minuman",
                price: 15000,
                status: "Tersedia"
            },

            {
                name: "Coklat Cheese",
                type: "Minuman",
                price: 12000,
                status: "Tersedia"
            },

            {
                name: "Taro Cheese",
                type: "Minuman",
                price: 12000,
                status: "Tersedia"
            },

            {
                name: "Green Tea Cheese",
                type: "Minuman",
                price: 12000,
                status: "Tersedia"
            },

            {
                name: "Pandan Cheese",
                type: "Minuman",
                price: 12000,
                status: "Tersedia"
            },

            {
                name: "Hazelnut Cheese",
                type: "Minuman",
                price: 12000,
                status: "Tersedia"
            },

            {
                name: "Mangga Cheese",
                type: "Minuman",
                price: 12000,
                status: "Tersedia"
            },

            {
                name: "Jhosua",
                type: "Minuman",
                price: 7000,
                status: "Tersedia"
            },

            {
                name: "Good Day Cappuccino",
                type: "Minuman",
                price: 7000,
                status: "Tersedia"
            },

            {
                name: "Good Day Freeze",
                type: "Minuman",
                price: 7000,
                status: "Tersedia"
            },

            {
                name: "Es Teh",
                type: "Minuman",
                price: 3000,
                status: "Tersedia"
            },

            {
                name: "Jus Alpukat",
                type: "Minuman",
                price: 12000,
                status: "Tersedia"
            },

            {
                name: "Jus Buah Naga",
                type: "Minuman",
                price: 10000,
                status: "Tersedia"
            },

            {
                name: "Kentang",
                type: "Snack",
                price: 8000,
                status: "Tersedia"
            },

            {
                name: "Sosis",
                type: "Snack",
                price: 8000,
                status: "Tersedia"
            },

            {
                name: "Nugget",
                type: "Snack",
                price: 8000,
                status: "Tersedia"
            },

            {
                name: "Nasgor Warisan",
                type: "Makanan",
                price: 12000,
                status: "Tersedia"
            },

            {
                name: "Miegor Warisan",
                type: "Makanan",
                price: 12000,
                status: "Tersedia"
            }

        ]

    },

    /* ======================================
       OUTLET 3
       MIE AYAM BU WIJI
    ====================================== */

    {
        id: 3,

        outletName: "Mie Ayam Bu Wiji",

        ownerName: "Ibu Wiji",

        address: "RT 02/RW 01",

        openingHours: "11.00 WIB - selesai",

        status: "Buka setiap hari",

        orderSystem:
            "Pesan langsung dan ambil langsung di outlet",

        whatsapp: "628588770292",

        image: "images/mie-ayam-bu-wiji.jpeg",

        menus: [

            {
                name: "Mie Ayam",
                type: "Makanan",
                price: 8000,
                status: "Tersedia"
            },

            {
                name: "Mie Ayam + Ceker",
                type: "Makanan",
                price: 9000,
                status: "Tersedia"
            },

            {
                name: "Mie Ayam + Sayap",
                type: "Makanan",
                price: 11000,
                status: "Tersedia"
            },

            {
                name: "Mie Ayam + Kepala",
                type: "Makanan",
                price: 11000,
                status: "Tersedia"
            }

        ]

    },


    /* ======================================
       OUTLET 4
       NASI JAGUNG PUPUT
    ====================================== */

    {
        id: 4,

        outletName: "Nasi Jagung",

        ownerName: "Puput",

        address: "RT 02/RW 04",

        openingHours: "Setiap pagi",

        status: "Buka setiap hari",

        orderSystem:
            "Pesan secara langsung dan ambil langsung",

        whatsapp: "6285859107660",

        image: "images/nasi-jagung.jpeg",

        menus: [

            {
                name: "Nasi Jagung",
                type: "Makanan",
                price: 3500,
                status: "Tersedia"
            }

        ]

    },


    /* ======================================
       OUTLET 5
       KEDAI QUEENTA
    ====================================== */

    {
        id: 5,

        outletName: "Kedai Queenta",

        ownerName: "Iip Mulyawati",

        address:
            "Dusun Ngowo RT 03/RW 01",

        openingHours:
            "10.00 WIB - 20.00 WIB",

        status:
            "Buka setiap hari",

        orderSystem:
            "Pesan langsung dan ambil langsung",

        whatsapp:
            "628233353450",

        image:
            "images/kedai-queenta.jpeg",

        menus: [

            {
                name: "Teh Original",
                type: "Minuman",
                price: 4000,
                status: "Tersedia"
            },

            {
                name: "Teh Hijau",
                type: "Minuman",
                price: 4000,
                status: "Tersedia"
            },

            {
                name: "Milk Tea",
                type: "Minuman",
                price: 6000,
                status: "Tersedia"
            },

            {
                name: "Leci Tea",
                type: "Minuman",
                price: 6000,
                status: "Tersedia"
            },

            {
                name: "Lemon Tea",
                type: "Minuman",
                price: 6000,
                status: "Tersedia"
            },

            {
                name: "Mangga Tea",
                type: "Minuman",
                price: 6000,
                status: "Tersedia"
            },

            {
                name: "Strawberry Tea",
                type: "Minuman",
                price: 6000,
                status: "Tersedia"
            },

            {
                name: "Jeruk Peras",
                type: "Minuman",
                price: 5000,
                status: "Tersedia"
            },

            {
                name: "Sirup Melon",
                type: "Minuman",
                price: 4000,
                status: "Tersedia"
            },

            {
                name: "Sirup Frambos",
                type: "Minuman",
                price: 4000,
                status: "Tersedia"
            },

            {
                name: "Choco Oreo",
                type: "Minuman",
                price: 10000,
                status: "Tersedia"
            },

            {
                name: "Choco Royal",
                type: "Minuman",
                price: 10000,
                status: "Tersedia"
            },

            {
                name: "Capucino",
                type: "Minuman",
                price: 10000,
                status: "Tersedia"
            },

            {
                name: "Thai Tea",
                type: "Minuman",
                price: 10000,
                status: "Tersedia"
            },

            {
                name: "Greentea",
                type: "Minuman",
                price: 10000,
                status: "Tersedia"
            },

            {
                name: "Taro",
                type: "Minuman",
                price: 10000,
                status: "Tersedia"
            },

            {
                name: "Bubble Gum",
                type: "Minuman",
                price: 10000,
                status: "Tersedia"
            },

            {
                name: "Red Velvet",
                type: "Minuman",
                price: 10000,
                status: "Tersedia"
            },

            {
                name: "Cireng Isi",
                type: "Makanan",
                price: 1000,
                status: "Tersedia"
            },

            {
                name: "Sosis",
                type: "Makanan",
                price: 5000,
                priceLabel: "Rp5.000 / 6 pcs",
                status: "Tersedia"
            },

            {
                name: "Dimsum Goreng",
                type: "Makanan",
                price: 3000,
                status: "Tersedia"
            },

            {
                name: "Udang Rambutan",
                type: "Makanan",
                price: 5000,
                priceLabel: "Rp5.000 / 2 pcs",
                status: "Tersedia"
            },

            {
                name: "Sosis Jumbo",
                type: "Makanan",
                price: 5000,
                status: "Tersedia"
            },

            {
                name: "Kebab",
                type: "Makanan",
                price: 5000,
                status: "Tersedia"
            },

            {
                name: "Keju Aroma",
                type: "Makanan",
                price: 1000,
                status: "Tersedia"
            }

        ]

    },

    /* ======================================
       OUTLET 6
       WARUNG MAKAN MAS YANTO
    ====================================== */

    {
        id: 6,

        outletName: "Warung Makan Mas Yanto",

        ownerName: "Bapak Yanto",

        address:
            "Dusun Ngowo RT 03/RW 01",

        openingHours:
            "11.30 WIB - 17.30 WIB",

        status:
            "Buka setiap hari",

        orderSystem:
            "Pesan langsung, tersedia layanan antar",

        whatsapp:
            "628573503241",

        image:
            "images/warung-makan-mas-yanto.jpeg",

        menus: [

            {
                name: "Mie Ayam",
                type: "Makanan",
                price: 10000,
                status: "Tersedia"
            },

            {
                name: "Mie Goreng",
                type: "Makanan",
                price: 10000,
                status: "Tersedia"
            },

            {
                name: "Mie Tio Goreng",
                type: "Makanan",
                price: 10000,
                status: "Tersedia"
            },

            {
                name: "Nasi Goreng",
                type: "Makanan",
                price: 10000,
                status: "Tersedia"
            }

        ]

    },


    /* ======================================
       OUTLET 7
       GERAI UMAT
    ====================================== */

    {
        id: 7,

        outletName:
            "Gerai Umat",

        ownerName:
            "Lilik Suprapti",

        address:
            "Dusun Ngowo RT 06/RW 01",

        openingHours:
            "09.00 WIB - 18.00 WIB",

        status:
            "Buka setiap hari",

        orderSystem:
            "Pesan secara langsung dan ambil langsung",

        whatsapp:
            "6285821947254",

        image:
            "images/gerai-umat.jpeg",

        menus: [

            {
                name: "Es Teh",
                type: "Minuman",
                price: 3000,
                status: "Tersedia"
            },

            {
                name: "Es Nutrisari",
                type: "Minuman",
                price: 3000,
                status: "Tersedia"
            },

            {
                name: "Minuman Variasi Lain",
                type: "Minuman",
                price: 3000,
                priceLabel:
                    "Rp3.000 - Rp10.000",
                status:
                    "Tersedia sesuai pesanan"
            }

        ]

    }

];

/* ==========================================
   KATA KUNCI PENCARIAN
========================================== */

let catalogSearchKeyword = "";



/* ==========================================
   FORMAT HARGA RUPIAH
========================================== */

function formatRupiah(value) {

    return new Intl.NumberFormat(
        "id-ID",
        {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0
        }
    ).format(value);

}



/* ==========================================
   MEMBUAT LINK WHATSAPP
========================================== */

function createWhatsAppLink(outlet) {

    const message = `
Halo, saya mendapatkan informasi ${outlet.outletName} melalui Website Agroforestri Smart Tourism.

Saya ingin melakukan pemesanan.

Nama menu:
Jumlah pesanan:
Tanggal pengambilan:
Jam pengambilan:

Nama pemesan:
Metode pengambilan:

Mohon informasi ketersediaan menu.

Terima kasih.
    `.trim();


    return (
        "https://wa.me/" +
        outlet.whatsapp +
        "?text=" +
        encodeURIComponent(message)
    );

}



/* ==========================================
   FOTO OUTLET
========================================== */

function createOutletImage(outlet) {


    if (outlet.image) {


        return `

            <img
                src="${outlet.image}"
                alt="Foto ${outlet.outletName}"
                class="catalog-image"
                loading="lazy"
                onerror="this.style.display='none'"
            >

        `;


    }


    return `

        <div
            class="catalog-image-placeholder"
        >

            <span>
                🏪
            </span>

            <small>
                Foto outlet belum tersedia
            </small>

        </div>

    `;


}



/* ==========================================
   DAFTAR MENU
========================================== */

function createMenuList(outlet) {


    return outlet.menus

        .map(function(menu){


            const displayPrice =

                menu.priceLabel ||

                formatRupiah(menu.price);



            return `


            <li class="catalog-menu-item">


                <div class="catalog-menu-name">


                    <strong>
                        ${menu.name}
                    </strong>


                    <span>
                        ${menu.type}
                    </span>


                </div>



                <div class="catalog-menu-price">


                    <strong>
                        ${displayPrice}
                    </strong>


                    <small>
                        ${menu.status}
                    </small>


                </div>


            </li>


            `;


        })


        .join("");



}




/* ==========================================
   MEMBUAT KARTU OUTLET
========================================== */

function createOutletCard(outlet) {


    return `


    <article class="catalog-card">


        <div class="catalog-image-wrapper">


            ${createOutletImage(outlet)}


            <span class="catalog-category">

                Outlet Kuliner

            </span>


        </div>





        <div class="catalog-card-content">



            <p class="catalog-business-name">

                UMKM Kuliner Lokal

            </p>




            <h2>

                ${outlet.outletName}

            </h2>




            <p class="catalog-owner-name">

                ${outlet.ownerName}

            </p>





            <div class="catalog-outlet-information">


                <p>

                    <strong>
                        📍 Lokasi:
                    </strong>

                    ${outlet.address}

                </p>




                <p>

                    <strong>
                        🕒 Jam buka:
                    </strong>

                    ${outlet.openingHours}

                </p>




                <p>

                    <strong>
                        🏪 Status:
                    </strong>

                    ${outlet.status}

                </p>




                <p>

                    <strong>
                        🛍 Pemesanan:
                    </strong>

                    ${outlet.orderSystem}

                </p>


            </div>





            <section class="catalog-menu-section">



                <div class="catalog-menu-heading">


                    <h3>
                        Daftar Menu
                    </h3>


                    <span>

                        ${outlet.menus.length} menu

                    </span>


                </div>





                <ul class="catalog-menu-list">


                    ${createMenuList(outlet)}


                </ul>



            </section>






            <a
                href="${createWhatsAppLink(outlet)}"
                class="catalog-whatsapp-button"
                target="_blank"
                rel="noopener noreferrer"
            >

                💬 Pesan ke Outlet via WhatsApp

            </a>





        </div>



    </article>



    `;


}

/* ==========================================
   MENAMPILKAN KATALOG
========================================== */

function renderCatalogOutlets() {


    const catalogGrid =
        document.getElementById("catalogGrid");


    const catalogEmpty =
        document.getElementById("catalogEmpty");


    const catalogResultInfo =
        document.getElementById("catalogResultInfo");



    if (!catalogGrid || !catalogEmpty) {


        console.error(
            "Elemen katalog tidak ditemukan pada katalog.html."
        );


        return;

    }





    const filteredOutlets =

        catalogOutlets.filter(function(outlet){



            const menuSearchText =

                outlet.menus

                    .map(function(menu){


                        return (

                            menu.name +
                            " " +
                            menu.type +
                            " " +
                            menu.status

                        );


                    })

                    .join(" ");





            const searchableText = (

                outlet.outletName +
                " " +
                outlet.ownerName +
                " " +
                outlet.address +
                " " +
                outlet.openingHours +
                " " +
                outlet.status +
                " " +
                outlet.orderSystem +
                " " +
                menuSearchText

            ).toLowerCase();





            return searchableText.includes(

                catalogSearchKeyword

            );



        });







    catalogGrid.innerHTML =


        filteredOutlets

            .map(createOutletCard)

            .join("");







    catalogEmpty.hidden =


        filteredOutlets.length !== 0;







    if (catalogResultInfo) {


        if (catalogSearchKeyword) {



            catalogResultInfo.textContent =

                "Ditemukan " +

                filteredOutlets.length +

                " outlet yang sesuai dengan pencarian.";



        } else {



            catalogResultInfo.textContent =

                "Menampilkan " +

                filteredOutlets.length +

                " outlet kuliner.";



        }


    }



}






/* ==========================================
   FITUR PENCARIAN
========================================== */

function initializeCatalogSearch() {


    const searchInput =

        document.getElementById(
            "catalogSearch"
        );




    if (!searchInput) {


        console.error(

            "Kolom pencarian katalog tidak ditemukan."

        );


        return;


    }





    searchInput.addEventListener(

        "input",


        function(){



            catalogSearchKeyword =


                searchInput.value

                    .trim()

                    .toLowerCase();





            renderCatalogOutlets();



        }


    );



}







/* ==========================================
   MENJALANKAN KATALOG
========================================== */

document.addEventListener(

    "DOMContentLoaded",


    function(){



        renderCatalogOutlets();


        initializeCatalogSearch();



    }

);