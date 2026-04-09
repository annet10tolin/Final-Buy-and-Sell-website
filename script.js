// Product Data - Comprehensive Kristu Jayanti Marketplace
const PRODUCTS = [
    // CYCLES (8 products)
    {
        id: 1,
        title: "Apex Trail 29 Mountain Bike",
        price: 12500,
        category: "cycles",
        image: "Project/Cycles/26t-white-downtown-hybrid-cycle-9953852.jpg",
        seller: "Aryan Sharma",
        condition: "Excellent",
        description: "Nearly new mountain bike, perfect for campus commutes and weekend trails. Recently serviced with new brake pads.",
        whatsapp: "919876543210",
        location: "Block B, Hostel 4"
    },
    {
        id: 2,
        title: "Hybrid City Cycle - Red",
        price: 8500,
        category: "cycles",
        image: "Project/Cycles/red-cycle-for-men_600x.webp",
        seller: "Priya Kumar",
        condition: "Good",
        description: "Lightweight hybrid cycle for daily commuting. Smooth gear system with disc brakes. Perfect for campus rides.",
        whatsapp: "919234567890",
        location: "Block C, Room 305"
    },
    {
        id: 3,
        title: "Budget Commute Cycle",
        price: 4500,
        category: "cycles",
        image: "Project/Cycles/download.jpg",
        seller: "Rohan Patel",
        condition: "Fair",
        description: "Single speed reliable cycle for daily use. Some wear and tear but fully functional. Great for budget-conscious riders.",
        whatsapp: "919345678901",
        location: "Hostel 2, Block A"
    },
    {
        id: 4,
        title: "Premium Road Bike - Black",
        price: 18000,
        category: "cycles",
        image: "Project/Cycles/61VlCupA3+L._AC_UF894,1000_QL80_.jpg",
        seller: "Vikram Singh",
        condition: "Mint",
        description: "High-speed road bike with lightweight aluminum frame. Shimano gears, never used for heavy riding.",
        whatsapp: "919456789012",
        location: "Tech Block, Room 101"
    },
    {
        id: 5,
        title: "Ladies Mountain Cycle",
        price: 9500,
        category: "cycles",
        image: "Project/Cycles/download-1.jpg",
        seller: "Neha Gupta",
        condition: "Excellent",
        description: "Purpose-built ladies mountain bike with comfortable seat and easy-to-use controls. Rarely ridden.",
        whatsapp: "919567890123",
        location: "Girl's Hostel, Block 1"
    },
    {
        id: 6,
        title: "BMX Stunt Cycle",
        price: 6000,
        category: "cycles",
        image: "Project/Cycles/download-2.jpg",
        seller: "Ankur Verma",
        condition: "Good",
        description: "Perfect for tricks and stunts. Strong frame, responsive control. Some cosmetic scratches but mechanically sound.",
        whatsapp: "919678901234",
        location: "Sports Complex"
    },
    {
        id: 7,
        title: "Folding Portable Cycle",
        price: 5500,
        category: "cycles",
        image: "Project/Cycles/download-3.jpg",
        seller: "Sneha Roy",
        condition: "Like New",
        description: "Compact folding cycle - great for storage in hostels. Lightweight and easy to carry.",
        whatsapp: "919789012345",
        location: "Block D, Room 210"
    },
    {
        id: 8,
        title: "Electric Cycle Conversion Kit",
        price: 15000,
        category: "cycles",
        image: "Project/Cycles/download-4.jpg",
        seller: "Harsh Agarwal",
        condition: "New",
        description: "Retrofit your existing cycle with electric motor. Motor controller, battery, and installation guide included.",
        whatsapp: "919890123456",
        location: "Engineering Block"
    },

    // TECH & GADGETS (9 products)
    {
        id: 9,
        title: "iPhone 13 - 128GB (Blue)",
        price: 42000,
        category: "tech",
        image: "Project/Tech & Gadgets/download.jpg",
        seller: "Reema Sen",
        condition: "Good",
        description: "Well maintained iPhone 13. Screen is flawless, minor scratches on corners. Includes original box and cable.",
        whatsapp: "918765432109",
        location: "Campus Main Gate"
    },
    {
        id: 10,
        title: "MacBook Pro M1 (8GB/256GB)",
        price: 78000,
        category: "tech",
        image: "Project/Tech & Gadgets/images.jpg",
        seller: "Ishan Verma",
        condition: "Mint",
        description: "Space Grey MacBook Pro. Battery health at 94%. Used mainly for coding and assignments. No internal issues.",
        whatsapp: "916543210987",
        location: "Student Center"
    },
    {
        id: 11,
        title: "Samsung Galaxy S21 Ultra",
        price: 38000,
        category: "tech",
        image: "Project/Tech & Gadgets/download-1.jpg",
        seller: "Abhinav Singh",
        condition: "Excellent",
        description: "Flagship phone with amazing camera. Pristine condition, rarely used. Comes with original charger and earbuds.",
        whatsapp: "918654321098",
        location: "Hostel 3, Block B"
    },
    {
        id: 12,
        title: "iPad Air 2020 (64GB)",
        price: 28000,
        category: "tech",
        image: "Project/Tech & Gadgets/download-2.jpg",
        seller: "Meera Patel",
        condition: "Good",
        description: "Perfect for note-taking and entertainment. Some screen protector marks but fully functional. Includes case.",
        whatsapp: "918765432101",
        location: "Library Building"
    },
    {
        id: 13,
        title: "Sony WH-1000XM4 Headphones",
        price: 22000,
        category: "tech",
        image: "Project/Tech & Gadgets/download-3.jpg",
        seller: "Dev Kumar",
        condition: "Like New",
        description: "Premium noise-cancelling headphones. Excellent audio quality and comfort. Rarely used, still has warranty.",
        whatsapp: "918876543210",
        location: "Music Studio"
    },
    {
        id: 14,
        title: "DJI Mini 2 Drone",
        price: 35000,
        category: "tech",
        image: "Project/Tech & Gadgets/download-4.jpg",
        seller: "Rohan Chauhan",
        condition: "Excellent",
        description: "Compact drone with 4K camera. Extra batteries, spare propellers, and carrying case included.",
        whatsapp: "918987654321",
        location: "Block A, Room 305"
    },
    {
        id: 15,
        title: "Mechanical Gaming Keyboard",
        price: 5500,
        category: "tech",
        image: "Project/Tech & Gadgets/download-5.jpg",
        seller: "Ankit Gupta",
        condition: "Like New",
        description: "RGB mechanical keyboard with Cherry switches. Perfect for gaming and typing. Barely used.",
        whatsapp: "919012345678",
        location: "Gaming Club"
    },
    {
        id: 16,
        title: "Logitech MX Master Mouse",
        price: 4000,
        category: "tech",
        image: "Project/Tech & Gadgets/download-6.jpg",
        seller: "Pooja Sharma",
        condition: "Good",
        description: "Ergonomic mouse excellent for long hours. Minor wear on sides but fully functional.",
        whatsapp: "919123456789",
        location: "Computer Lab"
    },
    {
        id: 17,
        title: "Portable SSD 1TB External Storage",
        price: 6500,
        category: "tech",
        image: "Project/Tech & Gadgets/images.jpg",
        seller: "Vishal Nair",
        condition: "Excellent",
        description: "Fast external hard drive for backup and file transfer. USB-C connectivity, plug and play.",
        whatsapp: "919234567890",
        location: "Hostel 1"
    },

    // FURNITURE (8 products)
    {
        id: 18,
        title: "Minimalist Wooden Study Desk",
        price: 3200,
        category: "furniture",
        image: "Project/Furniture/download.jpg",
        seller: "Karan Patel",
        condition: "Like New",
        description: "Compact study desk ideal for hostel rooms. Solid wood with clean white finish. Easy to disassemble for moving.",
        whatsapp: "917654321098",
        location: "Block D, Room 204"
    },
    {
        id: 19,
        title: "Ergonomic Office Chair",
        price: 4500,
        category: "furniture",
        image: "Project/Furniture/download-1.jpg",
        seller: "Neha Das",
        condition: "Good",
        description: "Adjustable height with back support. Perfect for long study sessions. Minor wear on armrests.",
        whatsapp: "917765432109",
        location: "Block C, Room 108"
    },
    {
        id: 20,
        title: "Twin XL Mattress",
        price: 5500,
        category: "furniture",
        image: "Project/Furniture/download-2.jpg",
        seller: "Rajesh Singh",
        condition: "Good",
        description: "Comfortable foam mattress, standard hostel size. Clean, used for 1 year. Comes with mattress cover.",
        whatsapp: "917876543210",
        location: "Hostel 2, Block A"
    },
    {
        id: 21,
        title: "Wall-mounted Shelving Unit",
        price: 2800,
        category: "furniture",
        image: "Project/Furniture/download-3.jpg",
        seller: "Ananya Gupta",
        condition: "Like New",
        description: "Modern wall shelves, perfect for books and decoration. Includes mounting hardware. Never installed.",
        whatsapp: "917987654321",
        location: "Block E, Room 310"
    },
    {
        id: 22,
        title: "Bean Bag Chair - Navy Blue",
        price: 1800,
        category: "furniture",
        image: "Project/Furniture/download-4.jpg",
        seller: "Priya Verma",
        condition: "Like New",
        description: "Comfortable bean bag perfect for relaxation. Clean cover, great for dorm rooms. Filling in good condition.",
        whatsapp: "918098765432",
        location: "Girl's Hostel Block 2"
    },
    {
        id: 23,
        title: "Metal Bunk Bed Frame",
        price: 6500,
        category: "furniture",
        image: "Project/Furniture/download-5.jpg",
        seller: "Vikram Desai",
        condition: "Excellent",
        description: "Heavy-duty metal bunk bed, space-saving solution for small rooms. Rust-resistant coating.",
        whatsapp: "918109876543",
        location: "Hostel 4, Block F"
    },
    {
        id: 24,
        title: "Wooden Wardrobe Cabinet",
        price: 4200,
        category: "furniture",
        image: "Project/Furniture/download-6.jpg",
        seller: "Sneha Iyer",
        condition: "Good",
        description: "Spacious wooden almirah with two doors. Well-maintained, slight aging marks. Portable design.",
        whatsapp: "918210987654",
        location: "Block B, Room 205"
    },
    {
        id: 25,
        title: "Study Table Lamp LED",
        price: 800,
        category: "furniture",
        image: "Project/Furniture/download-6.jpg",
        seller: "Akshat Jain",
        condition: "Excellent",
        description: "LED study lamp with adjustable brightness. Energy efficient and cool-touch technology.",
        whatsapp: "918321098765",
        location: "Academic Block"
    },

    // INSTRUMENTS (9 products)
    {
        id: 26,
        title: "Acoustic Guitar - Yamaha F310",
        price: 6500,
        category: "instruments",
        image: "Project/Instruments/download.jpg",
        seller: "Sneha Roy",
        condition: "Good",
        description: "Perfect for beginners. Includes gig bag and extra strings. Warm tone and low action.",
        whatsapp: "915432109876",
        location: "Block A, Room 112"
    },
    {
        id: 27,
        title: "Classical Guitar - Handmade",
        price: 8500,
        category: "instruments",
        image: "Project/Instruments/download-1.jpg",
        seller: "Rajat Mishra",
        condition: "Excellent",
        description: "Professional-grade classical guitar. Beautiful sound projection. Minor ding on body, doesn't affect sound.",
        whatsapp: "915543210987",
        location: "Music Department"
    },
    {
        id: 28,
        title: "Keyboard Piano 61-Keys",
        price: 12000,
        category: "instruments",
        image: "Project/Instruments/download-2.jpg",
        seller: "Anita Sharma",
        condition: "Like New",
        description: "Portable keyboard with weighted keys. USB connectivity, 400+ sounds. Perfect for learning.",
        whatsapp: "915654321098",
        location: "Hostel 3"
    },
    {
        id: 29,
        title: "Ukulele - Mahogany",
        price: 3500,
        category: "instruments",
        image: "Project/Instruments/download-3.jpg",
        seller: "Varun Lal",
        condition: "Good",
        description: "Beautiful uke with warm tone. Comes with strap and extra strings. Ideal for beginners.",
        whatsapp: "915765432109",
        location: "Block C, Room 206"
    },
    {
        id: 30,
        title: "Beginner Violin Set",
        price: 5500,
        category: "instruments",
        image: "Project/Instruments/download-4.jpg",
        seller: "Divya Nair",
        condition: "Like New",
        description: "Complete violin set with bow and case. All accessories included. Never used, sealed condition.",
        whatsapp: "915876543210",
        location: "Girl's Hostel"
    },
    {
        id: 31,
        title: "Harmonica Collection (12 pcs)",
        price: 2000,
        category: "instruments",
        image: "Project/Instruments/download-5.jpg",
        seller: "Siddharth Verma",
        condition: "Good",
        description: "Set of 12 harmonicas in different keys. Great for music enthusiasts and learners.",
        whatsapp: "915987654321",
        location: "Music Club"
    },
    {
        id: 32,
        title: "Tabla Set (Traditional)",
        price: 4000,
        category: "instruments",
        image: "Project/Instruments/download-6.jpg",
        seller: "Priya Chopra",
        condition: "Excellent",
        description: "Authentic tabla pair with stand and covers. Professional quality sound.",
        whatsapp: "916098765432",
        location: "Block D, Room 315"
    },
    {
        id: 33,
        title: "Cajon Wooden Drum Box",
        price: 3800,
        category: "instruments",
        image: "Project/Instruments/images.jpg",
        seller: "Aditya Shah",
        condition: "Like New",
        description: "Compact cajon with excellent sound projection. Portable and perfect for dorm jam sessions.",
        whatsapp: "916109876543",
        location: "Arts Block"
    },
    {
        id: 34,
        title: "Mic Stand + Budget Microphone",
        price: 1500,
        category: "instruments",
        image: "Project/Instruments/images-1.jpg",
        seller: "Shreya Kumar",
        condition: "Good",
        description: "Adjustable mic stand with basic condenser mic. Great for podcasting or singing.",
        whatsapp: "916210987654",
        location: "Recording Studio"
    },

    // CLOTHING (7 products)
    {
        id: 35,
        title: "Winter Jacket - North Face",
        price: 3500,
        category: "clothing",
        image: "Project/Clothes/download.jpg",
        seller: "Arjun Garg",
        condition: "Good",
        description: "Warm winter jacket perfect for cold weather. Waterproof outer layer with insulated lining.",
        whatsapp: "916321098765",
        location: "Block B, Room 301"
    },
    {
        id: 36,
        title: "Formal Shirt Set (3 pieces)",
        price: 1200,
        category: "clothing",
        image: "Project/Clothes/download-1.jpg",
        seller: "Nikhil Rao",
        condition: "Like New",
        description: "3 formal cotton shirts in white, light blue, and light pink. Perfect for presentations and formal events.",
        whatsapp: "916432109876",
        location: "Hostel 1"
    },
    {
        id: 37,
        title: "Sports Jersey - Marked XL",
        price: 800,
        category: "clothing",
        image: "Project/Clothes/download-2.jpg",
        seller: "Anjali Desai",
        condition: "Like New",
        description: "Dry-fit sports jersey for gym and casual wear. Unused, still has tag.",
        whatsapp: "916543210987",
        location: "Sports Complex"
    },
    {
        id: 38,
        title: "Jeans Bundle (2 pairs)",
        price: 1500,
        category: "clothing",
        image: "Project/Clothes/download-3.jpg",
        seller: "Ravi Chauhan",
        condition: "Good",
        description: "2 pairs of denim jeans - one black, one blue. Well-maintained, minimal wear.",
        whatsapp: "916654321098",
        location: "Block A, Room 210"
    },
    {
        id: 39,
        title: "Hoodie - Branded Puma",
        price: 2200,
        category: "clothing",
        image: "Project/Clothes/download-4.jpg",
        seller: "Sapna Verma",
        condition: "Excellent",
        description: "Warm comfortable hoodie perfect for winters. Rarely worn, looks like new.",
        whatsapp: "916765432109",
        location: "Girl's Hostel Block 1"
    },
    {
        id: 40,
        title: "Track Pants - Cotton Blend",
        price: 600,
        category: "clothing",
        image: "Project/Clothes/download-5.jpg",
        seller: "Abhishek Nag",
        condition: "Good",
        description: "Comfortable track pants for relaxation and casual wear. Elastic waist and pockets.",
        whatsapp: "916876543210",
        location: "Hostel 2"
    },
    {
        id: 41,
        title: "Designer Sunglasses",
        price: 1800,
        category: "clothing",
        image: "Project/Clothes/images.jpg",
        seller: "Meena Dixit",
        condition: "Like New",
        description: "UV-protected designer shades. Stylish frames with original case. Worn twice.",
        whatsapp: "916987654321",
        location: "Block C, Room 108"
    },

    // ROOMS (7 products)
    {
        id: 42,
        title: "Single Room - Hostel 1 (Shared Bathroom)",
        price: 35000,
        category: "rooms",
        image: "Project/Rooms/download.jpg",
        seller: "Hostel Management",
        condition: "Excellent",
        description: "Single room in main hostel with AC, study table, bed, and cupboard. Shared bathroom. WiFi included.",
        whatsapp: "919012345678",
        location: "Hostel 1, Block A"
    },
    {
        id: 43,
        title: "Double Sharing Room - Near Campus",
        price: 12000,
        category: "rooms",
        image: "Project/Rooms/download-1.jpg",
        seller: "Arjun's Room",
        condition: "Good",
        description: "Room available for sharing with 1 other person. Close to campus, separate study area.",
        whatsapp: "919123456789",
        location: "Near Entrance Gate"
    },
    {
        id: 44,
        title: "Triple Sharing Room - Budget Option",
        price: 8000,
        category: "rooms",
        image: "Project/Rooms/download-2.jpg",
        seller: "Pradeep's Room",
        condition: "Good",
        description: "Affordable room with space for 3. Kitchen access, individual lock-ups, good ventilation.",
        whatsapp: "919234567891",
        location: "Behind Tech Block"
    },
    {
        id: 45,
        title: "PG Room with Private Bathroom",
        price: 10000,
        category: "rooms",
        image: "Project/Rooms/download-3.jpg",
        seller: "Ms. Sharma (Owner)",
        condition: "Excellent",
        description: "Spacious room with attached bathroom. Hot water 24/7, power backup, monthly maid service.",
        whatsapp: "919345678902",
        location: "1km from Campus"
    },
    {
        id: 46,
        title: "Room Available (Girls Only)",
        price: 11000,
        category: "rooms",
        image: "Project/Rooms/download-4.jpg",
        seller: "Anjali Kapoor",
        condition: "Excellent",
        description: "Cozy room in girls-friendly area. Close to market and campus. Fully furnished with WiFi.",
        whatsapp: "919456789013",
        location: "Main Street, 2km away"
    },
    {
        id: 47,
        title: "Shared Apartment 2BHK (2 available)",
        price: 15000,
        category: "rooms",
        image: "Project/Rooms/download-5.jpg",
        seller: "Roommate Finder",
        condition: "Like New",
        description: "2 rooms available in shared 2BHK apartment. Fully furnished kitchen, washing machine, parking.",
        whatsapp: "919567890124",
        location: "3km from Campus"
    },
    {
        id: 48,
        title: "Studio Room - Perfect for Couples",
        price: 18000,
        category: "rooms",
        image: "Project/Rooms/download-6.jpg",
        seller: "Flat Owner",
        condition: "Excellent",
        description: "Modern studio with kitchenette, full bathroom, and AC. Quiet neighborhood, safe area.",
        whatsapp: "919678901235",
        location: "Premium Area, 4km away"
    },

    // BOOKS (6 products)
    {
        id: 49,
        title: "H.C. Verma - Concepts of Physics (Vol 1 & 2)",
        price: 450,
        category: "books",
        image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=500&fit=crop",
        seller: "Amit Singh",
        condition: "Used",
        description: "Volume 1 & 2 set. Some highlighting inside but pages are clean. Essential for first-year physics students.",
        whatsapp: "914321098765",
        location: "Library Cafe"
    },
    {
        id: 50,
        title: "Engineering Mathematics - Advanced Calculus",
        price: 350,
        category: "books",
        image: "https://images.unsplash.com/photo-150784272343-583f20270319?w=400&h=500&fit=crop",
        seller: "Priya Desai",
        condition: "Good",
        description: "Comprehensive guide for engineering mathematics. Previous owner notes on margins, all pages intact.",
        whatsapp: "914432109876",
        location: "Academic Block"
    },
    {
        id: 51,
        title: "Data Structures & Algorithms (CLRS)",
        price: 850,
        category: "books",
        image: "https://images.unsplash.com/photo-1507842872343-583f20270319?w=400&h=500&fit=crop",
        seller: "Rohan Verma",
        condition: "Like New",
        description: "Introduction to Algorithms - the gold standard textbook. Pristine condition, never annotated.",
        whatsapp: "914543210987",
        location: "Computer Science Dept"
    },
    {
        id: 52,
        title: "Organic Chemistry - Morrison & Boyd",
        price: 780,
        category: "books",
        image: "https://images.unsplash.com/photo-1505228395891-9a51e7e86702?w=400&h=500&fit=crop",
        seller: "Sneha Banerjee",
        condition: "Good",
        description: "Essential for chemistry students. Well-organized notes in the margins, all pages intact.",
        whatsapp: "914654321098",
        location: "Science Block"
    },
    {
        id: 53,
        title: "Business Economics & Management Notes",
        price: 250,
        category: "books",
        image: "https://images.unsplash.com/photo-1507842872343-583f20270319?w=400&h=500&fit=crop",
        seller: "Aakash Dubey",
        condition: "Good",
        description: "Typed notes from B.Com course. Covers all major topics. Useful reference material.",
        whatsapp: "914765432109",
        location: "Commerce Block"
    },
    {
        id: 54,
        title: "GATE Preparation Books Bundle (5 books)",
        price: 1200,
        category: "books",
        image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=500&fit=crop",
        seller: "Vikram Singh",
        condition: "Like New",
        description: "5-book bundle for GATE exam preparation. Minimal usage, includes solved papers and practice tests.",
        whatsapp: "914876543210",
        location: "Hostel 3"
    },

    // OTHERS (Sports, Accessories, Miscellaneous)
    {
        id: 55,
        title: "Badminton Racquet Set (2 racquets)",
        price: 1800,
        category: "others",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=500&fit=crop",
        seller: "Arjun Nair",
        condition: "Good",
        description: "Professional badminton racquets with grip tape. Includes shuttlecocks and carrying bag.",
        whatsapp: "915432110987",
        location: "Sports Court"
    },
    {
        id: 56,
        title: "Cricket Bat & Ball Set",
        price: 2500,
        category: "others",
        image: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e637?w=400&h=500&fit=crop",
        seller: "Rohit Sharma",
        condition: "Excellent",
        description: "Kashmir willow bat, leather ball, and training guides. Perfect for cricket enthusiasts.",
        whatsapp: "915543221098",
        location: "Sports Complex"
    },
    {
        id: 57,
        title: "Fitness Equipment - Dumbbells (5kg pair)",
        price: 1200,
        category: "others",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=500&fit=crop",
        seller: "Ragini Verma",
        condition: "Like New",
        description: "Rubber-coated dumbbells, perfect for home workouts. Never used.",
        whatsapp: "915654332109",
        location: "Gym Block"
    },
    {
        id: 58,
        title: "College Merchandise - T-Shirt & Cap Bundle",
        price: 600,
        category: "others",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
        seller: "College Store",
        condition: "New",
        description: "Official college merchandise. T-shirt and cap with emblem. Great for college spirit.",
        whatsapp: "915765443210",
        location: "Campus Store"
    },
    {
        id: 59,
        title: "USB Hub + Card Reader Bundle",
        price: 950,
        category: "others",
        image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=500&fit=crop",
        seller: "Aditya Patel",
        condition: "Good",
        description: "4-port USB hub with card reader. Multi-device support, compact design.",
        whatsapp: "915876554321",
        location: "Academic Block"
    }
];

