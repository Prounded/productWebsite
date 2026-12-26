const app = document.querySelector('.allDisplay');

const TIMER_ANIMATION_DURATION = 1500;
const NO_RESULT_TEXT = 'Tidak ada hasil yang ditemukan';
const GOOGLE_SCRIPT_URL = //Script API upload data to Google Sheets
	'https://script.google.com/macros/s/AKfycbwf3No0F2D12VJm80Acqzhc-TsAsk3p-MeLaTnl9lWqAputTlZXukHZsZoKCSITfyfu/exec';

const GOOGLE_SHEET_URL = //Google Sheets link to see the uploaded data
	'https://docs.google.com/spreadsheets/d/1PPS_37ubelscTzGyPFyHl9U_QLXi2xkHl6nrtrSYWsc/edit?usp=sharing';
const NO_IMAGE_SOURCE = './image/noImageDefault.jpg';
const NO_DESCRIPTION_TEXT = 'Deskripsi tidak tersedia';
const PAYMENT_METHODS = ['QRIS', 'Cash', 'E-Wallet'];

const ITEMS_LIST = {
	Kuotie_Kuantung: {
		ID: 1001,
		PRICE: 30000,
		IMAGE: './image/kuotieSantungImg.jpeg',
		CATEGORY: 'Kuotie',
		DESCRIPTION: 'Nikmati kelezatan kuotie pilihan dengan isian daging ayam yang gurih dan menggugah selera. Dibuat dengan perpaduan kulit yang lembut serta isian yang kaya rasa, setiap porsinya berisi 5 pieces kuotie yang siap menemani waktu makan Anda.',
		INITIAL_PRICE: 20000,
	},

	Kuotie_Ayam: {
		ID: 1002,
		PRICE: 17000,
		IMAGE: './image/kuotieAyam.jpg',
		CATEGORY: 'Kuotie',
		DESCRIPTION: 'Kuotie ayam dengan cita rasa gurih yang cocok dinikmati kapan saja. Perpaduan kulit kuotie yang lembut dan isian daging ayam yang lezat menghasilkan hidangan sederhana yang menggugah selera. Satu porsi berisi 5 pieces kuotie yang nikmat.',
		INITIAL_PRICE: 11000,
	},

	Mie_Ayam: {
		ID: 1003,
		PRICE: 27000,
		IMAGE: './image/mieAyam.jpg',
		CATEGORY: 'Mie',
		DESCRIPTION: 'Sajian mie ayam dengan perpaduan mie pilihan, kuah yang kaya rasa, serta isian daging ayam yang lezat. Memiliki cita rasa gurih dengan porsi yang pas untuk menemani waktu makan Anda. Pilihan tepat bagi pencinta hidangan mie yang nikmat dan mengenyangkan.',
		INITIAL_PRICE: 21000,
	},

	Siomay_Bandung_Babi: {
		ID: 1004,
		PRICE: 30000,
		IMAGE: './image/siomayBandungBabi.png',
		CATEGORY: 'Siomay',
		DESCRIPTION: 'Nikmati siomay khas Bandung dengan isian daging babi yang memiliki cita rasa gurih dan kaya rasa. Diolah dengan perpaduan bahan pilihan untuk menghasilkan tekstur dan rasa yang nikmat. Cocok menjadi hidangan favorit untuk menemani waktu santai maupun makan bersama.',
		INITIAL_PRICE: 22000,
	},

	Siomay_Bandung_Ayam: {
		ID: 1005,
		PRICE: 22000,
		IMAGE: './image/siomayBandungAyam.png',
		CATEGORY: 'Siomay',
		DESCRIPTION: 'Siomay khas Bandung dengan isian daging ayam yang gurih dan menggugah selera. Memiliki perpaduan tekstur yang nikmat dengan cita rasa khas yang cocok dinikmati kapan saja. Pilihan hidangan lezat dengan porsi yang pas untuk menemani waktu makan Anda.',
		INITIAL_PRICE: 15000,
	},

	Siomay_Wortel_Babi: {
		ID: 1006,
		PRICE: 25000,
		IMAGE: './image/siomayWortelBabi.jpg',
		CATEGORY: 'Siomay',
		DESCRIPTION: 'Siomay dengan perpaduan wortel dan isian daging babi yang menghadirkan cita rasa gurih serta tekstur yang menarik. Diolah menjadi hidangan lezat dengan kombinasi bahan yang saling melengkapi. Cocok dinikmati sebagai camilan maupun hidangan pendamping.',
		INITIAL_PRICE: 18000,
	},

	Siomay_Wortel_Ayam: {
		ID: 1007,
		PRICE: 17000,
		IMAGE: './image/siomayWortelAyam.jpg',
		CATEGORY: 'Siomay',
		DESCRIPTION: 'Perpaduan siomay, wortel, dan daging ayam yang menghasilkan hidangan dengan cita rasa gurih dan nikmat. Memiliki kombinasi tekstur yang menarik serta rasa yang cocok untuk berbagai suasana. Pilihan camilan lezat yang bisa dinikmati kapan saja.',
		INITIAL_PRICE: 12000,
	},

	Nasi_Tim: {
		ID: 1008,
		PRICE: 30000,
		IMAGE: './image/nasiTim.png',
		CATEGORY: 'Nasi',
		DESCRIPTION: 'Nasi tim dengan cita rasa gurih yang menghadirkan perpaduan nasi lembut dan isian daging ayam yang lezat. Diolah untuk menghasilkan hidangan dengan rasa yang nikmat dan tekstur yang nyaman dinikmati. Pilihan tepat untuk Anda yang menginginkan sajian nasi yang mengenyangkan.',
		INITIAL_PRICE: 22000,
	},

	Nasi_Kuning: {
		ID: 1009,
		PRICE: 17000,
		IMAGE: './image/nasiKuning.png',
		CATEGORY: 'Nasi',
		DESCRIPTION: 'Nasi kuning dengan aroma khas dan cita rasa gurih yang menggugah selera. Memiliki perpaduan rasa yang nikmat sehingga cocok dinikmati sebagai hidangan utama maupun menu makan sehari-hari. Sajian klasik yang selalu menarik untuk disantap.',
		INITIAL_PRICE: 12000,
	},

	Nasi_Bakar: {
		ID: 1010,
		PRICE: 15000,
		IMAGE: './image/nasiBakar.jpeg',
		CATEGORY: 'Nasi',
		DESCRIPTION: 'Nasi bakar dengan cita rasa gurih dan aroma khas yang menggugah selera. Diolah melalui proses pemanggangan untuk menghadirkan sensasi rasa yang lebih istimewa. Cocok dinikmati saat makan siang maupun sebagai pilihan hidangan praktis yang lezat.',
		INITIAL_PRICE: 10000,
	},

	Bacang_Babi: {
		ID: 1011,
		PRICE: 26000,
		IMAGE: './image/bacangBabi.jpg',
		CATEGORY: 'Nasi',
		DESCRIPTION: 'Bacang dengan isian daging babi yang gurih dan kaya rasa, dibungkus dengan nasi yang menghadirkan perpaduan tekstur serta cita rasa khas. Melalui proses pengolahan hingga matang, bacang ini menjadi pilihan hidangan tradisional yang nikmat dan mengenyangkan.',
		INITIAL_PRICE: 19000,
	},

	Lemper_Ayam: {
		ID: 1012,
		PRICE: 7000,
		IMAGE: './image/lemperAyam.jpg',
		CATEGORY: 'Nasi',
		DESCRIPTION: 'Lemper dengan isian daging ayam yang gurih, dibalut dengan ketan yang lembut dan memiliki tekstur khas. Perpaduan rasa ketan dan isian ayam menciptakan camilan tradisional yang nikmat. Cocok untuk teman bersantai maupun sebagai pengganjal lapar.',
		INITIAL_PRICE: 5000,
	},

	Bakso_Goreng: {
		ID: 1013,
		PRICE: 15000,
		IMAGE: './image/baksoGoreng.png',
		CATEGORY: 'Gorengan',
		DESCRIPTION: 'Bakso goreng dengan tekstur renyah di bagian luar dan cita rasa gurih yang menggugah selera. Diolah hingga menghasilkan camilan yang nikmat dan cocok disantap dalam berbagai suasana. Pilihan sederhana yang pas untuk menemani waktu santai Anda.',
		INITIAL_PRICE: 9000,
	},

	Mohyang_Ayam: {
		ID: 1014,
		PRICE: 25000,
		IMAGE: './image/mohyangAyam.jpg',
		CATEGORY: 'Gorengan',
		DESCRIPTION: 'Mohyang dengan isian daging ayam yang gurih dan lezat. Memiliki perpaduan tekstur kulit dan isian yang memberikan sensasi nikmat di setiap gigitan. Cocok dijadikan camilan favorit ataupun hidangan pendamping untuk melengkapi waktu makan Anda.',
		INITIAL_PRICE: 18000,
	},

	Getuk_Original: {
		ID: 1015,
		PRICE: 5000,
		IMAGE: './image/getukOriginal.jpg',
		CATEGORY: 'Kue',
		DESCRIPTION: 'Getuk original dengan cita rasa khas singkong yang manis dan nikmat. Memiliki tekstur lembut yang membuat setiap gigitan terasa menyenangkan. Camilan tradisional yang sederhana namun tetap istimewa, cocok dinikmati bersama keluarga maupun saat bersantai.',
		INITIAL_PRICE: 3000,
	},

	Getuk_Cokelat: {
		ID: 1016,
		PRICE: 6000,
		IMAGE: './image/getukCokelat.jpg',
		CATEGORY: 'Kue',
		DESCRIPTION: 'Getuk dengan sentuhan rasa cokelat yang memberikan perpaduan manis dan lezat dalam setiap gigitan. Tekstur singkong yang lembut berpadu dengan cita rasa cokelat yang nikmat, menjadikannya camilan menarik untuk pencinta makanan manis.',
		INITIAL_PRICE: 3500,
	},

	Singkong_Thailand: {
		ID: 1017,
		PRICE: 8000,
		IMAGE: './image/singkongThailand.jpg',
		CATEGORY: 'Kue',
		DESCRIPTION: 'Singkong Thailand dengan cita rasa manis dan tekstur singkong yang lembut. Sajian khas yang menghadirkan sensasi sederhana namun istimewa, cocok untuk pencinta camilan tradisional dengan sentuhan rasa yang berbeda. Nikmati kelezatannya kapan saja.',
		INITIAL_PRICE: 5000,
	},

	Bola_Ubi: {
		ID: 1018,
		PRICE: 10000,
		IMAGE: './image/bolaUbi.jpg',
		CATEGORY: 'Kue',
		DESCRIPTION: 'Bola ubi dengan cita rasa manis khas ubi yang menggugah selera. Memiliki bentuk menarik dan tekstur yang nikmat untuk dinikmati sebagai camilan. Cocok menemani waktu santai atau menjadi pilihan kudapan lezat bagi pencinta olahan ubi.',
		INITIAL_PRICE: 6000,
	},

	Talam_Ubi: {
		ID: 1019,
		PRICE: 5000,
		IMAGE: './image/talamUbi.jpg',
		CATEGORY: 'Kue',
		DESCRIPTION: 'Kue talam ubi dengan cita rasa manis dan tekstur lembut yang khas. Perpaduan bahan pilihan menghasilkan camilan tradisional yang nikmat dan cocok untuk berbagai suasana. Pilihan sederhana untuk Anda yang menyukai aneka kue tradisional.',
		INITIAL_PRICE: 3500,
	},

	Pastel: {
		ID: 1020,
		PRICE: 8000,
		IMAGE: './image/pastel.jpg',
		CATEGORY: 'Gorengan',
		DESCRIPTION: 'Pastel dengan kulit yang renyah dan cita rasa gurih yang menggugah selera. Camilan klasik yang cocok dinikmati kapan saja, baik sebagai teman bersantai maupun pelengkap waktu makan. Setiap gigitannya menghadirkan sensasi camilan tradisional yang nikmat.',
		INITIAL_PRICE: 5000,
	},

	Asinan: {
		ID: 1021,
		PRICE: 25000,
		IMAGE: './image/asinan.jpg',
		CATEGORY: 'Asinan',
		DESCRIPTION: 'Asinan dengan perpaduan cita rasa segar, asam, manis, dan gurih yang memberikan sensasi menyenangkan di setiap suapan. Cocok untuk Anda yang menyukai hidangan dengan rasa menyegarkan dan berbeda. Pilihan tepat untuk menemani hari yang panas.',
		INITIAL_PRICE: 20000,
	},

	Risol_Mayonaise: {
		ID: 1022,
		PRICE: 10000,
		IMAGE: './image/risolMayonaise.jpg',
		CATEGORY: 'Gorengan',
		DESCRIPTION: 'Risol dengan isian mayonaise yang memberikan perpaduan rasa gurih dan creamy dalam setiap gigitan. Dibungkus dengan kulit yang nikmat, camilan ini cocok untuk Anda yang menyukai gorengan dengan sentuhan rasa yang lebih istimewa. Lezat dinikmati kapan saja.',
		INITIAL_PRICE: 6000,
	},

	Lumpia_Goreng: {
		ID: 1023,
		PRICE: 14000,
		IMAGE: './image/lumpiaGoreng.jpeg',
		CATEGORY: 'Lumpia',
		DESCRIPTION: 'Lumpia goreng dengan kulit renyah dan cita rasa gurih yang menggugah selera. Diolah hingga menghasilkan tekstur yang nikmat, menjadikannya pilihan camilan yang cocok untuk berbagai kesempatan. Pas dinikmati sendiri maupun bersama orang terdekat.',
		INITIAL_PRICE: 9000,
	},

	Susu_Kedelai: {
		ID: 1024,
		PRICE: 13000,
		IMAGE: './image/susuKedelai.jpg',
		CATEGORY: 'Minuman',
		DESCRIPTION: 'Susu kedelai dengan cita rasa khas yang lembut dan nikmat. Menghadirkan sensasi minuman yang menyegarkan dengan rasa kedelai yang menjadi ciri khasnya. Cocok dinikmati kapan saja sebagai pilihan minuman untuk menemani hidangan favorit Anda.',
		INITIAL_PRICE: 10000,
	},

	Bakpia_Kacang_Hijau: {
		ID: 1025,
		PRICE: 25000,
		IMAGE: './image/bakpiaKacangHijau.png',
		CATEGORY: 'Kue',
		DESCRIPTION: 'Bakpia dengan isian kacang hijau yang manis dan lembut, dibalut kulit khas yang memberikan perpaduan tekstur nikmat. Camilan tradisional yang cocok dinikmati bersama secangkir minuman hangat maupun sebagai teman bersantai bersama keluarga.',
		INITIAL_PRICE: 20000,
	},

	Mie_Goreng: {
		ID: 1026,
		PRICE: 10000,
		IMAGE: './image/mieGoreng.jpg',
		CATEGORY: 'Mie',
		DESCRIPTION: 'Mie goreng dengan cita rasa gurih dan bumbu yang meresap, menghadirkan hidangan sederhana yang menggugah selera. Cocok untuk Anda yang menginginkan sajian mie praktis dengan rasa nikmat. Pilihan tepat untuk menemani waktu makan kapan saja.',
		INITIAL_PRICE: 5000,
	},

	Bakpao_Babi: {
		ID: 1027,
		PRICE: 15000,
		IMAGE: './image/bakpaoBabi.jpg',
		CATEGORY: 'Kue',
		DESCRIPTION: 'Bakpao dengan isian daging babi yang gurih dan kaya rasa, dibungkus dengan adonan bakpao yang lembut. Perpaduan tekstur dan cita rasa khas menjadikan hidangan ini pilihan menarik untuk dinikmati sebagai camilan maupun pengganjal lapar.',
		INITIAL_PRICE: 10000,
	},

	Lumpia_Basah: {
		ID: 1028,
		PRICE: 14000,
		IMAGE: './image/lumpiaBasah.jpeg',
		CATEGORY: 'Lumpia',
		DESCRIPTION: 'Lumpia basah dengan tekstur kulit yang lembut dan perpaduan isian yang menggugah selera. Menghadirkan cita rasa khas yang berbeda dari lumpia goreng, cocok bagi Anda yang menyukai camilan dengan tekstur lembut dan rasa gurih yang nikmat.',
		INITIAL_PRICE: 10000,
	},

	Kroket: {
		ID: 1029,
		PRICE: 15000,
		IMAGE: './image/kroket.jpeg',
		CATEGORY: 'Gorengan',
		DESCRIPTION: 'Kroket dengan bagian luar yang renyah dan isian lembut yang menghadirkan cita rasa gurih di setiap gigitan. Camilan klasik yang cocok dinikmati kapan saja, baik sebagai teman bersantai maupun pelengkap hidangan favorit Anda.',
		INITIAL_PRICE: 9000,
	},

	Nagasari: {
		ID: 1030,
		PRICE: 5000,
		IMAGE: './image/nagasari.jpg',
		CATEGORY: 'Kue',
		DESCRIPTION: 'Nagasari, kue tradisional dengan tekstur lembut dan cita rasa manis yang khas. Dikenal dengan perpaduan bahan sederhana yang menghasilkan camilan istimewa dan nikmat. Cocok untuk menemani waktu santai bersama keluarga maupun teman.',
		INITIAL_PRICE: 2500,
	},

	Cukiok: {
		ID: 1031,
		PRICE: 70000,
		IMAGE: './image/cukiok.jpeg',
		CATEGORY: 'Lauk',
		DESCRIPTION: 'Cukiok atau kaki babi yang diolah dengan cita rasa gurih dan kaya bumbu. Menghadirkan hidangan khas dengan tekstur yang menjadi daya tarik utamanya serta rasa yang meresap. Cocok dijadikan lauk istimewa untuk melengkapi sajian nasi hangat.',
		INITIAL_PRICE: 50000,
	},

	Sekba: {
		ID: 1032,
		PRICE: 70000,
		IMAGE: './image/sekba.jpeg',
		CATEGORY: 'Lauk',
		DESCRIPTION: 'Sekba merupakan hidangan khas dengan perpaduan bahan dan kuah berbumbu yang kaya rasa. Memiliki cita rasa gurih yang khas dan cocok dinikmati bersama nasi hangat. Pilihan hidangan spesial bagi Anda yang menyukai sajian tradisional dengan bumbu yang kuat.',
		INITIAL_PRICE: 50000,
	},

	Ketan_Serundeng: {
		ID: 1033,
		PRICE: 15000,
		IMAGE: './image/ketanSerundeng.jpeg',
		CATEGORY: 'Lauk',
		DESCRIPTION: 'Ketan serundeng dengan perpaduan ketan yang pulen dan serundeng yang gurih. Kombinasi tekstur lembut dan cita rasa khas kelapa berbumbu menciptakan hidangan tradisional yang nikmat. Cocok dinikmati sebagai camilan maupun pelengkap hidangan.',
		INITIAL_PRICE: 10000,
	},

	Selendang_Mayang: {
		ID: 1034,
		PRICE: 8000,
		IMAGE: './image/selendangMayang.jpeg',
		CATEGORY: 'Kue',
		DESCRIPTION: 'Selendang mayang, jajanan tradisional khas Betawi dengan tampilan warna-warni dan tekstur lembut yang khas. Memiliki cita rasa manis yang menyegarkan dan cocok dinikmati sebagai hidangan penutup. Pilihan tepat untuk pencinta kuliner tradisional Indonesia.',
		INITIAL_PRICE: 5000,
	},

	Mie_Babi: {
		ID: 1035,
		PRICE: 50000,
		IMAGE: './image/mieBabi.jpeg',
		CATEGORY: 'Mie',
		DESCRIPTION: 'Sajian mie dengan isian daging babi yang menghadirkan cita rasa gurih dan kaya rasa. Perpaduan mie dan topping pilihan menjadikan hidangan ini pilihan menarik bagi pencinta olahan mie. Nikmati sebagai sajian utama yang lezat dan mengenyangkan.',
		INITIAL_PRICE: 40000,
	},
};

