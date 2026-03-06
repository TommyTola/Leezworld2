// ==================== 1. SLIDESHOW LOGIC ====================
let slideIndex = 1;
// Check if slides exist before running to prevent errors on product page
if (document.getElementsByClassName("slide").length > 0) {
    showSlides(slideIndex);
    setInterval(() => { plusSlides(1); }, 5000);
}

function plusSlides(n) { showSlides(slideIndex += n); }
function currentSlide(n) { showSlides(slideIndex = n); }

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");
    if (slides.length === 0) return;
    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }
    for (i = 0; i < slides.length; i++) { slides[i].style.display = "none"; }
    for (i = 0; i < dots.length; i++) { dots[i].className = dots[i].className.replace(" active", ""); }
    slides[slideIndex - 1].style.display = "block";
    if (dots.length > 0) { dots[slideIndex - 1].className += " active"; }
}

// ==================== 2. MASTER PRODUCT DATA ====================
const products = [
    // --- TODAY'S DEALS (IDs 1-8) ---
    {
        id: 1,
        title: "Starlink Standard Kit V4",
        price: "590,000",
        oldPrice: "700,000",
        save: "110,000",
        discount: "- 16%",
        img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/c3ccf8db-ae5e-47da-b628-c3822bfe82f7.jpg;maxHeight=1080;maxWidth=900?format=webp",
        images: [
            "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/717d2cc8-48dc-40c2-a66f-20441390c405.jpg;maxHeight=1920;maxWidth=900?format=webp",
            "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/2c2c7c73-bc61-4a0e-928f-5532cc59804c.jpg;maxHeight=1920;maxWidth=900?format=webp",
            "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/9742c4e7-e809-48bd-a073-4f4c0d11dbfe.jpg;maxHeight=1920;maxWidth=900?format=webp"
        ],
        category: "Electronics",
        brand: "Starlink",
        description: "High-speed, low-latency internet access virtually anywhere. Easy self-install in minutes.",
        specs: { "Speed": "200 Mbps", "Setup": "Self-install", "Latency": "25ms" }
    },
    {
        id: 2,
        title: "Apple iPhone 17 Pro Max",
        price: "2,580,000",
        oldPrice: "",
        save: "",
        discount: "",
        img: "https://support.apple.com/library/content/dam/edam/applecare/images/en_US/iphone/iphone-14-pro-max-colors.png",
        images: [
            "https://support.apple.com/library/content/dam/edam/applecare/images/en_US/iphone/iphone-14-pro-max-colors.png",
            "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-max-storage.png",
            "https://m.media-amazon.com/images/I/81SigpJN1KL._AC_SL1500_.jpg"
        ],
        category: "Phones and Tablets",
        brand: "Apple",
        description: "The latest iPhone with A19 Pro chip. Titanium design and all-day battery life.",
        specs: { "Storage": "512GB", "Chip": "A19 Pro", "Camera": "48MP" }
    },
    {
        id: 3,
        title: "Apple iPhone 17 Pro Max - Gold",
        price: "2,580,000",
        oldPrice: "",
        save: "",
        discount: "",
        img: "https://support.apple.com/library/content/dam/edam/applecare/images/en_US/iphone/iphone-14-pro-max-colors.png",
        images: [
            "https://support.apple.com/library/content/dam/edam/applecare/images/en_US/iphone/iphone-14-pro-max-colors.png",
            "https://m.media-amazon.com/images/I/71Zdy57yTQL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61cwywTEOwL._AC_SL1500_.jpg"
        ],
        category: "Phones and Tablets",
        brand: "Apple",
        description: "Gold Edition iPhone 17 Pro Max. Stunning finish with pro performance.",
        specs: { "Storage": "1TB", "Color": "Gold", "Display": "6.9-inch" }
    },
    {
        id: 4,
        title: "Charming Baileys Irish Cream",
        price: "160,000",
        oldPrice: "",
        save: "",
        discount: "",
        img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_750/media/catalog/product/Z/X/93702_1738775105.jpg",
        images: [
            "https://www.supermart.ng/cdn/shop/files/spsplq630.jpg?v=1689896925",
            "https://m.media-amazon.com/images/I/71Y+zO2HhZL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/81G-wJ+RjJL._AC_SL1500_.jpg"
        ],
        category: "Electronics",
        brand: "Charming",
        description: "Luxurious Baileys hamper. The perfect gift for any celebration.",
        specs: { "Contents": "Baileys, Chocolates", "Weight": "2.5kg" }
    },
    {
        id: 5,
        title: "Haier Thermocool 200 Litres Chest Freezer (HTF-200) - Silver + 3 Years Warranty",
        price: "389,000",
        oldPrice: "450,000",
        save: "61,000",
        discount: "- 20%",
        img: "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/73/1332231/1.jpg?7354",
        images: [
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/73/1332231/1.jpg?7354",
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/73/1332231/2.jpg?7354",
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/73/1332231/14.jpg?7332"
        ],
        category: "Electronics",
        brand: "Charming",
        description: "Premium champagne love hamper. Celebrate love with elegance.",
        specs: { "Bottle": "750ml", "Includes": "Chocolates" }
    },
    {
        id: 6,
        title: "ECOFLOW RIVER 2 MAX Portable Power Station",
        price: "448,490",
        oldPrice: "",
        save: "",
        discount: "",
        img: "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/63/0642482/1.jpg?7571",
        images: [
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/63/0642482/1.jpg?7571",
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/63/0642482/2.jpg?7571",
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/63/0642482/3.jpg?8207"
        ],
        category: "Electronics",
        brand: "Charming",
        description: "Fully recharge using an AC outlet in only 1 hour with EcoFlow’s X-Stream fast charging technology.With an output of up to 1000W, run 9 essential appliances simultaneously without worrying about overloading. With a whole host of ports, from 500W AC outlets to USB-C, we’ve got all your device’s plugs covered.",
        specs: { "Weight": "3kg", "Items": "15+" }
    },
    {
        id: 7,
        title: "Jameson Black Barrel 70cl",
        price: "30,500",
        oldPrice: "",
        save: "",
        discount: "",
        img: "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/77/460869/1.jpg?6455",
        images: [
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/77/460869/1.jpg?6455",
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/77/460869/2.jpg?6455",
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/77/460869/3.jpg?6450"
        ],
        category: "Home",
        brand: "Charming",
        description: "Alcohol",
        specs: { "Power": "tipsy", "20% Time": "8 Hours" }
    },
    {
        id: 8,
        title: "Sun King Solar Fan With 20W Solar Panel",
        price: "105,000",
        oldPrice: "125,000",
        save: "20,000",
        discount: "- 16%",
        img: "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/14/483317/1.jpg?8366",
        images: [
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/14/483317/1.jpg?8366",
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/14/483317/2.jpg?8326",
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/14/483317/3.jpg?8326"
        ],
        category: "Electronics",
        brand: "Charming",
        description: "Greenlight Planet's latest product, the Sun King Fan strikes the perfect balance between performance, durability and affordability. It is designed to meet the basic cooling needs of under-electrified households around the world. The Sun King Fan has 16-inch blades which provide a powerful airflow with three Fan speed modes. It oscillates up to 90 degrees and features a built-in battery that charges directly from a 20W solar panel. The Sun King Fan has a powerful brushless motor, creating a uniquely quiet, user-friendly and flexible design.",
        specs: { "Size": "Large", "Color": "White&Yellow" }
    },

    // --- SPONSORED PRODUCTS (IDs 101-108) ---
    // ✅ FIX: ALL SPONSORED ITEMS NOW HAVE 3 IMAGES
    { 
        id: 101, 
        title: "Nivea Men Deep Impact Body Lotion", 
        price: "4,275", oldPrice: "4,750", save: "475", discount: "-10%", 
        img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/O/171328_1770797731.jpg",
        images: [
            "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/O/171328_1770797731.jpg",
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/23/3790711/2.jpg?7552",
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/23/3790711/4.jpg?7552"
        ],
        category: "Beauty, Health & Personal Care", brand: "Nivea", 
        description: "Intense hydration for men. Deep Impact formula.", specs: {"Volume": "400ml", "Skin Type": "All"}
    },
    { 
        id: 102, 
        title: "Nivea Nourishing Cocoa Body Lotion", 
        price: "3,915", oldPrice: "4,350", save: "435", discount: "-10%", 
        img: "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/85/9023401/1.jpg?5255",
        images: [
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/85/9023401/1.jpg?5255",
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/85/9023401/3.jpg?5255",
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/85/9023401/4.jpg?5255"
        ],
        category: "Beauty, Health & Personal Care", brand: "Nivea", 
        description: "Enriched with cocoa butter and Vitamin E.", specs: {"Volume": "400ml", "Scent": "Cocoa"}
    },
    { 
        id: 103, 
        title: "Nivea Express Hydration Body Lotion", 
        price: "7,395", oldPrice: "8,700", save: "1,305", discount: "-15%", 
        img: "https://img.nivea.com/-/media/miscellaneous/media-center-items/7/9/5/4316115bffef4ab5a5a0898e90a74e6e-web_1010x1180_transparent_png.webp?mw=768&hash=84DE12679E09C41582057A8572F0DFC4",
        images: [
            "https://img.nivea.com/-/media/miscellaneous/media-center-items/7/9/5/4316115bffef4ab5a5a0898e90a74e6e-web_1010x1180_transparent_png.webp?mw=768&hash=84DE12679E09C41582057A8572F0DFC4",
            "https://img.nivea.com/-/media/miscellaneous/media-center-items/9/5/4/a865f37ec4d5434984ff49e3dbf76880-online_1180_png.webp?mw=387&hash=E2F556079C7B579F2B415599BDFC2664",
            "https://static.beautytocare.com/cdn-cgi/image/width=1600,height=1600,f=auto/media/catalog/product//n/i/nivea-express-hydration-body-lotion-400ml_1.jpg"
        ],
        category: "Beauty, Health & Personal Care", brand: "Nivea", 
        description: "Absorbs in seconds for 48h moisture.", specs: {"Volume": "400ml", "Type": "Express"}
    },
    { 
        id: 104, 
        title: "Nivea Perfect & Radiant Body Lotion", 
        price: "7,875", oldPrice: "9,600", save: "1,725", discount: "-18%", 
        img: "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/45/2590914/1.jpg?6338",
        images: [
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/45/2590914/1.jpg?6338",
            
        ],
        category: "Beauty, Health & Personal Care", brand: "Nivea", 
        description: "Even tone lotion with berry extracts.", specs: {"Volume": "400ml", "Benefit": "Even Tone"}
    },
    { 
        id: 105, 
        title: "Nivea Rich Nourishing Body Lotion For Women", 
        price: "4,500", oldPrice: "5,000", save: "500", discount: "-10%", 
        img: "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/69/2330914/1.jpg?9712",
        images: [
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/69/2330914/1.jpg?9712",
            "https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/69/2330914/2.jpg?9650",
            "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/69/2330914/3.jpg?9659"
        ],
        category: "Beauty, Health & Personal Care", brand: "Nivea", 
        description: "Deep moisture serum for dry skin.", specs: {"Volume": "400ml", "Skin Type": "Dry"}
    },
    { 
        id: 106, 
        title: "Nivea Sensual Musk Body Lotion", 
        price: "3,800", oldPrice: "4,000", save: "200", discount: "-5%", 
        img: "https://m.media-amazon.com/images/I/61AWwQpgx4L._AC_SX522_.jpg",
        images: [
            "https://m.media-amazon.com/images/I/61AWwQpgx4L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71TAqZW8qeL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/81xhRmvDG+L._AC_SX522_.jpg"
        ],
        category: "Beauty, Health & Personal Care", brand: "Nivea", 
        description: "Wraps your skin in a sensual musk scent.", specs: {"Volume": "400ml", "Scent": "Musk"}
    },
    { 
        id: 107, 
        title: "Nivea Natural Fairness Body Lotion", 
        price: "6,200", oldPrice: "7,000", save: "800", discount: "-11%", 
        img: "https://www.cocci.com.ng/cdn/shop/products/item_XL_29631194_c4084749fa9c2_1000x.jpg?v=1573251401",
        images: [
            "https://www.cocci.com.ng/cdn/shop/products/item_XL_29631194_c4084749fa9c2_1000x.jpg?v=1573251401",
            
        ],
        category: "Beauty, Health & Personal Care", brand: "Nivea", 
        description: "Fairness lotion with Vitamin C.", specs: {"Volume": "400ml", "Ingredient": "Vitamin C"}
    },
    { 
        id: 108, 
        title: "Nivea Aloe & Hydration Body Lotion", 
        price: "5,500", oldPrice: "6,500", save: "1,000", discount: "-15%", 
        img: "https://img.nivea.com/-/media/miscellaneous/media-center-items/4/6/8/c01d2f85895644cdbff6215e6b33af72-web_1010x1180_transparent_png.webp?mw=960&hash=E8AB69A4506444D96760CD8A2C0ECD1A",
        images: [
            "https://img.nivea.com/-/media/miscellaneous/media-center-items/4/6/8/c01d2f85895644cdbff6215e6b33af72-web_1010x1180_transparent_png.webp?mw=960&hash=E8AB69A4506444D96760CD8A2C0ECD1A",
            "https://img.nivea.com/-/media/miscellaneous/media-center-items/9/e/2/50614d31919047908b2cba596b417927-screen.webp?mw=640&hash=09D0BDB1D633DB4F19F51FC43711547B",
            
        ],
        category: "Beauty, Health & Personal Care", brand: "Nivea", 
        description: "Soothing Aloe Vera for 48h hydration.", specs: {"Volume": "400ml", "Ingredient": "Aloe Vera"}
    },

        
    {
        id: 201, title: "Apple iPad 10.2-Inch (Refurbished)", 
        price: "320,000", oldPrice: "528,000", save: "208,000", discount: "-39%",
        img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6e6c16f3-947e-4bf8-8490-1374c0fcf12e.jpg;maxHeight=1920;maxWidth=900?format=webp",
        images: [
            "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6e6c16f3-947e-4bf8-8490-1374c0fcf12e.jpg;maxHeight=1920;maxWidth=900?format=webp",
            "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/2fc86f9c-4892-484a-ba5d-4cba54f6f99a.jpg;maxHeight=1920;maxWidth=900?format=webp",
            "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/279bc59c-a68b-41f4-b4a5-1027be3278da.jpg;maxHeight=1920;maxWidth=900?format=webp"
            
        ],
        brand: "Apple", category: "Tablets",
        description: "Geek Squad Certified Refurbished iPad. Stunning Retina display.",
        specs: { "Storage": "64GB", "Screen": "10.2 inch" }
    },
    {
        id: 202, title: "Starlink Standard Kit AX Tri-Band", 
        price: "560,000", oldPrice: "", save: "", discount: "",
        img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/af22ea58-e917-4c0e-a576-dcd9d3a2bf22.jpg;maxHeight=1920;maxWidth=900?format=webp",
        images: [
            "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/af22ea58-e917-4c0e-a576-dcd9d3a2bf22.jpg;maxHeight=1920;maxWidth=900?format=webp",
            "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6571/6571727_rd.jpg;maxHeight=1920;maxWidth=900?format=webp",
            "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6571/6571727ld.jpg;maxHeight=1920;maxWidth=900?format=webp"
            
        ],
        brand: "Starlink", category: "Networking",
        description: "High-speed low-latency internet. Tri-band Wi-Fi system.",
        specs: { "Type": "Tri-Band", "Speed": "High-Speed" }
    },
    {
        id: 203, title: "Apple AirPods Pro 3", 
        price: "400,000", oldPrice: "", save: "", discount: "",
        img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/c3abe0d2-3129-4e47-8904-aadaf47eb4af.jpg;maxHeight=1920;maxWidth=900?format=webp",
        images: [
            "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/c3abe0d2-3129-4e47-8904-aadaf47eb4af.jpg;maxHeight=1920;maxWidth=900?format=webp",
            "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/5a95d8e8-87be-42d3-ba6d-6da812af8ca8.jpg;maxHeight=1920;maxWidth=900?format=webp",
            "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/91fd42ea-bf64-4fb1-83af-039c1993a86c.jpg;maxHeight=1920;maxWidth=900?format=webp"
            
        ],
        brand: "Apple", category: "Audio",
        description: "Active Noise Cancelling. Transparency mode. Personalized Spatial Audio.",
        specs: { "Battery": "30 Hrs", "Charging": "MagSafe" }
    },
    {
        id: 204, title: "PlayStation 5 Pro Console", 
        price: "1,200,000", oldPrice: "", save: "", discount: "",
        img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/26c4a888-1a2d-4e44-ab95-bf2c69187e42.png;maxHeight=1920;maxWidth=900?format=webp",
        brand: "Sony", category: "Gaming",
        description: "The most powerful PlayStation console ever built.",
        specs: { "Storage": "2TB SSD", "Resolution": "4K 120Hz" }
    },
    {
        id: 205, title: "Dell 15.6' 2K Touchscreen Laptop", 
        price: "736,000", oldPrice: "1,008,000", save: "272,000", discount: "-27%",
        img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/122add69-6dbc-4884-9b7a-3a14a7cb9186.jpg;maxHeight=1920;maxWidth=900?format=webp",
        brand: "Dell", category: "Computers and Accessories",
        description: "Intel Core i5, 8GB RAM, 512GB SSD. Sharp 2K Touch display.",
        specs: { "Processor": "Intel Core i5", "RAM": "8GB" }
    },
    {
        id: 206, title: "PlayStation 5 Slim (Refurbished)", 
        price: "690,000", oldPrice: "880,000", save: "190,000", discount: "-21%",
        img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6566/6566043_sd.jpg;maxHeight=640;maxWidth=550",
        brand: "Sony", category: "Gaming",
        description: "Geek Squad Certified Refurbished. Slim design, same power.",
        specs: { "Edition": "Digital", "Storage": "1TB" }
    },
    {
        id: 207, title: "Apple MacBook Air 13-inch M4", 
        price: "1,600,000", oldPrice: "", save: "", discount: "",
        img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565839_sd.jpg;maxHeight=640;maxWidth=550",
        brand: "Apple", category: "Computers and Accessories",
        description: "Supercharged by M4. The world's most popular laptop.",
        specs: { "Chip": "M4", "Memory": "16GB" }
    },
    {
        id: 208, title: "Starlink Mini Kit - Region Unlocked", 
        price: "542,000", oldPrice: "574,000", save: "32,000", discount: "-5%",
        img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6590/6590059_sd.jpg;maxHeight=640;maxWidth=550",
        brand: "Starlink", category: "Networking",
        description: "Compact, portable high-speed internet. 4th Gen Mini Antenna.",
        specs: { "Type": "Portable", "Setup": "Plug & Play" }
    },

        // --- OSCAR FILMS (IDs 301-308) ---
    {
        id: 301, title: "Sinners (4K Ultra HD) [UHD]", 
        price: "36,800", oldPrice: "57,000", save: "20,200", discount: "-35%",
        img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/978cd180-f005-472d-8640-c09d20b6c0b5.jpg;maxHeight=1920;maxWidth=900?format=webp",
        brand: "Warner Bros", category: "Electronics",
        description: "Michael B. Jordan stars in this Oscar-nominated thriller.",
        specs: { "Format": "4K Ultra HD", "Language": "English" }
    },
    {
        id: 302, title: "One Battle After Another - 4K Blu-Ray", 
        price: "47,900", oldPrice: "", save: "", discount: "",
        img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/107623f5-64ab-4f5c-8e59-606f7a7f69bf.jpg;maxHeight=1920;maxWidth=900?format=webp",
        brand: "Universal", category: "Electronics",
        description: "A gripping tale of resilience and war.",
        specs: { "Format": "4K Blu-Ray", "Studio": "Universal" }
    },
    {
        id: 303, title: "Weapons - 4K Blu-Ray", 
        price: "44,700", oldPrice: "56,200", save: "11,500", discount: "-20%",
        img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/5c80c081-b306-4d0b-b3b3-e90d660f1882.jpg;maxHeight=1920;maxWidth=900?format=webp",
        brand: "A24", category: "Electronics",
        description: "An intense cinematic experience from A24.",
        specs: { "Format": "4K Blu-Ray", "Resolution": "2160p" }
    },
    {
        id: 304, title: "F1: The Movie - 4K Blu-Ray", 
        price: "43,200", oldPrice: "56,000", save: "12,800", discount: "-23%",
        img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/98b71c38-5f38-44f4-b8f5-db69a346d301.jpg;maxHeight=1920;maxWidth=900?format=webp",
        brand: "Apple Original", category: "Electronics",
        description: "Experience the speed of Formula 1 in stunning 4K.",
        specs: { "Format": "4K Blu-Ray", "HDR": "HDR10+" }
    },
    {
        id: 305, title: "Jurassic World Rebirth - 4K Blu-Ray", 
        price: "43,200", oldPrice: "57,000", save: "13,800", discount: "-24%",
        img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/27fb4631-4b13-4086-aa85-217b2afca3f8.jpg;maxHeight=1920;maxWidth=900?format=webp",
        brand: "Universal", category: "Electronics",
        description: "The dinosaurs are back in this new chapter.",
        specs: { "Format": "4K Ultra HD", "Studio": "Amblin" }
    },
    {
        id: 306, title: "Bugonia - 4K Blu-Ray", 
        price: "44,700", oldPrice: "56,200", save: "11,500", discount: "-20%",
        img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/b477b1a8-eaa1-4cf2-bee4-ffaca50f4ea3.jpg;maxHeight=1920;maxWidth=900?format=webp",
        brand: "Focus Features", category: "Electronics",
        description: "A unique sci-fi journey from Emma Stone.",
        specs: { "Format": "4K Blu-Ray", "Genre": "Sci-Fi" }
    },
    {
        id: 307, title: "Blue Moon - BLU-RAY", 
        price: "48,500", oldPrice: "", save: "", discount: "",
        img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/d229088e-513a-4ef3-a845-44d4c235174a.jpg;maxHeight=1920;maxWidth=900?format=webp",
        brand: "Sony Pictures", category: "Electronics",
        description: "A romantic drama that touched the world.",
        specs: { "Format": "Standard Blu-Ray", "Year": "2024" }
    },
    {
        id: 308, title: "Elio - BLU-RAY", 
        price: "47,000", oldPrice: "53,700", save: "6,700", discount: "-12%",
        img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/90ccd9e8-f45e-40eb-bfc4-7888e00a0fc1.jpg;maxHeight=1920;maxWidth=900?format=webp",
        brand: "Disney Pixar", category: "Electronics",
        description: "The latest masterpiece from Pixar animation.",
        specs: { "Format": "Blu-Ray", "Type": "Animation" }
    }



];



// ==================== 50 PRODUCTS PER CATEGORY (CONST-PRODUCT STYLE) ====================
const NAV_CATEGORIES = [
  "Computers and Accessories",
  "Phones and Tablets",
  "Electronics",
  "Leez Fashion",
  "Home and Kitchen",
  "Baby, Kids and Toys",
  "Beauty, Health & Personal Care"
];

