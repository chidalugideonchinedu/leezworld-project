// ===== LEEZ WORLD - COMPLETE 500+ PRODUCTS DATABASE =====

// Utility function to format price in Naira
function formatNaira(amount) {
    return '₦' + amount.toLocaleString('en-NG');
}

// Product Images from Pexels (Free to use)
const images = {
    sofa: [
        'https://images.pexels.com/photos/5848589/pexels-photo-5848589.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/6585598/pexels-photo-6585598.jpeg?auto=compress&cs=tinysrgb&w=600'
    ],
    bed: [
        'https://images.pexels.com/photos/1648768/pexels-photo-1648768.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/6782567/pexels-photo-6782567.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/6489083/pexels-photo-6489083.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/6585757/pexels-photo-6585757.jpeg?auto=compress&cs=tinysrgb&w=600'
    ],
    chair: [
        'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/116910/pexels-photo-116910.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/2082090/pexels-photo-2082090.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600'
    ],
    table: [
        'https://images.pexels.com/photos/6489117/pexels-photo-6489117.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/6489118/pexels-photo-6489118.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/6782351/pexels-photo-6782351.jpeg?auto=compress&cs=tinysrgb&w=600'
    ],
    lighting: [
        'https://images.pexels.com/photos/3659683/pexels-photo-3659683.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/6492403/pexels-photo-6492403.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/942527/pexels-photo-942527.jpeg?auto=compress&cs=tinysrgb&w=600'
    ],
    decor: [
        'https://images.pexels.com/photos/6207819/pexels-photo-6207819.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/6207818/pexels-photo-6207818.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/5824485/pexels-photo-5824485.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=600'
    ],
    kitchen: [
        'https://images.pexels.com/photos/6489122/pexels-photo-6489122.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/6489091/pexels-photo-6489091.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/3935333/pexels-photo-3935333.jpeg?auto=compress&cs=tinysrgb&w=600'
    ],
    outdoor: [
        'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/6489097/pexels-photo-6489097.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg?auto=compress&cs=tinysrgb&w=600'
    ],
    office: [
        'https://images.pexels.com/photos/6489128/pexels-photo-6489128.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/1957477/pexels-photo-1957477.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg?auto=compress&cs=tinysrgb&w=600'
    ],
    bathroom: [
        'https://images.pexels.com/photos/6489089/pexels-photo-6489089.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/6585600/pexels-photo-6585600.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/6782566/pexels-photo-6782566.jpeg?auto=compress&cs=tinysrgb&w=600'
    ],
    storage: [
        'https://images.pexels.com/photos/6489114/pexels-photo-6489114.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/6489127/pexels-photo-6489127.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/5824883/pexels-photo-5824883.jpeg?auto=compress&cs=tinysrgb&w=600'
    ],
    dining: [
        'https://images.pexels.com/photos/6489124/pexels-photo-6489124.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/6782566/pexels-photo-6782566.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/3144580/pexels-photo-3144580.jpeg?auto=compress&cs=tinysrgb&w=600'
    ]
};