const dashboardDisplay = `
<div class="headerDisplay">
	<div class="titleDisplayContainer">
		<img class="titleLogo" src="./image/temporaryLogo.png"></img>
		<div class="titleDisplay">Dunia Jajanku</div>
	</div>

	<div class="sortingDisplay">
		<div class="searchBarDiv">
			<img class="searchIcon" src="./image/searchIcon.png"></img>
			<input CATEGORY="text" class="searchBar" placeholder="Search..."></input>
			<img class="clearSearchIcon" src="./image/clearSearchIcon.png"></img>
		</div>
		
		<div class="filterCategoryDiv">

		</div>
	</div>

	<div class="seeTotalReport">
		<img src="./image/reportDataImg.png" class="reportImg" title="Lihat Laporan Penjualan">
		<div class="reportTitle">Laporan Penjualan</div>
	</div>
</div>

<div class="itemList">
</div>

<div class="checkoutDetail">
	<div class="clearItems">
		<img src="./image/clearItemImg.png" class="clearItemsImg"></img>
	</div>

	<div class="checkoutDisplay">
		<div class="checkoutDiv">
			<img class="shoppingImg" src="./image/shoppingIcon.png"></img>
			<div class="totalItemsAmount"></div>
		</div>

		<div class="totalPrice"></div>

		<div class="proceedCheckout">
			<img class="proceedCheckoutImg" src="./image/checkoutImage.png"></img>
		</div>
	</div>
</div>
`;