function formatNairaNumber(n){
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function makeCategoryProducts(category, startId, count = 50){
  const out = [];

  for (let i = 1; i <= count; i++){
    const id = startId + (i - 1);

    // stable “random-looking” pricing (doesn't change on refresh)
    const priceNum = 15000 + (i * 2750) + (startId % 7000);
    const hasDiscount = i % 3 === 0; // every 3rd item has discount
    const oldNum = hasDiscount ? Math.round(priceNum * 1.28) : 0;
    const saveNum = hasDiscount ? (oldNum - priceNum) : 0;
    const discount = hasDiscount ? `- ${Math.round((saveNum / oldNum) * 100)}%` : "";

    out.push({
      id,
      title: `${category} Product ${i}`,
      price: formatNairaNumber(priceNum),
      oldPrice: hasDiscount ? formatNairaNumber(oldNum) : "",
      save: hasDiscount ? formatNairaNumber(saveNum) : "",
      discount,

      // different image for every product (URLs)
      img: `https://picsum.photos/seed/leez-${id}/600/600`,
      images: [
        `https://picsum.photos/seed/leez-${id}-1/600/600`,
        `https://picsum.photos/seed/leez-${id}-2/600/600`,
        `https://picsum.photos/seed/leez-${id}-3/600/600`
      ],

      category,
      brand: "Leez",
      description: `Placeholder description for ${category}. You can edit this later.`,
      specs: { "Category": category, "Model": `LZ-${id}` }
    });
  }

  return out;
}

// Add 50 for each nav category (IDs won't clash with your existing products)
products.push(
  ...makeCategoryProducts("Computers and Accessories", 1000, 50),
  ...makeCategoryProducts("Phones and Tablets", 2000, 50),
  ...makeCategoryProducts("Electronics", 3000, 50),
  ...makeCategoryProducts("Leez Fashion", 4000, 50),
  ...makeCategoryProducts("Home and Kitchen", 5000, 50),
  ...makeCategoryProducts("Baby, Kids and Toys", 6000, 50),
  ...makeCategoryProducts("Beauty, Health & Personal Care", 7000, 50)
);

function normalizeToNavCategory(cat){
  const c = (cat || "").toLowerCase();

  if (c.includes("phone") || c.includes("tablet")) return "Phones and Tablets";
  if (c.includes("computer") || c.includes("laptop")) return "Computers and Accessories";
  if (c.includes("electronic")) return "Electronics";
  if (c.includes("fashion")) return "Leez Fashion";
  if (c.includes("home") || c.includes("kitchen")) return "Home and Kitchen";
  if (c.includes("baby") || c.includes("kid") || c.includes("toy")) return "Baby, Kids and Toys";
  if (c.includes("beauty") || c.includes("health") || c.includes("personal")) return "Beauty, Health & Personal Care";

  return cat || "Electronics";
}


// ==================== PRODUCT OVERRIDES (EDIT ANY FIELD BY ID) ====================
const PRODUCT_OVERRIDES = {
  1002: {
    // You can edit ANY of these anytime:
    title: "16GB OTG Flash Drive",
    price: "9,990",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/T/Q/69703_1532956208.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/T/Q/69703_1532956208.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/K/N/69703_1532956326.jpg",
      
    ],

    brand: "40098172",
    category: "Computers and Accessories",
    description: "FNL Original Brand New 16GB OTG Flash Drive that works with Phones, Tablets & Computers.Our 16GB OTG Flash Drive is the best for securing your files.",

    specs: {
      "Storage": "16GB",
      "Weight": "0.12kg",
      "Color": "Black"
    }
  },

  1004: {
    // You can edit ANY of these anytime:
    title: "Logitech Wired Headset - H540",
    price: "63,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/K/S/67992_1726919595.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/K/S/67992_1726919595.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/B/V/67992_1726919682.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/A/H/67992_1726919810.jpg",
    ],

    brand: "Logitech",
    category: "Computers and Accessories",
    description: "Plug-and-play USB connection: Instantly enjoy music, movies and calls in rich digital stereo sound.Rotating boom microphone: Reduces background noise for clear chats, rotates up and hides away when you're listening to music.On-ear controls and mute indicator light: Easy to adjust volume, mute the microphone and see when the mic is muted",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Black"
    }
  },



  1001: {
    // You can edit ANY of these anytime:
    title: "M107 2.4G Wireless Mouse Ergonomic Office Mouse With 3-gear",
    price: "13,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/30/4385501/1.jpg?0394",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/30/4385501/1.jpg?0394",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/30/4385501/2.jpg?5955",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/30/4385501/3.jpg?5955",
    ],

    brand: "M107",
    category: "Computers and Accessories",
    description: "2.4G wireless technology, up to 10m transmission distance, stable connection.",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Black"
    }
  },

  1003: {
    // You can edit ANY of these anytime:
    title: "Onikuma MT706 Tri-Mode Mechanical Keyboard",
    price: "75,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/27/4202914/1.jpg?1033",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/27/4202914/1.jpg?1033",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/27/4202914/2.jpg?1033",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/27/4202914/3.jpg?1033",
    ],

    brand: "Onikuma",
    category: "Computers and Accessories",
    description: "Experience the ultimate in typing freedom with the Onikuma MT706 Mechanical Keyboard. ",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Black"
    }
  },

  1005: {
    // You can edit ANY of these anytime:
    title: "ALIENWARE 16X AURORA (AC16251) Ultra 9, 4TB SSD, 64GB SSD, RTX 5070",
    price: "3,375,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/50/4579814/1.jpg?5718",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/50/4579814/1.jpg?5718",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/50/4579814/2.jpg?5718",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/50/4579814/3.jpg?5718",
    ],

    brand: "DELL",
    category: "Computers and Accessories",
    description: "DELL ALIENWARE 16X AURORA.Intel Core Ultra 9 Processor 275Hx (36MB Cache, 24Cores, 2.1GHz – 5.4GHz) ",

    specs: {
      
      "Weight": "1kg",
      "Color": "Black"
    }
  },

  1000: {
    // You can edit ANY of these anytime:
    title: "Logitech C270 HD Webcam 720p Picture Capturing & Video Calls",
    price: "37,600",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/70/966535/1.jpg?1662",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/70/966535/1.jpg?1662",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/70/966535/2.jpg?1662",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/70/966535/3.jpg?1662",
    ],

    brand: "Logitech",
    category: "Computers and Accessories",
    description: "The C270 HD Webcam gives you sharp, smooth conference calls (720p/30fps) in a widescreen format. Automatic light correction shows you in lifelike, natural colors.",

    specs: {
      
      "Weight": "1kg",
      "Color": "Black"
    }
  },

  

  7000: {
    // You can edit ANY of these anytime:
    title: "LA ROCHE-POSAY Lipikar",
    price: "29,141",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/S/J/_1761428584.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/S/J/_1761428584.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/M/L/_1761428643.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/Q/S/_1761428752.jpg",
    ],

    brand: "La Roche",
    category: "Beauty, Health & Personal Care",
    description: " Anti-Scratching Anti-relapse Immediate soothing Lipid-Replenishing Balm. mmediate soothing, Anti-scratching, Anti-dry skin flare-ups",

    specs: {
      
      "Weight": "0.05kg",
      "Color": "White"
    }
  },


  7001: {
    // You can edit ANY of these anytime:
    title: "Pure Active 3-in-1 Clay Face Cleansing Wash- Scrub- Mask",
    price: "8,620",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/A/Z/214895_1725641806.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/A/Z/214895_1725641806.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/P/J/214895_1725641834.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/C/214895_1725641862.jpg",
    ],

    brand: "Garnier",
    category: "Beauty, Health & Personal Care",
    description: " Face Cleanser for Oily Skin. Clay, Eucalyptus & Salicylic Acid. Unclogs Pores, Reduces Blemishes and Fights Shine. Specifically for Oil Prone Skin.",

    specs: {
      
      "Weight": "0.05kg",
      
    }
  },

  7002: {
    // You can edit ANY of these anytime:
    title: "MUA Eyedust - Shade 5 - Brown",
    price: "10,100",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/E/y/Eyedust---Shade-5---Brown-7566830.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/E/y/Eyedust---Shade-5---Brown-7566830.jpg",
      
    ],

    brand: "MUA",
    category: "Beauty, Health & Personal Care",
    description: " This MUA's full sized 1.5g Eyedust contains loose, lightweighted, strong pigments fused with shimmering mica that blend smoothly and effortlessly. Suitable for use on the eyes, face and body. ",

    specs: {
      
      "Weight": "0.50kg",
      "Shade": "5-Brown"
      
    }
  },
  
  7003: {
    // You can edit ANY of these anytime:
    title: "Garnier Micellar &night Serum Bundle (melt In The Day Glow At Night).",
    price: "16,585",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/P/F/214895_1746198255.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/P/F/214895_1746198255.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/R/X/214895_1746198320.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/B/W/214895_1746198389.jpg",
      
    ],

    brand: "Garnier",
    category: "Beauty, Health & Personal Care",
    description: " Removes up to 100% of visible makeup. Fragrance free face cleanser & makeup remover for dull skin. No rinsing required. Vegan formula. For Dry, Oil Prone & Combination Skin types. ",

    specs: {
      
      "Weight": "0.10kg",
    
    }
  },

  7004: {
    // You can edit ANY of these anytime:
    title: "Calvin Klein CK IN2U for Him EDT",
    price: "58,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/C/K/CK-IN2U-for-Him-EDT---150ml-7039298_4.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/C/K/CK-IN2U-for-Him-EDT---150ml-7039298_4.jpg",
      
    ],

    brand: "Calvin Klein",
    category: "Beauty, Health & Personal Care",
    description: "CK IN2U for Him by Calvin Klein is an aromatic fougere fragrance for men. CK IN2U for Him was launched in 2007.  ",

    specs: {
      
      "size": "Ø 41mm",
      "Weight": "0.50kg"
      
    }
  },

  7005: {
    // You can edit ANY of these anytime:
    title: "Dettol Anti-bacterial Soap (12hrs Protection Shield)- 150g.",
    price: "2,010",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/41/6557114/1.jpg?7838",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/41/6557114/1.jpg?7838",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/41/6557114/2.jpg?7803",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/41/6557114/3.jpg?7808",
      
    ],

    brand: "Dettol",
    category: "Beauty, Health & Personal Care",
    description: "Stay fresh, clean, and protected with Dettol Anti-bacterial Soap. Specially formulated to eliminate 99.9% of germs, this trusted skincare essential provides up to 12 hours of protection, creating a shield that defends your skin against harmful bacteria throughout the day.",

    specs: {
      
      "Weight": "1kg",
    
    }
  },

  7006: {
    // You can edit ANY of these anytime:
    title: "SADOER 8 Pcs SADOER Botany And Fruits Skin Care Natural Brightening Hydrating Moisturiz-ing Facial Mask",
    price: "3,934",
    oldPrice: "7,078",
    save: "3,144",
    discount: "-44%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/38/9080903/1.jpg?8965",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/38/9080903/1.jpg?8965",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/38/9080903/2.jpg?8965",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/38/9080903/3.jpg?8965",
      
    ],

    brand: "SADOER",
    category: "Beauty, Health & Personal Care",
    description: "SADOER Botany And Fruits Skin Care Facial Mask can moisturize dry and dehydrated skin,moisturize and lock water,improve skin's hydration and gloss,make skin hydrated and plump,and spread elastic,tender and beautiful skin.",

    specs: {
      
      "Weight": "0.2kg",
      "Color": "Transparent",
      "Main Material": "Liquid",
      "Model": "8 pcs"
    
    }
  },

  7007: {
    // You can edit ANY of these anytime:
    title: "Kiki New Gain Professional Rechargeable Wireless Hair Clipper With Battery Percentage Display (NG-888B)",
    price: "15,860",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/65/233407/1.jpg?4710",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/65/233407/1.jpg?4710",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/65/233407/2.jpg?6873",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/65/233407/3.jpg?6873",
      
    ],

    brand: "Kiki New Gain",
    category: "Beauty, Health & Personal Care",
    description: "KIKI Rechargeable Professional Hair  Trimmer has a 2000mAh  Battery for lost long use without charging.",

    specs: {
      
      "Weight": "2kg",
      "Color": "Black",
      
    }
  },

  7008: {
    // You can edit ANY of these anytime:
    title: "Disaar BEAUTY ALOE VERA 99% Soothing - Gel",
    price: "2,398",
    oldPrice: "10,000",
    save: "7,602",
    discount: "-76%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/78/7385422/1.jpg?6809",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/78/7385422/1.jpg?6809",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/78/7385422/2.jpg?6809",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/78/7385422/3.jpg?6809https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/65/233407/3.jpg?6873",
      
    ],

    brand: "Disaar",
    category: "Beauty, Health & Personal Care",
    description: "Aloe Vera extract.KEY FEATURESNatural ingredients, fresh and not greasy textureRefreshing and moisturizing controls water-oil balanceRejuvenates skin, making it softNourishes skin and makes it softMakes skin smooth, moisturized, and luminousTightens pores and clears acneSoothes insect bitesCan be used as after shaving creamFor Body and HaircareNatural skincare with Aloe Vera.",

    specs: {
      
      "Weight": "0.0kg",
      "Color": "Green",
      
    }
  },

  7009: {
    // You can edit ANY of these anytime:
    title: "Digital Therapy Machine-home Doctor",
    price: "18,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/V/J/_1721050275.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/V/J/_1721050275.jpg",
      
      
    ],

    brand: "983983",
    category: "Beauty, Health & Personal Care",
    description: "What if there is a device that manages common ailments,Affordable and Mobile? What if there is a device that manages common ailments such as Stroke, Arthritis, Chronic Pain such as (Headache, Back Pain, Waist Pain and Neck Pain), Lower Blood Pressure, Insomnia (a sleep disorder), Diabetics, Sugar Level and Menstrual Pain? It’s affordable, portable and durable.",

    specs: {
      
      "Weight": "2kg",
      "Color": "White",
      
    }
  },

  7010: {
    // You can edit ANY of these anytime:
    title: "Vaseline Blueseal Petroleum Jelly 400ml",
    price: "2,900",
    oldPrice: "3,821",
    save: "921",
    discount: "-24%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/27/852389/1.jpg?2467",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/27/852389/1.jpg?2467",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/27/852389/2.jpg?2442",
      
    ],

    brand: "Vaseline",
    category: "Beauty, Health & Personal Care",
    description: "Vaseline is more than just a moisturizer for dry skin. Each of the powerful formulas have been designed to combat and treat dry skin while locking in moisture, with a special blend of moisturizers and healing microdroplets of Vaseline® Original Healing Jelly. ",

    specs: {
      
      "Weight": "0.05kg",
      "Color": "Blue",
      
    }
  },

  7011: {
    // You can edit ANY of these anytime:
    title: "Eucerin Sun Body Lotion Extra Light, Sensitive Protect, SPF50+, 150ml",
    price: "26,250",
    oldPrice: "33,000",
    save: "6,750",
    discount: "-20%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/28/8239053/1.jpg?1327",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/28/8239053/1.jpg?1327",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/28/8239053/2.jpg?1330",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/28/8239053/3.jpg?1333",
      
    ],

    brand: "Eucerin",
    category: "Beauty, Health & Personal Care",
    description: "Eucerin Sun Lotion Extra Light Sensitive Protect SPF is an extra-light lotion that immediately absorbs into the skin to provide a high-level of sun protection.",

    specs: {
      
      "Weight": "1kg",
      "Color": "Yellow",
      
    }
  },

  7012: {
    // You can edit ANY of these anytime:
    title: "Closeup Anti-Bacterial Zinc Triple Fresh Formula Toothpaste Twin Pack 130g",
    price: "2,008",
    oldPrice: "2,704",
    save: "696",
    discount: "-26%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/62/416689/1.jpg?9321",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/62/416689/1.jpg?9321",
      
    ],

    brand: "Closeup",
    category: "Beauty, Health & Personal Care",
    description: "With fresher breath, get the confidence to get closer. Infused with an active zinc mouthwash formula to give you long lasting fresh breath and micro shine crystals for a whiter teeth . Enjoy the refreshing burst of fresh flavor from Closeup Deep Action Red gel toothpaste!",

    specs: {
      
      "Weight": "1kg",
      "Color": "Yellow",
      
    }
  },

  7013: {
    // You can edit ANY of these anytime:
    title: "Handheld Facial Massage Gun For Muscle Relaxation, 4 Heads",
    price: "10,990",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/96/3235404/1.jpg?8839",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/96/3235404/1.jpg?8839",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/96/3235404/2.jpg?9049",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/96/3235404/3.jpg?8343",
      
    ],

    brand: "",
    category: "Beauty, Health & Personal Care",
    description: "Massage guns can help alleviate muscle pain caused by lactic acid accumulation after Strenous exercise, and relieve muscles in sedentary, office workers, and fitness groups through high-frequency strikes. ",

    specs: {
      
      "Weight": "1kg",
      "Color": "Black",
      
    }
  },

  7014: {
    // You can edit ANY of these anytime:
    title: "Magnetic Anti Snore Device Stop Snoring - Transparent",
    price: "2,654",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/46/7956814/1.jpg?8159",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/46/7956814/1.jpg?8159",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/46/7956814/2.jpg?8159",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/46/7956814/3.jpg?8159",
      
    ],

    brand: "",
    category: "Beauty, Health & Personal Care",
    description: "Breathe smoothly and stop snoring easily",

    specs: {
      
      "Weight": "0.05kg",
      "Color": "Transparent",
      
    }
  },

  7015: {
    // You can edit ANY of these anytime:
    title: "Kakiva Shampoo - 500ML",
    price: "3,500",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/Q/219827_1689004511.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/Q/219827_1689004511.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/P/U/219827_1689004548.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/G/O/219827_1689004593.jpg",
      
    ],

    brand: "Kakiva",
    category: "Beauty, Health & Personal Care",
    description: "Our mineral enriched KAKIVA shampoo blended with completely natural ingredients that penetrate deeply to help cleanse and repair hair from roots to tips keeping hair healthy.",

    specs: {
      
      "Weight": "0.05kg",
      "Color": "Transparent",
      
    }
  },

  7016: {
    // You can edit ANY of these anytime:
    title: "Dove Men+Care Antiperspirant Deodorant Sport Active+Fresh 250ml",
    price: "4,351",
    oldPrice: "5,555",
    save: "1,204",
    discount: "-22%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/82/516689/1.jpg?6901",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/82/516689/1.jpg?6901",
      
    ],

    brand: "Dove",
    category: "Beauty, Health & Personal Care",
    description: "NEW Dove Men+Care Sport Active+Fresh is a deodorant designed specifically for men to provide the performance you need while also delivering superior comfort for your underarm skin.",

    specs: {
      
      "Weight": "1kg",
      "Color": "Transparent",
      
    }
  },

  7017: {
    // You can edit ANY of these anytime:
    title: "Mary Kay® Foundation Primer Sunscreen Broad Spectrum Spf 15 - 29ml",
    price: "17,707",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/N/D/214895_1741361634.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/N/D/214895_1741361634.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/O/E/214895_1741361658.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/Q/214895_1741361697.jpg",
      
    ],

    brand: "Mary Kay",
    category: "Beauty, Health & Personal Care",
    description: "This lightweight gel glides on easily to fill in imperfections and dries quickly to a matte finish to create the perfect canvas for a flawless foundation application that enhances foundation benefits and extends wear.",

    specs: {
      
      "Weight": "0.05kg",
      "Color": "Brown",
      
    }
  },

  7018: {
    // You can edit ANY of these anytime:
    title: "Tinkle Eyebrow Razor 3 Pcs/set",
    price: "699",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/52/2927732/1.jpg?9343",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/52/2927732/1.jpg?9343",
      
    ],

    brand: "Tinkle",
    category: "Beauty, Health & Personal Care",
    description: "Tinkle Razor removes the fine hairs of the eyebrow, neck and face as well as unnecessary hairs elsewhere. It features a stainless steel safety cover attached to each blade to protect a woman's sensitive skin and prevent blade from cutting too closely while shaving; even beginners can easily and safely use it.",

    specs: {
      
      "Weight": "0.2kg",
      "Color": "Brown",
      
    }
  },

  7019: {
    // You can edit ANY of these anytime:
    title: "Kirkland Minoxidil 5% Hair Regrowth For Men 60ml And Dermaroller Tool",
    price: "12,270",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/46/1196193/1.jpg?5585",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/46/1196193/1.jpg?5585",
      
      
    ],

    brand: "Kirkland",
    category: "Beauty, Health & Personal Care",
    description: "Minoxidil is a medication that increases new hair growth in cases of hereditary hair loss. You can apply this topical solution or foam on your scalp to promote hair growth",

    specs: {
      
      "Weight": "0.1kg",
      "Color": "White",
      
    }
  },

  7020: {
    // You can edit ANY of these anytime:
    title: "Elizabeth Taylor White Diamonds En Rouge For Women Edt -100ml",
    price: "56,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/N/A/64656_1658404753.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/N/A/64656_1658404753.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/G/64656_1658404776.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/X/C/64656_1658404803.jpg",
      
      
    ],

    brand: "Elizabeth Taylor",
    category: "Beauty, Health & Personal Care",
    description: "nspired by the enchanting sensuality of Elizabeth Taylor, her fiery spirit and dramatic red lipstick on the lips, White Diamonds En Rouge is designed to leave the unforgettable impression of glamor.",

    specs: {
      
      "Weight": "1kg",
      "Color": "Red",
      
    }
  },

  7021: {
    // You can edit ANY of these anytime:
    title: "Classic Multifunction 2 in 1 Electric Hot Comb Brush Professional Hair Straightener",
    price: "9,894",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/11/5293473/1.jpg?2027",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/11/5293473/1.jpg?2027",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/11/5293473/2.jpg?2027",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/11/5293473/3.jpg?2027",
      
      
    ],

    brand: "Dou Color",
    category: "Beauty, Health & Personal Care",
    description: "Fast heating, preheating time is 60s, fast heating and use.Dry and wet, suitable for different needs.The temperature is adjustable, you can adjust the temperature according to your different needs.",

    specs: {
      
      "Weight": "1kg",
      "Color": "Gold+Black handle",
      "Power" : "40W",
      "Material": "plastic + metal",
      
    }
  },

  7022: {
    // You can edit ANY of these anytime:
    title: "Teeth Brightening Powder Activated Charcoal Teeth White Stains Remover Plaque Remover",
    price: "2,864",
    oldPrice: "4,470",
    save: "1,606",
    discount: "-36%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/55/6383814/1.jpg?0985",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/55/6383814/1.jpg?0985",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/55/6383814/2.jpg?0985",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/55/6383814/3.jpg?0985",
      
      
    ],

    brand: "",
    category: "Beauty, Health & Personal Care",
    description: "Are you on a quest for a brighter, more confident smile? Look no further! Our Activated Organic Charcoal Teeth Brightening Powder is your key to unlocking a radiant set of pearly whites, all while leveraging the power of nature.",

    specs: {
      
      "Weight": "0.03kg",
      "Color": "Black ",
      "Material": "plastic + metal",
      
    }
  },

  7023: {
    // You can edit ANY of these anytime:
    title: "Dental Floss Teeth Dental Care Kits Oral Care Dental Floss & Picks",
    price: "4,306",
    oldPrice: "5,886",
    save: "1,580",
    discount: "-27%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/27/9408852/1.jpg?9064",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/27/9408852/1.jpg?9064",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/27/9408852/2.jpg?9064",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/27/9408852/3.jpg?9064",
      
      
    ],

    brand: "Oral Care",
    category: "Beauty, Health & Personal Care",
    description: "Total clean floss toothpicks are designed to help remove plaque from areas between your teeth that are not cleaned by a toothbrush.",

    specs: {
      
      "Weight": "0.03kg",
      "Color": "White ",
      "Material": " plastic + nylon wire",
      
    }
  },

  7024: {
    // You can edit ANY of these anytime:
    title: "Earwax Removal Kit / Ear Cleaner",
    price: "2,900",
    oldPrice: "3,599",
    save: "699",
    discount: "-19%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/52/3471163/1.jpg?6763",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/52/3471163/1.jpg?6763",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/52/3471163/2.jpg?6763",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/52/3471163/3.jpg?6763",
      
      
    ],

    brand: "",
    category: "Beauty, Health & Personal Care",
    description: "This Earwax Removal Kit or Ear cleaner is made of stainless steel and can be used for a long time. It is more effective than the cotton bud/wool and even more effective than your fingers. ",

    specs: {
      
      "Weight": "0.025kg",
      "Color": "White ",
      "Material": " Stainless Steel + PVC",
      
    }
  },

  7025: {
    // You can edit ANY of these anytime:
    title: "Premier Cool Antibacterial - Mix & Match 2",
    price: "3,948",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/T/X/_1724076152.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/T/X/_1724076152.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/Y/A/_1724076159.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/H/L/_1724076167.jpg",
      
      
    ],

    brand: "",
    category: "Beauty, Health & Personal Care",
    description: "This Earwax Removal Kit or Ear cleaner is made of stainless steel and can be used for a long time. It is more effective than the cotton bud/wool and even more effective than your fingers. ",

    specs: {
      
      "Weight": "0.025kg",
      "Color": "White ",
      "Material": " Stainless Steel + PVC",
      
    }
  },

  7026: {
    // You can edit ANY of these anytime:
    title: "168W LED UV Nail Lamp Kits Fast Dryers 4 Timer Setting",
    price: "15,898",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/89/5487032/1.jpg?1886",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/89/5487032/2.jpg?1886",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/89/5487032/4.jpg?1886",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/89/5487032/3.jpg?1886",
      
      
    ],

    brand: "",
    category: "Beauty, Health & Personal Care",
    description: "This Earwax Removal Kit or Ear cleaner is made of stainless steel and can be used for a long time. It is more effective than the cotton bud/wool and even more effective than your fingers. ",

    specs: {
      
      "Weight": "0.025kg",
      "Color": "White ",
      "Material": " Stainless Steel + PVC",
      
    }
  },

  7027: {
    // You can edit ANY of these anytime:
    title: "Vaseline Dry Skin Repair Lotion Twin Pack 400ml",
    price: "9,540",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/L/K/149539_1762442156.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/L/K/149539_1762442156.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/Y/F/149539_1762442107.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/R/Z/149539_1762442127.jpg",
      
      
    ],

    brand: "Vaseline",
    category: "Beauty, Health & Personal Care",
    description: "Designed to deeply moisturize and heal rough, flaky skin, this lotion helps restore softness and comfort. It targets persistent dry patches, softens rough skin, and helps restore the skin’s natural barrier.",

    specs: {
      
      "Weight": "0.40kg",
      "Color": "Cream ",
      "Material": " Plastic",
      
    }
  },
  
  7028: {
    // You can edit ANY of these anytime:
    title: "2 Pcs Wave Long Hair African Curly Hair Care Tool Curling Sponge, Fashionable Sponge Brush Suitable for Curly Hair, Curling Styling Tool( Large+Small Hole Sponge)",
    price: "4,310",
    oldPrice: "14,900",
    save: "10,590",
    discount: "-71%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/57/6636814/1.jpg?0287",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/57/6636814/1.jpg?0287",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/57/6636814/2.jpg?0287",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/57/6636814/3.jpg?0151", 
    ],

    brand: "",
    category: "Beauty, Health & Personal Care",
    description: "The Best Match:The flat side,on the basis of retaining the big holes;The distance between the holes is closer,giving you a more compact hairstyle",

    specs: {
      
      "Weight": "0.10kg",
      "Color": "Black",
      "Material": " Foam",
      
    }
  },

  7029: {
    // You can edit ANY of these anytime:
    title: "Kingnote 2 In 1 Hair Straightener And Curler With Hand Dryer - Pink+ Free Professional Hair Dryer",
    price: "9,238",
    oldPrice: "29,800",
    save: "19,210",
    discount: "-69%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/73/3518514/1.jpg?6944",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/73/3518514/1.jpg?6944",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/73/3518514/2.jpg?5570",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/73/3518514/4.jpg?5570", 
    ],

    brand: "Kingnote",
    category: "Beauty, Health & Personal Care",
    description: "Nova 2-in-1 Hair Curler and Straightener have a compact design and this makes it ideal for your travelling companion.",

    specs: {
      
      "Weight": "1kg",
      "Color": "Pink",
      "Material": " Plastic",
      
    }
  },

  7030: {
    // You can edit ANY of these anytime:
    title: "Jean Paul Gaultier Le Male Elixir 4.2 oz Men's Eau de Parfum",
    price: "74,600",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/DJUAAOSwV2hkiaLr/s-l1600.png",
    images: [
      "https://i.ebayimg.com/images/g/DJUAAOSwV2hkiaLr/s-l1600.png",
      "https://i.ebayimg.com/images/g/rx8AAeSwxQVppK7w/s-l1600.webp",
      "https://i.ebayimg.com/images/g/9jMAAeSwmG1ppK7x/s-l1600.webp",
      
      
    ],

    brand: "Jean Paul",
    category: "Beauty, Health & Personal Care",
    description: "This powerful elixir version takes the iconic Le Male scent to a deeper, richer level—designed for those who want to stand out and leave a lasting impression. Add this masterpiece to your collection and experience luxury in every spray.",

    specs: {
      
      "Weight": "2kg",
      "Color": "Gold",
      "Material": "plastic + metal",
      
    }
  },

  7030: {
    // You can edit ANY of these anytime:
    title: "LM Voiceable Digital large screen Health Blood Pressure Monitors ",
    price: "8,985",
    oldPrice: "24,347",
    save: "15,362",
    discount: "-63%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/9100904/1.jpg?2441",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/9100904/1.jpg?2441",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/9100904/2.jpg?8972",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/9100904/3.jpg?8972",
      
      
    ],

    brand: "LM Portable",
    category: "Beauty, Health & Personal Care",
    description: "TLEIMAX focuses on the quality life of African families, with innovation, energy conservation and quality life experience as its core pursuits. Our main products include small household appliances, home living items, and fashionable daily necessities.",

    specs: {
      
      "Weight": "0.18kg",
      "Color": "White",
      "Material": "plastic + metal",
      
    }
  },

  7031: {
    // You can edit ANY of these anytime:
    title: "Align Prebiotic and Probiotic Natural Fruit Flavors Supplement Gummies - 60 Count",
    price: "27,800",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/e-cAAOSwYbZlCCXL/s-l1600.jpg",
    images: [
      "https://i.ebayimg.com/images/g/e-cAAOSwYbZlCCXL/s-l1600.jpg",
      "https://i.ebayimg.com/images/g/SbEAAeSwQ6JpgRAW/s-l1600.webp",
      "https://i.ebayimg.com/images/g/QKMAAeSwFLVpgRAW/s-l1600.webp",
      
      
    ],

    brand: "Align",
    category: "Beauty, Health & Personal Care",
    description: "Contains 60",

    specs: {
      
      "Weight": "0.1kg",
      "Color": "White",
      "Material": "plastic",
      
    }
  },

  7032: {
    // You can edit ANY of these anytime:
    title: "Reliable Richard Male Enhancer Capsules",
    price: "57,900",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/u-QAAOSwWxxeUmQY/s-l640.jpg",
    images: [
      "https://i.ebayimg.com/images/g/u-QAAOSwWxxeUmQY/s-l640.jpg",
      "https://i.ebayimg.com/images/g/VwUAAeSwzQZplBkS/s-l1600.webp",
      "https://i.ebayimg.com/images/g/HiMAAeSwtMZplBkS/s-l1600.webp",
      
      
    ],

    brand: "Reliable Richard",
    category: "Beauty, Health & Personal Care",
    description: "This product is designed for use by healthy men over the age of 18. It is always advised to consult with a qualified physician prior to taking any dietary supplement, especially if you have a medical condition or are taking medications.",

    specs: {
      
      "Weight": "0.1kg",
      "Color": "Black",
      "Material": "plastic",
      
    }
  },

  7033: {
    // You can edit ANY of these anytime:
    title: "Premium Quality humby Skin Graft Knife Handles Dermatome with 3 Blades",
    price: "120,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/DIYAAeSwjlJpqap-/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/DIYAAeSwjlJpqap-/s-l1600.webp",
      "https://i.ebayimg.com/images/g/EXoAAeSwhHdpqapU/s-l1600.webp",
      "https://i.ebayimg.com/images/g/RQ4AAeSwa25pqaqI/s-l1600.webp",
      
      
    ],

    brand: "Mezo Surgical",
    category: "Beauty, Health & Personal Care",
    description: "If you are not satisfied with your delivery or have a problem with the product you have received, please contact us via Leez world messaging. We will get back to you immediately and will find a solution of your issue.",

    specs: {
      
      "Weight": "0.1kg",
      "Color": "Red",
      "Material": "Metal",
      
    }
  },

  7034: {
    // You can edit ANY of these anytime:
    title: "Aquage SeaExtend Silkening Oil Treatment, 4 oz - Pack of 3",
    price: "56,345",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/1BQAAeSw3oFpk2ty/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/1BQAAeSw3oFpk2ty/s-l1600.webp",
      "https://i.ebayimg.com/images/g/MVYAAeSw4~9pk2tx/s-l1600.webp",
      "https://i.ebayimg.com/images/g/uZQAAeSwFd1pk2ty/s-l1600.webp",
      
      
    ],

    brand: "Aquage",
    category: "Beauty, Health & Personal Care",
    description: "Aquage SeaExtend Silkening Oil Treatment is a lightweight blend of argan and sweet almond oils designed to smooth, silken, and add brilliant shine to all hair types. This ultra-light treatment dramatically improves manageability while sealing in moisture, protecting strands, and locking in vibrant hair color.",

    specs: {
      
      "Weight": "0.025kg",
      "Color": "Blue",
      "Material": "Plastic",
      
    }
  },

  7035: {
    // You can edit ANY of these anytime:
    title: "Face Steamer Humidifier Facial Sprayer Atomizer",
    price: "3,233",
    oldPrice: "6,541",
    save: "3,308",
    discount: "-51%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/25/9883753/1.jpg?7695",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/25/9883753/1.jpg?7695",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/25/9883753/2.jpg?7695",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/25/9883753/5.jpg?7695",
      
      
    ],

    brand: "",
    category: "Beauty, Health & Personal Care",
    description: "Made of fine quality material, long-lasting and eco-friendly.nano penetration decomposition, it can solve the problem of large atomization hence, promote skin absorption.Simple and practical, easy to operate.",

    specs: {
      
      "Weight": "0.025kg",
      "Color": "Pink",
      "Material": "ABS",
      
    }
  },

  7036: {
    // You can edit ANY of these anytime:
    title: "Ida Beauty Subtle Lash Luxuries Mascara",
    price: "18,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/N/A/239812_1741804619.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/N/A/239812_1741804619.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/B/J/239812_1741804633.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/M/E/239812_1741804648.jpg",
      
      
    ],

    brand: "IDA",
    category: "Beauty, Health & Personal Care",
    description: "Subtle Lash Luxuries Mascara is your one-stop solution for adding instant length, volume, and curl with only one swipe! If you’re the one who’s looking for 100% organic, cruelty-free, vegan, and halal eyelash mascara-- Subtle Lash Luxuries Mascara is for you. It has ingredients that don’t irritate your eyes or damage your lashes.",

    specs: {
      
      "Weight": "0.015kg",
      "Color": "Pink",
      "Material": "Plastic",
      
    }
  },

  7037: {
    // You can edit ANY of these anytime:
    title: "Posture Corrector Adjustable Back Shoulder Support",
    price: "4,660",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/47/3571062/1.jpg?2779",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/47/3571062/1.jpg?2779",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/47/3571062/2.jpg?2779",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/47/3571062/3.jpg?2779",
      
      
    ],

    brand: "",
    category: "Beauty, Health & Personal Care",
    description: "Your 100% satisfaction is very important to us",

    specs: {
      
      "Weight": "0.015kg",
      "Color": "Black",
      "Material": "Velcro Clothe",
      
    }
  },

  7038: {
    // You can edit ANY of these anytime:
    title: "Carroten Intensive Tanning Gel 5.07 fl oz - Imperfect Container",
    price: "22,230",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/oW8AAeSwnjtpE2sc/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/oW8AAeSwnjtpE2sc/s-l1600.webp",
      "https://i.ebayimg.com/images/g/8KcAAeSw6GdpE2sd/s-l1600.webp",
      "https://i.ebayimg.com/images/g/3WMAAeSwlDppE2sd/s-l1600.webp",
      
      
    ],

    brand: "Carroten",
    category: "Beauty, Health & Personal Care",
    description: "Live your summer with the absolute tanning hit! This powerful formula offers rich and instant tanning results, thanks to a strong blend of natural carrot and coconut oils. With the dual-action blend of lipoplastidina and tanami oils, enjoy a radiant, water-resistant tan. Plus, the antioxidant combination of vitamin A and E keeps your skin nourished and protected.",

    specs: {
      
      "Weight": "0.025kg",
      "Color": "Orange",
      "Material": "Plastic",
      
    }
  },

  7039: {
    // You can edit ANY of these anytime:
    title: "OIPETLUCK Nose Hair Trimmer Painless Nose Hair Cutter，Painless Facial, Nose, Ear and Eyebrow Hair Trimmer for Men and Women",
    price: "4,990",
    oldPrice: "7,550",
    save: "2,560",
    discount: "-34%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/13/6451114/1.jpg?0090",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/13/6451114/2.jpg?0090",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/13/6451114/3.jpg?0090",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/13/6451114/4.jpg?0090",
      
      
    ],

    brand: "OIPETLUCK",
    category: "Beauty, Health & Personal Care",
    description: "Keep your nose and ears looking neat and tidy with our high-quality ear and nose hair trimmer. This trimmer effortlessly adapts to the contours of your nose and ears for painless and effective hair removal. Save energy with our trimmer's 5% energy saving feature. Plus, the waterproof shaving head is easily removable for quick cleaning. ",

    specs: {
      
      "Weight": "0.015kg",
      "Color": "Black",
      "Material": "ABS",
      
    }
  },

  6000: {
    // You can edit ANY of these anytime:
    title: "Children Toy Gun With Soft Darts",
    price: "12,890",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/T/N/186389_1728585727.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/T/N/186389_1728585727.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/C/W/186389_1728585721.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/B/C/186389_1728585736.jpg",
      
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "This toy made for 6 year old boys and girls. It is sized to fit comfortably in small hands and has a lightweight design that's easy for children to hold and carry in indoor and outdoor play. It is easy to load the SOFT (FOAM) DARTS and pull back.",

    specs: {
      
      "Weight": "0.025kg",
      "Color": "Blue",
      "Material": "Plastic",
      
    }
  },

  6001: {
    // You can edit ANY of these anytime:
    title: "Angel Choices The Cowardly Dog Print Round Neck Smoky Blue Hoodie",
    price: "2,990",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/14/6283704/1.jpg?0749",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/14/6283704/1.jpg?0749",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/14/6283704/2.jpg?0749",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/14/6283704/3.jpg?0749",
      
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "This children's round - neck sweatshirt is made of high - quality blended fabric, which is 95% cotton and 5% spandex. This ensures the garment is soft, comfortable and has excellent elasticity",

    specs: {
      
      "Weight": "0.025kg",
      "Color": "Smokey Blue",
      "Material": "Cotoon",
      
    }
  },

  6031: {
    // You can edit ANY of these anytime:
    title: "Angel Choices The Cowardly Dog Print Round Neck Smoky Blue Hoodie",
    price: "2,990",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/14/6283704/1.jpg?0749",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/14/6283704/1.jpg?0749",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/14/6283704/2.jpg?0749",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/14/6283704/3.jpg?0749",
      
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "This children's round - neck sweatshirt is made of high - quality blended fabric, which is 95% cotton and 5% spandex. This ensures the garment is soft, comfortable and has excellent elasticity",

    specs: {
      
      "Weight": "0.025kg",
      "Color": "Smokey Blue",
      "Material": "Cotoon",
      
    }
  },

  6001: {
    // You can edit ANY of these anytime:
    title: "Angel Choices The Cowardly Dog Print Round Neck Smoky Blue Hoodie",
    price: "2,990",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/14/6283704/1.jpg?0749",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/14/6283704/1.jpg?0749",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/14/6283704/2.jpg?0749",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/14/6283704/3.jpg?0749",
      
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "This children's round - neck sweatshirt is made of high - quality blended fabric, which is 95% cotton and 5% spandex. This ensures the garment is soft, comfortable and has excellent elasticity",

    specs: {
      
      "Weight": "0.025kg",
      "Color": "Smokey Blue",
      "Material": "Cotoon",
      
    }
  },

  6002: {
    // You can edit ANY of these anytime:
    title: "Baby Carrier",
    price: "20,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/G/W/175282_1662287039.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/G/W/175282_1662287039.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/F/175282_1662287048.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/K/O/175282_1662287062.jpg",
      
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "This is a multifunctional bag  that serves different purposes.It serves as backpack to carry different baby accessories ",

    specs: {
      
      "Weight": "0.025kg",
      "Color": "Grey",
      "Material": "Cotoon",
      
    }
  },

  6003: {
    // You can edit ANY of these anytime:
    title: "Nestle Lactogen 2 Baby Milk Tin 400g",
    price: "9,500",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/93/9894201/1.jpg?8389",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/93/9894201/1.jpg?8389",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/93/9894201/2.jpg?8389",
      
    ],

    brand: "Nestle",
    category: "Baby, Kids and Toys",
    description: "Nestle Lactogen 2 is a spray-dried follow-up formula for infants after 6 months when they are not breastfed. Babies that receive the right nutrition in the first two years of life are much more likely to benefit from good health through childhood and adulthood.  ",

    specs: {
      
      "Weight": "4kg",
    
    }
  },

  6035: {
    // You can edit ANY of these anytime:
    title: "Nestle Lactogen 2 Baby Milk Tin 400g",
    price: "9,500",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/93/9894201/1.jpg?8389",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/93/9894201/1.jpg?8389",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/93/9894201/2.jpg?8389",
      
    ],

    brand: "Nestle",
    category: "Baby, Kids and Toys",
    description: "Nestle Lactogen 2 is a spray-dried follow-up formula for infants after 6 months when they are not breastfed. Babies that receive the right nutrition in the first two years of life are much more likely to benefit from good health through childhood and adulthood.  ",

    specs: {
      
      "Weight": "4kg",
    
    }
  },

  6004: {
    // You can edit ANY of these anytime:
    title: "Intelligent Automatic Portable Wireless Rechargeable Wearable Single Electric Breast Pump",
    price: "24,883",
    oldPrice: "26,820",
    save: "1,937",
    discount: "-7%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/90/5497304/1.jpg?8563",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/90/5497304/1.jpg?8563",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/90/5497304/2.jpg?5020",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/90/5497304/3.jpg?8564",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "Constructed with ABS waterproof material and food - grade silicone. Ensures safety for both moms and babies, with no toxic substances. The good waterproof performance also simplifies cleaning.  ",

    specs: {
      
      "Weight": "1kg",
      "Color": "White",
      "Main Material": "PP + ABS + Silicone",
    
    }
  },
  6026: {
    // You can edit ANY of these anytime:
    title: "Intelligent Automatic Portable Wireless Rechargeable Wearable Single Electric Breast Pump",
    price: "24,883",
    oldPrice: "26,820",
    save: "1,937",
    discount: "-7%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/90/5497304/1.jpg?8563",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/90/5497304/1.jpg?8563",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/90/5497304/2.jpg?5020",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/90/5497304/3.jpg?8564",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "Constructed with ABS waterproof material and food - grade silicone. Ensures safety for both moms and babies, with no toxic substances. The good waterproof performance also simplifies cleaning.  ",

    specs: {
      
      "Weight": "1kg",
      "Color": "White",
      "Main Material": "PP + ABS + Silicone",
    
    }
  },

  6005: {
    // You can edit ANY of these anytime:
    title: " Electric children's Jeep",
    price: "650,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/J/P/119666_1654939834.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/J/P/119666_1654939834.jpg",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "This Jeep was purposely designed for children with suitable age of 2 years and above. It's a four- wheel electric off road Jeep. There are many functions in this particular Jeep that made it exceptional from other vehicles. It can be used both manually ,for self driving age start from 3-9 yrs. It has multi function remote speed control",

    specs: {
      
      "Weight": "20kg",
      "Color": "Yellow",
    
    }
  },
  6025: {
    // You can edit ANY of these anytime:
    title: " Electric children's Jeep",
    price: "650,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/J/P/119666_1654939834.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/J/P/119666_1654939834.jpg",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "This Jeep was purposely designed for children with suitable age of 2 years and above. It's a four- wheel electric off road Jeep. There are many functions in this particular Jeep that made it exceptional from other vehicles. It can be used both manually ,for self driving age start from 3-9 yrs. It has multi function remote speed control",

    specs: {
      
      "Weight": "20kg",
      "Color": "Yellow",
    
    }
  },

  6006: {
    // You can edit ANY of these anytime:
    title: "Unisex Baby Duvet Set",
    price: "14,500",
    oldPrice: "16,000",
    save: "1,500",
    discount: "-9%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/88/1304301/1.jpg?8752",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/88/1304301/1.jpg?8752",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "This cartoon character baby duvet/Crib bedding Set is a unique set made especially for your newborns to sleep well at night. it's made from cotton material, the duvet, and the set are made with real  fibre to suit the baby cot or your baby room design.",

    specs: {
      
      "Weight": "5kg",
      "Color": "Multicolor",
      "Material":"Cotton"
    
    }
  },


  6036: {
    // You can edit ANY of these anytime:
    title: "Unisex Baby Duvet Set",
    price: "14,500",
    oldPrice: "16,000",
    save: "1,500",
    discount: "-9%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/88/1304301/1.jpg?8752",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/88/1304301/1.jpg?8752",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "This cartoon character baby duvet/Crib bedding Set is a unique set made especially for your newborns to sleep well at night. it's made from cotton material, the duvet, and the set are made with real  fibre to suit the baby cot or your baby room design.",

    specs: {
      
      "Weight": "5kg",
      "Color": "Multicolor",
      "Material":"Cotton"
    
    }
  },
  6007: {
    // You can edit ANY of these anytime:
    title: "Multifunctional Diaper Bag",
    price: "45,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/61/4371973/1.jpg?1125",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/61/4371973/1.jpg?1125",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "This Lightweight. Have Two stroller straps can attach the bag to a stroller when needed. Convenient for your baby's care.",

    specs: {
      
      "Weight": "0.9kg",
      "Color": "Grey",
      "Material":"Nylon"
    
    }
  },


  6040: {
    // You can edit ANY of these anytime:
    title: "Multifunctional Diaper Bag",
    price: "45,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/61/4371973/1.jpg?1125",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/61/4371973/1.jpg?1125",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "This Lightweight. Have Two stroller straps can attach the bag to a stroller when needed. Convenient for your baby's care.",

    specs: {
      
      "Weight": "0.9kg",
      "Color": "Grey",
      "Material":"Nylon"
    
    }
  },

  6008: {
    // You can edit ANY of these anytime:
    title: "Spin Fun Insulated Mathematics Vacuum Kids Water Bottle -green",
    price: "32,090",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/V/D/133232_1722847422.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/V/D/133232_1722847422.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/B/H/133232_1722847442.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/V/U/133232_1722847463.jpg",
      
    ],

    brand: "Spin Fun",
    category: "Baby, Kids and Toys",
    description: "One-Touch Pop-Up Lid and Long-Lasting Heat Preservation] This kid water cup is designed with a one-touch pop-up lid, easy to open. ",

    specs: {
      
      "Weight": "0.05kg",
      "Color": "Multicolor",
      "Material":"PP + 316 Stainless Steel + PVC"
    
    }
  },

  6042: {
    // You can edit ANY of these anytime:
    title: "Spin Fun Insulated Mathematics Vacuum Kids Water Bottle -green",
    price: "32,090",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/V/D/133232_1722847422.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/V/D/133232_1722847422.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/B/H/133232_1722847442.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/V/U/133232_1722847463.jpg",
      
    ],

    brand: "Spin Fun",
    category: "Baby, Kids and Toys",
    description: "One-Touch Pop-Up Lid and Long-Lasting Heat Preservation] This kid water cup is designed with a one-touch pop-up lid, easy to open. ",

    specs: {
      
      "Weight": "0.05kg",
      "Color": "Multicolor",
      "Material":"PP + 316 Stainless Steel + PVC"
    
    }
  },

  6009: {
    // You can edit ANY of these anytime:
    title: "Hands free single and double-sided wearable silent electric br east pump",
    price: "22,901",
    oldPrice: "43,210",
    save: "20,209",
    discount: "-47%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/19/5682314/1.jpg?5582",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/19/5682314/1.jpg?5582",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/19/5682314/2.jpg?9284",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/19/5682314/3.jpg?9284",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "On the vast land of Africa, mothers always walk tirelessly - they have to farm, take care of househ old chores, and take care of their babies at all times",

    specs: {
      
      "Weight": "0.2kg",
      "Color": "White",
      "Material":"PP "
    
    }
  },


  6041: {
    // You can edit ANY of these anytime:
    title: "Hands free single and double-sided wearable silent electric br east pump",
    price: "22,901",
    oldPrice: "43,210",
    save: "20,209",
    discount: "-47%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/19/5682314/1.jpg?5582",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/19/5682314/1.jpg?5582",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/19/5682314/2.jpg?9284",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/19/5682314/3.jpg?9284",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "On the vast land of Africa, mothers always walk tirelessly - they have to farm, take care of househ old chores, and take care of their babies at all times",

    specs: {
      
      "Weight": "0.2kg",
      "Color": "White",
      "Material":"PP "
    
    }
  },

  6011: {
    // You can edit ANY of these anytime:
    title: "oraimo baby NutriCook Mini Food-Grade Safety Smart Auto Smart Foodmaker",
    price: "36,897",
    oldPrice: "66,150",
    save: "29,253",
    discount: "-44%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/46/0030914/1.jpg?0642",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/46/0030914/1.jpg?0642",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/46/0030914/2.jpg?0642",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/46/0030914/3.jpg?5450",
      
    ],

    brand: "Oraimo",
    category: "Baby, Kids and Toys",
    description: "Lightweight and detachable design for quick cleaning, perfect for preparing baby food at home or on the go.",

    specs: {
      
      "Weight": "1.09kg",
      "Color": "Green",
      "Material":"PP "
    
    }
  },


  6043: {
    // You can edit ANY of these anytime:
    title: "oraimo baby NutriCook Mini Food-Grade Safety Smart Auto Smart Foodmaker",
    price: "36,897",
    oldPrice: "66,150",
    save: "29,253",
    discount: "-44%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/46/0030914/1.jpg?0642",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/46/0030914/1.jpg?0642",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/46/0030914/2.jpg?0642",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/46/0030914/3.jpg?5450",
      
    ],

    brand: "Oraimo",
    category: "Baby, Kids and Toys",
    description: "Lightweight and detachable design for quick cleaning, perfect for preparing baby food at home or on the go.",

    specs: {
      
      "Weight": "1.09kg",
      "Color": "Green",
      "Material":"PP "
    
    }
  },

  6010: {
    // You can edit ANY of these anytime:
    title: "Pampers Swaddlers Size 2 Diapers",
    price: "45,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/ke4AAOSwVDNlHVxO/s-l640.jpg",
    images: [
      "https://i.ebayimg.com/images/g/ke4AAOSwVDNlHVxO/s-l640.jpg",
      "https://i.ebayimg.com/images/g/bx4AAeSwlJNpqR89/s-l1600.webp",
      "https://i.ebayimg.com/images/g/b~0AAeSwpZxpqR89/s-l1600.webp",
      
    ],

    brand: "Pampers",
    category: "Baby, Kids and Toys",
    description: "Made for your growing baby, new Pampers Swaddlers is our softest diaper EVER with outstanding absorbency!",

    specs: {
      
      "Weight": "0.2kg",
      "Color": "Green",
      "Material":"Nylon "
    
    }
  },
  6024: {
    // You can edit ANY of these anytime:
    title: "Pampers Swaddlers Size 2 Diapers",
    price: "45,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/ke4AAOSwVDNlHVxO/s-l640.jpg",
    images: [
      "https://i.ebayimg.com/images/g/ke4AAOSwVDNlHVxO/s-l640.jpg",
      "https://i.ebayimg.com/images/g/bx4AAeSwlJNpqR89/s-l1600.webp",
      "https://i.ebayimg.com/images/g/b~0AAeSwpZxpqR89/s-l1600.webp",
      
    ],

    brand: "Pampers",
    category: "Baby, Kids and Toys",
    description: "Made for your growing baby, new Pampers Swaddlers is our softest diaper EVER with outstanding absorbency!",

    specs: {
      
      "Weight": "0.2kg",
      "Color": "Green",
      "Material":"Nylon "
    
    }
  },

  6012: {
    // You can edit ANY of these anytime:
    title: "Dancing Talking Cactus Doll Toy Speak Record Repeat Sound",
    price: "6,270",
    oldPrice: "11,025",
    save: "4,755",
    discount: "-43%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/00/9786814/1.jpg?6189",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/00/9786814/1.jpg?6189",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/00/9786814/2.jpg?6332",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/00/9786814/3.jpg?6332",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "Interactive Function:The Smart Cactus recognises and imitates the child's voice for added interactive fun.",

    specs: {
      
      "Weight": "1.09kg",
      "Color": "Green",
      "Material":"High quality plush "
    
    }
  },

  6044: {
    // You can edit ANY of these anytime:
    title: "Dancing Talking Cactus Doll Toy Speak Record Repeat Sound",
    price: "6,270",
    oldPrice: "11,025",
    save: "4,755",
    discount: "-43%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/00/9786814/1.jpg?6189",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/00/9786814/1.jpg?6189",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/00/9786814/2.jpg?6332",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/00/9786814/3.jpg?6332",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "Interactive Function:The Smart Cactus recognises and imitates the child's voice for added interactive fun.",

    specs: {
      
      "Weight": "1.09kg",
      "Color": "Green",
      "Material":"High quality plush "
    
    }
  },

  6013: {
    // You can edit ANY of these anytime:
    title: "Large Unicorn Backpack",
    price: "25,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/L/H/133232_1722752567.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/L/H/133232_1722752567.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/X/L/133232_1722752620.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/L/I/133232_1722752652.jpg",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "Also great for pre-schoolers and kids in daycare; all their stuffs in one fancy bag!",

    specs: {
      
      "Weight": "1.09kg",
      "Color": "Multicolor",
      "Material":"PP"
    
    }
  },

  6027: {
    // You can edit ANY of these anytime:
    title: "Large Unicorn Backpack",
    price: "25,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/L/H/133232_1722752567.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/L/H/133232_1722752567.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/X/L/133232_1722752620.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/L/I/133232_1722752652.jpg",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "Also great for pre-schoolers and kids in daycare; all their stuffs in one fancy bag!",

    specs: {
      
      "Weight": "1.09kg",
      "Color": "Multicolor",
      "Material":"PP"
    
    }
  },

  6014: {
    // You can edit ANY of these anytime:
    title: "JOHNSON'S Tear Baby Shampoo of Parabens Sulfates and Dyes 20.3oz",
    price: "11,500",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/-AkAAOSwtfZn5E-H/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/-AkAAOSwtfZn5E-H/s-l1600.webp",
      "https://i.ebayimg.com/images/g/ktwAAOSwVINn5E-I/s-l1600.webp",
      "https://i.ebayimg.com/images/g/J-EAAOSw46Zn5E-H/s-l1600.webp",
      
    ],

    brand: "Johnson",
    category: "Baby, Kids and Toys",
    description: "Great for toddlers and New borns",

    specs: {
      
      "Weight": "0.05kg",
      "Color": "Transparent",
      "Material":"Plastic"
    
    }
  },

  6015: {
    // You can edit ANY of these anytime:
    title: "10 inch LCD Drawing Tablet for Youngsters's Toys Painting Tools Electronics Writing Board Educational Gifts Color Pink",
    price: "7,629",
    oldPrice: "38,764",
    save: "31,135",
    discount: "-80%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/96/1611914/1.jpg?3455",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/96/1611914/1.jpg?3455",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/96/1611914/2.jpg?3455",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/96/1611914/3.jpg?3455",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "Great for High schoolers",

    specs: {
      
      "Weight": "0.08kg",
      "Color": "Pink",
      "Material":"ABS"
    
    }
  },

  6045: {
    // You can edit ANY of these anytime:
    title: "10 inch LCD Drawing Tablet for Youngsters's Toys Painting Tools Electronics Writing Board Educational Gifts Color Pink",
    price: "7,629",
    oldPrice: "38,764",
    save: "31,135",
    discount: "-80%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/96/1611914/1.jpg?3455",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/96/1611914/1.jpg?3455",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/96/1611914/2.jpg?3455",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/96/1611914/3.jpg?3455",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "Great for High schoolers",

    specs: {
      
      "Weight": "0.08kg",
      "Color": "Pink",
      "Material":"ABS"
    
    }
  },

  6016: {
    // You can edit ANY of these anytime:
    title: "Foldable Toddler Potty Training Ladder Seat",
    price: "35,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/S/T/183443_1689946358.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/S/T/183443_1689946358.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/P/183443_1689946378.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/K/L/183443_1689946403.jpg",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "This potty ladder will make potty training so much easy, it will fit most toilets please see diagram below, please note this potty ladder steps will not fit toilet height over 40cm from the ground. Easy to store after use, space saving. Features: - 37cm x 58.5cm to the top of the handles. (Highest point).",

    specs: {
      
      "Weight": "0.9kg",
      "Color": "Pink",
      "Material":"Plastic"
    
    }
  },

  6017: {
    // You can edit ANY of these anytime:
    title: "MAMAZING Lightweight Baby Stroller Compact AirplaneTravel-Friendly One-Hand Fold",
    price: "135,010",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/TWQAAOSwwL5n~2Bs/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/TWQAAOSwwL5n~2Bs/s-l1600.webp",
      "https://i.ebayimg.com/images/g/khIAAOSwPdVnhMUz/s-l1600.webp",
      "https://i.ebayimg.com/images/g/YncAAOSw4VlnhMSg/s-l1600.webp",
      
    ],

    brand: "MAMAZING",
    category: "Baby, Kids and Toys",
    description: "Adjustable Back Rest, Adjustable Leg Rest, Basket, Folding, Lightweight Buggy, One-Hand Push",

    specs: {
      
      "Weight": "0.98kg",
      "Color": "Black",
      "Material":"Carbon fibre"
    
    }
  },

  6030: {
    // You can edit ANY of these anytime:
    title: "MAMAZING Lightweight Baby Stroller Compact AirplaneTravel-Friendly One-Hand Fold",
    price: "135,010",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/TWQAAOSwwL5n~2Bs/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/TWQAAOSwwL5n~2Bs/s-l1600.webp",
      "https://i.ebayimg.com/images/g/khIAAOSwPdVnhMUz/s-l1600.webp",
      "https://i.ebayimg.com/images/g/YncAAOSw4VlnhMSg/s-l1600.webp",
      
    ],

    brand: "MAMAZING",
    category: "Baby, Kids and Toys",
    description: "Adjustable Back Rest, Adjustable Leg Rest, Basket, Folding, Lightweight Buggy, One-Hand Push",

    specs: {
      
      "Weight": "0.98kg",
      "Color": "Black",
      "Material":"Carbon fibre"
    
    }
  },

  6018: {
    // You can edit ANY of these anytime:
    title: "Collapsible Cup Holder - Flexible Base - Fits Most Cups & Bottles",
    price: "16,700",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/jn0AAeSwy5lpqbzD/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/jn0AAeSwy5lpqbzD/s-l1600.webp",
      "https://i.ebayimg.com/images/g/~6MAAeSwJwZpqbzD/s-l1600.webp",
      
      
    ],

    brand: "Nuby",
    category: "Baby, Kids and Toys",
    description: "The Collapsible Cup Holder by Nuby is a versatile accessory designed for strollers, specifically catering to infants and toddlers. With a flexible base, this cup holder can easily fit most cups and bottles, providing a secure and stable storage solution while on the go.",

    specs: {
      
      "Weight": "0.08kg",
      "Color": "Grey",
      "Material":"ABS"
    
    }
  },

  6019: {
    // You can edit ANY of these anytime:
    title: "Birthday Balloon Disposable Paper Party Plates - 16 Plates In A Pack",
    price: "4,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/L/N/133232_1701448794.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/L/N/133232_1701448794.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/A/F/133232_1701448803.jpg",
      
      
    ],

    brand: "Nuby",
    category: "Baby, Kids and Toys",
    description: "These plates are well made, durable and will do good at any party. Kids or adults !!.",

    specs: {
      
      "Weight": "0.08kg",
      "Color": "Multicolor",
      "Material":"Plastic"
    
    }
  },

  6020: {
    // You can edit ANY of these anytime:
    title: "4 In 1 Unique Baby+Mother/ Gift Set Beautiful Sizes Of Comb-",
    price: "868",
    oldPrice: "4,470",
    save: "3,602",
    discount: "-81%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/60/5110514/1.jpg?2806",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/60/5110514/1.jpg?2806",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/60/5110514/2.jpg?2806",
      
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "4 different sizes  in one pure plastic baby + mother/Gift Set hair comb.Good to comb your baby hair to avoid it tangling so as to avoid your baby feeling pains while combing it.",

    specs: {
      
      "Weight": "0.05kg",
      "Color": "Blue",
      "Material":"Plastic"
    
    }
  },


  6032: {
    // You can edit ANY of these anytime:
    title: "4 In 1 Unique Baby+Mother/ Gift Set Beautiful Sizes Of Comb-",
    price: "868",
    oldPrice: "4,470",
    save: "3,602",
    discount: "-81%",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/60/5110514/1.jpg?2806",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/60/5110514/1.jpg?2806",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/60/5110514/2.jpg?2806",
      
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "4 different sizes  in one pure plastic baby + mother/Gift Set hair comb.Good to comb your baby hair to avoid it tangling so as to avoid your baby feeling pains while combing it.",

    specs: {
      
      "Weight": "0.05kg",
      "Color": "Blue",
      "Material":"Plastic"
    
    }
  },
  6021: {
    // You can edit ANY of these anytime:
    title: "Babyzen YOYO Ombrelle / parasol",
    price: "30,000",
    oldPrice: "40,000",
    save: "10,000",
    discount: "-25%",

    img: "https://i.ebayimg.com/images/g/E2QAAeSw7oJpqgVn/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/E2QAAeSw7oJpqgVn/s-l1600.webp",
      "https://i.ebayimg.com/images/g/cCQAAeSwKFtpqgVu/s-l1600.webp",
      
      
    ],

    brand: "Babyzen",
    category: "Baby, Kids and Toys",
    description: "The Babyzen YOYO Ombrelle/Parasol is a stylish and functional accessory designed specifically for the Babyzen YOYO stroller. With a sleek toffee color, this parasol not only provides protection from the sun but also adds a touch of style to your stroller.",

    specs: {
      
      "Weight": "0.05kg",
      "Color": "Toffee",
      "Material":"Plastic"
    
    }
  },

  6022: {
    // You can edit ANY of these anytime:
    title: "Baby Crawling Knee Pad",
    price: "2,500",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/Z/Y/166139_1696844197.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/Z/Y/166139_1696844197.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/K/H/166139_1696844230.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/W/W/166139_1696844260.jpg",
      
    ],

    brand: "",
    category: "Baby, Kids and Toys",
    description: "This knee pad is a Protector for your crawling child. It prevents your crawling child from injury and cold when playing around the house. It is okay to wear during any weather conditions. It is affordable and easy to wash. It is flexible ",

    specs: {
      
      "Weight": "0.05kg",
      "Color": "Black",
      "Material":"Cotton"
    
    }
  },

  6023: {
    // You can edit ANY of these anytime:
    title: "Crocs Lightning McQueen Clog Toddler Light Up C6 C7 C8 C9 C10 Disney Pixar Cars",
    price: "48,560",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/exoAAeSwN2FoQf2t/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/exoAAeSwN2FoQf2t/s-l1600.webp",
      "https://i.ebayimg.com/images/g/ZNEAAeSwffFoQf2Y/s-l1600.webp",
      "https://i.ebayimg.com/images/g/RaQAAeSwV15oQf06/s-l1600.webp",
      
    ],

    brand: "Crocs",
    category: "Baby, Kids and Toys",
    description: "Breathable, Comfort, LED, Lightweight, Limited Edition",

    specs: {
      
      "Weight": "0.05kg",
      "Color": "Red",
      "Material":"Foam"
    
    }
  },

  2000: {
    // You can edit ANY of these anytime:
    title: "Xiaomi Redmi Note 15 Pro Plus 5g - 6.83 8gb Ram - 256gb Rom - 6500mah - Black",
    price: "609,952",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/W/118566_1768920394.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/W/118566_1768920394.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/X/Y/118566_1768920407.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/C/M/118566_1768920428.jpg",
      
    ],

    brand: "Xiaomi",
    category: "Phones and Tablets",
    description: "Ultra-tough IP69K waterproof & 2.5m drop-proof! Powerful 5G, 200MP OIS camera & 4K video. Huge 6580mAh battery, eSIM, and a stunning 6.8” 1.5K AMOLED screen",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Red",
      "Ram":"8gb",
      "Rom":"256gb",
    
    }
  },

  2001: {
    // You can edit ANY of these anytime:
    title: "Samsung Galaxy A07 6.7 4GB RAM/128GBGB ROM - Black",
    price: "126,952",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/8916814/1.jpg?6957",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/8916814/1.jpg?6957",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/8916814/2.jpg?6957",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/8916814/3.jpg?6957",
      
    ],

    brand: "Samsung",
    category: "Phones and Tablets",
    description: "Ultra-tough IP69K waterproof & 2.5m drop-proof! Powerful 5G, 200MP OIS camera & 4K video. Huge 6580mAh battery, eSIM, and a stunning 6.8” 1.5K AMOLED screen",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "blue",
      "Ram":"4gb",
      "Rom":"128gb",
    
    }
  },

  2002: {
    // You can edit ANY of these anytime:
    title: "Poco C85 6.9 8GB RAM / 256GB ROM Xiaomi HyperOS - Black",
    price: "168,952",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/28/4357814/1.jpg?1883",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/28/4357814/1.jpg?1883",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/28/4357814/2.jpg?1883",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/28/4357814/3.jpg?1883",
      
    ],

    brand: "Xiaomi",
    category: "Phones and Tablets",
    description: "Ultra-tough IP69K waterproof & 2.5m drop-proof! Powerful 5G, 200MP OIS camera & 4K video. Huge 6580mAh battery, eSIM, and a stunning 6.8” 1.5K AMOLED screen",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "blue",
      "Ram":"8gb",
      "Rom":"256gb",
    
    }
  },

  2043: {
    // You can edit ANY of these anytime:
    title: "Poco C85 6.9 8GB RAM / 256GB ROM Xiaomi HyperOS - Black",
    price: "168,952",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/28/4357814/1.jpg?1883",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/28/4357814/1.jpg?1883",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/28/4357814/2.jpg?1883",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/28/4357814/3.jpg?1883",
      
    ],

    brand: "Xiaomi",
    category: "Phones and Tablets",
    description: "Ultra-tough IP69K waterproof & 2.5m drop-proof! Powerful 5G, 200MP OIS camera & 4K video. Huge 6580mAh battery, eSIM, and a stunning 6.8” 1.5K AMOLED screen",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "blue",
      "Ram":"8gb",
      "Rom":"256gb",
    
    }
  },

  2003: {
    // You can edit ANY of these anytime:
    title: "Tecno Spark 40 Pro+ - KM7 - 6.78- 8gb Ram+256gb Rom-50mp-5200mah- Black",
    price: "322,285",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/X/118566_1753976317.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/X/118566_1753976317.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/C/B/118566_1753976334.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/O/Z/118566_1753976405.jpg",
      
    ],

    brand: "Tecno",
    category: "Phones and Tablets",
    description: "Ultra-tough IP69K waterproof & 2.5m drop-proof! Powerful 5G, 200MP OIS camera & 4K video. Huge 6580mAh battery, eSIM, and a stunning 6.8” 1.5K AMOLED screen",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Green",
      "Ram":"8gb",
      "Rom":"256gb",
    
    }
  },


  2004: {
    // You can edit ANY of these anytime:
    title: "iPhone 13, 4GB RAM, 128GB Storage, Starlight, 3240 mAh, 6.1 inch with 12 months warranty (Refurbished)",
    price: "599,285",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/5466814/1.jpg?7398",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/5466814/1.jpg?7398",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/5466814/2.jpg?7398",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/5466814/3.jpg?7398",
      
    ],

    brand: "Apple",
    category: "Phones and Tablets",
    description: "The Apple iPhone 13 (128GB, Starlight) blends elegant design, powerful performance, and exceptional camera quality, making it a perfect choice for both work and play.",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "White",
      "Ram":"4gb",
      "Rom":"128gb",
    
    }
  },

  2039: {
    // You can edit ANY of these anytime:
    title: "iPhone 13, 4GB RAM, 128GB Storage, Starlight, 3240 mAh, 6.1 inch with 12 months warranty (Refurbished)",
    price: "599,285",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/5466814/1.jpg?7398",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/5466814/1.jpg?7398",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/5466814/2.jpg?7398",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/5466814/3.jpg?7398",
      
    ],

    brand: "Apple",
    category: "Phones and Tablets",
    description: "The Apple iPhone 13 (128GB, Starlight) blends elegant design, powerful performance, and exceptional camera quality, making it a perfect choice for both work and play.",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "White",
      "Ram":"4gb",
      "Rom":"128gb",
    
    }
  },

  2005: {
    // You can edit ANY of these anytime:
    title: "Huawei Honor 8X 6.5 6G+128GB 3750mAh 20MP+16MP Smartphone",
    price: "90,985",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/85/2947814/1.jpg?3100",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/85/2947814/1.jpg?3100",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/85/2947814/2.jpg?3100",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/85/2947814/3.jpg?3100",
      
    ],

    brand: "Huawei",
    category: "Phones and Tablets",
    description: "Full view display, almost infinite design. Seamless high-definition panoramic display, utilizing advanced COF technology and special design..",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "black",
      "Ram":"6gb",
      "Rom":"128gb",
    
    }
  },

  2006: {
    // You can edit ANY of these anytime:
    title: "Nokia Hmd Arc 6.5 4GB/64GB Dualsim-5000mAh-shadow Black",
    price: "107,800",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/Y/231472_1749810275.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/Y/231472_1749810275.jpg",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/85/2947814/2.jpg?3100",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/85/2947814/3.jpg?3100",
      
    ],

    brand: "Nokia",
    category: "Phones and Tablets",
    description: "Full view display, almost infinite design. Seamless high-definition panoramic display, utilizing advanced COF technology and special design..",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "black",
      "Ram":"4gb",
      "Rom":"64gb",
    
    }
  },

  2040: {
    // You can edit ANY of these anytime:
    title: "itel A100C 6.6 2GB RAM/64GB ROM 5000mAh - Titanium Gold",
    price: "87,800",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/43/4477814/1.jpg?5421",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/43/4477814/1.jpg?5421",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/43/4477814/2.jpg?9741",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/43/4477814/3.jpg?9741",
      
    ],

    brand: "Itel",
    category: "Phones and Tablets",
    description: "Full view display, almost infinite design. Seamless high-definition panoramic display, utilizing advanced COF technology and special design..",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "black",
      "Ram":"2gb",
      "Rom":"64gb",
    
    }
  },

  2007: {
    // You can edit ANY of these anytime:
    title: "Samsung Galaxy S23 Ultra - 256 GB - Lavender ",
    price: "878,569",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/-9EAAeSwVWtoh1XF/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/-9EAAeSwVWtoh1XF/s-l1600.webp",
      "https://i.ebayimg.com/images/g/tNsAAeSwQfNoh1XF/s-l1600.webp",
      "https://i.ebayimg.com/images/g/sNIAAeSwSwVoh1Xg/s-l1600.webp",
      
    ],

    brand: "Samsung",
    category: "Phones and Tablets",
    description: "Full view display, almost infinite design. Seamless high-definition panoramic display, utilizing advanced COF technology and special design..",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Lavender",
      "Ram":"12gb",
      "Rom":"256gb",
    
    }
  },

  2027: {
    // You can edit ANY of these anytime:
    title: "Samsung Galaxy S23 Ultra - 256 GB - Lavender ",
    price: "878,569",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/-9EAAeSwVWtoh1XF/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/-9EAAeSwVWtoh1XF/s-l1600.webp",
      "https://i.ebayimg.com/images/g/tNsAAeSwQfNoh1XF/s-l1600.webp",
      "https://i.ebayimg.com/images/g/sNIAAeSwSwVoh1Xg/s-l1600.webp",
      
    ],

    brand: "Samsung",
    category: "Phones and Tablets",
    description: "Full view display, almost infinite design. Seamless high-definition panoramic display, utilizing advanced COF technology and special design..",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Lavender",
      "Ram":"12gb",
      "Rom":"256gb",
    
    }
  },

  2008: {
    // You can edit ANY of these anytime:
    title: "FreeYond FreeYond M5,8GB+128GB,4G 6.52 Smartphone 5000mAh,Blue ",
    price: "95,401",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/51/5209902/1.jpg?7684",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/51/5209902/1.jpg?7684",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/51/5209902/2.jpg?7684",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/51/5209902/3.jpg?7684",
      
    ],

    brand: "Free Yond",
    category: "Phones and Tablets",
    description: "This screen is not only clear and true in color, but also supports a high refresh rate of 90Hz. The screen display is more smooth, and you can enjoy a very comfortable experience when watching videos and playing games for a long time.",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Blue",
      "Ram":"8gb",
      "Rom":"128gb",
    
    }
  },


  2028: {
    // You can edit ANY of these anytime:
    title: "FreeYond FreeYond M5,8GB+128GB,4G 6.52 Smartphone 5000mAh,Blue ",
    price: "95,401",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/51/5209902/1.jpg?7684",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/51/5209902/1.jpg?7684",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/51/5209902/2.jpg?7684",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/51/5209902/3.jpg?7684",
      
    ],

    brand: "Free Yond",
    category: "Phones and Tablets",
    description: "This screen is not only clear and true in color, but also supports a high refresh rate of 90Hz. The screen display is more smooth, and you can enjoy a very comfortable experience when watching videos and playing games for a long time.",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Blue",
      "Ram":"8gb",
      "Rom":"128gb",
    
    }
  },

  2009: {
    // You can edit ANY of these anytime:
    title: "Infinix Hot 60 Pro - X6885- 6.7 - 128gb Rom - 8gb Ram - 5160mah - Black",
    price: "240,370",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/G/A/118566_1752500930.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/G/A/118566_1752500930.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/H/Z/118566_1752500950.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/A/T/118566_1752500964.jpg",
      
    ],

    brand: "Infinix",
    category: "Phones and Tablets",
    description: "Colors Sleek Black, Titanium Silver, Coral Tides, Sapphire Blue, Jungle Breath, Orange Rose Valley",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Black",
      "Ram":"8gb",
      "Rom":"128gb",
    
    }
  },

  2029: {
    // You can edit ANY of these anytime:
    title: "Infinix Hot 60 Pro - X6885- 6.7 - 128gb Rom - 8gb Ram - 5160mah - Black",
    price: "240,370",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/G/A/118566_1752500930.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/G/A/118566_1752500930.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/H/Z/118566_1752500950.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/A/T/118566_1752500964.jpg",
      
    ],

    brand: "Infinix",
    category: "Phones and Tablets",
    description: "Colors Sleek Black, Titanium Silver, Coral Tides, Sapphire Blue, Jungle Breath, Orange Rose Valley",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Black",
      "Ram":"8gb",
      "Rom":"128gb",
    
    }
  },

  2010: {
    // You can edit ANY of these anytime:
    title: "Samsung Galaxy Z Fold6 - 256 GB - Crafted Black",
    price: "1,350,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/thumbs/images/g/zWsAAeSw0PtoMJJ5/s-l500.jpg",
    images: [
      "https://i.ebayimg.com/thumbs/images/g/zWsAAeSw0PtoMJJ5/s-l500.jpg",
      "https://i.ebayimg.com/images/g/kk0AAeSwAsdoMJJ5/s-l1600.webp",
      "https://d3d71ba2asa5oz.cloudfront.net/12003181/images/zfold6black1.jpeg",
      
    ],

    brand: "Samsung",
    category: "Phones and Tablets",
    description: "Colors Sleek Black, Titanium Silver, Coral Tides, Sapphire Blue, Jungle Breath, Orange Rose Valley",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Black",
      "Ram":"16gb",
      "Rom":"256gb",
    
    }
  },

  2030: {
    // You can edit ANY of these anytime:
    title: "Samsung Galaxy Z Fold6 - 256 GB - Crafted Black",
    price: "1,350,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/thumbs/images/g/zWsAAeSw0PtoMJJ5/s-l500.jpg",
    images: [
      "https://i.ebayimg.com/thumbs/images/g/zWsAAeSw0PtoMJJ5/s-l500.jpg",
      "https://i.ebayimg.com/images/g/kk0AAeSwAsdoMJJ5/s-l1600.webp",
      "https://d3d71ba2asa5oz.cloudfront.net/12003181/images/zfold6black1.jpeg",
      
    ],

    brand: "Samsung",
    category: "Phones and Tablets",
    description: "Colors Sleek Black, Titanium Silver, Coral Tides, Sapphire Blue, Jungle Breath, Orange Rose Valley",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Black",
      "Ram":"16gb",
      "Rom":"256gb",
    
    }
  },

  2011: {
    // You can edit ANY of these anytime:
    title: "Apple iPhone SE 3rd Gen (2022) 128GB",
    price: "290,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/um4AAOSwdNhkGf0D/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/um4AAOSwdNhkGf0D/s-l1600.webp",
      "https://i.ebayimg.com/images/g/1ycAAOSwr0pkGf0D/s-l1600.webp",
      "https://i.ebayimg.com/images/g/fs8AAOSwQphkGf0E/s-l1600.webp",
      
    ],

    brand: "Apple",
    category: "Phones and Tablets",
    description: "Colors Sleek Black, Titanium Silver, Coral Tides, Sapphire Blue, Jungle Breath, Orange Rose Valley",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "red",
      "Ram":"4gb",
      "Rom":"128gb",
    
    }
  },

  2031: {
    // You can edit ANY of these anytime:
    title: "Apple iPhone SE 3rd Gen (2022) 128GB",
    price: "290,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/um4AAOSwdNhkGf0D/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/um4AAOSwdNhkGf0D/s-l1600.webp",
      "https://i.ebayimg.com/images/g/1ycAAOSwr0pkGf0D/s-l1600.webp",
      "https://i.ebayimg.com/images/g/fs8AAOSwQphkGf0E/s-l1600.webp",
      
    ],

    brand: "Apple",
    category: "Phones and Tablets",
    description: "Colors Sleek Black, Titanium Silver, Coral Tides, Sapphire Blue, Jungle Breath, Orange Rose Valley",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "red",
      "Ram":"4gb",
      "Rom":"128gb",
    
    }
  },

  2012: {
    // You can edit ANY of these anytime:
    title: "Vivo Y04-6.74",
    price: "135,800",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/Z/A/118566_1747754014.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/Z/A/118566_1747754014.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/C/B/118566_1747754053.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/N/H/118566_1747754076.jpg",
      
    ],

    brand: "Vivo",
    category: "Phones and Tablets",
    description: "Colors Sleek Black, Titanium Silver, Coral Tides, Sapphire Blue, Jungle Breath, Orange Rose Valley",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Green",
      "Ram":"4gb",
      "Rom":"64gb",
    
    }
  },

  2021: {
    // You can edit ANY of these anytime:
    title: "Vivo Y04-6.74",
    price: "135,800",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/Z/A/118566_1747754014.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/Z/A/118566_1747754014.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/C/B/118566_1747754053.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/N/H/118566_1747754076.jpg",
      
    ],

    brand: "Vivo",
    category: "Phones and Tablets",
    description: "Colors Sleek Black, Titanium Silver, Coral Tides, Sapphire Blue, Jungle Breath, Orange Rose Valley",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Green",
      "Ram":"4gb",
      "Rom":"64gb",
    
    }
  },

  2013: {
    // You can edit ANY of these anytime:
    title: "Oukitel WP23 Plus Rugged Smartphone 6.52",
    price: "269,010",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/40/4101914/1.jpg?4403",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/40/4101914/1.jpg?4403",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/40/4101914/2.jpg?1649",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/40/4101914/3.jpg?1649",
      
    ],

    brand: "Oukitel",
    category: "Phones and Tablets",
    description: "Oukitel WP23PLUS phone has 24GB RAM (8GB physical + 16GB virtual) + 256GB ROM, navigation, shooting, satellite communication multi-line parallel, stormy weather is still silky smooth as before",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Green",
      "Ram":"24gb",
      "Rom":"256gb",
    
    }
  },

  2014: {
    // You can edit ANY of these anytime:
    title: "Google Pixel 9 Pro ",
    price: "920,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/HV0AAeSwO2BpilnK/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/HV0AAeSwO2BpilnK/s-l1600.webp",
      "http://api.getquipt.com/v2/image/1d431d20-730e-4da1-8785-84f66c49a761/3000/0.jpg",
      "http://api.getquipt.com/v2/image/565be91d-3790-44c4-8efa-0f26908d3eab/3000/1.jpg",
      
    ],

    brand: "Google",
    category: "Phones and Tablets",
    description: "Google Pixel 9 Pro 256GB 6.3 5G Fully Unlocked, Hazel. Fully Unlocked. Cellular Status: Unlocked. Only has an LCD shadow / burn which is prominent on white back ground. No impact on functionality of the device in any way.",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Hazel",
      "Ram":"16gb",
      "Rom":"256gb",
    
    }
  },

  2022: {
    // You can edit ANY of these anytime:
    title: "Google Pixel 9 Pro ",
    price: "920,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/HV0AAeSwO2BpilnK/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/HV0AAeSwO2BpilnK/s-l1600.webp",
      "http://api.getquipt.com/v2/image/1d431d20-730e-4da1-8785-84f66c49a761/3000/0.jpg",
      "http://api.getquipt.com/v2/image/565be91d-3790-44c4-8efa-0f26908d3eab/3000/1.jpg",
      
    ],

    brand: "Google",
    category: "Phones and Tablets",
    description: "Google Pixel 9 Pro 256GB 6.3 5G Fully Unlocked, Hazel. Fully Unlocked. Cellular Status: Unlocked. Only has an LCD shadow / burn which is prominent on white back ground. No impact on functionality of the device in any way.",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "Hazel",
      "Ram":"16gb",
      "Rom":"256gb",
    
    }
  },

  2015: {
    // You can edit ANY of these anytime:
    title: "Itel 2165 Wireless FM, Torch, Dual SIM Phone + 24 Month Warranty",
    price: "10,900",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/48/3851283/1.jpg?6054",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/48/3851283/1.jpg?6054",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/48/3851283/1.jpg?6054",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/48/3851283/1.jpg?6054",
      
    ],

    brand: "Itel",
    category: "Phones and Tablets",
    description: "Itel 2165 is wireless FM phone in 2.0inch QVGA display. It comes with 1000 mAh battery with 9.5hrs talk time and 177hrs standby time. It comes with auto call recorder function and speed dialing option. ",

    specs: {
      
      "Weight": "0.10kg",
      "Color": "Blue",
      "Ram":"",
      "Rom":"",
    
    }
  },

  2023: {
    // You can edit ANY of these anytime:
    title: "Itel 2165 Wireless FM, Torch, Dual SIM Phone + 24 Month Warranty",
    price: "10,900",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/48/3851283/1.jpg?6054",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/48/3851283/1.jpg?6054",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/48/3851283/1.jpg?6054",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/48/3851283/1.jpg?6054",
      
    ],

    brand: "Itel",
    category: "Phones and Tablets",
    description: "Itel 2165 is wireless FM phone in 2.0inch QVGA display. It comes with 1000 mAh battery with 9.5hrs talk time and 177hrs standby time. It comes with auto call recorder function and speed dialing option. ",

    specs: {
      
      "Weight": "0.10kg",
      "Color": "Blue",
      "Ram":"",
      "Rom":"",
    
    }
  },

  2016: {
    // You can edit ANY of these anytime:
    title: "Oppo Reno13 F 5g - 6.67",
    price: "617,290",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/Z/118566_1728563393.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/Z/118566_1728563393.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/T/D/118566_1728563405.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/L/R/118566_1728563420.jpg",
      
    ],

    brand: "Oppo",
    category: "Phones and Tablets",
    description: "Features Sensors Fingerprint (under display, optical), accelerometer, gyro, proximity, compass ",

    specs: {
      
      "Weight": "0.10kg",
      "Color": "grey",
      "Ram":"12gb",
      "Rom":"512gb",
    
    }
  },

  2034: {
    // You can edit ANY of these anytime:
    title: "Oppo Reno13 F 5g - 6.67",
    price: "617,290",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/Z/118566_1728563393.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/U/Z/118566_1728563393.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/T/D/118566_1728563405.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/L/R/118566_1728563420.jpg",
      
    ],

    brand: "Oppo",
    category: "Phones and Tablets",
    description: "Features Sensors Fingerprint (under display, optical), accelerometer, gyro, proximity, compass ",

    specs: {
      
      "Weight": "0.10kg",
      "Color": "grey",
      "Ram":"12gb",
      "Rom":"512gb",
    
    }
  },

  2017: {
    // You can edit ANY of these anytime:
    title: "Samsung Galaxy Z TriFold 512GB 16GB",
    price: "7,800,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/C7YAAeSwRpBpXQ9~/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/C7YAAeSwRpBpXQ9~/s-l1600.webp",
      "https://i.ebayimg.com/images/g/zksAAeSwEutpTJOi/s-l1600.webp",
      "https://i.ebayimg.com/images/g/C7UAAeSwRpBpXQ9~/s-l1600.webp",
      
    ],

    brand: "Samsung",
    category: "Phones and Tablets",
    description: "Based on prior customer feedback, this model works best with T-Mobile and MVNOs using T-Mobile network. ",

    specs: {
      
      "Weight": "0.10kg",
      "Color": "Black",
      "Ram":"16gb",
      "Rom":"512gb",
    
    }
  },

  2035: {
    // You can edit ANY of these anytime:
    title: "Samsung Galaxy Z TriFold 512GB 16GB",
    price: "7,800,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/C7YAAeSwRpBpXQ9~/s-l1600.webp",
    images: [
      "https://i.ebayimg.com/images/g/C7YAAeSwRpBpXQ9~/s-l1600.webp",
      "https://i.ebayimg.com/images/g/zksAAeSwEutpTJOi/s-l1600.webp",
      "https://i.ebayimg.com/images/g/C7UAAeSwRpBpXQ9~/s-l1600.webp",
      
    ],

    brand: "Samsung",
    category: "Phones and Tablets",
    description: "Based on prior customer feedback, this model works best with T-Mobile and MVNOs using T-Mobile network. ",

    specs: {
      
      "Weight": "0.10kg",
      "Color": "Black",
      "Ram":"16gb",
      "Rom":"512gb",
    
    }
  },

  2018: {
    // You can edit ANY of these anytime:
    title: "XIAOMI Redmi 15C 6.9",
    price: "135,999",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/84/1795814/1.jpg?4796",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/84/1795814/1.jpg?4796",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/84/1795814/2.jpg?4796",
      
      
    ],

    brand: "Xiaomi",
    category: "Phones and Tablets",
    description: "Xiaomi Redmi 15C will serve as the direct successor to the Redmi 14C, it is touted to bring a slightly refreshed design and a larger battery capacity. ",

    specs: {
      
      "Weight": "0.10kg",
      "Color": "Midnight black",
      "Ram":"4gb",
      "Rom":"128gb",
    
    }
  },

  2004: {
    // You can edit ANY of these anytime:
    title: "iPhone 13, 4GB RAM, 128GB Storage, Starlight, 3240 mAh, 6.1 inch with 12 months warranty (Refurbished)",
    price: "599,285",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/5466814/1.jpg?7398",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/5466814/1.jpg?7398",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/5466814/2.jpg?7398",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/21/5466814/3.jpg?7398",
      
    ],

    brand: "Apple",
    category: "Phones and Tablets",
    description: "The Apple iPhone 13 (128GB, Starlight) blends elegant design, powerful performance, and exceptional camera quality, making it a perfect choice for both work and play.",

    specs: {
      
      "Weight": "0.50kg",
      "Color": "White",
      "Ram":"4gb",
      "Rom":"128gb",
    
    }
  },

  2036: {
    // You can edit ANY of these anytime:
    title: "XIAOMI Redmi 15C 6.9",
    price: "135,999",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/84/1795814/1.jpg?4796",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/84/1795814/1.jpg?4796",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/84/1795814/2.jpg?4796",
      
      
    ],

    brand: "Xiaomi",
    category: "Phones and Tablets",
    description: "Xiaomi Redmi 15C will serve as the direct successor to the Redmi 14C, it is touted to bring a slightly refreshed design and a larger battery capacity. ",

    specs: {
      
      "Weight": "0.10kg",
      "Color": "Midnight black",
      "Ram":"4gb",
      "Rom":"128gb",
    
    }
  },

  2024: {
    // You can edit ANY of these anytime:
    title: "XIAOMI Redmi 15C 6.9",
    price: "135,999",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/84/1795814/1.jpg?4796",
    images: [
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/84/1795814/1.jpg?4796",
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/84/1795814/2.jpg?4796",
      
      
    ],

    brand: "Xiaomi",
    category: "Phones and Tablets",
    description: "Xiaomi Redmi 15C will serve as the direct successor to the Redmi 14C, it is touted to bring a slightly refreshed design and a larger battery capacity. ",

    specs: {
      
      "Weight": "0.10kg",
      "Color": "Midnight black",
      "Ram":"4gb",
      "Rom":"128gb",
    
    }
  },

  

  2019: {
    // You can edit ANY of these anytime:
    title: "Apple iPhone 14 Pro Max",
    price: "890,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/6QIAAOSw4atj4yjI/s-l640.jpg",
    images: [
      "https://i.ebayimg.com/images/g/6QIAAOSw4atj4yjI/s-l640.jpg",
      "https://i.ebayimg.com/images/g/eP0AAeSwsBZpZ~Bn/s-l1600.webp",
      "https://i.ebayimg.com/images/g/Ai4AAeSw3KdpZ~Bn/s-l1600.webp", 
    ],

    brand: "Apple",
    category: "Phones and Tablets",
    description: "IPHONE 14 PRO MAX 128 SPACE BLACK. We conduct extensive functional examinations on all devices.  ",

    specs: {
      
      "Weight": "0.10kg",
      "Color": "Space grey",
      "Ram":"8gb",
      "Rom":"256gb",
    
    }
  },

  2025: {
    // You can edit ANY of these anytime:
    title: "Apple iPhone 14 Pro Max",
    price: "890,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/images/g/6QIAAOSw4atj4yjI/s-l640.jpg",
    images: [
      "https://i.ebayimg.com/images/g/6QIAAOSw4atj4yjI/s-l640.jpg",
      "https://i.ebayimg.com/images/g/eP0AAeSwsBZpZ~Bn/s-l1600.webp",
      "https://i.ebayimg.com/images/g/Ai4AAeSw3KdpZ~Bn/s-l1600.webp", 
    ],

    brand: "Apple",
    category: "Phones and Tablets",
    description: "IPHONE 14 PRO MAX 128 SPACE BLACK. We conduct extensive functional examinations on all devices.  ",

    specs: {
      
      "Weight": "0.10kg",
      "Color": "Space grey",
      "Ram":"8gb",
      "Rom":"256gb",
    
    }
  },

  2020: {
    // You can edit ANY of these anytime:
    title: "Samsung Galaxy A16",
    price: "250,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/E/L/_1768304947.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/E/L/_1768304947.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/S/X/_1768305078.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/N/X/_1768305087.jpg", 
    ],

    brand: "Samsung",
    category: "Phones and Tablets",
    description: "The Samsung Galaxy A16 5G is a dynamic smartphone that combines speed, power, and elegant design to deliver a great everyday experience. Its large 6.7-inch display makes videos, games, and apps more engaging, while 5G connectivity ensures fast web browsing, streaming, and downloads.",

    specs: {
      
      "Weight": "0.10kg",
      "Color": "Lemon",
      "Ram":"4gb",
      "Rom":"128gb",
    
    }
  },

  2026: {
    // You can edit ANY of these anytime:
    title: "Samsung Galaxy A16",
    price: "250,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/E/L/_1768304947.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/E/L/_1768304947.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/S/X/_1768305078.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/N/X/_1768305087.jpg", 
    ],

    brand: "Samsung",
    category: "Phones and Tablets",
    description: "The Samsung Galaxy A16 5G is a dynamic smartphone that combines speed, power, and elegant design to deliver a great everyday experience. Its large 6.7-inch display makes videos, games, and apps more engaging, while 5G connectivity ensures fast web browsing, streaming, and downloads.",

    specs: {
      
      "Weight": "0.10kg",
      "Color": "Lemon",
      "Ram":"4gb",
      "Rom":"128gb",
    
    }
  },

  2042: {
    // You can edit ANY of these anytime:
    title: "Samsung Galaxy A16",
    price: "250,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/E/L/_1768304947.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/E/L/_1768304947.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/S/X/_1768305078.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/N/X/_1768305087.jpg", 
    ],

    brand: "Samsung",
    category: "Phones and Tablets",
    description: "The Samsung Galaxy A16 5G is a dynamic smartphone that combines speed, power, and elegant design to deliver a great everyday experience. Its large 6.7-inch display makes videos, games, and apps more engaging, while 5G connectivity ensures fast web browsing, streaming, and downloads.",

    specs: {
      
      "Weight": "0.10kg",
      "Color": "Lemon",
      "Ram":"4gb",
      "Rom":"128gb",
    
    }
  },

  2044: {
    // You can edit ANY of these anytime:
    title: "Nothing Phone 3A ",
    price: "750,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://i.ebayimg.com/thumbs/images/g/tZQAAeSwM0tpkf4q/s-l300.webp",
    images: [
      "https://i.ebayimg.com/thumbs/images/g/tZQAAeSwM0tpkf4q/s-l300.webp",
      "https://i.ebayimg.com/images/g/d8cAAOSwWJtn9U-6/s-l1600.webp",
      "https://i.ebayimg.com/images/g/kagAAOSwXEtn9U-6/s-l1600.webp", 
    ],

    brand: "Nothing",
    category: "Phones and Tablets",
    description: "Every country has different customs rates and laws. This is the buyer's duty to the government.",

    specs: {
      
      "Weight": "0.10kg",
      "Color": "Orange",
      "Ram":"8gb",
      "Rom":"128gb",
    
    }
  },

  2041: {
    // You can edit ANY of these anytime:
    title: "Infinix Hot 60 Pro Plus - X6886 ",
    price: "291,000",
    oldPrice: "",
    save: "",
    discount: "",

    img: "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/T/B/118566_1752501759.jpg",
    images: [
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/T/B/118566_1752501759.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/D/V/118566_1752501904.jpg",
      "https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1080/media/catalog/product/Q/Y/118566_1752501919.jpg", 
    ],

    brand: "Infinix",
    category: "Phones and Tablets",
    description: "Processors Mediatek Helio G200 (6 nm) chipset with Octa-core (2×2.2 GHz Cortex-A76 & 6×2.0 GHz Cortex-A55) CPU and Mali-G57 MC2 (1.1GHz) GPU.",

    specs: {
      
      "Weight": "0.10kg",
      "Color": "Pink",
      "Ram":"8gb",
      "Rom":"128gb",
    
    }
  },

};