const USER_LISTINGS_KEY = 'kjm_user_listings';
let currentUser = JSON.parse(localStorage.getItem('kjm_user')) || null;

function loadUserProductsFromStorage() {
    try {
        const userListings = localStorage.getItem(USER_LISTINGS_KEY);
        if (userListings) {
            const listings = JSON.parse(userListings);
            if (Array.isArray(listings)) {
                listings.forEach(listing => PRODUCTS.unshift(listing));
            }
        }
    } catch (error) {
        console.warn('Error loading user listings from storage:', error);
    }
}

async function fetchProducts() {
    try {
        // First, save any existing user listings (from localStorage)
        const existingUserListings = PRODUCTS.filter(p => p.source === 'custom');
        
        const response = await fetch('/api/products');
        const data = await response.json();
        // Clear and reload with API data
        PRODUCTS.length = 0;
        data.forEach(p => PRODUCTS.push(p));
        
        // Add user listings back at the beginning
        existingUserListings.forEach(listing => PRODUCTS.unshift(listing));
        
        renderProducts(PRODUCTS);
    } catch (error) {
        console.error('Error fetching products:', error);
    }
}

// Ratings & Reviews Data
const PRODUCT_REVIEWS = {
    1: {
        rating: 4.5, count: 12, reviews: [
            { name: "Abhishek Rao", rating: 5, text: "Excellent cycle! Perfect condition, exactly as described. Seller was responsive.", date: "2 days ago" },
            { name: "Neelam Singh", rating: 4, text: "Good quality. Minor scratches on frame but bike runs smoothly.", date: "1 week ago" }
        ]
    },
    2: {
        rating: 4.8, count: 8, reviews: [
            { name: "Karan Verma", rating: 5, text: "Amazing bike! Super fast delivery. Highly recommended.", date: "3 days ago" },
            { name: "Priya Desai", rating: 5, text: "Worth every penny. Best purchase this semester.", date: "1 week ago" }
        ]
    },
    3: {
        rating: 3.9, count: 15, reviews: [
            { name: "Rohan Patel", rating: 4, text: "Could be better but serves the purpose. Good for daily use.", date: "5 days ago" },
            { name: "Sneha Roy", rating: 4, text: "Budget-friendly option that works.", date: "2 weeks ago" }
        ]
    },
    4: {
        rating: 4.9, count: 6, reviews: [
            { name: "Vikram Singh", rating: 5, text: "Premium quality. Literally brand new. Negotiable price too!", date: "1 day ago" }
        ]
    },
    5: {
        rating: 4.6, count: 9, reviews: [
            { name: "Aarush Nair", rating: 5, text: "Great cycle! Fast seller, very cooperative.", date: "4 days ago" }
        ]
    },
    6: {
        rating: 4.2, count: 11, reviews: [
            { name: "Divya Chouhan", rating: 4, text: "Good for stunt sessions. Seller delivered on time.", date: "1 week ago" }
        ]
    },
    7: {
        rating: 4.7, count: 7, reviews: [
            { name: "Ananya Das", rating: 5, text: "Perfect for hostel! Compact and portable.", date: "3 days ago" }
        ]
    },
    8: {
        rating: 4.4, count: 5, reviews: [
            { name: "Harsh Agarwal", rating: 4, text: "Good kit. Installation guide was helpful.", date: "1 week ago" }
        ]
    },
    9: {
        rating: 4.7, count: 18, reviews: [
            { name: "Tara Malik", rating: 5, text: "iPhone in perfect condition! No issues at all.", date: "1 day ago" },
            { name: "Dev Kumar", rating: 5, text: "Best phone deal on campus. Highly trust this seller.", date: "3 days ago" }
        ]
    },
    10: {
        rating: 4.9, count: 22, reviews: [
            { name: "Riya Gupta", rating: 5, text: "MacBook works flawlessly. Exactly as described.", date: "2 days ago" },
            { name: "Aiman Khan", rating: 5, text: "Seller is super responsive and trustworthy!", date: "5 days ago" }
        ]
    },
    11: {
        rating: 4.6, count: 14, reviews: [
            { name: "Sahil Joshi", rating: 5, text: "Mint condition flagship. Amazing price!", date: "3 days ago" }
        ]
    },
    12: {
        rating: 4.3, count: 10, reviews: [
            { name: "Meera Patel", rating: 4, text: "iPad works great. Some minor marks but fully functional.", date: "1 week ago" }
        ]
    },
    13: {
        rating: 4.8, count: 16, reviews: [
            { name: "Aditya Sinha", rating: 5, text: "Noise cancellation is amazing! Worth the price.", date: "2 days ago" }
        ]
    },
    14: {
        rating: 4.7, count: 12, reviews: [
            { name: "Rohan Chauhan", rating: 5, text: "Drone works perfectly. Great for campus events.", date: "4 days ago" }
        ]
    },
    15: {
        rating: 4.5, count: 9, reviews: [
            { name: "Ankit Gupta", rating: 5, text: "RGB looks amazing! Perfect for gaming.", date: "6 days ago" }
        ]
    },
    16: {
        rating: 4.2, count: 7, reviews: [
            { name: "Pooja Sharma", rating: 4, text: "Good mouse for the price. Works smoothly.", date: "1 week ago" }
        ]
    },
    17: {
        rating: 4.6, count: 13, reviews: [
            { name: "Vishal Nair", rating: 5, text: "Fast storage! Perfect for backups.", date: "3 days ago" }
        ]
    },
    18: {
        rating: 4.4, count: 8, reviews: [
            { name: "Karan Patel", rating: 4, text: "Desk is sturdy and well-designed.", date: "5 days ago" }
        ]
    },
    19: {
        rating: 4.3, count: 6, reviews: [
            { name: "Neha Das", rating: 4, text: "Comfy chair for long study sessions.", date: "1 week ago" }
        ]
    },
    20: {
        rating: 4.1, count: 11, reviews: [
            { name: "Rajesh Singh", rating: 4, text: "Mattress is comfortable and clean.", date: "2 days ago" }
        ]
    },
    21: {
        rating: 4.5, count: 9, reviews: [
            { name: "Ananya Gupta", rating: 5, text: "Beautiful shelves. Easy installation.", date: "4 days ago" }
        ]
    },
    22: {
        rating: 4.6, count: 14, reviews: [
            { name: "Priya Verma", rating: 5, text: "So comfortable! Perfect for lazy days.", date: "1 day ago" }
        ]
    },
    23: {
        rating: 4.7, count: 10, reviews: [
            { name: "Vikram Desai", rating: 5, text: "Sturdy bunk bed. Well made.", date: "3 days ago" }
        ]
    },
    24: {
        rating: 4.2, count: 7, reviews: [
            { name: "Sneha Iyer", rating: 4, text: "Good wardrobe. Has some aging marks.", date: "1 week ago" }
        ]
    },
    25: {
        rating: 4.8, count: 5, reviews: [
            { name: "Akshat Jain", rating: 5, text: "Excellent lamp for studying. Very bright.", date: "5 days ago" }
        ]
    },
    26: {
        rating: 4.7, count: 17, reviews: [
            { name: "Sneha Roy", rating: 5, text: "Great guitar for beginners! Sounds beautiful.", date: "2 days ago" },
            { name: "Raj Kapoor", rating: 5, text: "Excellent condition. Seller is very helpful.", date: "1 week ago" }
        ]
    },
    27: {
        rating: 4.6, count: 9, reviews: [
            { name: "Rajat Mishra", rating: 5, text: "Professional quality! Amazing sound.", date: "3 days ago" }
        ]
    },
    28: {
        rating: 4.5, count: 11, reviews: [
            { name: "Anita Sharma", rating: 5, text: "Perfect keyboard for learning. Great features.", date: "4 days ago" }
        ]
    },
    29: {
        rating: 4.4, count: 8, reviews: [
            { name: "Varun Lal", rating: 4, text: "Beautiful uke. Good for beginners.", date: "5 days ago" }
        ]
    },
    30: {
        rating: 4.3, count: 6, reviews: [
            { name: "Divya Nair", rating: 4, text: "Violin set is complete. Brand new.", date: "1 week ago" }
        ]
    },
    31: {
        rating: 4.5, count: 10, reviews: [
            { name: "Siddharth Verma", rating: 5, text: "Great set of harmonicas. All working perfectly.", date: "2 days ago" }
        ]
    },
    32: {
        rating: 4.6, count: 7, reviews: [
            { name: "Priya Chopra", rating: 5, text: "Professional tabla. Excellent sound quality.", date: "3 days ago" }
        ]
    },
    33: {
        rating: 4.7, count: 9, reviews: [
            { name: "Aditya Shah", rating: 5, text: "Cajon sounds amazing! Perfect for jams.", date: "2 days ago" }
        ]
    },
    34: {
        rating: 4.2, count: 5, reviews: [
            { name: "Shreya Kumar", rating: 4, text: "Good mic stand. Basic but functional.", date: "1 week ago" }
        ]
    },
    35: {
        rating: 4.5, count: 13, reviews: [
            { name: "Arjun Garg", rating: 5, text: "Warm and cozy. Perfect for cold nights.", date: "2 days ago" }
        ]
    },
    36: {
        rating: 4.6, count: 8, reviews: [
            { name: "Nikhil Rao", rating: 5, text: "Formal shirts are perfect. High quality.", date: "4 days ago" }
        ]
    },
    37: {
        rating: 4.3, count: 6, reviews: [
            { name: "Anjali Desai", rating: 4, text: "Good sports jersey. Fits well.", date: "1 week ago" }
        ]
    },
    38: {
        rating: 4.4, count: 10, reviews: [
            { name: "Ravi Chauhan", rating: 4, text: "Jeans are comfortable and durable.", date: "3 days ago" }
        ]
    },
    39: {
        rating: 4.7, count: 12, reviews: [
            { name: "Sapna Verma", rating: 5, text: "Hoodie is super comfy! Highly recommend.", date: "1 day ago" }
        ]
    },
    40: {
        rating: 4.2, count: 7, reviews: [
            { name: "Abhishek Nag", rating: 4, text: "Good track pants for casual wear.", date: "5 days ago" }
        ]
    },
    41: {
        rating: 4.5, count: 9, reviews: [
            { name: "Meena Dixit", rating: 5, text: "Designer shades are cool. Looks like new.", date: "3 days ago" }
        ]
    },
    42: {
        rating: 4.6, count: 20, reviews: [
            { name: "Ravi Nambiar", rating: 5, text: "Room is excellent! Great for single occupancy.", date: "1 day ago" },
            { name: "Priya Das", rating: 5, text: "Management is very responsive and helpful.", date: "4 days ago" }
        ]
    },
    43: {
        rating: 4.4, count: 11, reviews: [
            { name: "Arjun's Room", rating: 4, text: "Good room near campus. Affordable.", date: "1 week ago" }
        ]
    },
    44: {
        rating: 4.2, count: 8, reviews: [
            { name: "Pradeep's Room", rating: 4, text: "Room is spacious. Good shared living.", date: "5 days ago" }
        ]
    },
    45: {
        rating: 4.7, count: 15, reviews: [
            { name: "Ms. Sharma", rating: 5, text: "Amazing PG! Very comfortable.", date: "2 days ago" }
        ]
    },
    46: {
        rating: 4.5, count: 12, reviews: [
            { name: "Anjali Kapoor", rating: 4, text: "Great room for girls. Safe area.", date: "3 days ago" }
        ]
    },
    47: {
        rating: 4.6, count: 14, reviews: [
            { name: "Roommate Finder", rating: 5, text: "Awesome apartment! Great for sharing.", date: "1 day ago" }
        ]
    },
    48: {
        rating: 4.8, count: 10, reviews: [
            { name: "Studio Owner", rating: 5, text: "Modern and well-maintained studio.", date: "2 days ago" }
        ]
    },
    49: {
        rating: 4.3, count: 9, reviews: [
            { name: "Amit Singh", rating: 4, text: "Good condition books. Very useful.", date: "1 week ago" }
        ]
    },
    50: {
        rating: 4.2, count: 6, reviews: [
            { name: "Priya Desai", rating: 4, text: "Book is in good condition. Helpful notes.", date: "5 days ago" }
        ]
    },
    51: {
        rating: 4.7, count: 13, reviews: [
            { name: "Rohan Verma", rating: 5, text: "Essential book for CS studies. Like new.", date: "3 days ago" }
        ]
    },
    52: {
        rating: 4.4, count: 8, reviews: [
            { name: "Sneha Banerjee", rating: 4, text: "Good organic chemistry reference.", date: "2 days ago" }
        ]
    },
    53: {
        rating: 4.1, count: 5, reviews: [
            { name: "Aakash Dubey", rating: 4, text: "Useful notes for economics.", date: "1 week ago" }
        ]
    },
    54: {
        rating: 4.6, count: 11, reviews: [
            { name: "Vikram Singh", rating: 5, text: "Excellent GATE prep books bundle!", date: "3 days ago" }
        ]
    },
    55: {
        rating: 4.3, count: 7, reviews: [
            { name: "Arjun Nair", rating: 4, text: "Good badminton equipment.", date: "1 week ago" }
        ]
    },
    56: {
        rating: 4.5, count: 10, reviews: [
            { name: "Rohit Sharma", rating: 5, text: "Great cricket set. Quality equipment.", date: "2 days ago" }
        ]
    },
    57: {
        rating: 4.4, count: 6, reviews: [
            { name: "Ragini Verma", rating: 4, text: "Good dumbbells for home workouts.", date: "4 days ago" }
        ]
    },
    58: {
        rating: 4.2, count: 8, reviews: [
            { name: "College Store", rating: 4, text: "Official merchandise. Great quality.", date: "5 days ago" }
        ]
    },
    59: {
        rating: 4.3, count: 5, reviews: [
            { name: "Aditya Patel", rating: 4, text: "USB hub works well. Good value.", date: "1 week ago" }
        ]
    }
};