const receiptDisplay = `
<div class="mainInvoiceDisplay">
<div class="invoiceContent">
	<div class="invoiceTitle">
		<img src="./image/temporaryLogo.png" alt="Logo" class="invoiceLogo">
        
        <div class="paymentMethodDisplay"></div>

		<div class="invoiceTitleDisplay">INVOICE</div>
	</div>

	<div class="invoiceDetailsTitle">
		<div class="itemNumberInvoice detailTitle">No.</div>
		<div class="itemNameInvoice detailTitle">Item</div>
		<div class="itemQuantityInvoice detailTitle">Qty</div>
		<div class="itemPriceInvoice detailTitle">Price</div>
		<div class="itemSubtotalInvoice detailTitle">Subtotal</div>
	</div>

	<div class="invoiceItems">

	</div>

	<div class="invoiceTotals">
		<div class="totalQuantityInvoice">
			<div class="totalsTitle">Total Quantity </div>
			:
			<div class="quantityNumber"></div>
		</div>

		<div class="totalPriceInvoice">
			<div class="totalsTitle">Total Price </div>
			:
			<div class="totalPriceNumber"></div>
		</div>
	</div>

</div>

<div class="buttonContent">
	<button class="cancelInvoice">Batal</button>
	<button class="saveInvoice">Simpan</button>
</div>
</div>
`;