// Apply overrides to the products array
for (const p of products) {
  const o = PRODUCT_OVERRIDES[p.id];
  if (!o) continue;
  Object.assign(p, o);
  if (o.specs) p.specs = o.specs;
}

function nairaToNumber(s){
  return Number(String(s || "0").replace(/[₦,\s]/g, "")) || 0;
}

// ==================== CATEGORY PAGE RENDER ====================
(function renderCategoryPage(){
  const grid = document.getElementById("categoryGrid");
  if (!grid) return; // not on category.html

  const titleEl = document.getElementById("categoryPageTitle");
  const headingEl = document.getElementById("categoryHeading");
  const countEl = document.getElementById("categoryCount");
  const listEl = document.getElementById("categoryList");
  const sortSelect = document.getElementById("sortSelect");
  const paginationEl = document.getElementById("pagination");

  const params = new URLSearchParams(window.location.search);
  const catParam = (params.get("cat") || "all").trim();
  const query = (params.get("q") || "").trim().toLowerCase();
  const activeCat = catParam.toLowerCase() === "all" ? "all" : catParam;

  const ITEMS_PER_PAGE = 24;
  let currentPage = 1;

  // Build sidebar with counts
  function buildSidebar(){
    const allCount = products.length;

    const makeRow = (name, count, isActive) => `
  <div class="category-link ${isActive ? "active" : ""}" data-cat="${name}">
    <span>${name}</span>
  </div>
`;

    let html = "";
    html += makeRow("all", allCount, activeCat === "all");

    NAV_CATEGORIES.forEach(cat => {
      const count = products.filter(p => normalizeToNavCategory(p.category) === cat).length;
      html += makeRow(cat, count, activeCat === cat);
    });

    listEl.innerHTML = html;

    listEl.querySelectorAll(".category-link").forEach(row => {
      row.addEventListener("click", () => {
        const c = row.getAttribute("data-cat");
        window.location.href = c === "all" ? "category.html?cat=all" : `category.html?cat=${encodeURIComponent(c)}`;
      });
    });
  }

  function getActiveProducts(){
    let list = products.slice();

    if (activeCat !== "all") {
      list = list.filter(p => normalizeToNavCategory(p.category) === activeCat);
    }

    if (query) {
  list = list.filter(p => {
    const hay = [
      p.title,
      p.brand,
      p.category,
      p.description,
      ...(p.specs ? Object.values(p.specs) : [])
    ].join(" ").toLowerCase();

    return hay.includes(query);
  });
}

    // sorting
    const sort = sortSelect.value;
    if (sort === "priceLow") {
      list.sort((a,b) => nairaToNumber(a.price) - nairaToNumber(b.price));
    } else if (sort === "priceHigh") {
      list.sort((a,b) => nairaToNumber(b.price) - nairaToNumber(a.price));
    } else if (sort === "discount") {
      const discNum = (p) => parseInt(String(p.discount || "").replace(/[^\d]/g, "")) || 0;
      list.sort((a,b) => discNum(b) - discNum(a));
    }

    return list;
  }

  function renderPagination(totalItems){
    const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
    if (currentPage > totalPages) currentPage = totalPages;

    let html = "";
    for (let p = 1; p <= totalPages; p++){
      html += `<button class="page-btn ${p === currentPage ? "active" : ""}" data-page="${p}">${p}</button>`;
    }
    paginationEl.innerHTML = html;

    paginationEl.querySelectorAll(".page-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        currentPage = parseInt(btn.getAttribute("data-page"));
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function render(){
    buildSidebar();

    const baseTitle = activeCat === "all" ? "All Categories" : activeCat;

    const headerSearch = document.querySelector(".search-input");
    if (headerSearch && query) headerSearch.value = query;

    if (query) {
    titleEl.textContent = `Search: "${query}"`;
    headingEl.textContent = `${baseTitle} — Search: "${query}"`;
     } else {
    titleEl.textContent = baseTitle;
    headingEl.textContent = baseTitle;
   }

    const list = getActiveProducts();
    countEl.textContent = `${list.length} items`;

    renderPagination(list.length);

    // paginate
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const pageItems = list.slice(start, start + ITEMS_PER_PAGE);

    
    grid.innerHTML = pageItems.map(product => {
      const hasDiscount = product.discount && product.discount !== "";
      const hasOldPrice = product.oldPrice && product.oldPrice !== "";

      return `
        <a href="product.html?id=${product.id}" class="product-card-link">
          <div class="product-card">
            ${hasDiscount ? `<div class="discount-badge">${product.discount}</div>` : ""}
            <img src="${product.img}" alt="${product.title}" class="product-img">
            <h3 class="product-title">${product.title}</h3>
            <div class="product-price">₦${product.price}</div>
            ${hasOldPrice ? `
              <div style="display:flex; align-items:center;">
                <span class="product-old-price">₦${product.oldPrice}</span>
              </div>
              <div class="product-savings">You save ₦${product.save}</div>
            ` : `<div style="height:33px;"></div>`}
          </div>
        </a>
      `;
    }).join("");
  }

  sortSelect.addEventListener("change", () => {
    currentPage = 1;
    render();
  });

  render();
})();







// ==================== 3. RENDER "TODAY'S DEALS" (First 8 products) ====================
const container = document.getElementById('product-container');

if (container) {
    
    const todaysDeals = products.slice(0, 8); 

    todaysDeals.forEach(product => {
        const hasDiscount = product.discount !== "";
        const hasOldPrice = product.oldPrice !== "";

        const cardHTML = `
            <a href="product.html?id=${product.id}" class="product-card-link">
                <div class="product-card">
                    ${hasDiscount ? `<div class="discount-badge">${product.discount}</div>` : ''}
                    <img src="${product.img}" alt="${product.title}" class="product-img">
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-price">₦${product.price}</div>
                    ${hasOldPrice ? `
                        <div style="display:flex; align-items:center;">
                            <span class="product-old-price">₦${product.oldPrice}</span>
                        </div>
                        <div class="product-savings">You save ₦${product.save}</div>
                    ` : '<div style="height: 33px;"></div>'}
                </div>
            </a>
        `;
        container.innerHTML += cardHTML;
    });
}

// ==================== 4. RENDER "SPONSORED PRODUCTS" (IDs 101-108) ====================
const sponsoredTrack = document.getElementById('sponsored-track');

if (sponsoredTrack) {
    // Filter for Nivea products (IDs 101 to 108)
    const sponsoredItems = products.filter(p => p.id >= 101 && p.id <= 108);

        sponsoredItems.forEach(prod => {
  const html = `
    <a href="product.html?id=${prod.id}" class="product-card-link">
      <div class="sponsored-card">
        ${prod.discount ? `<div class="spon-discount-badge">${prod.discount}</div>` : ""}

        <img src="${prod.img}" alt="${prod.title}" class="spon-img">

        <h4 class="spon-title">${prod.title}</h4>

        <div class="spon-price-container">
          <span class="spon-price">₦${prod.price}</span>
          ${prod.oldPrice ? `<span class="spon-old-price">₦${prod.oldPrice}</span>` : ""}
        </div>

        ${prod.save ? `<div class="spon-save">You save ₦${prod.save}</div>` : ""}
      </div>
    </a>
  `;
  sponsoredTrack.innerHTML += html;
});
}

// ==================== 5. SLIDER SYNCHRONIZATION LOGIC ====================
const rangeInput = document.getElementById('scroll-range');
const prevBtn = document.getElementById('spon-prev');
const nextBtn = document.getElementById('spon-next');

if (sponsoredTrack && rangeInput) {
    function updateSliderConfig() {
        // Calculate total scrollable width
        const maxScroll = sponsoredTrack.scrollWidth - sponsoredTrack.clientWidth;
        rangeInput.max = maxScroll > 0 ? maxScroll : 0;
    }

    updateSliderConfig();
    window.addEventListener('resize', updateSliderConfig);

    rangeInput.addEventListener('input', () => {
        sponsoredTrack.scrollLeft = rangeInput.value;
    });

    sponsoredTrack.addEventListener('scroll', () => {
        rangeInput.value = sponsoredTrack.scrollLeft;
    });

    if (prevBtn && nextBtn) {
        nextBtn.addEventListener('click', () => {
            sponsoredTrack.scrollBy({ left: 220, behavior: 'smooth' });
        });
        prevBtn.addEventListener('click', () => {
            sponsoredTrack.scrollBy({ left: -220, behavior: 'smooth' });
        });
    }
}

// ==================== 6. PRODUCT DETAIL PAGE LOGIC ====================
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');
const detailTitle = document.getElementById('detail-title');

if (detailTitle && productId) {
    const product = products.find(p => p.id === parseInt(productId));

    if (product) {
        document.title = product.title + " - Leez";
        detailTitle.innerText = product.title;
        document.getElementById('detail-brand').innerText = "Brand: " + product.brand;
        document.getElementById('detail-description').innerText = product.description;
        document.getElementById('detail-price').innerText = "₦" + product.price;

        const oldPriceEl = document.getElementById('detail-old-price');
        const saveEl = document.getElementById('detail-save');
        
        if (product.oldPrice) {
            oldPriceEl.innerText = "₦" + product.oldPrice;
            saveEl.innerText = "You save ₦" + product.save;
            oldPriceEl.style.display = 'block';
            saveEl.style.display = 'inline-block';
        } else {
            oldPriceEl.style.display = 'none';
            saveEl.style.display = 'none';
        }

        document.getElementById('bread-category').innerText = product.category;

        // --- MAIN IMAGE & GALLERY LOGIC ---
        const mainImgElement = document.getElementById('main-image');
        mainImgElement.src = product.img; // Default main image

        const thumbContainer = document.getElementById('thumbnail-container');
        thumbContainer.innerHTML = ''; 

        // Check if the product has multiple images
        if (product.images && product.images.length > 0) {
            product.images.forEach(imgUrl => {
                const img = document.createElement('img');
                img.src = imgUrl;
                img.classList.add('thumb');
                img.onclick = function() {
                    mainImgElement.src = imgUrl; // Switch main image on click
                };
                thumbContainer.appendChild(img);
            });
        }

        // --- SPECS LOGIC ---
        const specsList = document.getElementById('specs-list');
        specsList.innerHTML = '';
        if (product.specs) {
            for (const [key, value] of Object.entries(product.specs)) {
                const li = document.createElement('li');
                li.innerHTML = `<strong>${key}:</strong> ${value}`;
                specsList.appendChild(li);
            }
        }
    } else {
        detailTitle.innerText = "Product not found";
    }
}

// ==================== RENDER RECOMMENDED SLIDER (IDs 201-208) ====================
const recTrack = document.getElementById('recommended-track');
const recPrev = document.getElementById('rec-prev-btn'); // Left
const recNext = document.getElementById('rec-next-btn'); // Right

if (recTrack) {
    
    const recItems = products.filter(p => p.id >= 201 && p.id <= 208);
    recItems.forEach(prod => {
         // ... (rendering code) ...
         const hasDiscount = prod.discount && prod.discount !== "";
         const hasOldPrice = prod.oldPrice && prod.oldPrice !== "";
         const html = `
            <a href="product.html?id=${prod.id}" class="product-card-link">
                <div class="product-card">
                    ${hasDiscount ? `<div class="discount-badge">${prod.discount}</div>` : ""}
                    <img src="${prod.img}" alt="${prod.title}" class="product-img">
                    <h3 class="product-title">${prod.title}</h3>
                    <div class="product-price">₦${prod.price}</div>
                    ${hasOldPrice ? `
                        <div style="display:flex; align-items:center; gap:5px;">
                            <span class="product-old-price">₦${prod.oldPrice}</span>
                            <div class="product-savings" style="font-size:10px;">Save ₦${prod.save}</div>
                        </div>
                    ` : '<div style="height: 33px;"></div>'}
                </div>
            </a>
         `;
         recTrack.innerHTML += html;
    });

    // --- ARROW LOGIC (UPDATED) ---
    
    // Scroll Left
    if (recPrev) {
        recPrev.addEventListener('click', () => {
            recTrack.scrollBy({ left: -250, behavior: 'smooth' });
        });
    }

    // Scroll Right
    if (recNext) {
        recNext.addEventListener('click', () => {
            recTrack.scrollBy({ left: 250, behavior: 'smooth' });
        });
    }
}

// ==================== RENDER OSCAR SLIDER (IDs 301-308) ====================
const oscarTrack = document.getElementById('oscar-track');
const oscarPrev = document.getElementById('oscar-prev-btn');
const oscarNext = document.getElementById('oscar-next-btn');

if (oscarTrack) {
    const oscarItems = products.filter(p => p.id >= 301 && p.id <= 308);

    oscarItems.forEach(prod => {
        const hasDiscount = prod.discount && prod.discount !== "";
        const hasOldPrice = prod.oldPrice && prod.oldPrice !== "";

        const html = `
            <a href="product.html?id=${prod.id}" class="product-card-link">
                <div class="product-card">
                    ${hasDiscount ? `<div class="discount-badge">${prod.discount}</div>` : ""}
                    <img src="${prod.img}" alt="${prod.title}" class="product-img">
                    <h3 class="product-title">${prod.title}</h3>
                    <div class="product-price">₦${prod.price}</div>
                    ${hasOldPrice ? `
                        <div style="display:flex; align-items:center; gap:5px;">
                            <span class="product-old-price">₦${prod.oldPrice}</span>
                            <div class="product-savings" style="font-size:10px;">Save ₦${prod.save}</div>
                        </div>
                    ` : '<div style="height: 33px;"></div>'}
                </div>
            </a>
        `;
        oscarTrack.innerHTML += html;
    });

    // Arrow Logic for Oscar Section
    if (oscarPrev) {
        oscarPrev.addEventListener('click', () => {
            oscarTrack.scrollBy({ left: -250, behavior: 'smooth' });
        });
    }
    if (oscarNext) {
        oscarNext.addEventListener('click', () => {
            oscarTrack.scrollBy({ left: 250, behavior: 'smooth' });
        });
        
    }
}

// ==================== NAVIGATION: CATEGORY CLICKS ====================
(function enableCategoryNavigation(){
  const allBtn = document.querySelector('.all-categories');
  if (allBtn) {
    allBtn.addEventListener('click', () => {
      window.location.href = `category.html?cat=all`;
    });
  }

  document.querySelectorAll('.nav-links li').forEach(li => {
    li.addEventListener('click', () => {
      const cat = li.textContent.trim();
      window.location.href = `category.html?cat=${encodeURIComponent(cat)}`;
    });
  });
})();


// ==================== CART SYSTEM (localStorage) + TOAST ====================
const CART_KEY = "leez_cart_v1";

function getCart(){
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
}

function setCart(cart){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount(){
  const count = getCart().reduce((sum, item) => sum + (item.qty || 0), 0);
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = count);
}

// Make header cart clickable everywhere (index/product/cart/category)
(function enableCartButtonNav(){
  document.querySelectorAll(".cart-btn").forEach(btn => {
    btn.style.cursor = "pointer";
    btn.addEventListener("click", () => window.location.href = "cart.html");
  });
})();

// Toast
function ensureToastStack(){
  let stack = document.querySelector(".toast-stack");
  if (!stack){
    stack = document.createElement("div");
    stack.className = "toast-stack";
    document.body.appendChild(stack);
  }
  return stack;
}

function showToast({ title, message, duration = 2600, actions = [] }){
  const stack = ensureToastStack();
  const toast = document.createElement("div");
  toast.className = "toast";

  toast.innerHTML = `
    <div class="toast-top">
      <div>
        <div class="toast-title">${title}</div>
        <div class="toast-msg">${message || ""}</div>
      </div>
      <button class="toast-close" aria-label="Close">×</button>
    </div>

    ${actions.length ? `
      <div class="toast-actions">
        ${actions.map((a, i) =>
          `<button class="toast-btn ${a.primary ? "primary" : ""}" data-act="${i}">${a.label}</button>`
        ).join("")}
      </div>
    ` : ""}

    <div class="toast-progress"><div style="animation-duration:${duration}ms"></div></div>
  `;

  stack.appendChild(toast);

  // close
  toast.querySelector(".toast-close").onclick = () => toast.remove();

  // actions
  toast.querySelectorAll("[data-act]").forEach(btn => {
    btn.onclick = () => {
      const idx = parseInt(btn.getAttribute("data-act"));
      actions[idx]?.onClick?.();
      toast.remove();
    };
  });

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    setTimeout(() => toast.remove(), 200);
  }, duration);
}