// Seller Stats & Info
const SELLER_STATS = {
    "Aryan Sharma": { totalListings: 3, avgRating: 4.5 },
    "Priya Kumar": { totalListings: 5, avgRating: 4.7 },
    "Rohan Patel": { totalListings: 2, avgRating: 4.0 },
    "Vikram Singh": { totalListings: 4, avgRating: 4.6 },
    "Neha Gupta": { totalListings: 3, avgRating: 4.8 },
    "Ankur Verma": { totalListings: 2, avgRating: 4.3 },
    "Sneha Roy": { totalListings: 6, avgRating: 4.6 },
    "Harsh Agarwal": { totalListings: 2, avgRating: 4.5 },
    "Reema Sen": { totalListings: 4, avgRating: 4.6 },
    "Ishan Verma": { totalListings: 3, avgRating: 4.7 },
};

// Wishlist Management
function getWishlist() {
    const saved = localStorage.getItem('marketplace_wishlist');
    return saved ? JSON.parse(saved) : [];
}

function saveWishlist(wishlist) {
    localStorage.setItem('marketplace_wishlist', JSON.stringify(wishlist));
}

function addToWishlist(productId) {
    const wishlist = getWishlist();
    if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        saveWishlist(wishlist);
        return true;
    }
    return false;
}