// ===== COMPLETE 500+ PRODUCTS ARRAY =====
const allProducts = [
    
    // ===============================
    // LIVING ROOM (100 Products: 1-100)
    // ===============================
    { id: 1, name: "Royal Gold Velvet Sofa", price: 1250000, oldPrice: 1500000, category: "living-room", type: "sofa", material: "velvet", color: "gold", badge: "hot", rating: 4.9, reviews: 234, image: images.sofa[0] },
    { id: 2, name: "Italian Leather 7-Seater", price: 2100000, oldPrice: null, category: "living-room", type: "sofa", material: "leather", color: "brown", badge: "new", rating: 4.8, reviews: 189, image: images.sofa[1] },
    { id: 3, name: "Modern L-Shape Sectional", price: 980000, oldPrice: 1200000, category: "living-room", type: "sofa", material: "fabric", color: "gray", badge: "sale", rating: 4.7, reviews: 312, image: images.sofa[2] },
    { id: 4, name: "Classic Chesterfield Sofa", price: 1450000, oldPrice: null, category: "living-room", type: "sofa", material: "leather", color: "brown", badge: null, rating: 4.9, reviews: 156, image: images.sofa[3] },
    { id: 5, name: "Scandinavian 3-Seater", price: 680000, oldPrice: 850000, category: "living-room", type: "sofa", material: "fabric", color: "beige", badge: "sale", rating: 4.6, reviews: 278, image: images.sofa[4] },
    { id: 6, name: "Luxury Recliner Sofa Set", price: 1850000, oldPrice: null, category: "living-room", type: "sofa", material: "leather", color: "black", badge: "hot", rating: 4.8, reviews: 145, image: images.sofa[0] },
    { id: 7, name: "Marble Gold Center Table", price: 385000, oldPrice: 450000, category: "living-room", type: "table", material: "marble", color: "white", badge: "sale", rating: 4.7, reviews: 423, image: images.table[0] },
    { id: 8, name: "Glass Top Coffee Table", price: 245000, oldPrice: null, category: "living-room", type: "table", material: "glass", color: "gold", badge: null, rating: 4.5, reviews: 189, image: images.table[1] },
    { id: 9, name: "Wooden TV Console", price: 420000, oldPrice: 520000, category: "living-room", type: "table", material: "wood", color: "brown", badge: "sale", rating: 4.6, reviews: 267, image: images.table[2] },
    { id: 10, name: "Orange Accent Armchair", price: 285000, oldPrice: null, category: "living-room", type: "chair", material: "fabric", color: "orange", badge: "new", rating: 4.8, reviews: 134, image: images.chair[0] },
    { id: 11, name: "Velvet Accent Chair", price: 195000, oldPrice: 250000, category: "living-room", type: "chair", material: "velvet", color: "navy", badge: "sale", rating: 4.7, reviews: 198, image: images.chair[1] },
    { id: 12, name: "Wooden Rocking Chair", price: 165000, oldPrice: null, category: "living-room", type: "chair", material: "wood", color: "brown", badge: null, rating: 4.5, reviews: 145, image: images.chair[2] },
    { id: 13, name: "Modern Lounge Chair", price: 320000, oldPrice: 400000, category: "living-room", type: "chair", material: "leather", color: "black", badge: "sale", rating: 4.8, reviews: 212, image: images.chair[3] },
    { id: 14, name: "Ottoman Footstool", price: 85000, oldPrice: null, category: "living-room", type: "chair", material: "fabric", color: "gray", badge: null, rating: 4.4, reviews: 89, image: images.chair[0] },
    { id: 15, name: "Bookshelf Cabinet", price: 280000, oldPrice: 350000, category: "living-room", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.6, reviews: 167, image: images.storage[0] },
    { id: 16, name: "Wall Unit Entertainment Center", price: 750000, oldPrice: null, category: "living-room", type: "storage", material: "wood", color: "white", badge: "new", rating: 4.9, reviews: 78, image: images.storage[1] },
    { id: 17, name: "Floating Shelves Set", price: 65000, oldPrice: 85000, category: "living-room", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.5, reviews: 234, image: images.storage[0] },
    { id: 18, name: "Crystal Floor Lamp", price: 178000, oldPrice: null, category: "living-room", type: "lighting", material: "glass", color: "gold", badge: null, rating: 4.7, reviews: 145, image: images.lighting[0] },
    { id: 19, name: "Modern Arc Floor Lamp", price: 125000, oldPrice: 160000, category: "living-room", type: "lighting", material: "metal", color: "black", badge: "sale", rating: 4.6, reviews: 189, image: images.lighting[1] },
    { id: 20, name: "Table Lamp Set of 2", price: 95000, oldPrice: null, category: "living-room", type: "lighting", material: "glass", color: "white", badge: null, rating: 4.5, reviews: 267, image: images.lighting[2] },
    { id: 21, name: "Abstract Wall Art Set", price: 125000, oldPrice: 165000, category: "living-room", type: "decor", material: "canvas", color: "gold", badge: "sale", rating: 4.8, reviews: 312, image: images.decor[0] },
    { id: 22, name: "Decorative Vase Set", price: 45000, oldPrice: null, category: "living-room", type: "decor", material: "ceramic", color: "white", badge: null, rating: 4.6, reviews: 178, image: images.decor[1] },
    { id: 23, name: "Gold Frame Mirror", price: 195000, oldPrice: 250000, category: "living-room", type: "decor", material: "glass", color: "gold", badge: "sale", rating: 4.7, reviews: 145, image: images.decor[2] },
    { id: 24, name: "Luxury Area Rug 8x10", price: 380000, oldPrice: null, category: "living-room", type: "decor", material: "fabric", color: "gray", badge: "new", rating: 4.9, reviews: 89, image: images.decor[0] },
    { id: 25, name: "Throw Pillow Set of 4", price: 35000, oldPrice: 48000, category: "living-room", type: "decor", material: "fabric", color: "orange", badge: "sale", rating: 4.5, reviews: 456, image: images.decor[1] },
    { id: 26, name: "Premium Corner Sofa", price: 1650000, oldPrice: 2000000, category: "living-room", type: "sofa", material: "leather", color: "white", badge: "sale", rating: 4.8, reviews: 167, image: images.sofa[1] },
    { id: 27, name: "Modular Sofa System", price: 2250000, oldPrice: null, category: "living-room", type: "sofa", material: "fabric", color: "gray", badge: "new", rating: 4.9, reviews: 45, image: images.sofa[2] },
    { id: 28, name: "Convertible Sofa Bed", price: 580000, oldPrice: 720000, category: "living-room", type: "sofa", material: "fabric", color: "navy", badge: "sale", rating: 4.6, reviews: 289, image: images.sofa[3] },
    { id: 29, name: "Curved Sectional Sofa", price: 1980000, oldPrice: null, category: "living-room", type: "sofa", material: "velvet", color: "green", badge: "hot", rating: 4.8, reviews: 78, image: images.sofa[4] },
    { id: 30, name: "Minimalist 2-Seater", price: 450000, oldPrice: 580000, category: "living-room", type: "sofa", material: "fabric", color: "beige", badge: "sale", rating: 4.5, reviews: 345, image: images.sofa[0] },
    { id: 31, name: "Tufted Loveseat", price: 520000, oldPrice: null, category: "living-room", type: "sofa", material: "velvet", color: "pink", badge: null, rating: 4.7, reviews: 123, image: images.sofa[1] },
    { id: 32, name: "Mid-Century Sofa", price: 780000, oldPrice: 950000, category: "living-room", type: "sofa", material: "fabric", color: "orange", badge: "sale", rating: 4.6, reviews: 234, image: images.sofa[2] },
    { id: 33, name: "Oval Coffee Table", price: 185000, oldPrice: null, category: "living-room", type: "table", material: "wood", color: "brown", badge: null, rating: 4.5, reviews: 156, image: images.table[0] },
    { id: 34, name: "Nesting Tables Set", price: 145000, oldPrice: 185000, category: "living-room", type: "table", material: "metal", color: "gold", badge: "sale", rating: 4.6, reviews: 189, image: images.table[1] },
    { id: 35, name: "Lift Top Coffee Table", price: 265000, oldPrice: null, category: "living-room", type: "table", material: "wood", color: "black", badge: "new", rating: 4.7, reviews: 67, image: images.table[2] },
    { id: 36, name: "Console Table", price: 195000, oldPrice: 250000, category: "living-room", type: "table", material: "wood", color: "white", badge: "sale", rating: 4.5, reviews: 234, image: images.table[0] },
    { id: 37, name: "Side Table Set of 2", price: 125000, oldPrice: null, category: "living-room", type: "table", material: "metal", color: "gold", badge: null, rating: 4.6, reviews: 178, image: images.table[1] },
    { id: 38, name: "Swivel Accent Chair", price: 345000, oldPrice: 420000, category: "living-room", type: "chair", material: "velvet", color: "green", badge: "sale", rating: 4.8, reviews: 89, image: images.chair[0] },
    { id: 39, name: "Wingback Armchair", price: 385000, oldPrice: null, category: "living-room", type: "chair", material: "leather", color: "brown", badge: null, rating: 4.7, reviews: 145, image: images.chair[1] },
    { id: 40, name: "Papasan Chair", price: 165000, oldPrice: 210000, category: "living-room", type: "chair", material: "rattan", color: "beige", badge: "sale", rating: 4.5, reviews: 267, image: images.chair[2] },
    { id: 41, name: "Barrel Accent Chair", price: 275000, oldPrice: null, category: "living-room", type: "chair", material: "velvet", color: "navy", badge: null, rating: 4.6, reviews: 134, image: images.chair[3] },
    { id: 42, name: "Slipper Chair", price: 185000, oldPrice: 235000, category: "living-room", type: "chair", material: "fabric", color: "pink", badge: "sale", rating: 4.5, reviews: 178, image: images.chair[0] },
    { id: 43, name: "Club Chair", price: 320000, oldPrice: null, category: "living-room", type: "chair", material: "leather", color: "brown", badge: null, rating: 4.7, reviews: 98, image: images.chair[1] },
    { id: 44, name: "Egg Chair Replica", price: 450000, oldPrice: 580000, category: "living-room", type: "chair", material: "fabric", color: "gray", badge: "sale", rating: 4.8, reviews: 67, image: images.chair[2] },
    { id: 45, name: "Pouf Ottoman Set", price: 95000, oldPrice: null, category: "living-room", type: "chair", material: "fabric", color: "orange", badge: null, rating: 4.4, reviews: 234, image: images.chair[3] },
    { id: 46, name: "Floor Cushion Set", price: 55000, oldPrice: 72000, category: "living-room", type: "decor", material: "fabric", color: "gold", badge: "sale", rating: 4.3, reviews: 345, image: images.decor[0] },
    { id: 47, name: "Media Console Wide", price: 520000, oldPrice: null, category: "living-room", type: "storage", material: "wood", color: "black", badge: null, rating: 4.7, reviews: 123, image: images.storage[0] },
    { id: 48, name: "Display Cabinet Glass", price: 480000, oldPrice: 620000, category: "living-room", type: "storage", material: "glass", color: "gold", badge: "sale", rating: 4.6, reviews: 89, image: images.storage[1] },
    { id: 49, name: "Corner Shelf Unit", price: 145000, oldPrice: null, category: "living-room", type: "storage", material: "wood", color: "brown", badge: null, rating: 4.5, reviews: 178, image: images.storage[2] },
    { id: 50, name: "Magazine Rack Stand", price: 45000, oldPrice: 58000, category: "living-room", type: "storage", material: "metal", color: "black", badge: "sale", rating: 4.4, reviews: 267, image: images.storage[0] },
    { id: 51, name: "Ceiling Chandelier Crystal", price: 580000, oldPrice: null, category: "living-room", type: "lighting", material: "glass", color: "gold", badge: "hot", rating: 4.9, reviews: 145, image: images.lighting[0] },
    { id: 52, name: "Pendant Light Cluster", price: 285000, oldPrice: 350000, category: "living-room", type: "lighting", material: "metal", color: "black", badge: "sale", rating: 4.7, reviews: 189, image: images.lighting[1] },
    { id: 53, name: "Wall Sconce Set of 2", price: 125000, oldPrice: null, category: "living-room", type: "lighting", material: "metal", color: "gold", badge: null, rating: 4.6, reviews: 234, image: images.lighting[2] },
    { id: 54, name: "LED Strip Lighting Kit", price: 35000, oldPrice: 48000, category: "living-room", type: "lighting", material: "metal", color: "white", badge: "sale", rating: 4.5, reviews: 456, image: images.lighting[3] },
    { id: 55, name: "Tripod Floor Lamp", price: 165000, oldPrice: null, category: "living-room", type: "lighting", material: "wood", color: "brown", badge: null, rating: 4.6, reviews: 145, image: images.lighting[0] },
    { id: 56, name: "Wall Clock Oversized", price: 85000, oldPrice: 110000, category: "living-room", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.7, reviews: 289, image: images.decor[0] },
    { id: 57, name: "Sculpture Art Piece", price: 145000, oldPrice: null, category: "living-room", type: "decor", material: "ceramic", color: "white", badge: null, rating: 4.6, reviews: 89, image: images.decor[1] },
    { id: 58, name: "Photo Frame Set of 7", price: 55000, oldPrice: 72000, category: "living-room", type: "decor", material: "wood", color: "black", badge: "sale", rating: 4.5, reviews: 345, image: images.decor[2] },
    { id: 59, name: "Artificial Plant Large", price: 75000, oldPrice: null, category: "living-room", type: "decor", material: "fabric", color: "green", badge: null, rating: 4.4, reviews: 234, image: images.decor[3] },
    { id: 60, name: "Candle Holder Set", price: 35000, oldPrice: 45000, category: "living-room", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.5, reviews: 178, image: images.decor[0] },
    { id: 61, name: "Geometric Wall Shelf", price: 95000, oldPrice: null, category: "living-room", type: "storage", material: "metal", color: "black", badge: null, rating: 4.6, reviews: 123, image: images.storage[0] },
    { id: 62, name: "Woven Basket Set of 3", price: 45000, oldPrice: 58000, category: "living-room", type: "storage", material: "rattan", color: "beige", badge: "sale", rating: 4.4, reviews: 267, image: images.storage[1] },
    { id: 63, name: "Throw Blanket Chunky", price: 65000, oldPrice: null, category: "living-room", type: "decor", material: "fabric", color: "white", badge: null, rating: 4.7, reviews: 189, image: images.decor[0] },
    { id: 64, name: "Curtains Blackout Set", price: 85000, oldPrice: 110000, category: "living-room", type: "decor", material: "fabric", color: "gray", badge: "sale", rating: 4.6, reviews: 345, image: images.decor[1] },
    { id: 65, name: "Rug Runner 3x10", price: 145000, oldPrice: null, category: "living-room", type: "decor", material: "fabric", color: "beige", badge: null, rating: 4.5, reviews: 156, image: images.decor[2] },
    { id: 66, name: "Sheer Curtain Set", price: 55000, oldPrice: 72000, category: "living-room", type: "decor", material: "fabric", color: "white", badge: "sale", rating: 4.4, reviews: 234, image: images.decor[3] },
    { id: 67, name: "Velvet Curtains Luxury", price: 125000, oldPrice: null, category: "living-room", type: "decor", material: "velvet", color: "navy", badge: "new", rating: 4.8, reviews: 78, image: images.decor[0] },
    { id: 68, name: "Fireplace Electric", price: 350000, oldPrice: 450000, category: "living-room", type: "decor", material: "metal", color: "black", badge: "sale", rating: 4.7, reviews: 89, image: images.decor[1] },
    { id: 69, name: "Bean Bag Chair XL", price: 125000, oldPrice: null, category: "living-room", type: "chair", material: "fabric", color: "gray", badge: null, rating: 4.5, reviews: 234, image: images.chair[0] },
    { id: 70, name: "Gaming Chair Premium", price: 285000, oldPrice: 350000, category: "living-room", type: "chair", material: "leather", color: "black", badge: "sale", rating: 4.6, reviews: 145, image: images.chair[1] },
    { id: 71, name: "Massage Recliner Chair", price: 680000, oldPrice: null, category: "living-room", type: "chair", material: "leather", color: "brown", badge: "hot", rating: 4.9, reviews: 67, image: images.chair[2] },
    { id: 72, name: "Zero Gravity Recliner", price: 450000, oldPrice: 580000, category: "living-room", type: "chair", material: "fabric", color: "gray", badge: "sale", rating: 4.7, reviews: 123, image: images.chair[3] },
    { id: 73, name: "Power Lift Recliner", price: 520000, oldPrice: null, category: "living-room", type: "chair", material: "fabric", color: "beige", badge: null, rating: 4.6, reviews: 89, image: images.chair[0] },
    { id: 74, name: "Theater Seating 3-Seat", price: 1250000, oldPrice: 1500000, category: "living-room", type: "sofa", material: "leather", color: "black", badge: "sale", rating: 4.8, reviews: 56, image: images.sofa[0] },
    { id: 75, name: "Daybed with Trundle", price: 580000, oldPrice: null, category: "living-room", type: "sofa", material: "fabric", color: "gray", badge: null, rating: 4.6, reviews: 134, image: images.sofa[1] },
    { id: 76, name: "Futon Sofa Bed", price: 380000, oldPrice: 480000, category: "living-room", type: "sofa", material: "fabric", color: "navy", badge: "sale", rating: 4.5, reviews: 267, image: images.sofa[2] },
    { id: 77, name: "Sleeper Sectional", price: 1450000, oldPrice: null, category: "living-room", type: "sofa", material: "fabric", color: "gray", badge: "new", rating: 4.8, reviews: 45, image: images.sofa[3] },
    { id: 78, name: "Outdoor Indoor Sofa", price: 780000, oldPrice: 950000, category: "living-room", type: "sofa", material: "fabric", color: "beige", badge: "sale", rating: 4.6, reviews: 89, image: images.sofa[4] },
    { id: 79, name: "Settee Bench", price: 320000, oldPrice: null, category: "living-room", type: "sofa", material: "velvet", color: "green", badge: null, rating: 4.5, reviews: 123, image: images.sofa[0] },
    { id: 80, name: "Chaise Lounge", price: 450000, oldPrice: 580000, category: "living-room", type: "sofa", material: "velvet", color: "pink", badge: "sale", rating: 4.7, reviews: 156, image: images.sofa[1] },
    { id: 81, name: "Round Side Table Marble", price: 165000, oldPrice: null, category: "living-room", type: "table", material: "marble", color: "white", badge: null, rating: 4.6, reviews: 189, image: images.table[0] },
    { id: 82, name: "C-Table Laptop Stand", price: 85000, oldPrice: 110000, category: "living-room", type: "table", material: "metal", color: "gold", badge: "sale", rating: 4.5, reviews: 234, image: images.table[1] },
    { id: 83, name: "Drum Coffee Table", price: 285000, oldPrice: null, category: "living-room", type: "table", material: "metal", color: "gold", badge: "new", rating: 4.7, reviews: 78, image: images.table[2] },
    { id: 84, name: "Waterfall Coffee Table", price: 450000, oldPrice: 580000, category: "living-room", type: "table", material: "glass", color: "white", badge: "sale", rating: 4.8, reviews: 67, image: images.table[0] },
    { id: 85, name: "Trunk Coffee Table", price: 320000, oldPrice: null, category: "living-room", type: "table", material: "wood", color: "brown", badge: null, rating: 4.6, reviews: 145, image: images.table[1] },
    { id: 86, name: "Pedestal Side Table", price: 125000, oldPrice: 160000, category: "living-room", type: "table", material: "marble", color: "black", badge: "sale", rating: 4.5, reviews: 178, image: images.table[2] },
    { id: 87, name: "Accent Table Gold", price: 95000, oldPrice: null, category: "living-room", type: "table", material: "metal", color: "gold", badge: null, rating: 4.4, reviews: 234, image: images.table[0] },
    { id: 88, name: "Mirrored Side Table", price: 185000, oldPrice: 235000, category: "living-room", type: "table", material: "glass", color: "gold", badge: "sale", rating: 4.6, reviews: 123, image: images.table[1] },
    { id: 89, name: "Plant Stand Table", price: 65000, oldPrice: null, category: "living-room", type: "table", material: "metal", color: "black", badge: null, rating: 4.3, reviews: 289, image: images.table[2] },
    { id: 90, name: "Sofa Table Long", price: 245000, oldPrice: 310000, category: "living-room", type: "table", material: "wood", color: "brown", badge: "sale", rating: 4.5, reviews: 156, image: images.table[0] },
    { id: 91, name: "TV Stand Floating", price: 285000, oldPrice: null, category: "living-room", type: "storage", material: "wood", color: "white", badge: "new", rating: 4.7, reviews: 89, image: images.storage[0] },
    { id: 92, name: "Record Player Console", price: 380000, oldPrice: 480000, category: "living-room", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.6, reviews: 67, image: images.storage[1] },
    { id: 93, name: "Ladder Shelf 5-Tier", price: 145000, oldPrice: null, category: "living-room", type: "storage", material: "wood", color: "black", badge: null, rating: 4.5, reviews: 234, image: images.storage[2] },
    { id: 94, name: "Cube Storage Organizer", price: 185000, oldPrice: 235000, category: "living-room", type: "storage", material: "wood", color: "white", badge: "sale", rating: 4.4, reviews: 178, image: images.storage[0] },
    { id: 95, name: "Bar Cabinet with Wine", price: 450000, oldPrice: null, category: "living-room", type: "storage", material: "wood", color: "brown", badge: null, rating: 4.7, reviews: 89, image: images.storage[1] },
    { id: 96, name: "Credenza Mid-Century", price: 520000, oldPrice: 650000, category: "living-room", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.8, reviews: 56, image: images.storage[2] },
    { id: 97, name: "Buffet Sideboard", price: 480000, oldPrice: null, category: "living-room", type: "storage", material: "wood", color: "white", badge: null, rating: 4.6, reviews: 123, image: images.storage[0] },
    { id: 98, name: "Entry Table with Drawers", price: 285000, oldPrice: 350000, category: "living-room", type: "storage", material: "wood", color: "black", badge: "sale", rating: 4.5, reviews: 167, image: images.storage[1] },
    { id: 99, name: "Hall Tree with Bench", price: 320000, oldPrice: null, category: "living-room", type: "storage", material: "wood", color: "brown", badge: null, rating: 4.6, reviews: 89, image: images.storage[2] },
    { id: 100, name: "Coat Rack Stand", price: 85000, oldPrice: 110000, category: "living-room", type: "storage", material: "metal", color: "black", badge: "sale", rating: 4.4, reviews: 234, image: images.storage[0] },

    { id: 101, name: "King Size Platform Bed", price: 850000, oldPrice: 1050000, category: "bedroom", type: "bed", material: "wood", color: "brown", badge: "sale", rating: 4.8, reviews: 234, image: images.bed[0] },
    { id: 102, name: "Upholstered Queen Bed", price: 680000, oldPrice: null, category: "bedroom", type: "bed", material: "fabric", color: "gray", badge: "new", rating: 4.7, reviews: 178, image: images.bed[1] },
    { id: 103, name: "Canopy King Bed", price: 1250000, oldPrice: 1500000, category: "bedroom", type: "bed", material: "wood", color: "black", badge: "sale", rating: 4.9, reviews: 89, image: images.bed[2] },
    { id: 104, name: "Storage Platform Bed", price: 720000, oldPrice: null, category: "bedroom", type: "bed", material: "wood", color: "white", badge: null, rating: 4.6, reviews: 267, image: images.bed[3] },
    { id: 105, name: "Tufted Headboard Bed", price: 580000, oldPrice: 720000, category: "bedroom", type: "bed", material: "velvet", color: "navy", badge: "sale", rating: 4.7, reviews: 156, image: images.bed[0] },
    { id: 106, name: "Panel Bed Frame King", price: 520000, oldPrice: null, category: "bedroom", type: "bed", material: "wood", color: "brown", badge: null, rating: 4.6, reviews: 189, image: images.bed[1] },
    { id: 107, name: "Sleigh Bed Queen", price: 780000, oldPrice: 950000, category: "bedroom", type: "bed", material: "wood", color: "brown", badge: "sale", rating: 4.8, reviews: 123, image: images.bed[2] },
    { id: 108, name: "Poster Bed King", price: 1450000, oldPrice: null, category: "bedroom", type: "bed", material: "wood", color: "black", badge: "hot", rating: 4.9, reviews: 67, image: images.bed[3] },
    { id: 109, name: "Low Profile Bed", price: 450000, oldPrice: 580000, category: "bedroom", type: "bed", material: "wood", color: "white", badge: "sale", rating: 4.5, reviews: 234, image: images.bed[0] },
    { id: 110, name: "Floating Bed Frame", price: 680000, oldPrice: null, category: "bedroom", type: "bed", material: "wood", color: "brown", badge: "new", rating: 4.7, reviews: 89, image: images.bed[1] },
    { id: 111, name: "Metal Bed Frame King", price: 350000, oldPrice: 450000, category: "bedroom", type: "bed", material: "metal", color: "black", badge: "sale", rating: 4.6, reviews: 178, image: images.bed[2] },
    { id: 112, name: "Velvet Bed Frame Queen", price: 620000, oldPrice: null, category: "bedroom", type: "bed", material: "velvet", color: "pink", badge: null, rating: 4.7, reviews: 145, image: images.bed[3] },
    { id: 113, name: "Wingback Bed King", price: 850000, oldPrice: 1050000, category: "bedroom", type: "bed", material: "fabric", color: "gray", badge: "sale", rating: 4.8, reviews: 89, image: images.bed[0] },
    { id: 114, name: "Bookcase Headboard Bed", price: 720000, oldPrice: null, category: "bedroom", type: "bed", material: "wood", color: "brown", badge: null, rating: 4.6, reviews: 156, image: images.bed[1] },
    { id: 115, name: "LED Bed Frame King", price: 980000, oldPrice: 1200000, category: "bedroom", type: "bed", material: "wood", color: "white", badge: "sale", rating: 4.8, reviews: 67, image: images.bed[2] },
    { id: 116, name: "6-Drawer Dresser", price: 420000, oldPrice: null, category: "bedroom", type: "storage", material: "wood", color: "brown", badge: null, rating: 4.6, reviews: 234, image: images.storage[0] },
    { id: 117, name: "Wardrobe 3-Door", price: 650000, oldPrice: 820000, category: "bedroom", type: "storage", material: "wood", color: "white", badge: "sale", rating: 4.8, reviews: 145, image: images.storage[1] },
    { id: 118, name: "Chest of Drawers 5", price: 350000, oldPrice: null, category: "bedroom", type: "storage", material: "wood", color: "brown", badge: null, rating: 4.5, reviews: 189, image: images.storage[2] },
    { id: 119, name: "Armoire Wardrobe", price: 780000, oldPrice: 950000, category: "bedroom", type: "storage", material: "wood", color: "black", badge: "sale", rating: 4.7, reviews: 78, image: images.storage[0] },
    { id: 120, name: "Lingerie Chest Tall", price: 285000, oldPrice: null, category: "bedroom", type: "storage", material: "wood", color: "white", badge: null, rating: 4.5, reviews: 167, image: images.storage[1] },
    { id: 121, name: "Nightstand Set of 2", price: 185000, oldPrice: 235000, category: "bedroom", type: "table", material: "wood", color: "brown", badge: "sale", rating: 4.6, reviews: 312, image: images.table[0] },
    { id: 122, name: "Nightstand with USB", price: 145000, oldPrice: null, category: "bedroom", type: "table", material: "wood", color: "white", badge: "new", rating: 4.7, reviews: 145, image: images.table[1] },
    { id: 123, name: "Floating Nightstand Set", price: 125000, oldPrice: 160000, category: "bedroom", type: "table", material: "wood", color: "black", badge: "sale", rating: 4.5, reviews: 234, image: images.table[2] },
    { id: 124, name: "Round Nightstand", price: 95000, oldPrice: null, category: "bedroom", type: "table", material: "metal", color: "gold", badge: null, rating: 4.4, reviews: 178, image: images.table[0] },
    { id: 125, name: "Vanity Table with Mirror", price: 380000, oldPrice: 480000, category: "bedroom", type: "table", material: "wood", color: "white", badge: "sale", rating: 4.7, reviews: 189, image: images.table[1] },
    { id: 126, name: "Makeup Vanity Set", price: 285000, oldPrice: null, category: "bedroom", type: "table", material: "wood", color: "gold", badge: "new", rating: 4.8, reviews: 78, image: images.table[2] },
    { id: 127, name: "Hollywood Vanity", price: 450000, oldPrice: 580000, category: "bedroom", type: "table", material: "wood", color: "white", badge: "sale", rating: 4.8, reviews: 67, image: images.table[0] },
    { id: 128, name: "Corner Vanity Desk", price: 320000, oldPrice: null, category: "bedroom", type: "table", material: "wood", color: "pink", badge: null, rating: 4.6, reviews: 123, image: images.table[1] },
    { id: 129, name: "Bedroom Bench Tufted", price: 145000, oldPrice: 185000, category: "bedroom", type: "chair", material: "velvet", color: "pink", badge: "sale", rating: 4.5, reviews: 167, image: images.chair[0] },
    { id: 130, name: "Reading Corner Chair", price: 265000, oldPrice: null, category: "bedroom", type: "chair", material: "fabric", color: "beige", badge: null, rating: 4.6, reviews: 134, image: images.chair[1] },
    { id: 131, name: "Vanity Stool Velvet", price: 85000, oldPrice: 110000, category: "bedroom", type: "chair", material: "velvet", color: "gold", badge: "sale", rating: 4.5, reviews: 234, image: images.chair[2] },
    { id: 132, name: "Accent Chair Bedroom", price: 285000, oldPrice: null, category: "bedroom", type: "chair", material: "velvet", color: "navy", badge: null, rating: 4.6, reviews: 145, image: images.chair[3] },
    { id: 133, name: "Chaise Lounge Bedroom", price: 380000, oldPrice: 480000, category: "bedroom", type: "chair", material: "velvet", color: "pink", badge: "sale", rating: 4.7, reviews: 89, image: images.chair[0] },
    { id: 134, name: "Window Seat Bench", price: 185000, oldPrice: null, category: "bedroom", type: "chair", material: "fabric", color: "gray", badge: null, rating: 4.5, reviews: 178, image: images.chair[1] },
    { id: 135, name: "Bedside Lamp Set", price: 85000, oldPrice: 110000, category: "bedroom", type: "lighting", material: "glass", color: "gold", badge: "sale", rating: 4.7, reviews: 289, image: images.lighting[0] },
    { id: 136, name: "Table Lamp Modern", price: 65000, oldPrice: null, category: "bedroom", type: "lighting", material: "metal", color: "black", badge: null, rating: 4.5, reviews: 234, image: images.lighting[1] },
    { id: 137, name: "Touch Lamp Dimmable", price: 55000, oldPrice: 72000, category: "bedroom", type: "lighting", material: "glass", color: "white", badge: "sale", rating: 4.6, reviews: 178, image: images.lighting[2] },
    { id: 138, name: "Ceiling Pendant Light", price: 125000, oldPrice: null, category: "bedroom", type: "lighting", material: "metal", color: "black", badge: null, rating: 4.6, reviews: 145, image: images.lighting[3] },
    { id: 139, name: "Chandelier Bedroom", price: 285000, oldPrice: 350000, category: "bedroom", type: "lighting", material: "glass", color: "gold", badge: "sale", rating: 4.8, reviews: 89, image: images.lighting[0] },
    { id: 140, name: "Wall Sconce Bedroom", price: 75000, oldPrice: null, category: "bedroom", type: "lighting", material: "metal", color: "gold", badge: null, rating: 4.5, reviews: 167, image: images.lighting[1] },
    { id: 141, name: "Full Length Mirror", price: 195000, oldPrice: 250000, category: "bedroom", type: "decor", material: "glass", color: "gold", badge: "sale", rating: 4.8, reviews: 234, image: images.decor[2] },
    { id: 142, name: "Standing Mirror Oval", price: 165000, oldPrice: null, category: "bedroom", type: "decor", material: "glass", color: "black", badge: null, rating: 4.6, reviews: 145, image: images.decor[0] },
    { id: 143, name: "Wall Mirror Round", price: 85000, oldPrice: 110000, category: "bedroom", type: "decor", material: "glass", color: "gold", badge: "sale", rating: 4.5, reviews: 267, image: images.decor[1] },
    { id: 144, name: "Decorative Throw Blanket", price: 35000, oldPrice: null, category: "bedroom", type: "decor", material: "fabric", color: "gray", badge: null, rating: 4.5, reviews: 456, image: images.decor[2] },
    { id: 145, name: "Bed Sheet Set King", price: 65000, oldPrice: 85000, category: "bedroom", type: "decor", material: "fabric", color: "white", badge: "sale", rating: 4.7, reviews: 567, image: images.decor[3] },
    { id: 146, name: "Duvet Cover Set", price: 85000, oldPrice: null, category: "bedroom", type: "decor", material: "fabric", color: "gray", badge: null, rating: 4.6, reviews: 345, image: images.decor[0] },
    { id: 147, name: "Comforter Set Luxury", price: 145000, oldPrice: 185000, category: "bedroom", type: "decor", material: "fabric", color: "white", badge: "sale", rating: 4.8, reviews: 234, image: images.decor[1] },
    { id: 148, name: "Memory Foam Pillows Set", price: 45000, oldPrice: null, category: "bedroom", type: "decor", material: "fabric", color: "white", badge: null, rating: 4.8, reviews: 678, image: images.decor[2] },
    { id: 149, name: "Body Pillow Long", price: 35000, oldPrice: 48000, category: "bedroom", type: "decor", material: "fabric", color: "white", badge: "sale", rating: 4.5, reviews: 234, image: images.decor[3] },
    { id: 150, name: "Mattress Topper King", price: 125000, oldPrice: null, category: "bedroom", type: "decor", material: "fabric", color: "white", badge: null, rating: 4.7, reviews: 189, image: images.decor[0] },
    { id: 151, name: "Bedroom Rug 8x10", price: 285000, oldPrice: 350000, category: "bedroom", type: "decor", material: "fabric", color: "beige", badge: "sale", rating: 4.6, reviews: 145, image: images.decor[1] },
    { id: 152, name: "Bedside Rug Set of 2", price: 85000, oldPrice: null, category: "bedroom", type: "decor", material: "fabric", color: "gray", badge: null, rating: 4.5, reviews: 234, image: images.decor[2] },
    { id: 153, name: "Jewelry Organizer Stand", price: 45000, oldPrice: 58000, category: "bedroom", type: "storage", material: "wood", color: "white", badge: "sale", rating: 4.4, reviews: 189, image: images.storage[0] },
    { id: 154, name: "Jewelry Box Large", price: 35000, oldPrice: null, category: "bedroom", type: "storage", material: "leather", color: "pink", badge: null, rating: 4.5, reviews: 267, image: images.storage[1] },
    { id: 155, name: "Closet Organizer System", price: 450000, oldPrice: 580000, category: "bedroom", type: "storage", material: "wood", color: "white", badge: "sale", rating: 4.7, reviews: 89, image: images.storage[2] },
    { id: 156, name: "Shoe Rack Closet", price: 85000, oldPrice: null, category: "bedroom", type: "storage", material: "metal", color: "black", badge: null, rating: 4.4, reviews: 234, image: images.storage[0] },
    { id: 157, name: "Tie Rack Holder", price: 25000, oldPrice: 35000, category: "bedroom", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.3, reviews: 145, image: images.storage[1] },
    { id: 158, name: "Belt Organizer", price: 18000, oldPrice: null, category: "bedroom", type: "storage", material: "fabric", color: "black", badge: null, rating: 4.2, reviews: 189, image: images.storage[2] },
    { id: 159, name: "Under Bed Storage", price: 45000, oldPrice: 58000, category: "bedroom", type: "storage", material: "fabric", color: "gray", badge: "sale", rating: 4.4, reviews: 267, image: images.storage[0] },
    { id: 160, name: "Blanket Storage Box", price: 55000, oldPrice: null, category: "bedroom", type: "storage", material: "fabric", color: "beige", badge: null, rating: 4.5, reviews: 178, image: images.storage[1] },
    { id: 161, name: "Double Dresser Wide", price: 520000, oldPrice: 650000, category: "bedroom", type: "storage", material: "wood", color: "white", badge: "sale", rating: 4.7, reviews: 89, image: images.storage[2] },
    { id: 162, name: "Media Chest Bedroom", price: 380000, oldPrice: null, category: "bedroom", type: "storage", material: "wood", color: "brown", badge: null, rating: 4.6, reviews: 123, image: images.storage[0] },
    { id: 163, name: "Corner Wardrobe", price: 580000, oldPrice: 720000, category: "bedroom", type: "storage", material: "wood", color: "white", badge: "sale", rating: 4.7, reviews: 67, image: images.storage[1] },
    { id: 164, name: "Walk-in Closet System", price: 1250000, oldPrice: null, category: "bedroom", type: "storage", material: "wood", color: "white", badge: "hot", rating: 4.9, reviews: 34, image: images.storage[2] },
    { id: 165, name: "Headboard Only King", price: 285000, oldPrice: 350000, category: "bedroom", type: "bed", material: "velvet", color: "gray", badge: "sale", rating: 4.6, reviews: 156, image: images.bed[0] },
    { id: 166, name: "Headboard Tufted Queen", price: 220000, oldPrice: null, category: "bedroom", type: "bed", material: "fabric", color: "beige", badge: null, rating: 4.5, reviews: 189, image: images.bed[1] },
    { id: 167, name: "Headboard Wood Panel", price: 185000, oldPrice: 235000, category: "bedroom", type: "bed", material: "wood", color: "brown", badge: "sale", rating: 4.6, reviews: 145, image: images.bed[2] },
    { id: 168, name: "Footboard Storage", price: 165000, oldPrice: null, category: "bedroom", type: "bed", material: "wood", color: "black", badge: null, rating: 4.4, reviews: 123, image: images.bed[3] },
    { id: 169, name: "Adjustable Bed Base", price: 580000, oldPrice: 720000, category: "bedroom", type: "bed", material: "metal", color: "black", badge: "sale", rating: 4.7, reviews: 89, image: images.bed[0] },
    { id: 170, name: "Box Spring King", price: 185000, oldPrice: null, category: "bedroom", type: "bed", material: "fabric", color: "white", badge: null, rating: 4.5, reviews: 234, image: images.bed[1] },
    { id: 171, name: "Bed Frame Slats", price: 85000, oldPrice: 110000, category: "bedroom", type: "bed", material: "wood", color: "brown", badge: "sale", rating: 4.4, reviews: 178, image: images.bed[2] },
    { id: 172, name: "Trundle Bed Guest", price: 380000, oldPrice: null, category: "bedroom", type: "bed", material: "wood", color: "white", badge: null, rating: 4.6, reviews: 145, image: images.bed[3] },
    { id: 173, name: "Bunk Bed Twin", price: 450000, oldPrice: 580000, category: "bedroom", type: "bed", material: "wood", color: "brown", badge: "sale", rating: 4.5, reviews: 178, image: images.bed[0] },
    { id: 174, name: "Loft Bed with Desk", price: 520000, oldPrice: null, category: "bedroom", type: "bed", material: "metal", color: "black", badge: "new", rating: 4.7, reviews: 89, image: images.bed[1] },
    { id: 175, name: "Murphy Wall Bed", price: 850000, oldPrice: 1050000, category: "bedroom", type: "bed", material: "wood", color: "white", badge: "sale", rating: 4.8, reviews: 56, image: images.bed[2] },
    { id: 176, name: "Daybed with Storage", price: 450000, oldPrice: null, category: "bedroom", type: "bed", material: "wood", color: "brown", badge: null, rating: 4.6, reviews: 123, image: images.bed[3] },
    { id: 177, name: "Folding Guest Bed", price: 185000, oldPrice: 235000, category: "bedroom", type: "bed", material: "metal", color: "black", badge: "sale", rating: 4.4, reviews: 167, image: images.bed[0] },
    { id: 178, name: "Kids Bed Frame", price: 285000, oldPrice: null, category: "bedroom", type: "bed", material: "wood", color: "white", badge: null, rating: 4.5, reviews: 234, image: images.bed[1] },
    { id: 179, name: "Toddler Bed Guard", price: 35000, oldPrice: 48000, category: "bedroom", type: "bed", material: "wood", color: "white", badge: "sale", rating: 4.3, reviews: 289, image: images.bed[2] },
    { id: 180, name: "Bed Canopy Curtains", price: 55000, oldPrice: null, category: "bedroom", type: "decor", material: "fabric", color: "white", badge: null, rating: 4.4, reviews: 178, image: images.decor[0] },
    { id: 181, name: "Blackout Curtains Bedroom", price: 85000, oldPrice: 110000, category: "bedroom", type: "decor", material: "fabric", color: "gray", badge: "sale", rating: 4.6, reviews: 345, image: images.decor[1] },
    { id: 182, name: "Sheer Curtains Bedroom", price: 55000, oldPrice: null, category: "bedroom", type: "decor", material: "fabric", color: "white", badge: null, rating: 4.4, reviews: 267, image: images.decor[2] },
    { id: 183, name: "Curtain Rod Set", price: 35000, oldPrice: 48000, category: "bedroom", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.3, reviews: 189, image: images.decor[3] },
    { id: 184, name: "Wall Art Bedroom Set", price: 125000, oldPrice: null, category: "bedroom", type: "decor", material: "canvas", color: "gold", badge: null, rating: 4.7, reviews: 145, image: images.decor[0] },
    { id: 185, name: "Photo Frames Set of 5", price: 45000, oldPrice: 58000, category: "bedroom", type: "decor", material: "wood", color: "black", badge: "sale", rating: 4.4, reviews: 234, image: images.decor[1] },
    { id: 186, name: "Decorative Pillows Set", price: 55000, oldPrice: null, category: "bedroom", type: "decor", material: "fabric", color: "beige", badge: null, rating: 4.5, reviews: 189, image: images.decor[2] },
    { id: 187, name: "Bed Throw Runner", price: 35000, oldPrice: 48000, category: "bedroom", type: "decor", material: "fabric", color: "gold", badge: "sale", rating: 4.4, reviews: 145, image: images.decor[3] },
    { id: 188, name: "Alarm Clock Digital", price: 25000, oldPrice: null, category: "bedroom", type: "decor", material: "metal", color: "black", badge: null, rating: 4.3, reviews: 267, image: images.decor[0] },
    { id: 189, name: "Diffuser Essential Oil", price: 35000, oldPrice: 48000, category: "bedroom", type: "decor", material: "glass", color: "white", badge: "sale", rating: 4.5, reviews: 234, image: images.decor[1] },
    { id: 190, name: "Humidifier Bedroom", price: 45000, oldPrice: null, category: "bedroom", type: "decor", material: "metal", color: "white", badge: null, rating: 4.4, reviews: 178, image: images.decor[2] },
    { id: 191, name: "Sound Machine Sleep", price: 28000, oldPrice: 38000, category: "bedroom", type: "decor", material: "metal", color: "white", badge: "sale", rating: 4.5, reviews: 189, image: images.decor[3] },
    { id: 192, name: "Reading Light Clip", price: 15000, oldPrice: null, category: "bedroom", type: "lighting", material: "metal", color: "black", badge: null, rating: 4.3, reviews: 234, image: images.lighting[0] },
    { id: 193, name: "Night Light Plug-in", price: 8000, oldPrice: 12000, category: "bedroom", type: "lighting", material: "metal", color: "white", badge: "sale", rating: 4.2, reviews: 345, image: images.lighting[1] },
    { id: 194, name: "String Lights Fairy", price: 18000, oldPrice: null, category: "bedroom", type: "lighting", material: "metal", color: "gold", badge: null, rating: 4.4, reviews: 267, image: images.lighting[2] },
    { id: 195, name: "Salt Lamp Himalayan", price: 35000, oldPrice: 48000, category: "bedroom", type: "lighting", material: "glass", color: "orange", badge: "sale", rating: 4.5, reviews: 189, image: images.lighting[3] },
    { id: 196, name: "LED Light Strip", price: 25000, oldPrice: null, category: "bedroom", type: "lighting", material: "metal", color: "white", badge: null, rating: 4.3, reviews: 234, image: images.lighting[0] },
    { id: 197, name: "Motion Sensor Light", price: 18000, oldPrice: 25000, category: "bedroom", type: "lighting", material: "metal", color: "white", badge: "sale", rating: 4.2, reviews: 178, image: images.lighting[1] },
    { id: 198, name: "Smart Bulb Set", price: 35000, oldPrice: null, category: "bedroom", type: "lighting", material: "glass", color: "white", badge: null, rating: 4.4, reviews: 189, image: images.lighting[2] },
    { id: 199, name: "Ceiling Fan with Light", price: 185000, oldPrice: 235000, category: "bedroom", type: "lighting", material: "metal", color: "black", badge: "sale", rating: 4.6, reviews: 145, image: images.lighting[3] },
    { id: 200, name: "Floor Fan Standing", price: 65000, oldPrice: null, category: "bedroom", type: "decor", material: "metal", color: "white", badge: null, rating: 4.4, reviews: 234, image: images.decor[0] },

    // ===============================
    // KITCHEN (80 Products: 201-280)
    // ===============================
    { id: 201, name: "Kitchen Island Cart", price: 485000, oldPrice: 620000, category: "kitchen", type: "table", material: "wood", color: "brown", badge: "sale", rating: 4.7, reviews: 189, image: images.kitchen[0] },
    { id: 202, name: "Bar Stool Set of 3", price: 245000, oldPrice: null, category: "kitchen", type: "chair", material: "metal", color: "black", badge: null, rating: 4.6, reviews: 267, image: images.chair[0] },
    { id: 203, name: "Counter Height Stools", price: 185000, oldPrice: 240000, category: "kitchen", type: "chair", material: "wood", color: "brown", badge: "sale", rating: 4.5, reviews: 178, image: images.chair[1] },
    { id: 204, name: "Kitchen Cabinet Set", price: 1250000, oldPrice: null, category: "kitchen", type: "storage", material: "wood", color: "white", badge: "new", rating: 4.9, reviews: 45, image: images.storage[0] },
    { id: 205, name: "Pantry Storage Cabinet", price: 380000, oldPrice: 480000, category: "kitchen", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.6, reviews: 134, image: images.storage[1] },
    { id: 206, name: "Spice Rack Organizer", price: 25000, oldPrice: null, category: "kitchen", type: "storage", material: "metal", color: "black", badge: null, rating: 4.5, reviews: 456, image: images.storage[0] },
    { id: 207, name: "Kitchen Pendant Light Set", price: 145000, oldPrice: 185000, category: "kitchen", type: "lighting", material: "metal", color: "gold", badge: "sale", rating: 4.7, reviews: 189, image: images.lighting[0] },
    { id: 208, name: "Under Cabinet Lights", price: 45000, oldPrice: null, category: "kitchen", type: "lighting", material: "metal", color: "white", badge: null, rating: 4.6, reviews: 234, image: images.lighting[1] },
    { id: 209, name: "Ceramic Dinnerware Set", price: 85000, oldPrice: 110000, category: "kitchen", type: "decor", material: "ceramic", color: "white", badge: "sale", rating: 4.8, reviews: 345, image: images.decor[0] },
    { id: 210, name: "Cutlery Set 24pc", price: 65000, oldPrice: null, category: "kitchen", type: "decor", material: "metal", color: "gold", badge: null, rating: 4.7, reviews: 267, image: images.decor[1] },
    { id: 211, name: "Glass Storage Containers", price: 35000, oldPrice: 48000, category: "kitchen", type: "storage", material: "glass", color: "white", badge: "sale", rating: 4.5, reviews: 389, image: images.storage[0] },
    { id: 212, name: "Wine Rack Cabinet", price: 185000, oldPrice: null, category: "kitchen", type: "storage", material: "wood", color: "brown", badge: null, rating: 4.6, reviews: 123, image: images.storage[1] },
    { id: 213, name: "Kitchen Mat Set", price: 28000, oldPrice: 38000, category: "kitchen", type: "decor", material: "fabric", color: "gray", badge: "sale", rating: 4.4, reviews: 278, image: images.decor[0] },
    { id: 214, name: "Pot Rack Hanging", price: 75000, oldPrice: null, category: "kitchen", type: "storage", material: "metal", color: "black", badge: null, rating: 4.5, reviews: 167, image: images.storage[2] },
    { id: 215, name: "Breakfast Nook Set", price: 450000, oldPrice: 580000, category: "kitchen", type: "table", material: "wood", color: "white", badge: "sale", rating: 4.7, reviews: 89, image: images.table[0] },
    { id: 216, name: "Microwave Cart Stand", price: 125000, oldPrice: null, category: "kitchen", type: "storage", material: "metal", color: "black", badge: null, rating: 4.5, reviews: 234, image: images.storage[0] },
    { id: 217, name: "Baker's Rack Shelf", price: 185000, oldPrice: 235000, category: "kitchen", type: "storage", material: "metal", color: "black", badge: "sale", rating: 4.6, reviews: 178, image: images.storage[1] },
    { id: 218, name: "Kitchen Buffet Cabinet", price: 380000, oldPrice: null, category: "kitchen", type: "storage", material: "wood", color: "white", badge: null, rating: 4.7, reviews: 89, image: images.storage[2] },
    { id: 219, name: "Dish Drying Rack", price: 35000, oldPrice: 48000, category: "kitchen", type: "storage", material: "metal", color: "gold", badge: "sale", rating: 4.4, reviews: 345, image: images.storage[0] },
    { id: 220, name: "Utensil Holder Set", price: 18000, oldPrice: null, category: "kitchen", type: "storage", material: "ceramic", color: "white", badge: null, rating: 4.3, reviews: 267, image: images.storage[1] },
    { id: 221, name: "Knife Block Set", price: 85000, oldPrice: 110000, category: "kitchen", type: "decor", material: "wood", color: "brown", badge: "sale", rating: 4.7, reviews: 189, image: images.kitchen[0] },
    { id: 222, name: "Cutting Board Set", price: 35000, oldPrice: null, category: "kitchen", type: "decor", material: "wood", color: "brown", badge: null, rating: 4.5, reviews: 234, image: images.kitchen[1] },
    { id: 223, name: "Kitchen Scale Digital", price: 25000, oldPrice: 35000, category: "kitchen", type: "decor", material: "metal", color: "white", badge: "sale", rating: 4.4, reviews: 178, image: images.kitchen[2] },
    { id: 224, name: "Fruit Bowl Decorative", price: 45000, oldPrice: null, category: "kitchen", type: "decor", material: "metal", color: "gold", badge: null, rating: 4.5, reviews: 145, image: images.decor[0] },
    { id: 225, name: "Bread Box Storage", price: 35000, oldPrice: 48000, category: "kitchen", type: "storage", material: "metal", color: "white", badge: "sale", rating: 4.4, reviews: 189, image: images.storage[0] },
    { id: 226, name: "Canister Set Kitchen", price: 45000, oldPrice: null, category: "kitchen", type: "storage", material: "ceramic", color: "white", badge: null, rating: 4.5, reviews: 267, image: images.storage[1] },
    { id: 227, name: "Paper Towel Holder", price: 15000, oldPrice: 22000, category: "kitchen", type: "storage", material: "metal", color: "gold", badge: "sale", rating: 4.3, reviews: 345, image: images.storage[2] },
    { id: 228, name: "Soap Dispenser Set", price: 18000, oldPrice: null, category: "kitchen", type: "decor", material: "ceramic", color: "white", badge: null, rating: 4.2, reviews: 234, image: images.decor[0] },
    { id: 229, name: "Kitchen Towel Set", price: 15000, oldPrice: 22000, category: "kitchen", type: "decor", material: "fabric", color: "gray", badge: "sale", rating: 4.3, reviews: 389, image: images.decor[1] },
    { id: 230, name: "Oven Mitt Set", price: 12000, oldPrice: null, category: "kitchen", type: "decor", material: "fabric", color: "orange", badge: null, rating: 4.2, reviews: 267, image: images.decor[2] },



    // ===== KITCHEN (Continued: 231-280) =====
    { id: 231, name: "Apron Chef Premium", price: 15000, oldPrice: 22000, category: "kitchen", type: "decor", material: "fabric", color: "black", badge: "sale", rating: 4.3, reviews: 234, image: images.decor[0] },
    { id: 232, name: "Placemats Set of 6", price: 25000, oldPrice: null, category: "kitchen", type: "decor", material: "fabric", color: "beige", badge: null, rating: 4.4, reviews: 189, image: images.decor[1] },
    { id: 233, name: "Table Runner Kitchen", price: 18000, oldPrice: 25000, category: "kitchen", type: "decor", material: "fabric", color: "gold", badge: "sale", rating: 4.3, reviews: 267, image: images.decor[2] },
    { id: 234, name: "Salt Pepper Shaker Set", price: 12000, oldPrice: null, category: "kitchen", type: "decor", material: "ceramic", color: "white", badge: null, rating: 4.2, reviews: 345, image: images.decor[3] },
    { id: 235, name: "Napkin Holder Stand", price: 8000, oldPrice: 12000, category: "kitchen", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.1, reviews: 189, image: images.decor[0] },
    { id: 236, name: "Cookbook Stand", price: 18000, oldPrice: null, category: "kitchen", type: "storage", material: "wood", color: "brown", badge: null, rating: 4.3, reviews: 145, image: images.storage[0] },
    { id: 237, name: "Herb Planter Indoor", price: 25000, oldPrice: 35000, category: "kitchen", type: "decor", material: "ceramic", color: "white", badge: "sale", rating: 4.4, reviews: 234, image: images.decor[0] },
    { id: 238, name: "Wall Clock Kitchen", price: 35000, oldPrice: null, category: "kitchen", type: "decor", material: "metal", color: "black", badge: null, rating: 4.4, reviews: 178, image: images.decor[1] },
    { id: 239, name: "Chalkboard Menu Sign", price: 25000, oldPrice: 35000, category: "kitchen", type: "decor", material: "wood", color: "black", badge: "sale", rating: 4.3, reviews: 189, image: images.decor[2] },
    { id: 240, name: "Kitchen Island Large", price: 680000, oldPrice: null, category: "kitchen", type: "table", material: "wood", color: "white", badge: "new", rating: 4.8, reviews: 56, image: images.kitchen[0] },
    { id: 241, name: "Butcher Block Table", price: 450000, oldPrice: 580000, category: "kitchen", type: "table", material: "wood", color: "brown", badge: "sale", rating: 4.7, reviews: 89, image: images.kitchen[1] },
    { id: 242, name: "Drop Leaf Table", price: 285000, oldPrice: null, category: "kitchen", type: "table", material: "wood", color: "white", badge: null, rating: 4.5, reviews: 145, image: images.table[0] },
    { id: 243, name: "Folding Kitchen Table", price: 185000, oldPrice: 235000, category: "kitchen", type: "table", material: "wood", color: "brown", badge: "sale", rating: 4.4, reviews: 178, image: images.table[1] },
    { id: 244, name: "Pub Table Set", price: 350000, oldPrice: null, category: "kitchen", type: "table", material: "wood", color: "black", badge: null, rating: 4.6, reviews: 89, image: images.table[2] },
    { id: 245, name: "Swivel Bar Stool", price: 95000, oldPrice: 125000, category: "kitchen", type: "chair", material: "metal", color: "black", badge: "sale", rating: 4.5, reviews: 234, image: images.chair[0] },
    { id: 246, name: "Adjustable Bar Stool", price: 85000, oldPrice: null, category: "kitchen", type: "chair", material: "metal", color: "gold", badge: null, rating: 4.4, reviews: 189, image: images.chair[1] },
    { id: 247, name: "Backless Bar Stool", price: 65000, oldPrice: 85000, category: "kitchen", type: "chair", material: "wood", color: "brown", badge: "sale", rating: 4.3, reviews: 267, image: images.chair[2] },
    { id: 248, name: "Saddle Bar Stool", price: 75000, oldPrice: null, category: "kitchen", type: "chair", material: "leather", color: "brown", badge: null, rating: 4.4, reviews: 178, image: images.chair[3] },
    { id: 249, name: "Industrial Bar Stool", price: 95000, oldPrice: 125000, category: "kitchen", type: "chair", material: "metal", color: "black", badge: "sale", rating: 4.5, reviews: 145, image: images.chair[0] },
    { id: 250, name: "Rattan Bar Stool", price: 85000, oldPrice: null, category: "kitchen", type: "chair", material: "rattan", color: "beige", badge: null, rating: 4.4, reviews: 189, image: images.chair[1] },
    { id: 251, name: "Kitchen Chandelier", price: 285000, oldPrice: 350000, category: "kitchen", type: "lighting", material: "metal", color: "gold", badge: "sale", rating: 4.7, reviews: 89, image: images.lighting[0] },
    { id: 252, name: "Island Pendant Lights", price: 185000, oldPrice: null, category: "kitchen", type: "lighting", material: "glass", color: "black", badge: null, rating: 4.6, reviews: 145, image: images.lighting[1] },
    { id: 253, name: "Track Lighting Kit", price: 145000, oldPrice: 185000, category: "kitchen", type: "lighting", material: "metal", color: "black", badge: "sale", rating: 4.5, reviews: 178, image: images.lighting[2] },
    { id: 254, name: "Recessed Light Set", price: 95000, oldPrice: null, category: "kitchen", type: "lighting", material: "metal", color: "white", badge: null, rating: 4.4, reviews: 234, image: images.lighting[3] },
    { id: 255, name: "Cabinet Pantry Tall", price: 420000, oldPrice: 520000, category: "kitchen", type: "storage", material: "wood", color: "white", badge: "sale", rating: 4.7, reviews: 89, image: images.storage[0] },
    { id: 256, name: "Rolling Cart Kitchen", price: 145000, oldPrice: null, category: "kitchen", type: "storage", material: "metal", color: "black", badge: null, rating: 4.5, reviews: 178, image: images.storage[1] },
    { id: 257, name: "Corner Cabinet Lazy Susan", price: 185000, oldPrice: 235000, category: "kitchen", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.6, reviews: 123, image: images.storage[2] },
    { id: 258, name: "Pull Out Cabinet Organizer", price: 85000, oldPrice: null, category: "kitchen", type: "storage", material: "metal", color: "white", badge: null, rating: 4.4, reviews: 234, image: images.storage[0] },
    { id: 259, name: "Drawer Divider Set", price: 25000, oldPrice: 35000, category: "kitchen", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.3, reviews: 345, image: images.storage[1] },
    { id: 260, name: "Over Sink Shelf", price: 45000, oldPrice: null, category: "kitchen", type: "storage", material: "metal", color: "black", badge: null, rating: 4.4, reviews: 189, image: images.storage[2] },
    { id: 261, name: "Trash Can Sensor", price: 55000, oldPrice: 72000, category: "kitchen", type: "storage", material: "metal", color: "white", badge: "sale", rating: 4.5, reviews: 267, image: images.storage[0] },
    { id: 262, name: "Recycling Bin Dual", price: 65000, oldPrice: null, category: "kitchen", type: "storage", material: "metal", color: "black", badge: null, rating: 4.4, reviews: 178, image: images.storage[1] },
    { id: 263, name: "Step Stool Kitchen", price: 35000, oldPrice: 48000, category: "kitchen", type: "chair", material: "metal", color: "black", badge: "sale", rating: 4.3, reviews: 234, image: images.chair[0] },
    { id: 264, name: "Folding Step Ladder", price: 45000, oldPrice: null, category: "kitchen", type: "chair", material: "metal", color: "white", badge: null, rating: 4.4, reviews: 178, image: images.chair[1] },
    { id: 265, name: "Dinnerware Set 16pc", price: 125000, oldPrice: 165000, category: "kitchen", type: "decor", material: "ceramic", color: "white", badge: "sale", rating: 4.7, reviews: 234, image: images.decor[0] },
    { id: 266, name: "Glassware Set 12pc", price: 65000, oldPrice: null, category: "kitchen", type: "decor", material: "glass", color: "white", badge: null, rating: 4.5, reviews: 189, image: images.decor[1] },
    { id: 267, name: "Mug Set 6pc", price: 35000, oldPrice: 48000, category: "kitchen", type: "decor", material: "ceramic", color: "white", badge: "sale", rating: 4.4, reviews: 345, image: images.decor[2] },
    { id: 268, name: "Coffee Set Complete", price: 85000, oldPrice: null, category: "kitchen", type: "decor", material: "ceramic", color: "black", badge: null, rating: 4.6, reviews: 178, image: images.decor[3] },
    { id: 269, name: "Tea Set Porcelain", price: 95000, oldPrice: 125000, category: "kitchen", type: "decor", material: "ceramic", color: "gold", badge: "sale", rating: 4.7, reviews: 145, image: images.decor[0] },
    { id: 270, name: "Serving Tray Set", price: 45000, oldPrice: null, category: "kitchen", type: "decor", material: "wood", color: "brown", badge: null, rating: 4.4, reviews: 234, image: images.decor[1] },
    { id: 271, name: "Cheese Board Set", price: 55000, oldPrice: 72000, category: "kitchen", type: "decor", material: "wood", color: "brown", badge: "sale", rating: 4.5, reviews: 189, image: images.decor[2] },
    { id: 272, name: "Cake Stand Glass", price: 35000, oldPrice: null, category: "kitchen", type: "decor", material: "glass", color: "white", badge: null, rating: 4.4, reviews: 267, image: images.decor[3] },
    { id: 273, name: "Tiered Serving Stand", price: 45000, oldPrice: 58000, category: "kitchen", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.5, reviews: 178, image: images.decor[0] },
    { id: 274, name: "Pitcher Glass Set", price: 35000, oldPrice: null, category: "kitchen", type: "decor", material: "glass", color: "white", badge: null, rating: 4.3, reviews: 234, image: images.decor[1] },
    { id: 275, name: "Ice Bucket Set", price: 45000, oldPrice: 58000, category: "kitchen", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.4, reviews: 145, image: images.decor[2] },
    { id: 276, name: "Wine Decanter Set", price: 65000, oldPrice: null, category: "kitchen", type: "decor", material: "glass", color: "white", badge: null, rating: 4.6, reviews: 178, image: images.decor[3] },
    { id: 277, name: "Cocktail Shaker Set", price: 45000, oldPrice: 58000, category: "kitchen", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.5, reviews: 234, image: images.decor[0] },
    { id: 278, name: "Bar Tool Set", price: 55000, oldPrice: null, category: "kitchen", type: "decor", material: "metal", color: "black", badge: null, rating: 4.4, reviews: 189, image: images.decor[1] },
    { id: 279, name: "Whiskey Glass Set", price: 45000, oldPrice: 58000, category: "kitchen", type: "decor", material: "glass", color: "white", badge: "sale", rating: 4.5, reviews: 267, image: images.decor[2] },
    { id: 280, name: "Champagne Flute Set", price: 55000, oldPrice: null, category: "kitchen", type: "decor", material: "glass", color: "gold", badge: null, rating: 4.6, reviews: 178, image: images.decor[3] },
    { id: 281, name: "8-Seater Dining Table", price: 850000, oldPrice: 1050000, category: "dining", type: "table", material: "wood", color: "brown", badge: "sale", rating: 4.8, reviews: 167, image: images.dining[0] },
    { id: 282, name: "Marble Dining Table", price: 1450000, oldPrice: null, category: "dining", type: "table", material: "marble", color: "white", badge: "new", rating: 4.9, reviews: 56, image: images.dining[1] },
    { id: 283, name: "Round Dining Table", price: 580000, oldPrice: 720000, category: "dining", type: "table", material: "wood", color: "black", badge: "sale", rating: 4.7, reviews: 234, image: images.dining[2] },
    { id: 284, name: "Extendable Dining Table", price: 720000, oldPrice: null, category: "dining", type: "table", material: "wood", color: "brown", badge: null, rating: 4.6, reviews: 178, image: images.dining[0] },
    { id: 285, name: "Glass Top Dining Table", price: 650000, oldPrice: 820000, category: "dining", type: "table", material: "glass", color: "gold", badge: "sale", rating: 4.7, reviews: 145, image: images.dining[1] },
    { id: 286, name: "6-Seater Dining Set", price: 750000, oldPrice: null, category: "dining", type: "table", material: "wood", color: "brown", badge: null, rating: 4.7, reviews: 189, image: images.dining[2] },
    { id: 287, name: "4-Seater Dining Table", price: 450000, oldPrice: 580000, category: "dining", type: "table", material: "wood", color: "white", badge: "sale", rating: 4.5, reviews: 267, image: images.dining[0] },
    { id: 288, name: "Pedestal Dining Table", price: 580000, oldPrice: null, category: "dining", type: "table", material: "wood", color: "black", badge: null, rating: 4.6, reviews: 145, image: images.dining[1] },
    { id: 289, name: "Farmhouse Dining Table", price: 650000, oldPrice: 820000, category: "dining", type: "table", material: "wood", color: "brown", badge: "sale", rating: 4.7, reviews: 123, image: images.dining[2] },
    { id: 290, name: "Industrial Dining Table", price: 520000, oldPrice: null, category: "dining", type: "table", material: "metal", color: "black", badge: null, rating: 4.5, reviews: 178, image: images.dining[0] },
    { id: 291, name: "Mid-Century Dining Table", price: 580000, oldPrice: 720000, category: "dining", type: "table", material: "wood", color: "brown", badge: "sale", rating: 4.6, reviews: 89, image: images.dining[1] },
    { id: 292, name: "Oval Dining Table", price: 650000, oldPrice: null, category: "dining", type: "table", material: "wood", color: "white", badge: "new", rating: 4.7, reviews: 67, image: images.dining[2] },
    { id: 293, name: "Counter Height Dining Set", price: 580000, oldPrice: 720000, category: "dining", type: "table", material: "wood", color: "black", badge: "sale", rating: 4.6, reviews: 145, image: images.dining[0] },
    { id: 294, name: "Pub Height Table Set", price: 450000, oldPrice: null, category: "dining", type: "table", material: "wood", color: "brown", badge: null, rating: 4.5, reviews: 189, image: images.dining[1] },
    { id: 295, name: "Dining Chair Set of 6", price: 420000, oldPrice: 520000, category: "dining", type: "chair", material: "wood", color: "brown", badge: "sale", rating: 4.6, reviews: 267, image: images.chair[0] },
    { id: 296, name: "Upholstered Dining Chairs", price: 380000, oldPrice: null, category: "dining", type: "chair", material: "fabric", color: "gray", badge: null, rating: 4.7, reviews: 189, image: images.chair[1] },
    { id: 297, name: "Velvet Dining Chairs Set", price: 450000, oldPrice: 580000, category: "dining", type: "chair", material: "velvet", color: "navy", badge: "sale", rating: 4.8, reviews: 78, image: images.chair[2] },
    { id: 298, name: "Parsons Dining Chairs", price: 320000, oldPrice: null, category: "dining", type: "chair", material: "fabric", color: "beige", badge: null, rating: 4.5, reviews: 234, image: images.chair[3] },
    { id: 299, name: "Windsor Dining Chairs", price: 285000, oldPrice: 350000, category: "dining", type: "chair", material: "wood", color: "black", badge: "sale", rating: 4.6, reviews: 145, image: images.chair[0] },
    { id: 300, name: "Cross Back Dining Chairs", price: 265000, oldPrice: null, category: "dining", type: "chair", material: "wood", color: "brown", badge: null, rating: 4.5, reviews: 178, image: images.chair[1] },
    { id: 301, name: "Ladder Back Chairs", price: 245000, oldPrice: 310000, category: "dining", type: "chair", material: "wood", color: "brown", badge: "sale", rating: 4.4, reviews: 189, image: images.chair[2] },
    { id: 302, name: "Ghost Chairs Set", price: 350000, oldPrice: null, category: "dining", type: "chair", material: "glass", color: "white", badge: "new", rating: 4.7, reviews: 89, image: images.chair[3] },
    { id: 303, name: "Metal Dining Chairs", price: 220000, oldPrice: 280000, category: "dining", type: "chair", material: "metal", color: "black", badge: "sale", rating: 4.5, reviews: 234, image: images.chair[0] },
    { id: 304, name: "Rattan Dining Chairs", price: 285000, oldPrice: null, category: "dining", type: "chair", material: "rattan", color: "beige", badge: null, rating: 4.6, reviews: 145, image: images.chair[1] },
    { id: 305, name: "Leather Dining Chairs", price: 380000, oldPrice: 480000, category: "dining", type: "chair", material: "leather", color: "brown", badge: "sale", rating: 4.7, reviews: 89, image: images.chair[2] },
    { id: 306, name: "Tufted Dining Chairs", price: 320000, oldPrice: null, category: "dining", type: "chair", material: "velvet", color: "gray", badge: null, rating: 4.6, reviews: 167, image: images.chair[3] },
    { id: 307, name: "Captain's Dining Chairs", price: 285000, oldPrice: 350000, category: "dining", type: "chair", material: "wood", color: "brown", badge: "sale", rating: 4.5, reviews: 178, image: images.chair[0] },
    { id: 308, name: "Bench Dining Seat", price: 185000, oldPrice: null, category: "dining", type: "chair", material: "wood", color: "brown", badge: null, rating: 4.4, reviews: 234, image: images.chair[1] },
    { id: 309, name: "Upholstered Dining Bench", price: 245000, oldPrice: 310000, category: "dining", type: "chair", material: "fabric", color: "beige", badge: "sale", rating: 4.5, reviews: 145, image: images.chair[2] },
    { id: 310, name: "Sideboard Buffet", price: 580000, oldPrice: null, category: "dining", type: "storage", material: "wood", color: "white", badge: null, rating: 4.7, reviews: 89, image: images.storage[0] },
    { id: 311, name: "China Cabinet", price: 850000, oldPrice: 1050000, category: "dining", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.8, reviews: 67, image: images.storage[1] },
    { id: 312, name: "Server Buffet", price: 480000, oldPrice: null, category: "dining", type: "storage", material: "wood", color: "black", badge: null, rating: 4.6, reviews: 123, image: images.storage[2] },
    { id: 313, name: "Hutch Cabinet", price: 720000, oldPrice: 880000, category: "dining", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.7, reviews: 78, image: images.storage[0] },
    { id: 314, name: "Bar Cabinet Dining", price: 450000, oldPrice: null, category: "dining", type: "storage", material: "wood", color: "black", badge: null, rating: 4.6, reviews: 145, image: images.storage[1] },
    { id: 315, name: "Wine Cabinet Tall", price: 380000, oldPrice: 480000, category: "dining", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.5, reviews: 178, image: images.storage[2] },
    { id: 316, name: "Dining Chandelier", price: 385000, oldPrice: null, category: "dining", type: "lighting", material: "glass", color: "gold", badge: "hot", rating: 4.9, reviews: 145, image: images.lighting[0] },
    { id: 317, name: "Crystal Chandelier XL", price: 850000, oldPrice: 1050000, category: "dining", type: "lighting", material: "glass", color: "gold", badge: "sale", rating: 4.9, reviews: 67, image: images.lighting[1] },
    { id: 318, name: "Modern Chandelier", price: 450000, oldPrice: null, category: "dining", type: "lighting", material: "metal", color: "black", badge: null, rating: 4.7, reviews: 89, image: images.lighting[2] },
    { id: 319, name: "Linear Chandelier", price: 380000, oldPrice: 480000, category: "dining", type: "lighting", material: "metal", color: "gold", badge: "sale", rating: 4.6, reviews: 123, image: images.lighting[3] },
    { id: 320, name: "Drum Pendant Light", price: 185000, oldPrice: null, category: "dining", type: "lighting", material: "fabric", color: "white", badge: null, rating: 4.5, reviews: 178, image: images.lighting[0] },
    { id: 321, name: "Table Runner Set", price: 25000, oldPrice: 35000, category: "dining", type: "decor", material: "fabric", color: "gold", badge: "sale", rating: 4.5, reviews: 345, image: images.decor[0] },
    { id: 322, name: "Centerpiece Bowl", price: 45000, oldPrice: null, category: "dining", type: "decor", material: "ceramic", color: "white", badge: null, rating: 4.6, reviews: 234, image: images.decor[1] },
    { id: 323, name: "Wine Glass Set of 8", price: 55000, oldPrice: 72000, category: "dining", type: "decor", material: "glass", color: "white", badge: "sale", rating: 4.7, reviews: 289, image: images.decor[2] },
    { id: 324, name: "Candlestick Holders Set", price: 35000, oldPrice: null, category: "dining", type: "decor", material: "metal", color: "gold", badge: null, rating: 4.5, reviews: 178, image: images.decor[3] },
    { id: 325, name: "Napkin Ring Set", price: 18000, oldPrice: 25000, category: "dining", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.3, reviews: 267, image: images.decor[0] },
    { id: 326, name: "Placemats Woven Set", price: 35000, oldPrice: null, category: "dining", type: "decor", material: "fabric", color: "beige", badge: null, rating: 4.4, reviews: 234, image: images.decor[1] },
    { id: 327, name: "Charger Plates Set", price: 45000, oldPrice: 58000, category: "dining", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.5, reviews: 189, image: images.decor[2] },
    { id: 328, name: "Flower Vase Tall", price: 55000, oldPrice: null, category: "dining", type: "decor", material: "glass", color: "white", badge: null, rating: 4.6, reviews: 145, image: images.decor[3] },
    { id: 329, name: "Fruit Bowl Ceramic", price: 35000, oldPrice: 48000, category: "dining", type: "decor", material: "ceramic", color: "white", badge: "sale", rating: 4.4, reviews: 267, image: images.decor[0] },
    { id: 330, name: "Serving Platter Set", price: 65000, oldPrice: null, category: "dining", type: "decor", material: "ceramic", color: "white", badge: null, rating: 4.6, reviews: 178, image: images.decor[1] },
    { id: 331, name: "Lazy Susan Turntable", price: 35000, oldPrice: 48000, category: "dining", type: "decor", material: "wood", color: "brown", badge: "sale", rating: 4.4, reviews: 234, image: images.decor[2] },
    { id: 332, name: "Salt Mill Set", price: 25000, oldPrice: null, category: "dining", type: "decor", material: "wood", color: "brown", badge: null, rating: 4.3, reviews: 189, image: images.decor[3] },
    { id: 333, name: "Butter Dish Ceramic", price: 15000, oldPrice: 22000, category: "dining", type: "decor", material: "ceramic", color: "white", badge: "sale", rating: 4.2, reviews: 267, image: images.decor[0] },
    { id: 334, name: "Gravy Boat Set", price: 25000, oldPrice: null, category: "dining", type: "decor", material: "ceramic", color: "white", badge: null, rating: 4.3, reviews: 178, image: images.decor[1] },
    { id: 335, name: "Salad Bowl Large", price: 35000, oldPrice: 48000, category: "dining", type: "decor", material: "wood", color: "brown", badge: "sale", rating: 4.4, reviews: 234, image: images.decor[2] },
    { id: 336, name: "Soup Tureen Set", price: 55000, oldPrice: null, category: "dining", type: "decor", material: "ceramic", color: "white", badge: null, rating: 4.5, reviews: 145, image: images.decor[3] },
    { id: 337, name: "Carafe Water Pitcher", price: 35000, oldPrice: 48000, category: "dining", type: "decor", material: "glass", color: "white", badge: "sale", rating: 4.4, reviews: 189, image: images.decor[0] },
    { id: 338, name: "Coaster Set of 6", price: 18000, oldPrice: null, category: "dining", type: "decor", material: "wood", color: "brown", badge: null, rating: 4.2, reviews: 267, image: images.decor[1] },
    { id: 339, name: "Trivet Set Heat Resistant", price: 15000, oldPrice: 22000, category: "dining", type: "decor", material: "metal", color: "black", badge: "sale", rating: 4.1, reviews: 234, image: images.decor[2] },
    { id: 340, name: "Dining Room Mirror", price: 185000, oldPrice: null, category: "dining", type: "decor", material: "glass", color: "gold", badge: null, rating: 4.6, reviews: 89, image: images.decor[3] },
    { id: 341, name: "Wall Art Dining Set", price: 125000, oldPrice: 165000, category: "dining", type: "decor", material: "canvas", color: "gold", badge: "sale", rating: 4.7, reviews: 145, image: images.decor[0] },
    { id: 342, name: "Clock Dining Room", price: 85000, oldPrice: null, category: "dining", type: "decor", material: "metal", color: "gold", badge: null, rating: 4.5, reviews: 178, image: images.decor[1] },
    { id: 343, name: "Area Rug Dining 8x10", price: 350000, oldPrice: 450000, category: "dining", type: "decor", material: "fabric", color: "beige", badge: "sale", rating: 4.6, reviews: 89, image: images.decor[2] },
    { id: 344, name: "Runner Rug Dining", price: 145000, oldPrice: null, category: "dining", type: "decor", material: "fabric", color: "gray", badge: null, rating: 4.5, reviews: 123, image: images.decor[3] },
    { id: 345, name: "Curtains Dining Room", price: 85000, oldPrice: 110000, category: "dining", type: "decor", material: "fabric", color: "gold", badge: "sale", rating: 4.4, reviews: 178, image: images.decor[0] },
    { id: 346, name: "Sheer Curtains Dining", price: 55000, oldPrice: null, category: "dining", type: "decor", material: "fabric", color: "white", badge: null, rating: 4.3, reviews: 234, image: images.decor[1] },
    { id: 347, name: "Curtain Rod Gold", price: 45000, oldPrice: 58000, category: "dining", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.4, reviews: 145, image: images.decor[2] },
    { id: 348, name: "Plant Stand Dining", price: 65000, oldPrice: null, category: "dining", type: "decor", material: "metal", color: "gold", badge: null, rating: 4.5, reviews: 178, image: images.decor[3] },
    { id: 349, name: "Artificial Plant Large", price: 55000, oldPrice: 72000, category: "dining", type: "decor", material: "fabric", color: "green", badge: "sale", rating: 4.4, reviews: 234, image: images.decor[0] },
    { id: 350, name: "Corner Cabinet Dining", price: 380000, oldPrice: null, category: "dining", type: "storage", material: "wood", color: "brown", badge: null, rating: 4.6, reviews: 89, image: images.storage[0] },
    { id: 351, name: "Curio Cabinet Glass", price: 450000, oldPrice: 580000, category: "dining", type: "storage", material: "glass", color: "gold", badge: "sale", rating: 4.7, reviews: 67, image: images.storage[1] },
    { id: 352, name: "Plate Rack Display", price: 145000, oldPrice: null, category: "dining", type: "storage", material: "wood", color: "brown", badge: null, rating: 4.5, reviews: 145, image: images.storage[2] },
    { id: 353, name: "Wine Rack Wall Mount", price: 85000, oldPrice: 110000, category: "dining", type: "storage", material: "metal", color: "black", badge: "sale", rating: 4.4, reviews: 189, image: images.storage[0] },
    { id: 354, name: "Stemware Rack", price: 45000, oldPrice: null, category: "dining", type: "storage", material: "metal", color: "gold", badge: null, rating: 4.3, reviews: 234, image: images.storage[1] },
    { id: 355, name: "Tea Cart Rolling", price: 185000, oldPrice: 235000, category: "dining", type: "storage", material: "metal", color: "gold", badge: "sale", rating: 4.5, reviews: 123, image: images.storage[2] },
    { id: 356, name: "Bar Cart Gold", price: 245000, oldPrice: null, category: "dining", type: "storage", material: "metal", color: "gold", badge: "hot", rating: 4.7, reviews: 89, image: images.storage[0] },
    { id: 357, name: "Dining Bench Storage", price: 285000, oldPrice: 350000, category: "dining", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.5, reviews: 145, image: images.storage[1] },
    { id: 358, name: "Dining Set Complete 8pc", price: 1250000, oldPrice: null, category: "dining", type: "table", material: "wood", color: "brown", badge: "new", rating: 4.9, reviews: 34, image: images.dining[0] },
    { id: 359, name: "Marble Dining Set 6pc", price: 1850000, oldPrice: 2200000, category: "dining", type: "table", material: "marble", color: "white", badge: "sale", rating: 4.9, reviews: 23, image: images.dining[1] },
    { id: 360, name: "Glass Dining Set 4pc", price: 850000, oldPrice: null, category: "dining", type: "table", material: "glass", color: "gold", badge: null, rating: 4.7, reviews: 67, image: images.dining[2] },
    { id: 361, name: "Executive Office Desk", price: 580000, oldPrice: 720000, category: "office", type: "table", material: "wood", color: "brown", badge: "sale", rating: 4.7, reviews: 156, image: images.office[0] },
    { id: 362, name: "L-Shaped Desk", price: 450000, oldPrice: null, category: "office", type: "table", material: "wood", color: "black", badge: null, rating: 4.6, reviews: 189, image: images.office[1] },
    { id: 363, name: "Standing Desk Electric", price: 520000, oldPrice: 650000, category: "office", type: "table", material: "wood", color: "white", badge: "sale", rating: 4.8, reviews: 234, image: images.office[2] },
    { id: 364, name: "Computer Desk Modern", price: 285000, oldPrice: null, category: "office", type: "table", material: "wood", color: "brown", badge: null, rating: 4.5, reviews: 178, image: images.office[0] },
    { id: 365, name: "Writing Desk Minimal", price: 185000, oldPrice: 235000, category: "office", type: "table", material: "wood", color: "white", badge: "sale", rating: 4.4, reviews: 267, image: images.office[1] },
    { id: 366, name: "Corner Desk Office", price: 380000, oldPrice: null, category: "office", type: "table", material: "wood", color: "black", badge: null, rating: 4.6, reviews: 145, image: images.office[2] },
    { id: 367, name: "Floating Desk Wall", price: 145000, oldPrice: 185000, category: "office", type: "table", material: "wood", color: "white", badge: "sale", rating: 4.3, reviews: 189, image: images.office[0] },
    { id: 368, name: "Secretary Desk", price: 320000, oldPrice: null, category: "office", type: "table", material: "wood", color: "brown", badge: null, rating: 4.5, reviews: 123, image: images.office[1] },
    { id: 369, name: "Gaming Desk RGB", price: 285000, oldPrice: 350000, category: "office", type: "table", material: "metal", color: "black", badge: "sale", rating: 4.6, reviews: 234, image: images.office[2] },
    { id: 370, name: "Drafting Table", price: 245000, oldPrice: null, category: "office", type: "table", material: "wood", color: "brown", badge: null, rating: 4.4, reviews: 145, image: images.office[0] },
    { id: 371, name: "Executive Office Chair", price: 450000, oldPrice: 580000, category: "office", type: "chair", material: "leather", color: "black", badge: "sale", rating: 4.8, reviews: 267, image: images.chair[0] },
    { id: 372, name: "Ergonomic Mesh Chair", price: 285000, oldPrice: null, category: "office", type: "chair", material: "fabric", color: "black", badge: "hot", rating: 4.7, reviews: 345, image: images.chair[1] },
    { id: 373, name: "High Back Office Chair", price: 320000, oldPrice: 400000, category: "office", type: "chair", material: "leather", color: "brown", badge: "sale", rating: 4.6, reviews: 189, image: images.chair[2] },
    { id: 374, name: "Mid Back Task Chair", price: 185000, oldPrice: null, category: "office", type: "chair", material: "fabric", color: "gray", badge: null, rating: 4.5, reviews: 234, image: images.chair[3] },
    { id: 375, name: "Gaming Chair Pro", price: 380000, oldPrice: 480000, category: "office", type: "chair", material: "leather", color: "black", badge: "sale", rating: 4.7, reviews: 178, image: images.chair[0] },
    { id: 376, name: "Kneeling Chair Ergonomic", price: 145000, oldPrice: null, category: "office", type: "chair", material: "fabric", color: "black", badge: null, rating: 4.4, reviews: 189, image: images.chair[1] },
    { id: 377, name: "Ball Chair Exercise", price: 95000, oldPrice: 125000, category: "office", type: "chair", material: "fabric", color: "gray", badge: "sale", rating: 4.3, reviews: 234, image: images.chair[2] },
    { id: 378, name: "Saddle Stool Office", price: 125000, oldPrice: null, category: "office", type: "chair", material: "leather", color: "black", badge: null, rating: 4.4, reviews: 145, image: images.chair[3] },
    { id: 379, name: "Drafting Chair Tall", price: 185000, oldPrice: 235000, category: "office", type: "chair", material: "fabric", color: "black", badge: "sale", rating: 4.5, reviews: 178, image: images.chair[0] },
    { id: 380, name: "Guest Chair Set", price: 245000, oldPrice: null, category: "office", type: "chair", material: "leather", color: "black", badge: null, rating: 4.5, reviews: 167, image: images.chair[1] },
    { id: 381, name: "Bookshelf Office Tall", price: 285000, oldPrice: 350000, category: "office", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.6, reviews: 145, image: images.storage[0] },
    { id: 382, name: "Filing Cabinet 3-Drawer", price: 185000, oldPrice: null, category: "office", type: "storage", material: "metal", color: "black", badge: null, rating: 4.5, reviews: 234, image: images.storage[1] },
    { id: 383, name: "Lateral File Cabinet", price: 245000, oldPrice: 310000, category: "office", type: "storage", material: "metal", color: "white", badge: "sale", rating: 4.5, reviews: 178, image: images.storage[2] },
    { id: 384, name: "Storage Cabinet Office", price: 320000, oldPrice: null, category: "office", type: "storage", material: "wood", color: "white", badge: null, rating: 4.6, reviews: 145, image: images.storage[0] },
    { id: 385, name: "Mobile Pedestal", price: 145000, oldPrice: 185000, category: "office", type: "storage", material: "metal", color: "black", badge: "sale", rating: 4.4, reviews: 267, image: images.storage[1] },
    { id: 386, name: "Credenza Office", price: 450000, oldPrice: null, category: "office", type: "storage", material: "wood", color: "brown", badge: null, rating: 4.7, reviews: 89, image: images.storage[2] },
    { id: 387, name: "Hutch Desk Addition", price: 185000, oldPrice: 235000, category: "office", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.5, reviews: 145, image: images.storage[0] },
    { id: 388, name: "Desk Organizer Set", price: 35000, oldPrice: null, category: "office", type: "storage", material: "wood", color: "brown", badge: null, rating: 4.4, reviews: 345, image: images.storage[1] },
    { id: 389, name: "Monitor Stand Riser", price: 25000, oldPrice: 35000, category: "office", type: "storage", material: "wood", color: "black", badge: "sale", rating: 4.3, reviews: 456, image: images.storage[2] },
    { id: 390, name: "Cable Management Box", price: 15000, oldPrice: null, category: "office", type: "storage", material: "metal", color: "white", badge: null, rating: 4.2, reviews: 267, image: images.storage[0] },
    { id: 391, name: "Desk Lamp LED", price: 45000, oldPrice: 58000, category: "office", type: "lighting", material: "metal", color: "black", badge: "sale", rating: 4.5, reviews: 345, image: images.lighting[0] },
    { id: 392, name: "Desk Lamp Architect", price: 65000, oldPrice: null, category: "office", type: "lighting", material: "metal", color: "gold", badge: null, rating: 4.6, reviews: 234, image: images.lighting[1] },
    { id: 393, name: "Ring Light Desk", price: 55000, oldPrice: 72000, category: "office", type: "lighting", material: "metal", color: "white", badge: "sale", rating: 4.5, reviews: 189, image: images.lighting[2] },
    { id: 394, name: "Monitor Light Bar", price: 35000, oldPrice: null, category: "office", type: "lighting", material: "metal", color: "black", badge: null, rating: 4.4, reviews: 267, image: images.lighting[3] },
    { id: 395, name: "Floor Lamp Office", price: 125000, oldPrice: 165000, category: "office", type: "lighting", material: "metal", color: "black", badge: "sale", rating: 4.5, reviews: 145, image: images.lighting[0] },
    { id: 396, name: "Whiteboard Large", price: 85000, oldPrice: null, category: "office", type: "decor", material: "metal", color: "white", badge: null, rating: 4.5, reviews: 234, image: images.decor[0] },
    { id: 397, name: "Cork Board Pin", price: 35000, oldPrice: 48000, category: "office", type: "decor", material: "wood", color: "brown", badge: "sale", rating: 4.3, reviews: 178, image: images.decor[1] },
    { id: 398, name: "Wall Calendar Large", price: 25000, oldPrice: null, category: "office", type: "decor", material: "fabric", color: "white", badge: null, rating: 4.2, reviews: 267, image: images.decor[2] },
    { id: 399, name: "Desk Clock Digital", price: 18000, oldPrice: 25000, category: "office", type: "decor", material: "metal", color: "black", badge: "sale", rating: 4.3, reviews: 345, image: images.decor[3] },
    { id: 400, name: "Desk Plant Artificial", price: 15000, oldPrice: null, category: "office", type: "decor", material: "fabric", color: "green", badge: null, rating: 4.2, reviews: 234, image: images.decor[0] },
    { id: 401, name: "Picture Frame Desk", price: 12000, oldPrice: 18000, category: "office", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.1, reviews: 189, image: images.decor[1] },
    { id: 402, name: "Pen Holder Stand", price: 8000, oldPrice: null, category: "office", type: "decor", material: "leather", color: "brown", badge: null, rating: 4.0, reviews: 267, image: images.decor[2] },
    { id: 403, name: "Business Card Holder", price: 5000, oldPrice: 8000, category: "office", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.0, reviews: 234, image: images.decor[3] },
    { id: 404, name: "Desk Pad Leather", price: 35000, oldPrice: null, category: "office", type: "decor", material: "leather", color: "brown", badge: null, rating: 4.4, reviews: 178, image: images.decor[0] },
    { id: 405, name: "Mouse Pad Extended", price: 18000, oldPrice: 25000, category: "office", type: "decor", material: "fabric", color: "black", badge: "sale", rating: 4.3, reviews: 345, image: images.decor[1] },
    { id: 406, name: "Wrist Rest Keyboard", price: 15000, oldPrice: null, category: "office", type: "decor", material: "fabric", color: "black", badge: null, rating: 4.2, reviews: 267, image: images.decor[2] },
    { id: 407, name: "Footrest Ergonomic", price: 35000, oldPrice: 48000, category: "office", type: "decor", material: "fabric", color: "black", badge: "sale", rating: 4.4, reviews: 189, image: images.decor[3] },
    { id: 408, name: "Laptop Stand Adjustable", price: 45000, oldPrice: null, category: "office", type: "storage", material: "metal", color: "gray", badge: null, rating: 4.5, reviews: 267, image: images.storage[0] },
    { id: 409, name: "Dual Monitor Arm", price: 85000, oldPrice: 110000, category: "office", type: "storage", material: "metal", color: "black", badge: "sale", rating: 4.6, reviews: 178, image: images.storage[1] },
    { id: 410, name: "Paper Tray Organizer", price: 18000, oldPrice: null, category: "office", type: "storage", material: "metal", color: "gold", badge: null, rating: 4.2, reviews: 234, image: images.storage[2] },
    { id: 411, name: "Magazine File Set", price: 25000, oldPrice: 35000, category: "office", type: "storage", material: "metal", color: "black", badge: "sale", rating: 4.3, reviews: 189, image: images.storage[0] },
    { id: 412, name: "Trash Can Office", price: 25000, oldPrice: null, category: "office", type: "storage", material: "metal", color: "black", badge: null, rating: 4.2, reviews: 267, image: images.storage[1] },
    { id: 413, name: "Shredder Paper", price: 85000, oldPrice: 110000, category: "office", type: "decor", material: "metal", color: "black", badge: "sale", rating: 4.4, reviews: 145, image: images.decor[0] },
    { id: 414, name: "Office Phone Stand", price: 15000, oldPrice: null, category: "office", type: "storage", material: "metal", color: "gold", badge: null, rating: 4.1, reviews: 234, image: images.storage[2] },
    { id: 415, name: "Headphone Stand", price: 25000, oldPrice: 35000, category: "office", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.3, reviews: 189, image: images.storage[0] },
    { id: 416, name: "Desk Fan USB", price: 18000, oldPrice: null, category: "office", type: "decor", material: "metal", color: "white", badge: null, rating: 4.2, reviews: 267, image: images.decor[0] },
    { id: 417, name: "Air Purifier Desk", price: 65000, oldPrice: 85000, category: "office", type: "decor", material: "metal", color: "white", badge: "sale", rating: 4.5, reviews: 178, image: images.decor[1] },
    { id: 418, name: "Humidifier Desk", price: 35000, oldPrice: null, category: "office", type: "decor", material: "metal", color: "white", badge: null, rating: 4.3, reviews: 234, image: images.decor[2] },
    { id: 419, name: "Office Rug 5x7", price: 145000, oldPrice: 185000, category: "office", type: "decor", material: "fabric", color: "gray", badge: "sale", rating: 4.4, reviews: 145, image: images.decor[3] },
    { id: 420, name: "Executive Desk Set", price: 750000, oldPrice: null, category: "office", type: "table", material: "wood", color: "brown", badge: "new", rating: 4.8, reviews: 45, image: images.office[0] },
    { id: 421, name: "Patio Furniture Set", price: 850000, oldPrice: 1050000, category: "outdoor", type: "sofa", material: "rattan", color: "brown", badge: "sale", rating: 4.7, reviews: 145, image: images.outdoor[0] },
    { id: 422, name: "Outdoor Sofa Set 5pc", price: 1250000, oldPrice: null, category: "outdoor", type: "sofa", material: "rattan", color: "gray", badge: "new", rating: 4.8, reviews: 89, image: images.outdoor[1] },
    { id: 423, name: "Garden Lounge Chair", price: 185000, oldPrice: 235000, category: "outdoor", type: "chair", material: "rattan", color: "beige", badge: "sale", rating: 4.5, reviews: 234, image: images.outdoor[2] },
    { id: 424, name: "Outdoor Dining Set", price: 980000, oldPrice: null, category: "outdoor", type: "table", material: "wood", color: "brown", badge: null, rating: 4.7, reviews: 178, image: images.outdoor[0] },
    { id: 425, name: "Hammock with Stand", price: 185000, oldPrice: 235000, category: "outdoor", type: "chair", material: "fabric", color: "beige", badge: "sale", rating: 4.6, reviews: 267, image: images.outdoor[1] },
    { id: 426, name: "Patio Umbrella Large", price: 125000, oldPrice: null, category: "outdoor", type: "decor", material: "fabric", color: "beige", badge: null, rating: 4.5, reviews: 234, image: images.outdoor[2] },
    { id: 427, name: "Outdoor Bar Set", price: 580000, oldPrice: 720000, category: "outdoor", type: "table", material: "rattan", color: "brown", badge: "sale", rating: 4.6, reviews: 145, image: images.outdoor[0] },
    { id: 428, name: "Fire Pit Table", price: 450000, oldPrice: null, category: "outdoor", type: "table", material: "metal", color: "black", badge: "hot", rating: 4.8, reviews: 89, image: images.outdoor[1] },
    { id: 429, name: "Outdoor Swing Chair", price: 285000, oldPrice: 350000, category: "outdoor", type: "chair", material: "rattan", color: "beige", badge: "sale", rating: 4.6, reviews: 178, image: images.outdoor[2] },
    { id: 430, name: "Garden Bench Wood", price: 185000, oldPrice: null, category: "outdoor", type: "chair", material: "wood", color: "brown", badge: null, rating: 4.5, reviews: 234, image: images.outdoor[0] },
    { id: 431, name: "Outdoor Chaise Lounge", price: 245000, oldPrice: 310000, category: "outdoor", type: "chair", material: "rattan", color: "gray", badge: "sale", rating: 4.5, reviews: 189, image: images.outdoor[1] },
    { id: 432, name: "Adirondack Chair Set", price: 285000, oldPrice: null, category: "outdoor", type: "chair", material: "wood", color: "white", badge: null, rating: 4.6, reviews: 145, image: images.outdoor[2] },
    { id: 433, name: "Folding Patio Chairs", price: 85000, oldPrice: 110000, category: "outdoor", type: "chair", material: "metal", color: "black", badge: "sale", rating: 4.3, reviews: 267, image: images.outdoor[0] },
    { id: 434, name: "Rocking Chair Outdoor", price: 165000, oldPrice: null, category: "outdoor", type: "chair", material: "wood", color: "brown", badge: null, rating: 4.5, reviews: 178, image: images.outdoor[1] },
    { id: 435, name: "Outdoor Side Table", price: 85000, oldPrice: 110000, category: "outdoor", type: "table", material: "metal", color: "black", badge: "sale", rating: 4.4, reviews: 234, image: images.outdoor[2] },
    { id: 436, name: "Patio Coffee Table", price: 145000, oldPrice: null, category: "outdoor", type: "table", material: "rattan", color: "brown", badge: null, rating: 4.5, reviews: 189, image: images.outdoor[0] },
    { id: 437, name: "Outdoor Console Table", price: 185000, oldPrice: 235000, category: "outdoor", type: "table", material: "wood", color: "brown", badge: "sale", rating: 4.5, reviews: 145, image: images.outdoor[1] },
    { id: 438, name: "Bistro Table Set", price: 185000, oldPrice: null, category: "outdoor", type: "table", material: "metal", color: "black", badge: null, rating: 4.4, reviews: 234, image: images.outdoor[2] },
    { id: 439, name: "Picnic Table Wood", price: 285000, oldPrice: 350000, category: "outdoor", type: "table", material: "wood", color: "brown", badge: "sale", rating: 4.5, reviews: 178, image: images.outdoor[0] },
    { id: 440, name: "Outdoor Storage Box", price: 145000, oldPrice: null, category: "outdoor", type: "storage", material: "rattan", color: "brown", badge: null, rating: 4.4, reviews: 189, image: images.storage[0] },
    { id: 441, name: "Deck Box Large", price: 185000, oldPrice: 235000, category: "outdoor", type: "storage", material: "metal", color: "gray", badge: "sale", rating: 4.5, reviews: 145, image: images.storage[1] },
    { id: 442, name: "Garden Shed Mini", price: 450000, oldPrice: null, category: "outdoor", type: "storage", material: "metal", color: "gray", badge: null, rating: 4.6, reviews: 89, image: images.storage[2] },
    { id: 443, name: "Outdoor String Lights", price: 45000, oldPrice: 58000, category: "outdoor", type: "lighting", material: "glass", color: "white", badge: "sale", rating: 4.5, reviews: 345, image: images.lighting[0] },
    { id: 444, name: "Solar Garden Lights", price: 35000, oldPrice: null, category: "outdoor", type: "lighting", material: "metal", color: "black", badge: null, rating: 4.4, reviews: 267, image: images.lighting[1] },
    { id: 445, name: "Outdoor Wall Lantern", price: 65000, oldPrice: 85000, category: "outdoor", type: "lighting", material: "metal", color: "black", badge: "sale", rating: 4.5, reviews: 189, image: images.lighting[2] },
    { id: 446, name: "Path Lights Set", price: 55000, oldPrice: null, category: "outdoor", type: "lighting", material: "metal", color: "black", badge: null, rating: 4.4, reviews: 234, image: images.lighting[3] },
    { id: 447, name: "Outdoor Floor Lamp", price: 125000, oldPrice: 165000, category: "outdoor", type: "lighting", material: "metal", color: "black", badge: "sale", rating: 4.5, reviews: 145, image: images.lighting[0] },
    { id: 448, name: "Tiki Torch Set", price: 35000, oldPrice: null, category: "outdoor", type: "lighting", material: "wood", color: "brown", badge: null, rating: 4.3, reviews: 234, image: images.lighting[1] },
    { id: 449, name: "Outdoor Candles Set", price: 25000, oldPrice: 35000, category: "outdoor", type: "decor", material: "glass", color: "white", badge: "sale", rating: 4.3, reviews: 267, image: images.decor[0] },
    { id: 450, name: "Garden Planter Large", price: 85000, oldPrice: null, category: "outdoor", type: "decor", material: "ceramic", color: "white", badge: null, rating: 4.5, reviews: 189, image: images.decor[1] },
    { id: 451, name: "Outdoor Rug 8x10", price: 185000, oldPrice: 235000, category: "outdoor", type: "decor", material: "fabric", color: "beige", badge: "sale", rating: 4.5, reviews: 145, image: images.decor[2] },
    { id: 452, name: "Fountain Garden", price: 285000, oldPrice: null, category: "outdoor", type: "decor", material: "metal", color: "gray", badge: "new", rating: 4.7, reviews: 89, image: images.decor[3] },
    { id: 453, name: "Bird Bath Stone", price: 125000, oldPrice: 165000, category: "outdoor", type: "decor", material: "ceramic", color: "gray", badge: "sale", rating: 4.4, reviews: 178, image: images.decor[0] },
    { id: 454, name: "Garden Statue", price: 185000, oldPrice: null, category: "outdoor", type: "decor", material: "ceramic", color: "gray", badge: null, rating: 4.5, reviews: 145, image: images.decor[1] },
    { id: 455, name: "Wind Chimes Metal", price: 35000, oldPrice: 48000, category: "outdoor", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.3, reviews: 267, image: images.decor[2] },
    { id: 456, name: "Outdoor Wall Art", price: 85000, oldPrice: null, category: "outdoor", type: "decor", material: "metal", color: "black", badge: null, rating: 4.4, reviews: 189, image: images.decor[3] },
    { id: 457, name: "Garden Flag Stand", price: 25000, oldPrice: 35000, category: "outdoor", type: "decor", material: "metal", color: "black", badge: "sale", rating: 4.2, reviews: 234, image: images.decor[0] },
    { id: 458, name: "Outdoor Pillow Set", price: 45000, oldPrice: null, category: "outdoor", type: "decor", material: "fabric", color: "beige", badge: null, rating: 4.4, reviews: 267, image: images.decor[1] },
    { id: 459, name: "Patio Umbrella Stand", price: 55000, oldPrice: 72000, category: "outdoor", type: "decor", material: "metal", color: "black", badge: "sale", rating: 4.3, reviews: 178, image: images.decor[2] },
    { id: 460, name: "Outdoor Curtains Set", price: 65000, oldPrice: null, category: "outdoor", type: "decor", material: "fabric", color: "white", badge: null, rating: 4.4, reviews: 189, image: images.decor[3] },
    { id: 461, name: "Gazebo 10x10", price: 580000, oldPrice: 720000, category: "outdoor", type: "decor", material: "metal", color: "white", badge: "sale", rating: 4.7, reviews: 89, image: images.outdoor[0] },
    { id: 462, name: "Pergola Wood", price: 850000, oldPrice: null, category: "outdoor", type: "decor", material: "wood", color: "brown", badge: "new", rating: 4.8, reviews: 56, image: images.outdoor[1] },
    { id: 463, name: "Outdoor Canopy", price: 185000, oldPrice: 235000, category: "outdoor", type: "decor", material: "fabric", color: "beige", badge: "sale", rating: 4.5, reviews: 178, image: images.outdoor[2] },
    { id: 464, name: "Sun Shade Sail", price: 85000, oldPrice: null, category: "outdoor", type: "decor", material: "fabric", color: "beige", badge: null, rating: 4.4, reviews: 234, image: images.outdoor[0] },
    { id: 465, name: "Privacy Screen", price: 125000, oldPrice: 165000, category: "outdoor", type: "decor", material: "wood", color: "brown", badge: "sale", rating: 4.4, reviews: 189, image: images.outdoor[1] },
    { id: 466, name: "Outdoor Grill Station", price: 450000, oldPrice: null, category: "outdoor", type: "table", material: "metal", color: "black", badge: "hot", rating: 4.7, reviews: 89, image: images.outdoor[2] },
    { id: 467, name: "Bar Cart Outdoor", price: 185000, oldPrice: 235000, category: "outdoor", type: "storage", material: "metal", color: "black", badge: "sale", rating: 4.5, reviews: 145, image: images.storage[0] },
    { id: 468, name: "Plant Stand Outdoor", price: 55000, oldPrice: null, category: "outdoor", type: "decor", material: "metal", color: "black", badge: null, rating: 4.3, reviews: 234, image: images.decor[0] },
    { id: 469, name: "Vertical Garden Wall", price: 145000, oldPrice: 185000, category: "outdoor", type: "decor", material: "metal", color: "black", badge: "sale", rating: 4.5, reviews: 178, image: images.decor[1] },
    { id: 470, name: "Raised Garden Bed", price: 125000, oldPrice: null, category: "outdoor", type: "decor", material: "wood", color: "brown", badge: null, rating: 4.5, reviews: 189, image: images.decor[2] },
    { id: 471, name: "Compost Bin", price: 65000, oldPrice: 85000, category: "outdoor", type: "storage", material: "metal", color: "green", badge: "sale", rating: 4.3, reviews: 234, image: images.storage[0] },
    { id: 472, name: "Garden Hose Reel", price: 45000, oldPrice: null, category: "outdoor", type: "storage", material: "metal", color: "black", badge: null, rating: 4.2, reviews: 267, image: images.storage[1] },
    { id: 473, name: "Tool Shed Organizer", price: 85000, oldPrice: 110000, category: "outdoor", type: "storage", material: "metal", color: "gray", badge: "sale", rating: 4.4, reviews: 178, image: images.storage[2] },
    { id: 474, name: "Outdoor Trash Can", price: 55000, oldPrice: null, category: "outdoor", type: "storage", material: "metal", color: "black", badge: null, rating: 4.3, reviews: 234, image: images.storage[0] },
    { id: 475, name: "Pool Lounge Chair", price: 185000, oldPrice: 235000, category: "outdoor", type: "chair", material: "fabric", color: "white", badge: "sale", rating: 4.5, reviews: 178, image: images.outdoor[0] },
    { id: 476, name: "Pool Side Table", price: 85000, oldPrice: null, category: "outdoor", type: "table", material: "metal", color: "white", badge: null, rating: 4.4, reviews: 189, image: images.outdoor[1] },
    { id: 477, name: "Outdoor Shower", price: 285000, oldPrice: 350000, category: "outdoor", type: "decor", material: "metal", color: "gray", badge: "sale", rating: 4.5, reviews: 89, image: images.outdoor[2] },
    { id: 478, name: "Pool Float Furniture", price: 125000, oldPrice: null, category: "outdoor", type: "chair", material: "fabric", color: "orange", badge: null, rating: 4.4, reviews: 178, image: images.outdoor[0] },
    { id: 479, name: "Cabana Outdoor", price: 580000, oldPrice: 720000, category: "outdoor", type: "decor", material: "fabric", color: "white", badge: "sale", rating: 4.7, reviews: 67, image: images.outdoor[1] },
    { id: 480, name: "Outdoor Complete Set", price: 1850000, oldPrice: null, category: "outdoor", type: "sofa", material: "rattan", color: "gray", badge: "new", rating: 4.9, reviews: 34, image: images.outdoor[2] },
    { id: 481, name: "Bathroom Vanity 36inch", price: 450000, oldPrice: 580000, category: "bathroom", type: "storage", material: "wood", color: "white", badge: "sale", rating: 4.7, reviews: 145, image: images.bathroom[0] },
    { id: 482, name: "Double Sink Vanity", price: 850000, oldPrice: null, category: "bathroom", type: "storage", material: "wood", color: "brown", badge: "new", rating: 4.8, reviews: 89, image: images.bathroom[1] },
    { id: 483, name: "Vanity Mirror LED", price: 185000, oldPrice: 235000, category: "bathroom", type: "decor", material: "glass", color: "white", badge: "sale", rating: 4.6, reviews: 234, image: images.bathroom[2] },
    { id: 484, name: "Medicine Cabinet", price: 145000, oldPrice: null, category: "bathroom", type: "storage", material: "wood", color: "white", badge: null, rating: 4.5, reviews: 178, image: images.storage[0] },
    { id: 485, name: "Bathroom Shelf Set", price: 85000, oldPrice: 110000, category: "bathroom", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.5, reviews: 267, image: images.storage[1] },
    { id: 486, name: "Towel Rack Stand", price: 55000, oldPrice: null, category: "bathroom", type: "storage", material: "metal", color: "gold", badge: null, rating: 4.4, reviews: 234, image: images.storage[2] },
    { id: 487, name: "Bathroom Cabinet Tall", price: 185000, oldPrice: 235000, category: "bathroom", type: "storage", material: "wood", color: "white", badge: "sale", rating: 4.5, reviews: 145, image: images.storage[0] },
    { id: 488, name: "Over Toilet Storage", price: 125000, oldPrice: null, category: "bathroom", type: "storage", material: "wood", color: "white", badge: null, rating: 4.4, reviews: 189, image: images.storage[1] },
    { id: 489, name: "Bathroom Stool", price: 45000, oldPrice: 58000, category: "bathroom", type: "chair", material: "wood", color: "brown", badge: "sale", rating: 4.3, reviews: 234, image: images.chair[0] },
    { id: 490, name: "Shower Bench Teak", price: 125000, oldPrice: null, category: "bathroom", type: "chair", material: "wood", color: "brown", badge: null, rating: 4.5, reviews: 178, image: images.chair[1] },
    { id: 491, name: "Bath Mat Set", price: 35000, oldPrice: 48000, category: "bathroom", type: "decor", material: "fabric", color: "white", badge: "sale", rating: 4.4, reviews: 345, image: images.decor[0] },
    { id: 492, name: "Towel Set Luxury", price: 55000, oldPrice: null, category: "bathroom", type: "decor", material: "fabric", color: "white", badge: null, rating: 4.6, reviews: 267, image: images.decor[1] },
    { id: 493, name: "Shower Curtain Set", price: 35000, oldPrice: 48000, category: "bathroom", type: "decor", material: "fabric", color: "white", badge: "sale", rating: 4.4, reviews: 234, image: images.decor[2] },
    { id: 494, name: "Bathroom Accessories Set", price: 45000, oldPrice: null, category: "bathroom", type: "decor", material: "ceramic", color: "white", badge: null, rating: 4.5, reviews: 189, image: images.decor[3] },
    { id: 495, name: "Soap Dispenser Set", price: 18000, oldPrice: 25000, category: "bathroom", type: "decor", material: "ceramic", color: "gold", badge: "sale", rating: 4.3, reviews: 267, image: images.decor[0] },
    { id: 496, name: "Toothbrush Holder", price: 12000, oldPrice: null, category: "bathroom", type: "decor", material: "ceramic", color: "white", badge: null, rating: 4.2, reviews: 234, image: images.decor[1] },
    { id: 497, name: "Tissue Box Cover", price: 15000, oldPrice: 22000, category: "bathroom", type: "decor", material: "wood", color: "brown", badge: "sale", rating: 4.2, reviews: 189, image: images.decor[2] },
    { id: 498, name: "Bathroom Trash Can", price: 25000, oldPrice: null, category: "bathroom", type: "storage", material: "metal", color: "white", badge: null, rating: 4.3, reviews: 234, image: images.storage[0] },
    { id: 499, name: "Laundry Hamper", price: 45000, oldPrice: 58000, category: "bathroom", type: "storage", material: "fabric", color: "beige", badge: "sale", rating: 4.4, reviews: 178, image: images.storage[1] },
    { id: 500, name: "Makeup Organizer Bath", price: 35000, oldPrice: null, category: "bathroom", type: "storage", material: "glass", color: "gold", badge: null, rating: 4.4, reviews: 267, image: images.storage[2] },
    { id: 501, name: "Bathroom Mirror Round", price: 125000, oldPrice: 165000, category: "bathroom", type: "decor", material: "glass", color: "gold", badge: "sale", rating: 4.6, reviews: 145, image: images.decor[0] },
    { id: 502, name: "Wall Mirror Bathroom", price: 95000, oldPrice: null, category: "bathroom", type: "decor", material: "glass", color: "black", badge: null, rating: 4.5, reviews: 189, image: images.decor[1] },
    { id: 503, name: "Vanity Light Fixture", price: 85000, oldPrice: 110000, category: "bathroom", type: "lighting", material: "metal", color: "gold", badge: "sale", rating: 4.5, reviews: 178, image: images.lighting[0] },
    { id: 504, name: "Bathroom Sconce Set", price: 75000, oldPrice: null, category: "bathroom", type: "lighting", material: "glass", color: "gold", badge: null, rating: 4.5, reviews: 234, image: images.lighting[1] },
    { id: 505, name: "LED Mirror Light", price: 55000, oldPrice: 72000, category: "bathroom", type: "lighting", material: "metal", color: "white", badge: "sale", rating: 4.4, reviews: 189, image: images.lighting[2] },
    { id: 506, name: "Ceiling Light Bathroom", price: 65000, oldPrice: null, category: "bathroom", type: "lighting", material: "glass", color: "white", badge: null, rating: 4.4, reviews: 178, image: images.lighting[3] },
    { id: 507, name: "Robe Hook Set", price: 18000, oldPrice: 25000, category: "bathroom", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.2, reviews: 267, image: images.decor[0] },
    { id: 508, name: "Towel Bar Set", price: 35000, oldPrice: null, category: "bathroom", type: "decor", material: "metal", color: "gold", badge: null, rating: 4.4, reviews: 234, image: images.decor[1] },
    { id: 509, name: "Toilet Paper Holder", price: 15000, oldPrice: 22000, category: "bathroom", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.2, reviews: 189, image: images.decor[2] },
    { id: 510, name: "Bathroom Scale Digital", price: 25000, oldPrice: null, category: "bathroom", type: "decor", material: "glass", color: "white", badge: null, rating: 4.3, reviews: 267, image: images.decor[3] },
    { id: 511, name: "Shower Caddy Corner", price: 35000, oldPrice: 48000, category: "bathroom", type: "storage", material: "metal", color: "gold", badge: "sale", rating: 4.4, reviews: 234, image: images.storage[0] },
    { id: 512, name: "Bath Tray Bamboo", price: 45000, oldPrice: null, category: "bathroom", type: "decor", material: "wood", color: "brown", badge: null, rating: 4.5, reviews: 178, image: images.decor[0] },
    { id: 513, name: "Bathroom Rug Set 3pc", price: 55000, oldPrice: 72000, category: "bathroom", type: "decor", material: "fabric", color: "gray", badge: "sale", rating: 4.5, reviews: 234, image: images.decor[1] },
    { id: 514, name: "Contour Rug Set", price: 45000, oldPrice: null, category: "bathroom", type: "decor", material: "fabric", color: "white", badge: null, rating: 4.4, reviews: 189, image: images.decor[2] },
    { id: 515, name: "Wall Shelf Bathroom", price: 55000, oldPrice: 72000, category: "bathroom", type: "storage", material: "wood", color: "white", badge: "sale", rating: 4.4, reviews: 178, image: images.storage[0] },
    { id: 516, name: "Floating Shelf Bath Set", price: 45000, oldPrice: null, category: "bathroom", type: "storage", material: "wood", color: "brown", badge: null, rating: 4.4, reviews: 234, image: images.storage[1] },
    { id: 517, name: "Corner Shelf Bathroom", price: 35000, oldPrice: 48000, category: "bathroom", type: "storage", material: "metal", color: "gold", badge: "sale", rating: 4.3, reviews: 189, image: images.storage[2] },
    { id: 518, name: "Bathroom Art Set", price: 55000, oldPrice: null, category: "bathroom", type: "decor", material: "canvas", color: "white", badge: null, rating: 4.4, reviews: 178, image: images.decor[0] },
    { id: 519, name: "Artificial Plant Bath", price: 25000, oldPrice: 35000, category: "bathroom", type: "decor", material: "fabric", color: "green", badge: "sale", rating: 4.2, reviews: 267, image: images.decor[1] },
    { id: 520, name: "Bathroom Complete Set", price: 185000, oldPrice: null, category: "bathroom", type: "decor", material: "ceramic", color: "gold", badge: "new", rating: 4.7, reviews: 89, image: images.decor[2] },
    { id: 521, name: "Crystal Chandelier Grand", price: 1250000, oldPrice: 1500000, category: "lighting", type: "lighting", material: "glass", color: "gold", badge: "sale", rating: 4.9, reviews: 89, image: images.lighting[0] },
    { id: 522, name: "Modern Chandelier Black", price: 580000, oldPrice: null, category: "lighting", type: "lighting", material: "metal", color: "black", badge: "new", rating: 4.8, reviews: 67, image: images.lighting[1] },
    { id: 523, name: "Globe Chandelier", price: 450000, oldPrice: 580000, category: "lighting", type: "lighting", material: "glass", color: "gold", badge: "sale", rating: 4.7, reviews: 145, image: images.lighting[2] },
    { id: 524, name: "Sputnik Chandelier", price: 380000, oldPrice: null, category: "lighting", type: "lighting", material: "metal", color: "gold", badge: null, rating: 4.7, reviews: 123, image: images.lighting[3] },
    { id: 525, name: "Drum Chandelier Large", price: 320000, oldPrice: 400000, category: "lighting", type: "lighting", material: "fabric", color: "white", badge: "sale", rating: 4.6, reviews: 178, image: images.lighting[0] },
    { id: 526, name: "Pendant Light Cluster", price: 285000, oldPrice: null, category: "lighting", type: "lighting", material: "glass", color: "gold", badge: null, rating: 4.6, reviews: 189, image: images.lighting[1] },
    { id: 527, name: "Industrial Pendant", price: 125000, oldPrice: 165000, category: "lighting", type: "lighting", material: "metal", color: "black", badge: "sale", rating: 4.5, reviews: 234, image: images.lighting[2] },
    { id: 528, name: "Glass Pendant Light", price: 95000, oldPrice: null, category: "lighting", type: "lighting", material: "glass", color: "white", badge: null, rating: 4.5, reviews: 189, image: images.lighting[3] },
    { id: 529, name: "Mini Pendant Set of 3", price: 145000, oldPrice: 185000, category: "lighting", type: "lighting", material: "glass", color: "gold", badge: "sale", rating: 4.5, reviews: 178, image: images.lighting[0] },
    { id: 530, name: "Lantern Pendant Large", price: 165000, oldPrice: null, category: "lighting", type: "lighting", material: "metal", color: "black", badge: null, rating: 4.5, reviews: 145, image: images.lighting[1] },
    { id: 531, name: "Floor Lamp Arc", price: 185000, oldPrice: 235000, category: "lighting", type: "lighting", material: "metal", color: "gold", badge: "sale", rating: 4.6, reviews: 234, image: images.lighting[2] },
    { id: 532, name: "Tripod Floor Lamp", price: 145000, oldPrice: null, category: "lighting", type: "lighting", material: "wood", color: "brown", badge: null, rating: 4.5, reviews: 189, image: images.lighting[3] },
    { id: 533, name: "Tree Floor Lamp", price: 125000, oldPrice: 165000, category: "lighting", type: "lighting", material: "metal", color: "black", badge: "sale", rating: 4.4, reviews: 178, image: images.lighting[0] },
    { id: 534, name: "Torchiere Floor Lamp", price: 95000, oldPrice: null, category: "lighting", type: "lighting", material: "metal", color: "gold", badge: null, rating: 4.4, reviews: 234, image: images.lighting[1] },
    { id: 535, name: "Reading Floor Lamp", price: 85000, oldPrice: 110000, category: "lighting", type: "lighting", material: "metal", color: "black", badge: "sale", rating: 4.4, reviews: 189, image: images.lighting[2] },
    { id: 536, name: "Table Lamp Crystal", price: 125000, oldPrice: null, category: "lighting", type: "lighting", material: "glass", color: "gold", badge: null, rating: 4.6, reviews: 178, image: images.lighting[3] },
    { id: 537, name: "Ceramic Table Lamp", price: 85000, oldPrice: 110000, category: "lighting", type: "lighting", material: "ceramic", color: "white", badge: "sale", rating: 4.5, reviews: 234, image: images.lighting[0] },
    { id: 538, name: "Modern Table Lamp", price: 75000, oldPrice: null, category: "lighting", type: "lighting", material: "metal", color: "black", badge: null, rating: 4.4, reviews: 189, image: images.lighting[1] },
    { id: 539, name: "Touch Table Lamp", price: 55000, oldPrice: 72000, category: "lighting", type: "lighting", material: "glass", color: "white", badge: "sale", rating: 4.4, reviews: 267, image: images.lighting[2] },
    { id: 540, name: "USB Table Lamp", price: 65000, oldPrice: null, category: "lighting", type: "lighting", material: "metal", color: "gold", badge: null, rating: 4.5, reviews: 234, image: images.lighting[3] },
    { id: 541, name: "Wall Sconce Set Gold", price: 145000, oldPrice: 185000, category: "lighting", type: "lighting", material: "metal", color: "gold", badge: "sale", rating: 4.6, reviews: 178, image: images.lighting[0] },
    { id: 542, name: "Wall Sconce Modern", price: 95000, oldPrice: null, category: "lighting", type: "lighting", material: "metal", color: "black", badge: null, rating: 4.5, reviews: 189, image: images.lighting[1] },
    { id: 543, name: "Plug-in Wall Sconce", price: 65000, oldPrice: 85000, category: "lighting", type: "lighting", material: "metal", color: "gold", badge: "sale", rating: 4.4, reviews: 234, image: images.lighting[2] },
    { id: 544, name: "Picture Light", price: 55000, oldPrice: null, category: "lighting", type: "lighting", material: "metal", color: "gold", badge: null, rating: 4.3, reviews: 178, image: images.lighting[3] },
    { id: 545, name: "Swing Arm Wall Lamp", price: 75000, oldPrice: 95000, category: "lighting", type: "lighting", material: "metal", color: "black", badge: "sale", rating: 4.4, reviews: 189, image: images.lighting[0] },
    { id: 546, name: "Ceiling Light Flush", price: 85000, oldPrice: null, category: "lighting", type: "lighting", material: "glass", color: "white", badge: null, rating: 4.5, reviews: 234, image: images.lighting[1] },
    { id: 547, name: "Semi Flush Ceiling", price: 125000, oldPrice: 165000, category: "lighting", type: "lighting", material: "metal", color: "gold", badge: "sale", rating: 4.5, reviews: 178, image: images.lighting[2] },
    { id: 548, name: "Ceiling Fan Light", price: 245000, oldPrice: null, category: "lighting", type: "lighting", material: "metal", color: "black", badge: null, rating: 4.6, reviews: 145, image: images.lighting[3] },
    { id: 549, name: "Smart Light Bulb Set", price: 45000, oldPrice: 58000, category: "lighting", type: "lighting", material: "glass", color: "white", badge: "sale", rating: 4.5, reviews: 345, image: images.lighting[0] },
    { id: 550, name: "LED Strip Complete Kit", price: 55000, oldPrice: null, category: "lighting", type: "lighting", material: "metal", color: "white", badge: null, rating: 4.4, reviews: 267, image: images.lighting[1] },
    { id: 551, name: "Large Canvas Art Set", price: 185000, oldPrice: 235000, category: "decor", type: "decor", material: "canvas", color: "gold", badge: "sale", rating: 4.7, reviews: 178, image: images.decor[0] },
    { id: 552, name: "Abstract Wall Art", price: 125000, oldPrice: null, category: "decor", type: "decor", material: "canvas", color: "black", badge: null, rating: 4.6, reviews: 234, image: images.decor[1] },
    { id: 553, name: "Metal Wall Art", price: 145000, oldPrice: 185000, category: "decor", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.6, reviews: 189, image: images.decor[2] },
    { id: 554, name: "3D Wall Art Set", price: 165000, oldPrice: null, category: "decor", type: "decor", material: "metal", color: "black", badge: "new", rating: 4.7, reviews: 145, image: images.decor[3] },
    { id: 555, name: "Gallery Wall Frame Set", price: 95000, oldPrice: 125000, category: "decor", type: "decor", material: "wood", color: "black", badge: "sale", rating: 4.5, reviews: 267, image: images.decor[0] },
    { id: 556, name: "Floating Frame Set", price: 75000, oldPrice: null, category: "decor", type: "decor", material: "wood", color: "gold", badge: null, rating: 4.5, reviews: 234, image: images.decor[1] },
    { id: 557, name: "Mirror Wall Art", price: 185000, oldPrice: 235000, category: "decor", type: "decor", material: "glass", color: "gold", badge: "sale", rating: 4.7, reviews: 178, image: images.decor[2] },
    { id: 558, name: "Sunburst Mirror", price: 145000, oldPrice: null, category: "decor", type: "decor", material: "metal", color: "gold", badge: null, rating: 4.6, reviews: 189, image: images.decor[3] },
    { id: 559, name: "Arched Mirror Large", price: 195000, oldPrice: 250000, category: "decor", type: "decor", material: "glass", color: "gold", badge: "sale", rating: 4.7, reviews: 145, image: images.decor[0] },
    { id: 560, name: "Floor Mirror Full", price: 245000, oldPrice: null, category: "decor", type: "decor", material: "glass", color: "black", badge: null, rating: 4.7, reviews: 178, image: images.decor[1] },
    { id: 561, name: "Vase Set Decorative", price: 55000, oldPrice: 72000, category: "decor", type: "decor", material: "ceramic", color: "white", badge: "sale", rating: 4.5, reviews: 267, image: images.decor[2] },
    { id: 562, name: "Glass Vase Tall", price: 45000, oldPrice: null, category: "decor", type: "decor", material: "glass", color: "gold", badge: null, rating: 4.4, reviews: 234, image: images.decor[3] },
    { id: 563, name: "Floor Vase Large", price: 125000, oldPrice: 165000, category: "decor", type: "decor", material: "ceramic", color: "white", badge: "sale", rating: 4.6, reviews: 178, image: images.decor[0] },
    { id: 564, name: "Sculpture Modern Art", price: 185000, oldPrice: null, category: "decor", type: "decor", material: "metal", color: "gold", badge: "new", rating: 4.7, reviews: 89, image: images.decor[1] },
    { id: 565, name: "Bookend Set", price: 35000, oldPrice: 48000, category: "decor", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.4, reviews: 234, image: images.decor[2] },
    { id: 566, name: "Decorative Box Set", price: 45000, oldPrice: null, category: "decor", type: "decor", material: "wood", color: "brown", badge: null, rating: 4.4, reviews: 189, image: images.decor[3] },
    { id: 567, name: "Candle Set Luxury", price: 35000, oldPrice: 48000, category: "decor", type: "decor", material: "glass", color: "white", badge: "sale", rating: 4.5, reviews: 345, image: images.decor[0] },
    { id: 568, name: "Candle Holder Set Gold", price: 55000, oldPrice: null, category: "decor", type: "decor", material: "metal", color: "gold", badge: null, rating: 4.5, reviews: 267, image: images.decor[1] },
    { id: 569, name: "Lantern Set Decorative", price: 65000, oldPrice: 85000, category: "decor", type: "decor", material: "metal", color: "black", badge: "sale", rating: 4.5, reviews: 189, image: images.decor[2] },
    { id: 570, name: "Clock Wall Large", price: 125000, oldPrice: null, category: "decor", type: "decor", material: "metal", color: "gold", badge: null, rating: 4.6, reviews: 178, image: images.decor[3] },
    { id: 571, name: "Mantel Clock", price: 85000, oldPrice: 110000, category: "decor", type: "decor", material: "wood", color: "brown", badge: "sale", rating: 4.5, reviews: 145, image: images.decor[0] },
    { id: 572, name: "Table Clock Decorative", price: 45000, oldPrice: null, category: "decor", type: "decor", material: "metal", color: "gold", badge: null, rating: 4.4, reviews: 234, image: images.decor[1] },
    { id: 573, name: "Tray Decorative Set", price: 55000, oldPrice: 72000, category: "decor", type: "decor", material: "metal", color: "gold", badge: "sale", rating: 4.5, reviews: 189, image: images.decor[2] },
    { id: 574, name: "Bowl Decorative", price: 35000, oldPrice: null, category: "decor", type: "decor", material: "ceramic", color: "white", badge: null, rating: 4.4, reviews: 267, image: images.decor[3] },
    { id: 575, name: "Orb Set Decorative", price: 45000, oldPrice: 58000, category: "decor", type: "decor", material: "glass", color: "gold", badge: "sale", rating: 4.4, reviews: 178, image: images.decor[0] },
    { id: 576, name: "Artificial Plant Set", price: 75000, oldPrice: null, category: "decor", type: "decor", material: "fabric", color: "green", badge: null, rating: 4.5, reviews: 234, image: images.decor[1] },
    { id: 577, name: "Faux Tree Large", price: 145000, oldPrice: 185000, category: "decor", type: "decor", material: "fabric", color: "green", badge: "sale", rating: 4.6, reviews: 145, image: images.decor[2] },
    { id: 578, name: "Succulent Set", price: 35000, oldPrice: null, category: "decor", type: "decor", material: "fabric", color: "green", badge: null, rating: 4.4, reviews: 267, image: images.decor[3] },
    { id: 579, name: "Planter Set Indoor", price: 65000, oldPrice: 85000, category: "decor", type: "decor", material: "ceramic", color: "white", badge: "sale", rating: 4.5, reviews: 189, image: images.decor[0] },
    { id: 580, name: "Plant Stand Set", price: 85000, oldPrice: null, category: "decor", type: "decor", material: "metal", color: "gold", badge: null, rating: 4.5, reviews: 178, image: images.decor[1] },

    // ===============================
    // STORAGE (20 Products: 581-600)
    // ===============================
    { id: 581, name: "Bookshelf Ladder", price: 185000, oldPrice: 235000, category: "storage", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.6, reviews: 178, image: images.storage[0] },
    { id: 582, name: "Bookshelf Wide 5-Tier", price: 285000, oldPrice: null, category: "storage", type: "storage", material: "wood", color: "black", badge: null, rating: 4.7, reviews: 145, image: images.storage[1] },
    { id: 583, name: "Cube Storage 9-Cube", price: 185000, oldPrice: 235000, category: "storage", type: "storage", material: "wood", color: "white", badge: "sale", rating: 4.5, reviews: 234, image: images.storage[2] },
    { id: 584, name: "Storage Cabinet Tall", price: 320000, oldPrice: null, category: "storage", type: "storage", material: "wood", color: "brown", badge: null, rating: 4.6, reviews: 145, image: images.storage[0] },
    { id: 585, name: "Console Cabinet", price: 280000, oldPrice: 350000, category: "storage", type: "storage", material: "wood", color: "white", badge: "sale", rating: 4.6, reviews: 178, image: images.storage[1] },
    { id: 586, name: "Accent Cabinet", price: 245000, oldPrice: null, category: "storage", type: "storage", material: "wood", color: "gold", badge: "new", rating: 4.7, reviews: 89, image: images.storage[2] },
    { id: 587, name: "Storage Bench", price: 185000, oldPrice: 235000, category: "storage", type: "storage", material: "fabric", color: "gray", badge: "sale", rating: 4.5, reviews: 189, image: images.storage[0] },
    { id: 588, name: "Ottoman Storage", price: 145000, oldPrice: null, category: "storage", type: "storage", material: "velvet", color: "navy", badge: null, rating: 4.5, reviews: 234, image: images.storage[1] },
    { id: 589, name: "Trunk Storage", price: 185000, oldPrice: 235000, category: "storage", type: "storage", material: "leather", color: "brown", badge: "sale", rating: 4.6, reviews: 145, image: images.storage[2] },
    { id: 590, name: "Basket Set Woven", price: 55000, oldPrice: null, category: "storage", type: "storage", material: "rattan", color: "beige", badge: null, rating: 4.4, reviews: 267, image: images.storage[0] },
    { id: 591, name: "Storage Bin Set", price: 45000, oldPrice: 58000, category: "storage", type: "storage", material: "fabric", color: "gray", badge: "sale", rating: 4.4, reviews: 234, image: images.storage[1] },
    { id: 592, name: "Drawer Organizer Set", price: 35000, oldPrice: null, category: "storage", type: "storage", material: "fabric", color: "beige", badge: null, rating: 4.3, reviews: 189, image: images.storage[2] },
    { id: 593, name: "Closet System", price: 450000, oldPrice: 580000, category: "storage", type: "storage", material: "wood", color: "white", badge: "sale", rating: 4.7, reviews: 89, image: images.storage[0] },
    { id: 594, name: "Shoe Cabinet", price: 185000, oldPrice: null, category: "storage", type: "storage", material: "wood", color: "white", badge: null, rating: 4.5, reviews: 178, image: images.storage[1] },
    { id: 595, name: "Coat Rack Tree", price: 125000, oldPrice: 165000, category: "storage", type: "storage", material: "metal", color: "black", badge: "sale", rating: 4.5, reviews: 234, image: images.storage[2] },
    { id: 596, name: "Wall Hooks Set", price: 35000, oldPrice: null, category: "storage", type: "storage", material: "metal", color: "gold", badge: null, rating: 4.4, reviews: 267, image: images.storage[0] },
    { id: 597, name: "Key Holder Wall", price: 25000, oldPrice: 35000, category: "storage", type: "storage", material: "wood", color: "brown", badge: "sale", rating: 4.3, reviews: 189, image: images.storage[1] },
    { id: 598, name: "Mail Organizer", price: 35000, oldPrice: null, category: "storage", type: "storage", material: "metal", color: "black", badge: null, rating: 4.3, reviews: 234, image: images.storage[2] },
    { id: 599, name: "Entryway Organizer", price: 185000, oldPrice: 235000, category: "storage", type: "storage", material: "wood", color: "white", badge: "sale", rating: 4.6, reviews: 145, image: images.storage[0] },
    { id: 600, name: "Mudroom Storage Set", price: 350000, oldPrice: null, category: "storage", type: "storage", material: "wood", color: "white", badge: "new", rating: 4.7, reviews: 67, image: images.storage[1] }
];