// Add / update cart
function addToCart(productId, qty){
  qty = Math.max(1, parseInt(qty || 1));

  const product = products.find(p => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(i => i.id === productId);

  if (existing) existing.qty += qty;
  else cart.push({ id: productId, qty });

  setCart(cart);

  showToast({
    title: "Added to cart",
    message: `${product.title} ×${qty}`,
    actions: [
      { label: "View cart", primary: true, onClick: () => window.location.href = "cart.html" }
    ]
  });
}

function buyNow(productId, qty){
  addToCart(productId, qty);
  window.location.href = "cart.html";
}

function updateQty(productId, newQty){
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  newQty = parseInt(newQty || 1);
  if (newQty <= 0){
    removeFromCart(productId);
    return;
  }

  item.qty = newQty;
  setCart(cart);
}

function removeFromCart(productId){
  const cart = getCart().filter(i => i.id !== productId);
  setCart(cart);
}

function clearCart(){
  setCart([]);
}

// Run on load
updateCartCount();

// ==================== PRODUCT PAGE: hook Add to cart + Buy now ====================

(function hookProductButtons(){
  const detailTitle = document.getElementById("detail-title");
  if (!detailTitle) return; // not on product page

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));
  if (!id) return;

  const addBtn = document.querySelector(".add-to-cart-btn");
  const buyBtn = document.querySelector(".buy-now-btn");

  function getQtyFromUI(){
    const qtyInput = document.getElementById("qty-input");
    return qtyInput ? qtyInput.value : 1;
  }

  if (addBtn){
    addBtn.onclick = () => addToCart(id, getQtyFromUI());
  }

  if (buyBtn){
    buyBtn.onclick = () => buyNow(id, getQtyFromUI());
  }
})();

