import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import { getDatabase, ref, onValue, set } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-database.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDF7d1vp-QORmFwTgFQzaYMQaSOQJB_GdE",
  authDomain: "bokangloate.firebaseapp.com",
  databaseURL: "https://bokangloate-default-rtdb.firebaseio.com",
  projectId: "bokangloate",
  storageBucket: "bokangloate.firebasestorage.app",
  messagingSenderId: "518942919220",
  appId: "1:518942919220:web:23fd8b250d54dcaa81d861",
  measurementId: "G-6WQCVHGBFX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const dbRef = ref(db, 'bokangloate');   

// Your full list of gifts (used as fallback)
const defaultGifts = [
    {
        name: "Los Angeles Lakers Icon Edition",
        price: "R2,099.95",
        description: "Every team has its true colours, an unmistakable identity that sets it apart from the rest of the league. Honouring a rich hoops heritage, this Los Angeles Lakers jersey is inspired by what the pros wear on the hardwood, from squad details to lightweight, sweat-wicking mesh. It helps keep you dry and cool on or off the court while you rep your favourite player and the game you love.",
        imageUrl: "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/a9de5c36-c3f9-498c-a1e8-48be750478b0/LAL+MNK+DF+SWGMN+JSY+ICN+22.png",
        buyUrl: "https://www.nike.com/za/t/los-angeles-lakers-icon-edition-dri-fit-nba-swingman-jersey-h7dqgF/DN2009-741", 
        reservedBy: null 
    },
    {
        name: "Hydraulics Ladies Slides Black/White",
        price: "R1,790.00",
        description: "Slides from Hydraulics,Black,Branding in white across vamp,True to size",
        imageUrl: "https://www.hydraulicsstores.co.za/wp-content/uploads/2025/09/DSC01161-1229x1536.jpg",
        buyUrl: "https://www.hydraulicsstores.co.za/product/hydraulics-ladies-slides-black-white-r2010001sl-0008/", 
        reservedBy: null 
    },
    {
        name: "Nike Women's Shox TL Black Sneaker",
        price: "R3,299.95",
        description: "SHOCK AND AWE.The Nike Shox TL takes mechanical cushioning to the next level. A recrafted version of the 2003 icon, it features breathable mesh in the upper and full-length Nike Shox technology for optimal impact absorption and a bold look on the streets. Supplier style (AR3566-002)",
        imageUrl: "https://thefoschini.vtexassets.com/arquivos/ids/217679562-1200-1600?v=638903729832100000&width=1200&height=1600&aspect=true",
        buyUrl: "https://bash.com/nike-women-s-shox-tl-black-sneaker-060601aert8/p?idsku=1191395&utm_source=google&utm_medium=cpc&utm_campaign=SHOP_NB_Sport_All_Bucket_Mobile&gad_source=1&gad_campaignid=21850647547&gbraid=0AAAAADGg3Y_FteE12EcZ6xNWX6fsVgbAn&gclid=CjwKCAjw14zPBhAuEiwAP3-Eb7YDQ5IJML_uqOVXehB1jZFEfI7esWtfggn0_0Q_UgG9h6mqzP_ZhxoCc5MQAvD_BwE",
        reservedBy: null
    },
    {
        name: "Bafana Bafana Tops Knitwear Short Sleeve Yarn Dye Em Ivory",
        price: "R1,999.99",
        description: "A modern heritage piece celebrating South African football culture.The Bafana Bafana Knitwear Short Sleeve Polo is crafted in premium cotton knit with a refined ivory base, finished with classic yarn-dyed horizontal stripes in jet black, honey gold and signature Rain Forest green. Designed with a shallow V-neck polo opening and contrast rib trims, this style blends retro sportswear influence with elevated knit construction.Finished with an embroidered Bafana Bafana crest featuring gold lurex detailing, this piece is built for warm-weather wear while still delivering structure, presence and timeless supporter style.",
        imageUrl: "https://oldschool.co.za/cdn/shop/files/bafana-bafana-yd-stripe-ss-knitwear-polo-ivory-2708798.jpg?v=1766448249&width=800",
        buyUrl: "https://oldschool.co.za/products/bafana-bafana-tops-knitwear-short-sleeve-yarn-dye-em-ivory?variant=47446581674240&tw_source=google&tw_adid=&tw_campaign=23447226204&tw_kwdid=&gad_source=1&gad_campaignid=23447230491&gbraid=0AAAAABPXEO8mES0cdUsIrvd597r0yDXIj&gclid=CjwKCAjw14zPBhAuEiwAP3-Eb1JVlc-aL6UEJHwWeWKySfHgPb4IWkNKs8l0MSbO_eSCPdZofPZRkBoCrG4QAvD_BwE",
        reservedBy: null
    },
    {
        name: "Nike Sportswear Club,Men's Poly-Knit Tracksuit",
        price: "R1,899.95",
        description: "Clean meets classic in this comfortable tracksuit. It's crafted from lightweight poly-knit fabric and a standard fit is designed to feel relaxed through the body, seat and thighs.",
        imageUrl: "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto/b679c9c2-8d83-4daa-9c93-61d9210099a1/M+NK+CLUB+PK+TRK+SUIT.png",
        buyUrl: "https://www.nike.com/za/t/sportswear-club-poly-knit-tracksuit-jQ6X85/HV1444-010",
        reservedBy: null
    },
    {
        name: "DEAD. o'clock",
        price: "R800.00",
        description: "DEAD. is proud to present it’s outstanding limited timepiece in matte black. This timepiece is great value for money and is made with our usual outstanding quality and attention to detail.",
        imageUrl: "https://www.dead93.co.za/cdn/shop/files/b.jpg?v=1771477566&width=1200",
        buyUrl: "https://www.dead93.co.za/products/dead-oclock-matte-black?variant=45095632699587", 
        reservedBy: null 
    },
    {
        name: "Nike Air Max Plus 3",
        price: "R3,699.95",
        description: "This Air Max Plus 3 honours its heritage with subtle nods to its predecessors. The foam cushioning and Max Air units put tried-and-tested bounce and comfort in your step. Futuristic design lines and sleek details bring these kicks into the present day with eye-catching style.",
        imageUrl: "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/8eb1d545-0fa1-4919-81d9-349881c6e6bd/NIKE+AIR+MAX+PLUS+III.png",
        buyUrl: "https://www.nike.com/za/t/air-max-plus-3-shoes-jxbvkF/IF6319-001?cp=31184631024_search_&Macro=--g-10714444205-105214594749--m-EN-gscore-453264547096-pla-389565339023-1028682-00198480695011&dplnk=member&gclsrc=aw.ds&ds_rl=1252249&gad_source=1&gad_campaignid=10714444205&gbraid=0AAAAADq9vlNaXebki8V9A4hwusjDIT95e&gclid=CjwKCAjw4ufOBhBkEiwAfuC7-fuLqj2JLZB_X79r415DJfEkzoYanQG2HpwWk4n6rDTkT31zxEjR_xoCijwQAvD_BwE", 
        reservedBy: null 
    }
];