// =============================================
// =========== GLOBAL VARIABLES ================
// =============================================

let products = [...allProducts];
let filteredProducts = [...allProducts];
var cart = JSON.parse(localStorage.getItem('leezCart')) || [];
let currentPage = 1;
const productsPerPage = 24;
let currentCategory = 'all';
let currentView = 'grid';
let singleResultMode = false;

// =============================================
// =========== INITIALIZATION ==================
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const idParam = urlParams.get('id');
    const categoryParam = urlParams.get('category');
    const searchParam = urlParams.get('search');

    if (idParam) {
        const pid = parseInt(idParam, 10);
        if (!isNaN(pid)) {
            filteredProducts = allProducts.filter(function(p) { return p.id === pid; });
            currentPage = 1;
            loadProducts();
            singleResultMode = true;
        } else {
            loadProducts();
        }
    } else if (searchParam) {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) searchInput.value = searchParam;
        filteredProducts = allProducts.filter(function(p) {
            const q = searchParam.toLowerCase();
            return p.name.toLowerCase().includes(q) ||
                p.category.toLowerCase().includes(q) ||
                (p.type || '').toLowerCase().includes(q) ||
                (p.material || '').toLowerCase().includes(q) ||
                (p.color || '').toLowerCase().includes(q);
        });
        currentPage = 1;
        loadProducts();
        singleResultMode = true;
    } else if (categoryParam) {
        currentCategory = categoryParam;
        filterByCategory(categoryParam);
        singleResultMode = false;
    } else {
        loadProducts();
        singleResultMode = false;
    }

    updateCartCount();
    initializeEventListeners();
    initProductsHamburger();
    initNavSearchAutocomplete();
});