function removeFromWishlist(productId) {
    const wishlist = getWishlist();
    const index = wishlist.indexOf(productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        saveWishlist(wishlist);
        return true;
    }
    return false;
}

function isInWishlist(productId) {
    return getWishlist().includes(productId);
}

// Filter State
let filterState = {
    minPrice: 0,
    maxPrice: 100000,
    conditions: [],
    search: '',
    currentCategory: null
};

// Initial Render & Setup
document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements - Select after DOM is loaded
    const productGrid = document.getElementById('product-grid');
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    const categoryCards = document.querySelectorAll('.category-card');
    const modal = document.getElementById('product-modal');
    const modalContent = document.getElementById('modal-content');
    const closeModal = document.querySelector('.close-modal');

    // Store in window for access in other functions
    window.productGrid = productGrid;
    window.searchInput = searchInput;
    window.searchBtn = searchBtn;
    window.categoryCards = categoryCards;
    window.modal = modal;
    window.modalContent = modalContent;
    window.closeModal = closeModal;

    loadUserProductsFromStorage();
    fetchProducts();
    updateUserUI();
    console.log('DOM Content Loaded.');
    initApp();
});

// Main Rendering Function
function renderProducts(products) {
    const productGrid = window.productGrid;
    if (!productGrid) {
        console.error('Product grid element not found!');
        return;
    }

    console.log('Rendering products:', products.length, 'products');
    productGrid.innerHTML = '';

    if (products.length === 0) {
        console.warn('No products to display');
        productGrid.innerHTML = `
            <div class="empty-state">
                <i data-lucide="search-x"></i>
                <h3>No items found</h3>
                <p>Try adjusting your search or filter options.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        const wishlistStatus = isInWishlist(product.id) ? 'active' : '';
        const review = PRODUCT_REVIEWS[product.id] || { rating: 0, count: 0 };
        const starRating = '★'.repeat(Math.floor(review.rating)) + (review.rating % 1 >= 0.5 ? '½' : '');

        card.innerHTML = `
            <span class="product-badge">${product.condition}</span>
            <img src="${product.image}" alt="${product.title}" class="product-img" onerror="this.src='https://placehold.co/400x400?text=${encodeURIComponent(product.title)}'">
            <button class="wishlist-btn ${wishlistStatus}" data-product-id="${product.id}"><i data-lucide="heart"></i></button>
            <div class="product-info">
                <div class="product-rating">
                    <span class="stars">${starRating}</span>
                    <span class="rating-text">${review.rating} (${review.count})</span>
                </div>
                <h3 class="product-title">${product.title}</h3>
                <p class="product-seller" onclick="openSellerProfile('${product.seller}'); event.stopPropagation();" style="cursor: pointer; color: var(--primary-maroon); text-decoration: underline;">Sold by ${product.seller}</p>
                <p class="product-location">📍 ${product.location}</p>
                <p class="product-price">₹${product.price.toLocaleString()}</p>
            </div>
            <div class="contact-overlay">
                <button class="btn-whatsapp" onclick="event.stopPropagation(); window.open('https://wa.me/${product.whatsapp}', '_blank')">
                    <i data-lucide="message-circle"></i> View Details
                </button>
            </div>
        `;

        card.addEventListener('click', () => openProductModal(product));
        productGrid.appendChild(card);
    });

    lucide.createIcons();
    initWishlist();
}

// Modal Logic
function openProductModal(product) {
    const modal = window.modal;
    const modalContent = window.modalContent;

    if (!modal || !modalContent) {
        console.error('Modal elements not found');
        return;
    }

    const review = PRODUCT_REVIEWS[product.id] || { rating: 0, count: 0, reviews: [] };
    const sellerStats = SELLER_STATS[product.seller] || { totalListings: 0, avgRating: 0 };
    const starRating = '★'.repeat(Math.floor(review.rating)) + (review.rating % 1 >= 0.5 ? '½' : '');
    const userStarRating = '★'.repeat(Math.floor(sellerStats.avgRating)) + (sellerStats.avgRating % 1 >= 0.5 ? '½' : '');
    const wishlistActive = isInWishlist(product.id);
    const wishlistBtnText = wishlistActive ? 'Remove from Wishlist' : 'Add to Wishlist';

    const reviewsHTML = review.reviews.map(r => `
        <div class="review-item">
            <div class="review-header">
                <strong>${r.name}</strong>
                <span class="review-date">${r.date}</span>
            </div>
            <div class="review-stars">${'★'.repeat(r.rating)}</div>
            <p class="review-text">${r.text}</p>
        </div>
    `).join('');

    modalContent.innerHTML = `
        <div class="modal-image-side">
            <img src="${product.image}" alt="${product.title}" onerror="this.src='https://placehold.co/600x800?text=${encodeURIComponent(product.title)}'">
        </div>
        <div class="modal-info-side">
            <div class="modal-header">
                <div>
                    <span class="modal-category">${product.category}</span>
                    <h2 class="modal-title">${product.title}</h2>
                    <div class="modal-rating">
                        <span class="modal-stars">${starRating}</span>
                        <span class="modal-rating-text">${review.rating} (${review.count} reviews)</span>
                    </div>
                </div>
                <button class="wishlist-modal-btn ${wishlistActive ? 'active' : ''}" onclick="toggleWishlistModal(${product.id})">
                    <i data-lucide="heart"></i> ${wishlistBtnText}
                </button>
            </div>
            
            <div class="modal-price">₹${product.price.toLocaleString()}</div>
            <p class="modal-description">${product.description}</p>
            
            <div class="modal-meta">
                <div class="meta-item">
                    <i data-lucide="info"></i>
                    <span><strong>Condition:</strong> ${product.condition}</span>
                </div>
                <div class="meta-item">
                    <i data-lucide="map-pin"></i>
                    <span><strong>Location:</strong> ${product.location}</span>
                </div>
            </div>

            <div class="seller-section">
                <div class="seller-header" onclick="openSellerProfile('${product.seller}'); event.stopPropagation();">
                    <div class="seller-info">
                        <h4>Sold by <strong>${product.seller}</strong></h4>
                        <p>${userStarRating} ${sellerStats.avgRating} • ${sellerStats.totalListings} items</p>
                    </div>
                    <i data-lucide="chevron-right"></i>
                </div>
            </div>

            <button class="btn-primary btn-whatsapp" style="width: 100%; border: none; background: var(--accent-green); color: white;" 
                onclick="window.open('https://wa.me/${product.whatsapp}', '_blank')">
                <i data-lucide="message-circle"></i> Contact via WhatsApp
            </button>

            <!-- Chat Section -->
            <div class="chat-container">
                <h3>Live Chat with Seller</h3>
                <div id="chat-messages-${product.id}" class="chat-messages">
                    <p class="text-muted" style="text-align: center; margin-top: 2rem;">Loading chat...</p>
                </div>
                <div class="chat-input-area">
                    <input type="text" id="chat-input-${product.id}" class="chat-input" placeholder="Type a message...">
                    <button class="chat-send-btn" onclick="sendMessage(${product.id})">
                        <i data-lucide="send"></i>
                    </button>
                </div>
            </div>

            <div class="modal-reviews-section">
                <h3>Reviews & Ratings</h3>
                ${reviewsHTML || '<p class="no-reviews">No reviews yet</p>'}
            </div>
        </div>
    `;
    modal.classList.add('active');
    lucide.createIcons();
    fetchMessages(product.id);
}

function toggleWishlistModal(productId) {
    if (isInWishlist(productId)) {
        removeFromWishlist(productId);
    } else {
        addToWishlist(productId);
    }
    updateWishlistUI();
    // Refresh modal
    const product = PRODUCTS.find(p => p.id === productId);
    if (product) openProductModal(product);
}

function updateWishlistUI() {
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        const productId = parseInt(btn.dataset.productId);
        if (isInWishlist(productId)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function openSellerProfile(sellerName) {
    const sellerProducts = PRODUCTS.filter(p => p.seller === sellerName);
    const sellerStats = SELLER_STATS[sellerName] || { totalListings: 0, avgRating: 0 };
    const userStarRating = '★'.repeat(Math.floor(sellerStats.avgRating)) + (sellerStats.avgRating % 1 >= 0.5 ? '½' : '');

    const productsHTML = sellerProducts.map(p => {
        const review = PRODUCT_REVIEWS[p.id] || { rating: 0, count: 0 };
        const stars = '★'.repeat(Math.floor(review.rating)) + (review.rating % 1 >= 0.5 ? '½' : '');
        return `
            <div class="seller-product-item" onclick="openProductModal(PRODUCTS[${p.id - 1}])">
                <img src="${p.image}" alt="${p.title}" onerror="this.src='https://placehold.co/150x150?text=${encodeURIComponent(p.title)}'">
                <div class="seller-product-info">
                    <h4>${p.title}</h4>
                    <div class="seller-product-rating">${stars} ${review.rating}</div>
                    <p class="seller-product-price">₹${p.price.toLocaleString()}</p>
                </div>
            </div>
        `;
    }).join('');

    const sellerModal = document.getElementById('seller-profile-modal');
    if (sellerModal) {
        const sellerModalContent = document.getElementById('seller-modal-content');
        sellerModalContent.innerHTML = `
            <button class="close-modal"><i data-lucide="x"></i></button>
            <div class="seller-profile-header">
                <h2>${sellerName}</h2>
                <div class="seller-profile-stats">
                    <span>${userStarRating} ${sellerStats.avgRating}</span>
                    <span>${sellerStats.totalListings} items listed</span>
                </div>
            </div>
            <h3>All Products</h3>
            <div class="seller-products-grid">
                ${productsHTML || '<p>No products found</p>'}
            </div>
        `;
        sellerModal.classList.add('active');
        lucide.createIcons();

        const closeSellerModal = sellerModalContent.querySelector('.close-modal');
        if (closeSellerModal) {
            closeSellerModal.addEventListener('click', () => {
                sellerModal.classList.remove('active');
            });
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Modal event listeners
    const closeModal = window.closeModal;
    const modal = window.modal;

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
        if (e.target === document.getElementById('wishlist-modal')) {
            document.getElementById('wishlist-modal').classList.remove('active');
        }
        if (e.target === document.getElementById('seller-profile-modal')) {
            document.getElementById('seller-profile-modal').classList.remove('active');
        }
    });

    // Close filter panel with button
    const filterCloseBtn = document.querySelector('.filter-close-btn');
    const filterPanel = document.querySelector('.filter-panel');
    if (filterCloseBtn && filterPanel) {
        filterCloseBtn.addEventListener('click', () => {
            filterPanel.classList.remove('active');
        });
    }
});

// Filter & Search Logic
function initApp() {
    // Use window references
    const categoryCards = window.categoryCards;
    const searchInput = window.searchInput;
    const searchBtn = window.searchBtn;

    // Category Filtering
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');

            // Toggle active class
            categoryCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            filterState.currentCategory = category === 'all' ? null : category;
            applyFilters();
        });
    });

    // Search Interaction
    const performSearch = () => {
        filterState.search = searchInput.value.toLowerCase().trim();
        applyFilters();
    };

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') performSearch();
    });

    // Price Range Filter
    const priceMinInput = document.getElementById('price-min');
    const priceMaxInput = document.getElementById('price-max');
    if (priceMinInput && priceMaxInput) {
        priceMinInput.addEventListener('change', () => {
            const min = parseInt(priceMinInput.value);
            const max = parseInt(priceMaxInput.value);
            if (min < max) updatePriceFilter(min, max);
        });
        priceMaxInput.addEventListener('change', () => {
            const min = parseInt(priceMinInput.value);
            const max = parseInt(priceMaxInput.value);
            if (min < max) updatePriceFilter(min, max);
        });
    }

    // Condition Filter
    const conditionCheckboxes = document.querySelectorAll('.condition-checkbox');
    conditionCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            toggleConditionFilter(checkbox.value);
        });
    });

    // Wishlist Button
    const wishlistNavBtn = document.querySelector('.wishlist-nav-btn');
    if (wishlistNavBtn) {
        wishlistNavBtn.addEventListener('click', openWishlistPage);
    }

    // Filter Toggle Button
    const filterToggleBtn = document.querySelector('.filter-toggle-btn');
    const filterPanel = document.querySelector('.filter-panel');
    if (filterToggleBtn && filterPanel) {
        filterToggleBtn.addEventListener('click', () => {
            filterPanel.classList.toggle('active');
        });
    }

    // Mobile Menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.setAttribute('data-lucide', 'x');
            } else {
                icon.setAttribute('data-lucide', 'menu');
            }
            lucide.createIcons();
        });
    }

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

function initWishlist() {
    document.querySelectorAll('.wishlist-btn:not(.wishlist-modal-btn)').forEach(btn => {
        const productId = parseInt(btn.dataset.productId);
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            if (isInWishlist(productId)) {
                removeFromWishlist(productId);
                this.classList.remove('active');
            } else {
                addToWishlist(productId);
                this.classList.add('active');
            }
            const icon = this.querySelector('i');
            if (this.classList.contains('active')) {
                icon.setAttribute('fill', 'var(--primary-maroon)');
                icon.style.color = 'var(--primary-maroon)';
            } else {
                icon.setAttribute('fill', 'none');
                icon.style.color = 'currentColor';
            }
        });
    });
}

// Filtering Functions
function applyFilters() {
    let filtered = PRODUCTS.filter(p => {
        const priceMatch = p.price >= filterState.minPrice && p.price <= filterState.maxPrice;
        const conditionMatch = filterState.conditions.length === 0 || filterState.conditions.includes(p.condition);
        const categoryMatch = filterState.currentCategory === null || p.category === filterState.currentCategory;
        const searchMatch = filterState.search === '' ||
            p.title.toLowerCase().includes(filterState.search) ||
            p.description.toLowerCase().includes(filterState.search);

        return priceMatch && conditionMatch && categoryMatch && searchMatch;
    });

    renderProducts(filtered);
}

function updatePriceFilter(min, max) {
    filterState.minPrice = min;
    filterState.maxPrice = max;
    document.getElementById('price-min-display').textContent = '₹' + min.toLocaleString();
    document.getElementById('price-max-display').textContent = '₹' + max.toLocaleString();
    applyFilters();
}

function toggleConditionFilter(condition) {
    const index = filterState.conditions.indexOf(condition);
    if (index > -1) {
        filterState.conditions.splice(index, 1);
    } else {
        filterState.conditions.push(condition);
    }
    applyFilters();
}

function openWishlistPage() {
    const wishlist = getWishlist();
    const wishlistProducts = PRODUCTS.filter(p => wishlist.includes(p.id));
    const wishlistModal = document.getElementById('wishlist-modal');

    if (wishlistModal) {
        const wishlistContent = document.getElementById('wishlist-modal-content');

        if (wishlistProducts.length === 0) {
            wishlistContent.innerHTML = `
                <button class="close-modal"><i data-lucide="x"></i></button>
                <h2>My Wishlist</h2>
                <div class="empty-wishlist">
                    <i data-lucide="heart" style="font-size: 4rem; color: var(--text-muted); opacity: 0.3;"></i>
                    <p>Your wishlist is empty</p>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">Start adding items you like!</p>
                </div>
            `;
        } else {
            const productsHTML = wishlistProducts.map(p => {
                const review = PRODUCT_REVIEWS[p.id] || { rating: 0, count: 0 };
                const stars = '★'.repeat(Math.floor(review.rating)) + (review.rating % 1 >= 0.5 ? '½' : '');
                return `
                    <div class="wishlist-item">
                        <img src="${p.image}" alt="${p.title}" onerror="this.src='https://placehold.co/150x150?text=${encodeURIComponent(p.title)}'">
                        <div class="wishlist-item-info">
                            <h4>${p.title}</h4>
                            <div class="wishlist-item-rating">${stars} ${review.rating}</div>
                            <p class="wishlist-item-price">₹${p.price.toLocaleString()}</p>
                            <p class="wishlist-item-seller">By ${p.seller}</p>
                        </div>
                        <div class="wishlist-item-actions">
                            <button class="btn-small btn-primary" onclick="openProductModal(PRODUCTS[${p.id - 1}])">View</button>
                            <button class="btn-small btn-danger" onclick="removeFromWishlist(${p.id}); openWishlistPage();">Remove</button>
                        </div>
                    </div>
                `;
            }).join('');

            wishlistContent.innerHTML = `
                <button class="close-modal"><i data-lucide="x"></i></button>
                <h2>My Wishlist (${wishlistProducts.length})</h2>
                <div class="wishlist-items">
                    ${productsHTML}
                </div>
            `;
        }

        wishlistModal.classList.add('active');
        lucide.createIcons();

        const closeWishlistModal = wishlistContent.querySelector('.close-modal');
        if (closeWishlistModal) {
            closeWishlistModal.addEventListener('click', () => {
                wishlistModal.classList.remove('active');
            });
        }
    }
}

// --- AUTH LOGIC ---
let authMode = 'login';

function openAuthModal(mode = 'login') {
    authMode = mode;
    const modal = document.getElementById('auth-modal');
    updateAuthUI();
    modal.classList.add('active');
}

function closeAuthModal() {
    document.getElementById('auth-modal').classList.remove('active');
}

function toggleAuthMode() {
    authMode = authMode === 'login' ? 'register' : 'login';
    updateAuthUI();
}

function updateAuthUI() {
    const title = document.getElementById('auth-title');
    const subtitle = document.getElementById('auth-subtitle');
    const switchLink = document.getElementById('auth-switch-text');
    const nameField = document.getElementById('name-field');
    const emailField = document.getElementById('email-field');
    const phoneField = document.getElementById('phone-field');
    const usernameField = document.getElementById('username-field');
    const usernameInput = document.getElementById('auth-username');
    const authError = document.getElementById('auth-error');

    // Clear error message
    authError.style.display = 'none';

    if (authMode === 'login') {
        title.textContent = 'Login to Marketplace';
        subtitle.textContent = 'Welcome back to the KJU community';
        switchLink.innerHTML = `Don't have an account? <a href="#" onclick="toggleAuthMode()">Sign Up</a>`;
        nameField.style.display = 'none';
        emailField.style.display = 'none';
        phoneField.style.display = 'none';
        usernameField.style.display = 'block';
        usernameInput.placeholder = 'Username or Email';
        usernameInput.removeAttribute('required');
    } else {
        title.textContent = 'Create an Account';
        subtitle.textContent = 'Join the Kristu Jayanti community';
        switchLink.innerHTML = `Already have an account? <a href="#" onclick="toggleAuthMode()">Login</a>`;
        nameField.style.display = 'block';
        emailField.style.display = 'block';
        phoneField.style.display = 'block';
        usernameField.style.display = 'block';
        usernameInput.placeholder = 'rahul_kju';
        usernameInput.setAttribute('required', 'true');
    }
}