// ==================== CART PAGE RENDER ====================
(function renderCartPage(){
  const cartPage = document.getElementById("cartPage");
  if (!cartPage) return; // not on cart.html

  const itemsWrap = document.getElementById("cartItems");
  const summaryWrap = document.getElementById("cartSummary");
  const clearBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");
  checkoutBtn?.addEventListener("click", () => {
  window.location.href = "checkout.html";
  });

  function money(n){
    return (n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function toNumber(priceStr){
    return Number(String(priceStr || "0").replace(/,/g, "")) || 0;
  }

  function calc(){
    const cart = getCart();
    let subtotal = 0;

    const rows = cart.map(ci => {
      const p = products.find(x => x.id === ci.id);
      const unit = p ? toNumber(p.price) : 0;
      const line = unit * ci.qty;
      subtotal += line;
      return { ci, p, unit, line };
    });

    return { rows, subtotal, total: subtotal };
  }

  function render(){
    const { rows, subtotal, total } = calc();

    if (!rows.length){
      itemsWrap.innerHTML = `
        <div class="empty-cart">
          <h3>Your cart is empty</h3>
          <div>Add items to your cart to see them here.</div>
          <a href="index.html">Continue shopping</a>
        </div>
      `;
      summaryWrap.innerHTML = `
        <div class="summary-row"><span>Subtotal</span><span>₦0</span></div>
        <div class="summary-row total"><span>Total</span><span>₦0</span></div>
      `;
      return;
    }

    itemsWrap.innerHTML = rows.map(({ci, p, unit, line}) => {
      const title = p?.title || "Unknown product";
      const category = p?.category || "";
      const img = p?.img || "https://via.placeholder.com/200x200.png?text=Product";
      const old = p?.oldPrice ? `₦${p.oldPrice}` : "";

      return `
        <div class="cart-item" data-id="${ci.id}">
          <img class="cart-thumb" src="${img}" alt="${title}">
          <div>
            <div class="cart-item-title">${title}</div>
            <div class="cart-item-meta">${category}</div>

            <div class="cart-price-row">
              <div class="cart-price">₦${money(unit)}</div>
              ${old ? `<div class="cart-old">${old}</div>` : ""}
            </div>

            <div class="cart-actions">
              <div class="qty-stepper">
                <button class="qty-minus" aria-label="Decrease">−</button>
                <input value="${ci.qty}" readonly />
                <button class="qty-plus" aria-label="Increase">+</button>
              </div>

              <button class="remove-btn">Remove</button>
            </div>
          </div>

          <div class="cart-line-total">₦${money(line)}</div>
        </div>
      `;
    }).join("");

    summaryWrap.innerHTML = `
      <div class="summary-row"><span>Subtotal</span><span>₦${money(subtotal)}</span></div>
      <div class="summary-row"><span>Delivery</span><span>₦0</span></div>
      <div class="summary-row total"><span>Total</span><span>₦${money(total)}</span></div>
    `;
  }

  // Events
  itemsWrap.addEventListener("click", (e) => {
    const itemEl = e.target.closest(".cart-item");
    if (!itemEl) return;

    const id = parseInt(itemEl.getAttribute("data-id"));
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    if (!item) return;

    if (e.target.closest(".qty-plus")){
      updateQty(id, item.qty + 1);
      render();
    }

    if (e.target.closest(".qty-minus")){
      updateQty(id, item.qty - 1);
      render();
    }

    if (e.target.closest(".remove-btn")){
      // small professional fade-out
      itemEl.style.opacity = "0";
      itemEl.style.transform = "translateY(8px)";
      setTimeout(() => {
        removeFromCart(id);
        render();
        showToast({ title: "Removed", message: "Item removed from cart" });
      }, 180);
    }
  });

  clearBtn?.addEventListener("click", () => {
    clearCart();
    render();
    showToast({ title: "Cart cleared", message: "All items removed" });
  });

  

  render();
})();


// ==================== AUTHENTICATION SYSTEM ====================
(function checkLoginState() {
    const loginBtn = document.querySelector('.login-btn');
    const headerRight = document.querySelector('.header-right');
    
    // Check if user is saved in LocalStorage
    const currentUser = JSON.parse(localStorage.getItem('leez_user'));

    if (currentUser && loginBtn && headerRight) {
        // 1. Hide the default Login Button
        loginBtn.style.display = 'none';

        // 2. Create the "My Account" Button HTML
        const accountHTML = `
            <div class="account-wrapper">
                <button class="account-btn">
                    <i class="fa-regular fa-user"></i> 
                    My Account 
                    <i class="fa-solid fa-caret-down"></i>
                </button>

                <div class="account-dropdown">
                    <div style="padding: 10px 20px; font-weight:bold; color:#000; border-bottom:1px solid #eee;">
                        Hi, ${currentUser.username || 'Customer'}
                    </div>
                    <a href="profile.html" class="dropdown-item"><i class="fa-regular fa-id-card"></i> My Profile</a>
                    <a href="orders.html" class="dropdown-item"><i class="fa-solid fa-box-open"></i> Orders</a>
                    <a href="wishlist.html" class="dropdown-item"><i class="fa-regular fa-heart"></i> Wishlist</a>
                    <a href="inbox.html" class="dropdown-item"><i class="fa-regular fa-envelope"></i> Inbox</a>
                    <a href="voucher.html" class="dropdown-item"><i class="fa-solid fa-ticket"></i> Voucher</a>
                    <div class="dropdown-divider"></div>
                    <a href="#" class="dropdown-item logout-btn" onclick="performLogout()">
                        <i class="fa-solid fa-right-from-bracket"></i> Logout
                    </a>
                </div>
            </div>
        `;

        // 3. Inject it into the header
        headerRight.insertAdjacentHTML('afterbegin', accountHTML);
    }
})();

// 1. Trigger the Custom Modal
function performLogout() {
    // Inject the modal HTML into the page dynamically
    const modalHTML = `
        <div id="logout-modal" style="
            position: fixed; 
            top: 0; left: 0; 
            width: 100%; height: 100%; 
            background: rgba(0,0,0,0.5); 
            z-index: 99999; 
            display: flex; 
            justify-content: center; 
            align-items: center; 
            backdrop-filter: blur(4px); 
            animation: fadeIn 0.2s ease-out;
        ">
            <div style="
                background: white; 
                padding: 30px; 
                border-radius: 16px; 
                width: 320px; 
                text-align: center; 
                box-shadow: 0 20px 50px rgba(0,0,0,0.3);
                transform: scale(0.9);
                animation: popIn 0.2s ease-out forwards;
            ">
                <i class="fa-solid fa-right-from-bracket" style="font-size: 40px; color: #ed5401; margin-bottom: 15px;"></i>
                <h3 style="margin: 0 0 8px; color: #222; font-size: 20px;">Log Out?</h3>
                <p style="color: #666; font-size: 14px; margin-bottom: 25px;">Are you sure you want to sign out?</p>
                
                <div style="display: flex; gap: 12px;">
                    <button onclick="closeLogoutModal()" style="
                        flex: 1; 
                        padding: 12px; 
                        border: 1px solid #e0e0e0; 
                        background: white; 
                        color: #333;
                        border-radius: 8px; 
                        cursor: pointer; 
                        font-weight: 700;
                        transition: 0.2s;
                    ">Cancel</button>
                    
                    <button onclick="confirmLogout()" style="
                        flex: 1; 
                        padding: 12px; 
                        border: none; 
                        background: #ed5401; 
                        color: white; 
                        border-radius: 8px; 
                        cursor: pointer; 
                        font-weight: 700;
                        box-shadow: 0 4px 15px rgba(237,84,1,0.3);
                    ">Log Out</button>
                </div>
            </div>
        </div>
        <style>
            @keyframes fadeIn { from {opacity:0;} to {opacity:1;} }
            @keyframes popIn { from {transform:scale(0.9);} to {transform:scale(1);} }
        </style>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// 2. Close Modal (Cancel)
function closeLogoutModal() {
    const modal = document.getElementById('logout-modal');
    if(modal) modal.remove();
}

// 3. Perform Logout (Confirm)
function confirmLogout() {
    localStorage.removeItem('leez_user'); // Remove user data
    window.location.href = "login.html";  // Redirect
}

//SEARCH 
(function enableSearch(){
  const input = document.querySelector(".search-input");
  const btn = document.querySelector(".search-btn");

  if (!input || !btn) return;

  function runSearch(){
    const q = input.value.trim();
    if (!q) return;
    window.location.href = `category.html?cat=all&q=${encodeURIComponent(q)}`;
  }

  btn.addEventListener("click", runSearch);

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") runSearch();
  });
})();


// ================= LIVE SEARCH AUTOCOMPLETE =================
(function liveSearch() {
  const input = document.querySelector(".search-input");
  const searchContainer = document.querySelector(".search-container");
  const searchBtn = document.querySelector(".search-btn");

  if (!input || !searchContainer) return;

  // Create dropdown once
  const dropdown = document.createElement("div");
  dropdown.className = "search-suggest";
  searchContainer.appendChild(dropdown);

  let activeIndex = -1;
  let currentItems = [];
  let t = null;

  function normalize(s) {
    return String(s || "").toLowerCase().trim();
  }

  function productHaystack(p) {
    const specVals = p.specs ? Object.values(p.specs).join(" ") : "";
    return normalize([p.title, p.brand, p.category, p.description, specVals].join(" "));
  }

  function closeDropdown() {
    dropdown.classList.remove("show");
    dropdown.innerHTML = "";
    activeIndex = -1;
    currentItems = [];
  }

  function openDropdown() {
    dropdown.classList.add("show");
  }

  function renderSuggestions(q) {
    dropdown.innerHTML = "";

    // show top matches
    currentItems.forEach((p, idx) => {
      const row = document.createElement("div");
      row.className = "suggest-item" + (idx === activeIndex ? " active" : "");

      const img = document.createElement("img");
      img.className = "suggest-img";
      img.src = p.img || "https://via.placeholder.com/200x200.png?text=Product";
      img.alt = p.title || "Product";

      const mid = document.createElement("div");
      const title = document.createElement("div");
      title.className = "suggest-title";
      title.textContent = p.title || "Product";

      const meta = document.createElement("div");
      meta.className = "suggest-meta";
      meta.textContent = `${p.brand || "Leez"} • ${p.category || ""}`.trim();

      mid.appendChild(title);
      mid.appendChild(meta);

      const price = document.createElement("div");
      price.className = "suggest-price";
      price.textContent = `₦${p.price || ""}`;

      row.appendChild(img);
      row.appendChild(mid);
      row.appendChild(price);

      row.addEventListener("mouseenter", () => {
        activeIndex = idx;
        highlightActive();
      });

      row.addEventListener("mousedown", (e) => {
        // mousedown prevents blur closing before click runs
        e.preventDefault();
        window.location.href = `product.html?id=${p.id}`;
      });

      dropdown.appendChild(row);
    });

    // footer "see all results"
    const footer = document.createElement("div");
    footer.className = "suggest-footer";
    footer.textContent = `See all results for "${q}"`;
    footer.addEventListener("mousedown", (e) => {
      e.preventDefault();
      window.location.href = `category.html?cat=all&q=${encodeURIComponent(q)}`;
    });
    dropdown.appendChild(footer);

    openDropdown();
  }

  function highlightActive() {
    const rows = dropdown.querySelectorAll(".suggest-item");
    rows.forEach((r) => r.classList.remove("active"));
    if (activeIndex >= 0 && rows[activeIndex]) rows[activeIndex].classList.add("active");
  }

  function doSearch() {
    const q = normalize(input.value);
    if (!q) return closeDropdown();

    // filter products
    const matches = products
      .filter(p => productHaystack(p).includes(q))
      .slice(0, 8);

    currentItems = matches;
    activeIndex = -1;

    if (!matches.length) {
      dropdown.innerHTML = `<div style="padding:12px;color:#666;font-size:13px;">No matches found.</div>`;
      openDropdown();
      return;
    }

    renderSuggestions(q);
  }

  // Debounced typing
  input.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(doSearch, 120);
  });

  // Keyboard navigation
  input.addEventListener("keydown", (e) => {
    if (!dropdown.classList.contains("show")) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      activeIndex = Math.min(activeIndex + 1, currentItems.length - 1);
      highlightActive();
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      activeIndex = Math.max(activeIndex - 1, 0);
      highlightActive();
    }

    if (e.key === "Escape") {
      closeDropdown();
    }

    if (e.key === "Enter") {
      const q = normalize(input.value);
      if (!q) return;

      // If user highlighted a suggestion, go to product
      if (activeIndex >= 0 && currentItems[activeIndex]) {
        window.location.href = `product.html?id=${currentItems[activeIndex].id}`;
      } else {
        // Otherwise go to results page
        window.location.href = `category.html?cat=all&q=${encodeURIComponent(q)}`;
      }
    }
  });

  // Clicking the search button should still go to results
  if (searchBtn) {
    searchBtn.addEventListener("click", () => {
      const q = normalize(input.value);
      if (!q) return;
      window.location.href = `category.html?cat=all&q=${encodeURIComponent(q)}`;
    });
  }

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (!searchContainer.contains(e.target)) closeDropdown();
  });

  // Close on blur (with a tiny delay for click selection)
  input.addEventListener("blur", () => {
    setTimeout(() => closeDropdown(), 140);
  });
})();

// ==================== WISHLIST (per logged-in user) ====================
function getCurrentUser(){
  try { return JSON.parse(localStorage.getItem("leez_user") || "null"); }
  catch { return null; }
}

function wishlistKey(){
  const u = getCurrentUser();
  return u?.email ? `leez_wishlist_${u.email}` : null;
}

function getWishlistIds(){
  const key = wishlistKey();
  if (!key) return [];
  try { return JSON.parse(localStorage.getItem(key) || "[]"); }
  catch { return []; }
}

function setWishlistIds(ids){
  const key = wishlistKey();
  if (!key) return;
  localStorage.setItem(key, JSON.stringify(ids));
}

function isWishlisted(productId){
  return getWishlistIds().includes(productId);
}

function toggleWishlist(productId){
  const u = getCurrentUser();
  if (!u){
    // not logged in -> go login
    window.location.href = "login.html";
    return;
  }

  const ids = getWishlistIds();
  const idx = ids.indexOf(productId);

  let added = false;
  if (idx >= 0){
    ids.splice(idx, 1);
  } else {
    ids.unshift(productId);
    added = true;
  }

  setWishlistIds(ids);
  return added;
}

// Inject heart buttons into any product card link (works for all sections)
function injectWishlistHearts(){
  const links = document.querySelectorAll('a[href*="product.html?id="]');
  links.forEach(a => {
    const match = a.getAttribute("href")?.match(/id=(\d+)/);
    if (!match) return;
    const id = parseInt(match[1]);

    const card = a.querySelector(".product-card") || a.querySelector(".sponsored-card");
    if (!card) return;

    // avoid duplicates
    if (card.querySelector(".wish-btn")) return;

    const btn = document.createElement("button");
    btn.className = "wish-btn";
    btn.type = "button";
    btn.setAttribute("data-wish-id", id);
    btn.innerHTML = `<i class="fa-regular fa-heart"></i>`;
    card.appendChild(btn);

    // initial state
    if (isWishlisted(id)){
      btn.classList.add("active");
      btn.innerHTML = `<i class="fa-solid fa-heart"></i>`;
    }
  });
}

// Handle heart clicks (prevent card link click)
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".wish-btn");
  if (!btn) return;

  e.preventDefault();
  e.stopPropagation();

  const id = parseInt(btn.getAttribute("data-wish-id"));
  const added = toggleWishlist(id);
  if (added === undefined) return;

  const active = isWishlisted(id);
  btn.classList.toggle("active", active);
  btn.innerHTML = active ? `<i class="fa-solid fa-heart"></i>` : `<i class="fa-regular fa-heart"></i>`;
});

// Run after page content is rendered
setTimeout(injectWishlistHearts, 0);

// ==================== WISHLIST PAGE RENDER ====================
(function renderWishlist(){
  const grid = document.getElementById("wishlistGrid");
  if (!grid) return; // not on wishlist.html

  const u = getCurrentUser();
  if (!u) window.location.href = "login.html";

  const countEl = document.getElementById("wlCount");
  const emptyEl = document.getElementById("wlEmpty");
  const searchEl = document.getElementById("wlSearch");
  const sortEl = document.getElementById("wlSort");
  const clearBtn = document.getElementById("wlClear");

  function nairaToNumber(s){
    return Number(String(s || "0").replace(/[₦,\s]/g, "")) || 0;
  }

  function getList(){
    const ids = getWishlistIds();
    let list = ids
      .map(id => products.find(p => p.id === id))
      .filter(Boolean);

    const q = (searchEl.value || "").trim().toLowerCase();
    if (q){
      list = list.filter(p => {
        const hay = [p.title, p.brand, p.category, p.description].join(" ").toLowerCase();
        return hay.includes(q);
      });
    }

    const s = sortEl.value;
    if (s === "nameAZ") list.sort((a,b) => (a.title||"").localeCompare(b.title||""));
    if (s === "priceLow") list.sort((a,b) => nairaToNumber(a.price) - nairaToNumber(b.price));
    if (s === "priceHigh") list.sort((a,b) => nairaToNumber(b.price) - nairaToNumber(a.price));

    return list;
  }

  function removeFromWishlist(id){
    const ids = getWishlistIds().filter(x => x !== id);
    setWishlistIds(ids);
  }

  function render(){
    const list = getList();
    countEl.textContent = `${list.length} items`;

    if (!list.length){
      grid.innerHTML = "";
      emptyEl.style.display = "block";
      return;
    }

    emptyEl.style.display = "none";

    grid.innerHTML = list.map(p => {
      const hasDiscount = p.discount && p.discount !== "";
      const hasOld = p.oldPrice && p.oldPrice !== "";

      return `
        <div class="product-card" style="position:relative;" data-wl-id="${p.id}">
          ${hasDiscount ? `<div class="discount-badge">${p.discount}</div>` : ""}
          <button class="wish-btn active" type="button" data-wish-id="${p.id}">
            <i class="fa-solid fa-heart"></i>
          </button>

          <a href="product.html?id=${p.id}" class="product-card-link">
            <img src="${p.img}" alt="${p.title}" class="product-img">
            <h3 class="product-title">${p.title}</h3>
            <div class="product-price">₦${p.price}</div>
            ${hasOld ? `<span class="product-old-price">₦${p.oldPrice}</span>` : `<div style="height:18px;"></div>`}
          </a>

          <div class="wl-card-actions">
            <button class="wl-mini" data-remove="${p.id}"><i class="fa-solid fa-xmark"></i> Remove</button>
            <button class="wl-mini primary" data-move="${p.id}"><i class="fa-solid fa-cart-plus"></i> Add to cart</button>
          </div>
        </div>
      `;
    }).join("");
  }

  grid.addEventListener("click", (e) => {
    const rid = e.target.closest("[data-remove]")?.getAttribute("data-remove");
    const mid = e.target.closest("[data-move]")?.getAttribute("data-move");

    if (rid){
      const id = parseInt(rid);
      // animate out
      const card = grid.querySelector(`[data-wl-id="${id}"]`);
      if (card){
        card.style.opacity = "0";
        card.style.transform = "translateY(8px)";
        setTimeout(() => {
          removeFromWishlist(id);
          render();
        }, 160);
      } else {
        removeFromWishlist(id);
        render();
      }
    }

    if (mid){
      const id = parseInt(mid);
      // if you have addToCart() in your cart system, use it
      if (typeof addToCart === "function") addToCart(id, 1);
      removeFromWishlist(id);
      render();
    }
  });

  clearBtn.addEventListener("click", () => {
    setWishlistIds([]);
    render();
  });

  searchEl.addEventListener("input", render);
  sortEl.addEventListener("change", render);

  render();
})();

// ==================== CHECKOUT PAGE (MOCK) ====================
(function renderCheckoutPage(){
  const root = document.getElementById("checkoutPage");
  if (!root) return;

  // cart helpers from your cart system
  if (typeof getCart !== "function") return;

  const VOUCHER_CODE = "LEEZ10";
  const DISCOUNT_RATE = 0.10;

  const u = (() => { try { return JSON.parse(localStorage.getItem("leez_user") || "null"); } catch { return null; } })();

  // Prefill fields
  const coName = document.getElementById("coName");
  const coEmail = document.getElementById("coEmail");
  const coPhone = document.getElementById("coPhone");

  if (u?.username) coName.value = u.username;
  if (u?.email) {
    coEmail.value = u.email;
    coEmail.readOnly = true;        // email should match account
    coEmail.style.opacity = "0.9";
  }

  function nairaToNumber(s){
    return Number(String(s || "0").replace(/[₦,\s]/g, "").replace(/,/g, "")) || 0;
  }
  function money(n){
    return (n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  // Payment method toggles
  const cardBox = document.getElementById("cardBox");
  function currentPayMethod(){
    return document.querySelector('input[name="pay"]:checked')?.value || "card";
  }
  function updatePayUI(){
    cardBox.style.display = (currentPayMethod() === "card") ? "block" : "none";
  }
  document.querySelectorAll('input[name="pay"]').forEach(r => r.addEventListener("change", updatePayUI));
  updatePayUI();

  // Render summary
  const itemsEl = document.getElementById("coItems");
  const sumSubtotal = document.getElementById("sumSubtotal");
  const sumDiscount = document.getElementById("sumDiscount");
  const sumDelivery = document.getElementById("sumDelivery");
  const sumTotal = document.getElementById("sumTotal");

  let appliedVoucher = null;

  function calcTotals(){
    const cart = getCart();
    let subtotal = 0;

    const rows = cart.map(ci => {
      const p = products.find(x => x.id === ci.id);
      const unit = p ? nairaToNumber(p.price) : 0;
      const line = unit * (ci.qty || 1);
      subtotal += line;
      return { ci, p, unit, line };
    });

    const delivery = 0; // mock free delivery
    const discount = appliedVoucher ? Math.round(subtotal * DISCOUNT_RATE) : 0;
    const total = Math.max(0, subtotal - discount) + delivery;

    return { rows, subtotal, discount, delivery, total };
  }

  function render(){
    const { rows, subtotal, discount, delivery, total } = calcTotals();

    if (!rows.length){
      itemsEl.innerHTML = `<div class="hint">Your cart is empty. <a href="index.html">Go shopping</a></div>`;
      sumSubtotal.textContent = "₦0";
      sumDiscount.textContent = "₦0";
      sumDelivery.textContent = "₦0";
      sumTotal.textContent = "₦0";
      return;
    }

    itemsEl.innerHTML = rows.map(({ci, p, unit, line}) => {
      const img = p?.img || "https://via.placeholder.com/200x200.png?text=Product";
      const title = p?.title || "Product";
      const meta = `${ci.qty} × ₦${money(unit)}`;
      return `
        <div class="co-item">
          <img class="co-thumb" src="${img}" alt="${title}">
          <div>
            <div class="co-name">${title}</div>
            <div class="co-meta">${meta}</div>
          </div>
          <div class="co-line">₦${money(line)}</div>
        </div>
      `;
    }).join("");

    sumSubtotal.textContent = `₦${money(subtotal)}`;
    sumDiscount.textContent = `- ₦${money(discount)}`;
    sumDelivery.textContent = `₦${money(delivery)}`;
    sumTotal.textContent = `₦${money(total)}`;
  }

  // Voucher apply
  const voucherInput = document.getElementById("voucherInput");
  const applyBtn = document.getElementById("applyVoucherBtn");
  const voucherMsg = document.getElementById("voucherMsg");

  applyBtn.addEventListener("click", () => {
    const code = (voucherInput.value || "").trim().toUpperCase();

    if (!code) {
      appliedVoucher = null;
      voucherMsg.innerHTML = `Voucher gives 10% off (code: <b>${VOUCHER_CODE}</b>).`;
      render();
      return;
    }

    if (code === VOUCHER_CODE) {
      appliedVoucher = code;
      voucherMsg.innerHTML = `<span style="color:#0f7a2a;font-weight:900;">Voucher applied: ${code} (10% OFF)</span>`;
      render();
    } else {
      appliedVoucher = null;
      voucherMsg.innerHTML = `<span style="color:#b00020;font-weight:900;">Invalid voucher code.</span>`;
      render();
    }
  });

  // Place order (mock)
  const placeBtn = document.getElementById("placeOrderBtn");
  placeBtn.addEventListener("click", () => {
    const name = document.getElementById("coName").value.trim();
    const email = document.getElementById("coEmail").value.trim();
    const phone = document.getElementById("coPhone").value.trim();
    const state = document.getElementById("coState").value.trim();
    const address = document.getElementById("coAddress").value.trim();
    const city = document.getElementById("coCity").value.trim();
    const note = document.getElementById("coNote").value.trim();
    const terms = document.getElementById("termsCheck").checked;

    if (!name || !email || !phone || !state || !address || !city) {
      alert("Please fill all delivery details.");
      return;
    }
    if (!terms) {
      alert("Please confirm your delivery details.");
      return;
    }

    // if card method, lightly validate mock card fields
    const method = currentPayMethod();
    if (method === "card") {
      const cn = document.getElementById("cardName").value.trim();
      const num = document.getElementById("cardNumber").value.trim();
      const exp = document.getElementById("cardExpiry").value.trim();
      const cvv = document.getElementById("cardCvv").value.trim();
      if (!cn || !num || !exp || !cvv) {
        alert("Please fill card details.");
        return;
      }
    }

    const { rows, subtotal, discount, delivery, total } = calcTotals();

    const order = {
      id: "LZ-" + Date.now(),
      createdAt: new Date().toISOString(),
      customer: { name, email, phone },
      delivery: { state, city, address, note },
      paymentMethod: method,
      voucher: appliedVoucher,
      totals: { subtotal, discount, delivery, total },
      items: rows.map(r => ({
        id: r.ci.id,
        qty: r.ci.qty,
        title: r.p?.title || "Product",
        price: r.p?.price || "0",
        img: r.p?.img || ""
      })),
      status: method === "pod" ? "Pending Payment (Pay on Delivery)" : "Paid"
    };

    // Save orders per user email
    const ordersKey = `leez_orders_${email}`;
    const existing = JSON.parse(localStorage.getItem(ordersKey) || "[]");
    existing.unshift(order);
    localStorage.setItem(ordersKey, JSON.stringify(existing));

    // Clear cart
    if (typeof clearCart === "function") clearCart();

    // OPTIONAL: store last order id for quick access
    sessionStorage.setItem("leez_last_order_id", order.id);

    // redirect to success page (professional flow)
    window.location.href = `order-success.html?id=${encodeURIComponent(order.id)}`;

    

  });

  render();
})();

// ==================== ORDERS (mock) ====================
function getLoggedInEmail(){
  try { return JSON.parse(localStorage.getItem("leez_user") || "null")?.email || null; }
  catch { return null; }
}

function ordersKey(email){
  return `leez_orders_${email}`;
}

function getOrders(email){
  try { return JSON.parse(localStorage.getItem(ordersKey(email)) || "[]"); }
  catch { return []; }
}

function setOrders(email, orders){
  localStorage.setItem(ordersKey(email), JSON.stringify(orders));
}

// Render orders.html
(function renderOrdersPage(){
  const listEl = document.getElementById("ordersList");
  if (!listEl) return;

  const email = getLoggedInEmail();
  if (!email) window.location.href = "login.html";

  const countEl = document.getElementById("ordersCount");
  const emptyEl = document.getElementById("ordersEmpty");
  const searchEl = document.getElementById("ordersSearch");
  const filterEl = document.getElementById("ordersFilter");
  const clearBtn = document.getElementById("ordersClear");

  function money(n){
    return (n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function filtered(){
    let orders = getOrders(email);

    const q = (searchEl.value || "").trim().toLowerCase();
    if (q) orders = orders.filter(o => String(o.id).toLowerCase().includes(q));

    const f = filterEl.value;
    if (f === "paid") orders = orders.filter(o => String(o.status).toLowerCase().includes("paid"));
    if (f === "pending") orders = orders.filter(o => !String(o.status).toLowerCase().includes("paid"));

    return orders;
  }

  function render(){
    const orders = filtered();
    countEl.textContent = `${orders.length} orders`;

    if (!orders.length){
      listEl.innerHTML = "";
      emptyEl.style.display = "block";
      return;
    }
    emptyEl.style.display = "none";

    listEl.innerHTML = orders.map(o => {
      const isPaid = String(o.status || "").toLowerCase().includes("paid");
      const badge = isPaid ? `<span class="badge paid"><i class="fa-solid fa-circle-check"></i> Paid</span>`
                           : `<span class="badge pending"><i class="fa-solid fa-clock"></i> Pending</span>`;

      const itemsHtml = (o.items || []).map(it => `
        <div class="order-item">
          <img class="order-thumb" src="${it.img || "https://via.placeholder.com/200x200.png?text=Item"}" alt="">
          <div>
            <div style="font-weight:900;color:#222;font-size:13px;line-height:1.2;max-height:32px;overflow:hidden;">${it.title || "Item"}</div>
            <div style="font-size:12px;color:#666;margin-top:2px;">Qty: ${it.qty} • ₦${it.price}</div>
          </div>
          <div style="font-weight:900;color:#111;">#${it.id}</div>
        </div>
      `).join("");

      return `
        <div class="order-card" data-order="${o.id}">
          <div class="order-top">
            <div>
              <div class="order-id">${o.id}</div>
              <div class="order-meta">${new Date(o.createdAt).toLocaleString()} • ${badge}</div>
            </div>
            <div class="order-total">₦${money(o.totals?.total || 0)}</div>
          </div>

          <div class="order-actions">
            <button data-toggle="${o.id}"><i class="fa-solid fa-chevron-down"></i> Details</button>
            <button class="primary" data-reorder="${o.id}"><i class="fa-solid fa-cart-plus"></i> Reorder</button>
            <button data-copy="${o.id}"><i class="fa-regular fa-copy"></i> Copy ID</button>
          </div>

          <div class="order-details" id="details-${o.id}">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              <div>
                <div style="font-weight:900;margin-bottom:6px;">Delivery</div>
                <div style="font-size:13px;color:#444;line-height:1.45;">
                  <b>${o.customer?.name || "-"}</b><br/>
                  ${o.delivery?.address || "-"}, ${o.delivery?.city || "-"}, ${o.delivery?.state || "-"}<br/>
                  Phone: ${o.customer?.phone || "-"}
                </div>
              </div>
              <div>
                <div style="font-weight:900;margin-bottom:6px;">Totals</div>
                <div style="font-size:13px;color:#444;line-height:1.55;">
                  Subtotal: ₦${money(o.totals?.subtotal || 0)}<br/>
                  Discount: ₦${money(o.totals?.discount || 0)}<br/>
                  Delivery: ₦${money(o.totals?.delivery || 0)}<br/>
                  <b>Total: ₦${money(o.totals?.total || 0)}</b>
                </div>
              </div>
            </div>

            <div class="order-items">${itemsHtml}</div>
          </div>
        </div>
      `;
    }).join("");
  }

  listEl.addEventListener("click", (e) => {
    const t = e.target.closest("[data-toggle]")?.getAttribute("data-toggle");
    const r = e.target.closest("[data-reorder]")?.getAttribute("data-reorder");
    const c = e.target.closest("[data-copy]")?.getAttribute("data-copy");

    if (t){
      const box = document.getElementById(`details-${t}`);
      if (box) box.classList.toggle("show");
    }

    if (c){
      navigator.clipboard?.writeText(c);
      if (typeof showToast === "function") showToast({ title:"Copied", message:`Order ID copied: ${c}` });
    }

    if (r){
      const order = getOrders(email).find(x => x.id === r);
      if (!order) return;

      // Add all items to cart (uses your existing cart system)
      if (typeof addToCart === "function"){
        order.items.forEach(it => addToCart(it.id, it.qty));
      }
      if (typeof showToast === "function") showToast({ title:"Reorder", message:"Items added to cart", actions:[{label:"View cart", primary:true, onClick:()=>location.href="cart.html"}] });
    }
  });

  clearBtn.addEventListener("click", () => {
    setOrders(email, []);
    render();
  });

  searchEl.addEventListener("input", render);
  filterEl.addEventListener("change", render);

  render();
})();

// ==================== ORDER SUCCESS PAGE RENDER ====================
(function renderOrderSuccess(){
  const orderIdEl = document.getElementById("successOrderId");
  if (!orderIdEl) return; // not on order-success.html

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || sessionStorage.getItem("leez_last_order_id");

  if (!id){
    orderIdEl.textContent = "Not found";
    return;
  }

  const u = (() => { try { return JSON.parse(localStorage.getItem("leez_user") || "null"); } catch { return null; } })();
  const email = u?.email;

  orderIdEl.textContent = id;

  if (!email){
    document.getElementById("successStatus").textContent = "Login required";
    document.getElementById("successTotal").textContent = "-";
    return;
  }

  const ordersKey = `leez_orders_${email}`;
  const orders = JSON.parse(localStorage.getItem(ordersKey) || "[]");
  const order = orders.find(o => o.id === id);

  if (!order){
    document.getElementById("successStatus").textContent = "Order not found";
    document.getElementById("successTotal").textContent = "-";
    return;
  }

  document.getElementById("successStatus").textContent = order.status || "-";
  document.getElementById("successTotal").textContent = `₦${(order.totals?.total || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

  const itemsEl = document.getElementById("successItems");
  const items = (order.items || []).slice(0, 4);

  itemsEl.innerHTML = items.map(it => `
    <div class="co-item">
      <img class="co-thumb" src="${it.img || "https://via.placeholder.com/200x200.png?text=Item"}" alt="">
      <div>
        <div class="co-name">${it.title || "Item"}</div>
        <div class="co-meta">Qty: ${it.qty} • ₦${it.price}</div>
      </div>
      <div class="co-line">#${it.id}</div>
    </div>
  `).join("");
})();

// Mobile categories dropdown toggle
(function mobileCategoriesToggle(){
  const navBar = document.querySelector(".nav-bar");
  const btn = document.querySelector(".all-categories");
  if (!navBar || !btn) return;

  btn.addEventListener("click", () => {
    navBar.classList.toggle("open");
  });

  // close after selecting a category
  document.querySelectorAll(".nav-links li").forEach(li => {
    li.addEventListener("click", () => navBar.classList.remove("open"));
  });
})();

// ==================== ACCOUNT DROPDOWN (WORKS EVERYWHERE) ====================
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".account-btn");
  const wrapper = e.target.closest(".account-wrapper");

  // Click on the account button -> toggle
  if (btn) {
    e.preventDefault();
    e.stopPropagation();
    const w = btn.closest(".account-wrapper");
    if (!w) return;
    w.classList.toggle("open");
    return;
  }

  // Click inside dropdown -> do nothing (keeps it open)
  if (e.target.closest(".account-dropdown")) {
    return;
  }

  // Click anywhere else -> close it
  document.querySelectorAll(".account-wrapper.open").forEach(w => w.classList.remove("open"));
});