function initializeEventListeners() {
    // Cart button
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', toggleCart);
    }
    
    // Close cart
    const closeCart = document.getElementById('close-cart');
    if (closeCart) {
        closeCart.addEventListener('click', toggleCart);
    }
    
    // Overlay
    const overlay = document.getElementById('overlay');
    if (overlay) {
        overlay.addEventListener('click', () => {
            toggleCart();
            closeQuickView();
        });
    }
    
    // Search input enter key
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                searchProducts();
            }
        });
    }
}

// =============================================
// =========== PRODUCT FUNCTIONS ===============
// =============================================

function loadProducts() {
    const container = document.getElementById('productsGrid');
    if (!container) return;
    
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
    
    if (paginatedProducts.length === 0) {
        container.innerHTML = `
            <div class="no-products">
                <i class="fas fa-search" style="font-size: 4rem; color: #ccc; margin-bottom: 20px;"></i>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search term</p>
                <button onclick="clearFilters()" class="cta-button">Clear Filters</button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = paginatedProducts.map(product => createProductCard(product)).join('');
    
    updateProductCount();
    updatePagination();
}

function createProductCard(product) {
    const badgeHTML = product.badge ? `<span class="product-badge badge-${product.badge}">${product.badge.toUpperCase()}</span>` : '';
    const oldPriceHTML = product.oldPrice ? `<span class="old-price">${formatNaira(product.oldPrice)}</span>` : '';
    const stars = generateStars(product.rating);
    
    return `
        <div class="product-card" data-id="${product.id}" data-category="${product.category}">
            ${badgeHTML}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x300/FF6600/ffffff?text=LEEZ+WORLD'">
                <div class="product-actions">
                    <button class="action-btn" onclick="quickView(${product.id})" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn" onclick="addToWishlist(${product.id})" title="Add to Wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="action-btn" onclick="addToCart(${product.id})" title="Add to Cart">
                        <i class="fas fa-shopping-bag"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category.replace('-', ' ')}</span>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${stars}</span>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">${formatNaira(product.price)}</span>
                    ${oldPriceHTML}
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-bag"></i> Add to Cart
                </button>
            </div>
        </div>
    `;
}

function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '★';
    }
    if (hasHalfStar) {
        stars += '½';
    }
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '☆';
    }
    return stars;
}

function updateProductCount() {
    const countEl = document.getElementById('productCount');
    if (countEl) {
        countEl.textContent = filteredProducts.length;
    }
}

// =============================================
// =========== SEARCH FUNCTION =================
// =============================================

function toggleSearch() {
    const searchContainer = document.getElementById('search-container');
    if (searchContainer) {
        searchContainer.classList.toggle('active');
        if (searchContainer.classList.contains('active')) {
            document.getElementById('searchInput').focus();
        }
    }
}

function searchProducts() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    
    if (query === '') {
        filteredProducts = [...allProducts];
        singleResultMode = false;
    } else {
        filteredProducts = allProducts.filter(product => 
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query) ||
            product.type.toLowerCase().includes(query) ||
            product.material.toLowerCase().includes(query) ||
            product.color.toLowerCase().includes(query)
        );
        singleResultMode = true;
    }
    
    currentPage = 1;
    loadProducts();
}

// =============================================
// =========== FILTER FUNCTIONS ================
// =============================================

function filterByCategory(category) {
    currentCategory = category;
    
    // Update active tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase().replace(' ', '-') === category || 
            (category === 'all' && btn.textContent.toLowerCase() === 'all')) {
            btn.classList.add('active');
        }
    });
    
    if (category === 'all') {
        filteredProducts = [...allProducts];
    } else {
        filteredProducts = allProducts.filter(product => product.category === category);
    }
    
    currentPage = 1;
    singleResultMode = false;
    loadProducts();
}

function filterProducts() {
    let filtered = [...allProducts];
    
    // Category filter
    const categoryCheckboxes = document.querySelectorAll('.filter-group input[type="checkbox"][value*="-room"], .filter-group input[type="checkbox"][value="kitchen"], .filter-group input[type="checkbox"][value="dining"], .filter-group input[type="checkbox"][value="office"], .filter-group input[type="checkbox"][value="outdoor"], .filter-group input[type="checkbox"][value="bathroom"], .filter-group input[type="checkbox"][value="lighting"], .filter-group input[type="checkbox"][value="decor"], .filter-group input[type="checkbox"][value="storage"]');
    const selectedCategories = Array.from(categoryCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    
    if (selectedCategories.length > 0) {
        filtered = filtered.filter(p => selectedCategories.includes(p.category));
    }
    
    // Price filter
    const priceCheckboxes = document.querySelectorAll('.filter-group input[type="checkbox"][value*="000"]');
    const selectedPrices = Array.from(priceCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    
    if (selectedPrices.length > 0) {
        filtered = filtered.filter(p => {
            return selectedPrices.some(range => {
                if (range === '0-50000') return p.price < 50000;
                if (range === '50000-100000') return p.price >= 50000 && p.price < 100000;
                if (range === '100000-250000') return p.price >= 100000 && p.price < 250000;
                if (range === '250000-500000') return p.price >= 250000 && p.price < 500000;
                if (range === '500000-1000000') return p.price >= 500000 && p.price < 1000000;
                if (range === '1000000+') return p.price >= 1000000;
                return false;
            });
        });
    }
    
    // Material filter
    const materialCheckboxes = document.querySelectorAll('.filter-group input[type="checkbox"][value="wood"], .filter-group input[type="checkbox"][value="leather"], .filter-group input[type="checkbox"][value="fabric"], .filter-group input[type="checkbox"][value="metal"], .filter-group input[type="checkbox"][value="glass"], .filter-group input[type="checkbox"][value="marble"], .filter-group input[type="checkbox"][value="velvet"], .filter-group input[type="checkbox"][value="rattan"]');
    const selectedMaterials = Array.from(materialCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    
    if (selectedMaterials.length > 0) {
        filtered = filtered.filter(p => selectedMaterials.includes(p.material));
    }
    
    // Rating filter
    const ratingCheckboxes = document.querySelectorAll('.filter-group input[type="checkbox"][value="5"], .filter-group input[type="checkbox"][value="4"], .filter-group input[type="checkbox"][value="3"]');
    const selectedRatings = Array.from(ratingCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => parseFloat(cb.value));
    
    if (selectedRatings.length > 0) {
        const minRating = Math.min(...selectedRatings);
        filtered = filtered.filter(p => p.rating >= minRating);
    }
    
    filteredProducts = filtered;
    currentPage = 1;
    loadProducts();
}

// =============================================
// =========== PAGINATION ======================
// =============================================

function updatePagination() {
    const paginationContainer = document.getElementById('pagination');
    if (!paginationContainer) return;
    
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    
    if (totalPages <= 1) {
        paginationContainer.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `<button onclick="goToPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>←</button>`;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            paginationHTML += `<button onclick="goToPage(${i})" class="${i === currentPage ? 'active' : ''}">${i}</button>`;
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            paginationHTML += `<button disabled>...</button>`;
        }
    }
    
    // Next button
    paginationHTML += `<button onclick="goToPage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>→</button>`;
    
    paginationContainer.innerHTML = paginationHTML;
}