async function handleAuth(event) {
    event.preventDefault();
    const authError = document.getElementById('auth-error');
    authError.style.display = 'none';
    authError.textContent = '';

    try {
        if (authMode === 'login') {
            // Login
            const username = document.getElementById('auth-username').value.trim();
            const password = document.getElementById('auth-password').value;

            if (!username || !password) {
                throw new Error('Please provide username/email and password');
            }

            console.log('🔍 Login attempt with:', { username: username.substring(0, 5) + '***' });

            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            console.log('📡 Response status:', response.status);
            console.log('📡 Content-Type:', response.headers.get('content-type'));

            const data = await response.json();
            console.log('📦 Response data:', data);

            if (data.success) {
                currentUser = {
                    id: data.user.id,
                    username: data.user.username,
                    email: data.user.email,
                    name: data.user.name,
                    phone: data.user.phone,
                    role: data.user.role,
                    token: data.token
                };
                localStorage.setItem('kjm_user', JSON.stringify(currentUser));
                localStorage.setItem('kjm_token', data.token);
                updateUserUI();
                closeAuthModal();
                alert('Login successful!');
            } else {
                authError.textContent = data.message || 'Login failed';
                authError.style.display = 'block';
            }
        } else {
            // Sign up
            const username = document.getElementById('auth-username').value.trim();
            const email = document.getElementById('auth-email').value.trim();
            const password = document.getElementById('auth-password').value;
            const name = document.getElementById('auth-name').value.trim();
            const phone = document.getElementById('auth-phone').value.trim();

            if (!username || !email || !password || !name) {
                throw new Error('Please fill in all required fields');
            }

            if (email && !email.includes('@')) {
                throw new Error('Please provide a valid email address');
            }

            console.log('🔍 Signup attempt with:', { username, email: email.split('@')[0] + '@***' });

            const response = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: username,
                    email: email,
                    password: password,
                    name: name,
                    phone: phone || null
                })
            });

            console.log('📡 Response status:', response.status);
            console.log('📡 Content-Type:', response.headers.get('content-type'));

            const data = await response.json();
            console.log('📦 Response data:', data);

            if (data.success) {
                currentUser = {
                    id: data.user.id,
                    username: data.user.username,
                    email: data.user.email,
                    name: data.user.name,
                    phone: data.user.phone || null,
                    role: data.user.role,
                    token: data.token
                };
                localStorage.setItem('kjm_user', JSON.stringify(currentUser));
                localStorage.setItem('kjm_token', data.token);
                updateUserUI();
                closeAuthModal();
                alert('Account created successfully!');
            } else {
                authError.textContent = data.message || 'Sign up failed';
                authError.style.display = 'block';
            }
        }
    } catch (err) {
        console.error('Auth error:', err);
        authError.textContent = err.message || 'An error occurred. Please try again.';
        authError.style.display = 'block';
    }
}