// ==================== INBOX SYSTEM (per logged-in user) ====================
(function inboxSystem(){
  const page = document.getElementById("inboxPage");
  if (!page) return; // run only on inbox.html

  const user = (() => { try { return JSON.parse(localStorage.getItem("leez_user") || "null"); } catch { return null; } })();
  if (!user?.email) { window.location.href = "login.html"; return; }

  const KEY = `leez_inbox_${user.email}`;

  function getInbox(){
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
    catch { return []; }
  }
  function setInbox(list){
    localStorage.setItem(KEY, JSON.stringify(list));
  }

  function seedIfEmpty(){
    const list = getInbox();
    if (list.length) return;

    const demo = [
      {
        id: "MSG-" + Date.now(),
        type: "system",
        title: "Welcome to Leez!",
        body: "Thanks for creating an account. Your inbox will show order updates, support messages and promos.",
        createdAt: new Date().toISOString(),
        read: false
      },
      {
        id: "MSG-" + (Date.now()+1),
        type: "promotions",
        title: "Voucher available: LEEZ10",
        body: "Use voucher code LEEZ10 on checkout to get 10% OFF your subtotal. Limited time.",
        createdAt: new Date().toISOString(),
        read: false,
        action: { label: "Go to checkout", href: "checkout.html" }
      },
      {
        id: "MSG-" + (Date.now()+2),
        type: "support",
        title: "Need help?",
        body: "If you have questions about delivery or payment, contact support. ",
        createdAt: new Date().toISOString(),
        read: true
      }
    ];

    // If user already has orders, add a realistic order message
    const ordersKey = `leez_orders_${user.email}`;
    const orders = JSON.parse(localStorage.getItem(ordersKey) || "[]");
    if (orders[0]) {
      demo.unshift({
        id: "MSG-" + (Date.now()+3),
        type: "orders",
        title: `Order received: ${orders[0].id}`,
        body: "Your order has been received and is being processed. You can view details in Orders.",
        createdAt: new Date().toISOString(),
        read: true,
        action: { label: "View Orders", href: "orders.html" }
      });
    }

    setInbox(demo);
  }

  seedIfEmpty();

  const listEl = document.getElementById("inboxList");
  const emptyEl = document.getElementById("inboxEmpty");
  const subEl = document.getElementById("inboxSub");
  const searchEl = document.getElementById("inboxSearch");
  const markAllBtn = document.getElementById("markAllReadBtn");
  const clearBtn = document.getElementById("clearInboxBtn");
  const tabsEl = document.getElementById("inboxTabs");

  const detailTitle = document.getElementById("detailTitle");
  const detailMeta = document.getElementById("detailMeta");
  const detailBody = document.getElementById("detailBody");
  const detailBadge = document.getElementById("detailBadge");
  const detailButtons = document.getElementById("detailButtons");
  const backBtn = document.getElementById("detailBackBtn");

  let activeType = "all";
  let unreadOnly = false;
  let activeId = null;

  function typeIcon(type){
    if (type === "orders") return `<i class="fa-solid fa-box-open"></i>`;
    if (type === "promotions") return `<i class="fa-solid fa-tag"></i>`;
    if (type === "support") return `<i class="fa-regular fa-life-ring"></i>`;
    return `<i class="fa-solid fa-circle-info"></i>`;
  }

  function typeLabel(type){
    if (type === "orders") return "Orders";
    if (type === "promotions") return "Promotions";
    if (type === "support") return "Support";
    return "System";
  }

  function formatTime(iso){
    const d = new Date(iso);
    return d.toLocaleDateString() + " " + d.toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"});
  }

  function filtered(){
    let list = getInbox();

    if (activeType !== "all") list = list.filter(m => m.type === activeType);
    if (unreadOnly) list = list.filter(m => !m.read);

    const q = (searchEl.value || "").trim().toLowerCase();
    if (q){
      list = list.filter(m => (m.title + " " + m.body).toLowerCase().includes(q));
    }

    // newest first
    list.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
    return list;
  }

  function updateUnreadCount(){
    const unread = getInbox().filter(m => !m.read).length;
    subEl.textContent = `${unread} unread`;
  }

  function setActiveMessage(id){
    const all = getInbox();
    const msg = all.find(m => m.id === id);
    if (!msg) return;

    activeId = id;

    // mark read
    if (!msg.read){
      msg.read = true;
      setInbox(all);
      updateUnreadCount();
    }

    // render details
    detailTitle.textContent = msg.title;
    detailMeta.textContent = `${typeLabel(msg.type)} • ${formatTime(msg.createdAt)}`;
    detailBody.textContent = msg.body;
    detailBadge.textContent = msg.read ? "Read" : "Unread";

    // action button
    if (msg.action?.href){
      detailButtons.style.display = "flex";
      detailButtons.innerHTML = `
        <button class="btn primary" type="button" id="detailGoBtn">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> ${msg.action.label || "Open"}
        </button>
        <button class="btn" type="button" id="detailDeleteBtn">
          <i class="fa-solid fa-trash"></i> Delete
        </button>
      `;
      document.getElementById("detailGoBtn").onclick = () => window.location.href = msg.action.href;
      document.getElementById("detailDeleteBtn").onclick = () => deleteMessage(msg.id);
    } else {
      detailButtons.style.display = "flex";
      detailButtons.innerHTML = `
        <button class="btn" type="button" id="detailDeleteBtn">
          <i class="fa-solid fa-trash"></i> Delete
        </button>
      `;
      document.getElementById("detailDeleteBtn").onclick = () => deleteMessage(msg.id);
    }

    // mobile: open detail view
    document.body.classList.add("inbox-open");
    renderList();
  }

  function deleteMessage(id){
    const all = getInbox().filter(m => m.id !== id);
    setInbox(all);
    activeId = null;
    detailTitle.textContent = "Select a message";
    detailMeta.textContent = "—";
    detailBody.textContent = "Open a message to view details.";
    detailButtons.style.display = "none";
    updateUnreadCount();
    renderList();
  }

  function renderList(){
    updateUnreadCount();
    const list = filtered();

    if (!list.length){
      listEl.innerHTML = "";
      emptyEl.style.display = "block";
      return;
    }
    emptyEl.style.display = "none";

    listEl.innerHTML = list.map(m => `
      <div class="msg-row ${m.read ? "" : "unread"} ${m.id === activeId ? "active" : ""}" data-id="${m.id}">
        <div class="msg-ico">${typeIcon(m.type)}</div>
        <div>
          <div class="msg-title">
            ${m.title}
            ${m.read ? "" : `<span class="unread-dot"></span>`}
          </div>
          <div class="msg-preview">${m.body}</div>
        </div>
        <div class="msg-time">${new Date(m.createdAt).toLocaleDateString()}</div>
      </div>
    `).join("");
  }

  listEl.addEventListener("click", (e) => {
    const row = e.target.closest(".msg-row");
    if (!row) return;
    setActiveMessage(row.getAttribute("data-id"));
  });

  backBtn.addEventListener("click", () => {
    document.body.classList.remove("inbox-open");
  });

  searchEl.addEventListener("input", renderList);

  markAllBtn.addEventListener("click", () => {
    const all = getInbox().map(m => ({...m, read:true}));
    setInbox(all);
    updateUnreadCount();
    renderList();
    if (typeof showToast === "function") showToast({ title:"Inbox", message:"All messages marked as read" });
  });

  clearBtn.addEventListener("click", () => {
    setInbox([]);
    updateUnreadCount();
    renderList();
    if (typeof showToast === "function") showToast({ title:"Inbox", message:"Inbox cleared" });
  });

  tabsEl.addEventListener("click", (e) => {
    const tab = e.target.closest(".tab");
    if (!tab) return;

    if (tab.hasAttribute("data-unread")){
      unreadOnly = !unreadOnly;
      tab.classList.toggle("active", unreadOnly);
      renderList();
      return;
    }

    tabsEl.querySelectorAll(".tab").forEach(t => {
      if (!t.hasAttribute("data-unread")) t.classList.remove("active");
    });
    tab.classList.add("active");
    activeType = tab.getAttribute("data-type") || "all";
    renderList();
  });

  renderList();
})();