function goToPage(page) {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    loadProducts();
    
    // Scroll to top of products
    document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
}

function loadMoreProducts() {
    // If we're currently showing a focused search/single-result view,
    // reset back to full product listing on first "Load More" click.
    if (singleResultMode) {
        filteredProducts = [...allProducts];
        currentPage = 1;
        singleResultMode = false;

        // Clear search box if present
        const searchInput = document.getElementById('searchInput');
        if (searchInput) searchInput.value = '';

        // Clean up URL query params (remove id/search, keep others)
        try {
            const url = new URL(window.location.href);
            url.searchParams.delete('id');
            url.searchParams.delete('search');
            window.history.replaceState(null, '', url.toString());
        } catch (e) {
            // ignore if URL parsing fails
        }

        // Reset UI: ensure Load More button is visible and reload products normally
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (loadMoreBtn) loadMoreBtn.style.display = '';

        loadProducts();
        return;
    }

    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    
    if (currentPage < totalPages) {
        currentPage++;
        
        const container = document.getElementById('productsGrid');
        const startIndex = (currentPage - 1) * productsPerPage;
        const endIndex = startIndex + productsPerPage;
        const newProducts = filteredProducts.slice(startIndex, endIndex);
        
        container.innerHTML += newProducts.map(product => createProductCard(product)).join('');
        
        // Hide load more button if no more products
        if (currentPage >= totalPages) {
            document.getElementById('loadMoreBtn').style.display = 'none';
        }
    }
}