function updateUserUI() {
    const userDisplay = document.getElementById('user-display');
    const loginTrigger = document.querySelector('.login-trigger');
    const usernameText = document.getElementById('username-text');

    if (currentUser) {
        userDisplay.style.display = 'flex';
        loginTrigger.style.display = 'none';
        usernameText.textContent = currentUser.name.split(' ')[0];
    } else {
        userDisplay.style.display = 'none';
        loginTrigger.style.display = 'block';
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('kjm_user');
    updateUserUI();
}

// --- CHAT LOGIC ---
async function fetchMessages(productId) {
    try {
        const response = await fetch(`/api/messages/${productId}`);
        const messages = await response.json();
        renderMessages(productId, messages);
    } catch (err) {
        console.error('Chat error:', err);
    }
}

async function sendMessage(productId) {
    if (!currentUser) {
        openAuthModal('login');
        return;
    }

    const input = document.getElementById(`chat-input-${productId}`);
    const text = input.value.trim();
    if (!text) return;

    try {
        const response = await fetch('/api/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId, sender: currentUser.name, text })
        });
        const data = await response.json();
        if (data.success) {
            input.value = '';
            fetchMessages(productId);
        }
    } catch (err) {
        console.error('Send error:', err);
    }
}

function renderMessages(productId, messages) {
    const chatBox = document.getElementById(`chat-messages-${productId}`);
    if (!chatBox) return;

    if (messages.length === 0) {
        chatBox.innerHTML = '<p class="text-muted" style="text-align: center; margin-top: 2rem;">No messages yet. Start the conversation!</p>';
        return;
    }

    chatBox.innerHTML = messages.map(m => `
        <div class="chat-message ${m.sender === (currentUser ? currentUser.name : '') ? 'sent' : 'received'}">
            <div class="chat-message-info">${m.sender} • ${new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
            <div class="chat-text">${m.text}</div>
        </div>
    `).join('');
    
    chatBox.scrollTop = chatBox.scrollHeight;
}

console.log("Kristu Jayanti Marketplace Full-Stack Ready.");