// ==================== VOUCHER SYSTEM ====================
function getCurrentUserEmail(){
  try { return JSON.parse(localStorage.getItem("leez_user") || "null")?.email || null; }
  catch { return null; }
}

function getUserOrders(email){
  try { return JSON.parse(localStorage.getItem(`leez_orders_${email}`) || "[]"); }
  catch { return []; }
}

// Voucher catalog (you can add more later)
const VOUCHERS = [
  {
    code: "LEEZ10",
    discountText: "10% OFF",
    rate: 0.10,
    minSpend: 0,
    desc: "Save 10% off your subtotal on checkout.",
    type: "percentage"
  }
];

// Voucher page render
(function renderVoucherPage(){
  const grid = document.getElementById("voucherGrid");
  if (!grid) return; // not voucher.html

  const email = getCurrentUserEmail();
  if (!email) { window.location.href = "login.html"; return; }

  const sub = document.getElementById("voucherSub");
  const empty = document.getElementById("voucherEmpty");
  const tabs = document.getElementById("voucherTabs");

  let activeTab = "available";

  function usedCodes(){
    const orders = getUserOrders(email);
    return new Set(orders.map(o => o.voucher).filter(Boolean));
  }

  function render(){
    const used = usedCodes();

    sub.textContent = `${VOUCHERS.length} total vouchers • ${used.size} used`;

    let list = VOUCHERS.slice();
    if (activeTab === "used") list = list.filter(v => used.has(v.code));
    if (activeTab === "available") list = list.filter(v => !used.has(v.code));

    if (!list.length){
      grid.innerHTML = "";
      empty.style.display = "block";
      return;
    }
    empty.style.display = "none";

    grid.innerHTML = list.map(v => `
      <div class="voucher-card">
        <div class="voucher-badge">${v.discountText}</div>

        <div class="voucher-code">${v.code}</div>
        <div class="voucher-desc">${v.desc}</div>

        <div class="voucher-meta">
          <div><span>Minimum Spend</span><b>₦${(v.minSpend || 0).toLocaleString()}</b></div>
          <div><span>Status</span><b>${activeTab === "used" ? "Used" : "Available"}</b></div>
        </div>

        <div class="voucher-actions">
          <button data-copy="${v.code}"><i class="fa-regular fa-copy"></i> Copy</button>
          <button class="primary" data-apply="${v.code}"><i class="fa-solid fa-bolt"></i> Use now</button>
        </div>
      </div>
    `).join("");
  }

  grid.addEventListener("click", async (e) => {
    const codeCopy = e.target.closest("[data-copy]")?.getAttribute("data-copy");
    const codeApply = e.target.closest("[data-apply]")?.getAttribute("data-apply");

    if (codeCopy){
      try{
        await navigator.clipboard.writeText(codeCopy);
        if (typeof showToast === "function") showToast({ title:"Copied", message:`Voucher copied: ${codeCopy}` });
      }catch{
        alert("Copy failed");
      }
    }

    if (codeApply){
      // go to checkout and auto-fill voucher
      window.location.href = `checkout.html?v=${encodeURIComponent(codeApply)}`;
    }
  });

  tabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab");
    if (!btn) return;

    tabs.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeTab = btn.getAttribute("data-tab");
    render();
  });

  render();
})();

// ==================== CHECKOUT: AUTO-APPLY VOUCHER FROM URL (?v=CODE) ====================
(function autoApplyVoucherOnCheckout(){
  const voucherInput = document.getElementById("voucherInput");
  const applyBtn = document.getElementById("applyVoucherBtn");
  if (!voucherInput || !applyBtn) return; // not checkout

  const params = new URLSearchParams(window.location.search);
  const v = (params.get("v") || "").trim();
  if (!v) return;

  voucherInput.value = v;
  applyBtn.click(); // auto apply
})();