// =============================================
// =========== CART FUNCTIONS ==================
// =============================================

function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            qty: 1
        });
    }
    
    localStorage.setItem('leezCart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
    showNotification(`"${product.name}" added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('leezCart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
}

function updateCartItemQty(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.qty += change;
    
    if (item.qty <= 0) {
        removeFromCart(productId);
    } else {
        localStorage.setItem('leezCart', JSON.stringify(cart));
        updateCartDisplay();
    }
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const countEl = document.getElementById('cart-count');
    if (countEl) {
        countEl.textContent = count;
    }
}

function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your bag is empty.</p>';
        if (cartTotal) cartTotal.textContent = '₦0.00';
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/80x80/FF6600/ffffff?text=LW'">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span class="cart-item-price">${formatNaira(item.price)}</span>
                <div class="cart-item-qty">
                    <button onclick="updateCartItemQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="updateCartItemQty(${item.id}, 1)">+</button>
                </div>
            </div>
            <span class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </span>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    if (cartTotal) {
        cartTotal.textContent = formatNaira(total);
    }
}

function toggleCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('overlay');
    
    if (cartSidebar) {
        cartSidebar.classList.toggle('active');
    }
    if (overlay) {
        overlay.classList.toggle('active');
    }
    
    updateCartDisplay();
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }

    const emailInput = document.getElementById('deliveryEmail');
    const statusEl = document.getElementById('orderStatus');
    const checkoutBtn = document.querySelector('.checkout-btn');

    if (!emailInput) {
        alert('Redirecting to checkout...\nTotal: ' + formatNaira(cart.reduce((sum, item) => sum + (item.price * item.qty), 0)));
        return;
    }

    const deliveryEmail = emailInput.value.trim();

    if (statusEl) {
        statusEl.textContent = '';
        statusEl.className = 'order-status';
    }

    if (!deliveryEmail) {
        if (statusEl) {
            statusEl.textContent = 'Please enter a delivery email.';
            statusEl.classList.add('error');
        } else {
            alert('Please enter a delivery email.');
        }
        return;
    }

    if (!emailInput.checkValidity()) {
        if (statusEl) {
            statusEl.textContent = 'Please enter a valid email address.';
            statusEl.classList.add('error');
        } else {
            alert('Please enter a valid email address.');
        }
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const orderNumber = 'LZ-' + Date.now();
    const orderDate = new Date().toLocaleString();
    const itemsSummary = cart.map(item => `${item.name} (x${item.qty})`).join(', ');

    if (checkoutBtn) {
        checkoutBtn.disabled = true;
        checkoutBtn.textContent = 'Placing order...';
    }

    // Simple local confirmation without sending any email
    if (statusEl) {
        statusEl.textContent = 'Your order has been placed.';
        statusEl.classList.remove('error');
        statusEl.classList.add('success');
    }

    alert('Order placed!\nOrder number: ' + orderNumber + '\nTotal: ' + formatNaira(total));

    if (checkoutBtn) {
        checkoutBtn.disabled = false;
        checkoutBtn.textContent = 'Checkout';
    }
}

// =============================================
// =========== QUICK VIEW ======================
// =============================================

function quickView(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('quickViewModal');
    const body = document.getElementById('quickViewBody');
    const overlay = document.getElementById('overlay');
    
    const oldPriceHTML = product.oldPrice ? `<span class="old-price">${formatNaira(product.oldPrice)}</span>` : '';
    const stars = generateStars(product.rating);
    
    body.innerHTML = `
        <div class="quick-view-image">
            <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/500x500/FF6600/ffffff?text=LEEZ+WORLD'">
        </div>
        <div class="quick-view-info">
            <span class="product-category">${product.category.replace('-', ' ')}</span>
            <h2>${product.name}</h2>
            <div class="product-rating">
                <span class="stars">${stars}</span>
                <span class="rating-count">(${product.reviews} reviews)</span>
            </div>
            <div class="product-price">
                <span class="current-price">${formatNaira(product.price)}</span>
                ${oldPriceHTML}
            </div>
            <p class="quick-view-description">
                Experience luxury with our ${product.name}. Crafted from premium ${product.material} 
                in a beautiful ${product.color} finish. Perfect for any ${product.category.replace('-', ' ')} space.
            </p>
            <div class="quantity-selector">
                <span>Quantity:</span>
                <button onclick="decrementQty()">-</button>
                <span id="quickViewQty">1</span>
                <button onclick="incrementQty()">+</button>
            </div>
            <button class="add-to-cart-btn" onclick="addToCartFromQuickView(${product.id})">
                <i class="fas fa-shopping-bag"></i> Add to Cart
            </button>
        </div>
    `;
    
    modal.classList.add('active');
    overlay.classList.add('active');
}

function closeQuickView() {
    const modal = document.getElementById('quickViewModal');
    const overlay = document.getElementById('overlay');
    
    if (modal) modal.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
}

let quickViewQuantity = 1;

function incrementQty() {
    quickViewQuantity++;
    document.getElementById('quickViewQty').textContent = quickViewQuantity;
}

function decrementQty() {
    if (quickViewQuantity > 1) {
        quickViewQuantity--;
        document.getElementById('quickViewQty').textContent = quickViewQuantity;
    }
}

function addToCartFromQuickView(productId) {
    for (let i = 0; i < quickViewQuantity; i++) {
        addToCart(productId);
    }
    quickViewQuantity = 1;
    closeQuickView();
}



var wishlist = JSON.parse(localStorage.getItem('leezWishlist')) || [];

function addToWishlist(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    const exists = wishlist.find(item => item.id === productId);
    
    if (exists) {
        wishlist = wishlist.filter(item => item.id !== productId);
        showNotification(`"${product.name}" removed from wishlist`);
    } else {
        wishlist.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image
        });
        showNotification(`"${product.name}" added to wishlist!`);
    }
    
    localStorage.setItem('leezWishlist', JSON.stringify(wishlist));
}


function showNotification(message, type = 'success') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#FF6600' : '#e74c3c'};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 3000;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 600;
        animation: slideIn 0.4s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.4s ease';
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}

// Add notification animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    .no-products {
        grid-column: 1 / -1;
        text-align: center;
        padding: 80px 20px;
    }
    .no-products h3 {
        font-size: 1.5rem;
        margin-bottom: 10px;
    }
    .no-products p {
        color: #666;
        margin-bottom: 20px;
    }
`;
document.head.appendChild(style);

// Initial cart display update
updateCartDisplay();

console.log('🏠 Leez World Products Loaded Successfully!');
console.log(`📦 Total Products: ${allProducts.length}`);

function handleNavSearch(e) {
    e.preventDefault();
    const input = document.getElementById('navSearchInput');
    const q = input ? input.value.trim() : '';
    if (!q) return;
    window.location.href = 'product.html?search=' + encodeURIComponent(q);
}

function initProductsHamburger() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const mobileOverlay = document.getElementById('mobileOverlay');
    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', function() {
        const open = navLinks.classList.toggle('nav-open');
        hamburger.classList.toggle('active', open);
        if (mobileOverlay) mobileOverlay.classList.toggle('active', open);
    });

    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', function() {
            navLinks.classList.remove('nav-open');
            hamburger.classList.remove('active');
            mobileOverlay.classList.remove('active');
        });
    }
}