let gifts = [];

// ----------------------------------------------------
// LISTEN FOR REAL-TIME DATABASE UPDATES
// ----------------------------------------------------
onValue(dbRef, (snapshot) => {
    const data = snapshot.val();
    
    if (data && Array.isArray(data)) {
        gifts = data;
    } else {
        // Database is empty → use defaults and save them
        gifts = defaultGifts;
        set(dbRef, gifts).catch(err => console.error("Error saving default gifts:", err));
    }
    
    renderGifts();
}, (error) => {
    console.error("Firebase read error:", error);
    // Fallback to defaults if Firebase fails
    gifts = defaultGifts;
    renderGifts();
});

// ----------------------------------------------------
// RENDERING LOGIC
// ----------------------------------------------------
function renderGifts() {
    const container = document.getElementById('gift-container');
    if (!container) return;
    
    container.innerHTML = ''; 

    gifts.forEach((gift, index) => {
        const card = document.createElement('div');
        card.classList.add('gift-card');

        if (gift.reservedBy) {
            card.classList.add('reserved');
            card.innerHTML = `
                <img src="${gift.imageUrl}" alt="${gift.name}" class="gift-image">
                <h2 class="gift-title">${gift.name}</h2>
                <div class="reserved-badge">🎉 Reserved by ${gift.reservedBy}</div>
                
                <button class="remove-btn" onclick="removeReservation(${index}, event)">Cancel Reservation</button>
                
                <button class="buy-btn" onclick="window.open('${gift.buyUrl}', '_blank'); event.stopPropagation();">Go to Store</button>
            `;
        } else {
            card.innerHTML = `
                <img src="${gift.imageUrl}" alt="${gift.name}" class="gift-image">
                <h2 class="gift-title">${gift.name}</h2>
                <p class="gift-desc">${gift.description}</p>
                <div class="gift-price">${gift.price}</div>
                
                <div class="reservation-form">
                    <input type="text" id="name-${index}" placeholder="First Name" onclick="event.stopPropagation()">
                    <input type="text" id="surname-${index}" placeholder="Surname" onclick="event.stopPropagation()">
                    <button class="reserve-btn" onclick="reserveItem(${index}, event)">Mark as Reserved</button>
                </div>
                
                <button class="buy-btn" onclick="window.open('${gift.buyUrl}', '_blank'); event.stopPropagation();">Go to Store</button>
            `;
        }

        // Click anywhere on card (except form/buttons) opens the store link
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.reservation-form') && !e.target.closest('button')) {
                window.open(gift.buyUrl, '_blank');
            }
        });

        container.appendChild(card);
    });
}

// ----------------------------------------------------
// RESERVATION BUTTON LOGIC
// ----------------------------------------------------
window.reserveItem = function(index, event) {
    event.stopPropagation(); 

    const nameInput = document.getElementById(`name-${index}`).value.trim();
    const surnameInput = document.getElementById(`surname-${index}`).value.trim();

    if (nameInput && surnameInput) {
        gifts[index].reservedBy = `${nameInput} ${surnameInput}`;
        set(dbRef, gifts).catch(err => console.error("Error reserving item:", err));
    } else {
        alert("Please enter both your name and surname to reserve this gift!");
    }
};

window.removeReservation = function(index, event) {
    event.stopPropagation(); 
    
    gifts[index].reservedBy = null;
    set(dbRef, gifts).catch(err => console.error("Error removing reservation:", err));
};