const resultDisplay = `
<div class="mainInvoiceDisplay">
<div class="invoiceContent">
	<div class="invoiceTitle">
		<img src="./image/temporaryLogo.png" alt="Logo" class="invoiceLogo">
		<div class="sheetsOpen" title="Buka Google Sheets">
			<img src="./image/googleSheetImg.png" alt="Google Sheet Image" class="sheetImg">
			<div class="googleSheetOpenTitle">Google Sheets</div>
		</div>

		<div class="reportTitleDisplay">REPORT</div>
	</div>

	<div class="invoiceDetailsTitle">
		<div class="itemNumberInvoice detailTitle">No.</div>
		<div class="itemNameInvoice detailTitle">Item</div>
		<div class="itemQuantityInvoice detailTitle">Qty</div>
		<div class="itemPriceInvoice detailTitle">Price</div>
		<div class="itemSubtotalInvoice detailTitle">Subtotal</div>
	</div>

	<div class="invoiceItems">

	</div>

	<div class="invoiceFooter">
		<div class="invoiceTotalsReport">
			<div class="totalQuantityInvoice">
				<div class="totalsTitle">Total Quantity </div>
				:
				<div class="quantityNumber"></div>
			</div>

			<div class="totalPriceInvoice">
				<div class="totalsTitle">Total Price </div>
				:
				<div class="totalPriceNumber"></div>
			</div>
		</div>

		<div class="buttonFooter">
			<button class="cancelReport">Kembali</button>
			<button class="uploadReport">Upload</button>
		</div>
	</div>

</div>

<div class="buttonContent">
	<button class="deleteReport">Hapus</button>
</div>
</div>
`;