function initNavSearchAutocomplete() {
    const input = document.getElementById('navSearchInput');
    if (!input) return;
    buildAutocomplete(input, function(q) {
        return allProducts.filter(function(p) {
            const lq = q.toLowerCase();
            return p.name.toLowerCase().includes(lq) ||
                p.category.toLowerCase().includes(lq) ||
                (p.type || '').toLowerCase().includes(lq);
        }).slice(0, 7);
    }, function(name) {
        window.location.href = 'product.html?search=' + encodeURIComponent(name);
    });
}

function buildAutocomplete(input, getMatches, onPick) {
    const form = input.closest('form') || input.parentElement;
    form.style.position = 'relative';

    const box = document.createElement('ul');
    box.className = 'lw-autocomplete';
    box.style.display = 'none';
    form.appendChild(box);

    let activeIdx = -1;

    function render(q) {
        if (!q) { box.style.display = 'none'; return; }
        const results = getMatches(q);
        if (!results.length) { box.style.display = 'none'; return; }
        activeIdx = -1;
        box.innerHTML = results.map(function(p) {
            const name = p.name;
            const cat = (p.category || p.cat || '').replace(/-/g, ' ');
            const idx = name.toLowerCase().indexOf(q.toLowerCase());
            const hl = idx >= 0
                ? name.slice(0, idx) + '<mark>' + name.slice(idx, idx + q.length) + '</mark>' + name.slice(idx + q.length)
                : name;
            return '<li data-name="' + name.replace(/"/g, '&quot;') + '"><i class="fas fa-search"></i><span class="ac-name">' + hl + '</span><span class="ac-cat">' + cat + '</span></li>';
        }).join('');
        box.style.display = 'block';
    }

    input.addEventListener('input', function() { render(this.value.trim()); });

    input.addEventListener('keydown', function(e) {
        const items = box.querySelectorAll('li');
        if (!items.length) return;
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            activeIdx = Math.min(activeIdx + 1, items.length - 1);
            items.forEach(function(li, i) { li.classList.toggle('ac-active', i === activeIdx); });
            if (items[activeIdx]) input.value = items[activeIdx].dataset.name;
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            activeIdx = Math.max(activeIdx - 1, -1);
            items.forEach(function(li, i) { li.classList.toggle('ac-active', i === activeIdx); });
            if (activeIdx >= 0 && items[activeIdx]) input.value = items[activeIdx].dataset.name;
        } else if (e.key === 'Escape') {
            box.style.display = 'none';
        }
    });

    box.addEventListener('click', function(e) {
        const li = e.target.closest('li');
        if (li) {
            input.value = li.dataset.name;
            box.style.display = 'none';
            onPick(li.dataset.name);
        }
    });

    document.addEventListener('click', function(e) {
        if (!form.contains(e.target)) box.style.display = 'none';
    });
}


