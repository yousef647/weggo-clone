/**
 * Mock data used by the template.
 * Flip USE_MOCK=false in api.js to call a real backend.
 */

window.WEGGO_MOCK = {
  categories: {
    popular: [
      {
        id: "electronics",
        name: "Electronics",
        desc: "Phones, laptops, cameras & more",
        items: 2341,
        popular: true,
        color: "blue",
        icon: "phone"
      },
      {
        id: "vehicles",
        name: "Vehicles",
        desc: "Cars, motorcycles, bikes",
        items: 892,
        popular: true,
        color: "green",
        icon: "car"
      },
      {
        id: "fashion",
        name: "Fashion",
        desc: "Clothes, shoes, accessories",
        items: 3124,
        popular: true,
        color: "pink",
        icon: "shirt"
      },
      {
        id: "gaming",
        name: "Gaming",
        desc: "Consoles, games, accessories",
        items: 2045,
        popular: true,
        color: "teal",
        icon: "gamepad"
      }
    ],
    all: [
      { id: "electronics", name: "Electronics", items: 2341, color: "blue", icon: "phone" },
      { id: "furniture", name: "Furniture", items: 1567, color: "purple", icon: "sofa" },
      { id: "vehicles", name: "Vehicles", items: 892, color: "green", icon: "car" },
      { id: "fashion", name: "Fashion", items: 3124, color: "pink", icon: "shirt" },
      { id: "home", name: "Home Appliances", items: 742, color: "amber", icon: "home" },
      { id: "sports", name: "Sports", items: 520, color: "red", icon: "dumbbell" },
      { id: "books", name: "Books", items: 318, color: "indigo", icon: "book" },
      { id: "gaming", name: "Gaming", items: 2045, color: "teal", icon: "gamepad" }
    ]
  },

  feeds: {
    forYou: [
      {
        id: "1",
        title: "iPhone 13 Pro Max 256GB",
        category: "Electronics",
        condition: { label: "Like New", tone: "blue" },
        image: "assets/img/item-iphone.jpg",
        location: "Cairo, Nasr City",
        timeAgo: "2 hours ago",
        seller: { name: "Ahmed M.", verified: true, rating: 4.8, reviews: 45 },
        priceEGP: 15000
      },
      {
        id: "2",
        title: "MacBook Pro M2 16\"",
        category: "Electronics",
        condition: { label: "Excellent", tone: "purple" },
        image: "assets/img/item-macbook.jpg",
        location: "Giza, Sheikh Zayed",
        timeAgo: "4 hours ago",
        seller: { name: "Omar H.", verified: true, rating: 4.9, reviews: 67 },
        priceEGP: 42000
      },
      {
        id: "3",
        title: "Sony PlayStation 5",
        category: "Gaming",
        condition: { label: "Like New", tone: "blue" },
        image: "assets/img/item-ps5.jpg",
        location: "Cairo, Maadi",
        timeAgo: "3 hours ago",
        seller: { name: "Ali R.", verified: true, rating: 4.8, reviews: 28 },
        priceEGP: 9500
      },
      {
        id: "4",
        title: "Canon EOS R5 Camera",
        category: "Electronics",
        condition: { label: "Excellent", tone: "purple" },
        image: "assets/img/item-camera.jpg",
        location: "Cairo, Zamalek",
        timeAgo: "1 day ago",
        seller: { name: "Hassan M.", verified: true, rating: 4.9, reviews: 89 },
        priceEGP: 25000
      }
    ],

    trending: [
      {
        id: "t1",
        title: "BMW 320i 2019",
        category: "Vehicles",
        condition: { label: "Excellent", tone: "blue" },
        image: "assets/img/item-bmw.jpg",
        location: "Cairo, Maadi",
        timeAgo: "5 hours ago",
        seller: { name: "Karim S.", verified: true, rating: 4.8, reviews: 102 },
        priceEGP: 1250000
      },
      {
        id: "t2",
        title: "Luxury 3-Seater Sofa",
        category: "Furniture",
        condition: { label: "Excellent", tone: "blue" },
        image: "assets/img/item-sofa.jpg",
        location: "Alexandria, Smouha",
        timeAgo: "2 hours ago",
        seller: { name: "Nour A.", verified: true, rating: 4.7, reviews: 33 },
        priceEGP: 12000
      },
      {
        id: "t3",
        title: "Sony PlayStation 5",
        category: "Gaming",
        condition: { label: "Like New", tone: "blue" },
        image: "assets/img/item-ps5.jpg",
        location: "Alexandria, Smouha",
        timeAgo: "3 hours ago",
        seller: { name: "Ali R.", verified: true, rating: 4.8, reviews: 28 },
        priceEGP: 9500
      },
      {
        id: "t4",
        title: "MacBook Pro M2 16\" 2023",
        category: "Electronics",
        condition: { label: "Like New", tone: "blue" },
        image: "assets/img/item-macbook.jpg",
        location: "Cairo, New Cairo",
        timeAgo: "1 hour ago",
        seller: { name: "Omar H.", verified: true, rating: 4.9, reviews: 67 },
        priceEGP: 45000
      }
    ],

    nearby: [
      {
        id: "n1",
        title: "iPhone 13 Pro Max 256GB",
        category: "Electronics",
        condition: { label: "Like New", tone: "blue" },
        image: "assets/img/item-iphone.jpg",
        location: "Cairo, Nasr City",
        timeAgo: "2 hours ago",
        seller: { name: "Ahmed M.", verified: true, rating: 4.8, reviews: 45 },
        priceEGP: 15000
      },
      {
        id: "n2",
        title: "Canon EOS R5 Camera",
        category: "Electronics",
        condition: { label: "Excellent", tone: "purple" },
        image: "assets/img/item-camera.jpg",
        location: "Cairo, Zamalek",
        timeAgo: "1 day ago",
        seller: { name: "Hassan M.", verified: true, rating: 4.9, reviews: 89 },
        priceEGP: 25000
      },
      {
        id: "n3",
        title: "Sony PlayStation 5",
        category: "Gaming",
        condition: { label: "Like New", tone: "blue" },
        image: "assets/img/item-ps5.jpg",
        location: "Cairo, Maadi",
        timeAgo: "3 hours ago",
        seller: { name: "Ali R.", verified: true, rating: 4.8, reviews: 28 },
        priceEGP: 9500
      },
      {
        id: "n4",
        title: "MacBook Pro M2 16\"",
        category: "Electronics",
        condition: { label: "Excellent", tone: "purple" },
        image: "assets/img/item-macbook.jpg",
        location: "Giza, Sheikh Zayed",
        timeAgo: "4 hours ago",
        seller: { name: "Omar H.", verified: true, rating: 4.9, reviews: 67 },
        priceEGP: 42000
      }
    ],

    all: [
      // for demo purposes, reuse the other feeds
    ]
  },

  premium: [
    {
      id: "p1",
      title: "MacBook Pro M2 16\" 2023",
      category: "Electronics",
      condition: { label: "Like New", tone: "blue" },
      image: "assets/img/item-macbook.jpg",
      location: "Cairo, New Cairo",
      timeAgo: "1 hour ago",
      seller: { name: "Omar H.", verified: true, rating: 4.9, reviews: 67 },
      priceEGP: 45000
    },
    {
      id: "p2",
      title: "Luxury 3-Seater Sofa",
      category: "Furniture",
      condition: { label: "Excellent", tone: "blue" },
      image: "assets/img/item-sofa.jpg",
      location: "Giza, Sheikh Zayed",
      timeAgo: "2 hours ago",
      seller: { name: "Nour A.", verified: true, rating: 4.7, reviews: 33 },
      priceEGP: 12000
    },
    {
      id: "p3",
      title: "Sony PlayStation 5",
      category: "Gaming",
      condition: { label: "Like New", tone: "blue" },
      image: "assets/img/item-ps5.jpg",
      location: "Alexandria, Smouha",
      timeAgo: "3 hours ago",
      seller: { name: "Ali R.", verified: true, rating: 4.8, reviews: 28 },
      priceEGP: 9500
    },
    {
      id: "p4",
      title: "BMW 320i 2019",
      category: "Vehicles",
      condition: { label: "Excellent", tone: "blue" },
      image: "assets/img/item-bmw.jpg",
      location: "Cairo, Maadi",
      timeAgo: "5 hours ago",
      seller: { name: "Karim S.", verified: true, rating: 4.8, reviews: 102 },
      priceEGP: 1250000
    }
  ]
};

// Build "all" feed from other feeds (simple demo)
window.WEGGO_MOCK.feeds.all = [
  ...window.WEGGO_MOCK.feeds.forYou,
  ...window.WEGGO_MOCK.feeds.trending,
  ...window.WEGGO_MOCK.feeds.nearby
];