const netIncomeDisplay = `
<div class="mainInvoiceDisplay">
<div class="invoiceContent">
	<div class="invoiceTitle">
		<img src="./image/temporaryLogo.png" alt="Logo" class="invoiceLogo">

		<div class="sheetsOpen" title="Buka Google Sheets">
			<img src="./image/googleSheetImg.png" alt="Google Sheet Image" class="sheetImg">
			<div class="googleSheetOpenTitle">Google Sheets</div>
		</div>

		<div class="incomeTitleDisplay">INCOME</div>
	</div>

	<div class="invoiceDetailsTitle">
		<div class="itemNumberProfit detailTitle">No.</div>
		<div class="itemNameProfit detailTitle">Item</div>
		<div class="itemQuantityProfit detailTitle">Qty</div>
		<div class="itemPriceProfit detailTitle">Price</div>
		<div class="itemInitialPriceProfit detailTitle">Initial Price</div>
		<div class="itemSubtotalProfit detailTitle">Total Profit</div>
	</div>

	<div class="invoiceItems">
	</div>

	<div class="invoiceFooter">
		<div class="invoiceTotalsReport">
			<div class="totalQuantityInvoice">
				<div class="totalsTitle">Total Quantity </div>
				:
				<div class="quantityNumber"></div>
			</div>

			<div class="totalPriceInvoice">
				<div class="totalsTitle">Total Profit </div>
				:
				<div class="totalPriceNumber"></div>
			</div>
		</div>

		<div class="buttonFooter">
			<button class="cancelReport">Kembali</button>
			<button class="uploadReport">Upload</button>
		</div>
	</div>

</div>
</div>
`;
