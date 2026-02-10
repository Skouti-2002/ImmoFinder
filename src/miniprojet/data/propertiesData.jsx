const propertiesData = [
  {
    id: 1,
    title: "Magnifique Villa à louer à Bir Rami Est",
    price: 12000,
    type: "rent",
    status: "Rent",
    label: "Featured",
    city: "Kenitra",
    state: "Kenitra Province",
    country: "Maroc",
    neighborhood: "Bir Rami Est",
    featured: true,
    offer: true,
    bedrooms: 4,
    bathrooms: 4,
    rooms: 6,
    garages: 2,
    garden: true,
    size: 600,
    image: "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg",
    images: [
      "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
       "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
       "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg",
      "https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg",
      "https://images.pexels.com/photos/271805/pexels-photo-271805.jpeg",
      "https://images.pexels.com/photos/271627/pexels-photo-271627.jpeg",
      "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg",
     ],
    description: "Villa moderne avec jardin et piscine.",
    localisation: {
    lat: 34.2618,   // latitude ديال العقار
    lng: -6.5800    // longitude ديال العقار
  }
  },

 {
    id: 2,
    title: "Villa à vendre à Oujda",
    price: 1800000,
    type: "sale",
    status: "Sale",
    label: "",
    city: "Oujda",
    state: "Oujda Province",
    country: "Maroc",
    neighborhood: "Centre-ville",
    featured: false,
    offer: false,
    bedrooms: 3,
    bathrooms: 3,
    rooms: 5,
    garages: 1,
    garden: false,
    size: 180,
    image:   "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg",

    images: [
      "https://images.pexels.com/photos/279719/pexels-photo-279719.jpeg",
      "https://images.pexels.com/photos/271805/pexels-photo-271805.jpeg",
       "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
      "https://images.pexels.com/photos/271627/pexels-photo-271627.jpeg",
      "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg",
       "https://images.pexels.com/photos/271625/pexels-photo-271625.jpeg",
     ],
    description: "Villa bien située avec jardin.",
    localisation: {
      lat: 34.6839,   // latitude ديال Oujda
      lng: -1.9086    // longitude ديال Oujda
    }
  },

  {
    id: 3,
    title: "Appartement moderne à louer à Casablanca",
    price: 8000,
    type: "rent",
    status: "Rent",
    label: "Featured",
    city: "Casablanca",
    state: "Casablanca Province",
    country: "Maroc",
    neighborhood: "Ain Diab",
    featured: true,
    offer: false,
    bedrooms: 2,
    bathrooms: 2,
    rooms: 4,
    garages: 1,
    garden: false,
    size: 120,
    image: "15.png",
    images: [
      "https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg",
      "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
       "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg",
      "https://images.pexels.com/photos/271805/pexels-photo-271805.jpeg",
      "https://images.pexels.com/photos/271627/pexels-photo-271627.jpeg",
      "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg",
       "https://images.pexels.com/photos/271625/pexels-photo-271625.jpeg"
    ],
    description: "Appartement avec vue sur la mer.",
    localisation: {
      lat: 33.5950,   // latitude ديال Casablanca
      lng: -7.6190    // longitude ديال Casablanca
    }
  },

  {
    id: 4,
    title: "Maison à vendre à Rabat",
    price: 2200000,
    type: "sale",
    status: "Sale",
    label: "Offer",
    city: "Rabat",
    state: "Rabat Province",
    country: "Maroc",
    neighborhood: "Souissi",
    featured: false,
    offer: true,
    bedrooms: 5,
    bathrooms: 4,
    rooms: 7,
    garages: 2,
    garden: true,
    size: 500,
    image: "101.png",
    images: [
      "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg",
      "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
      "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg",
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
      "https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg",
      "https://images.pexels.com/photos/271805/pexels-photo-271805.jpeg",
      "https://images.pexels.com/photos/271627/pexels-photo-271627.jpeg",
      "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg",
      "https://images.pexels.com/photos/271621/pexels-photo-271621.jpeg",
      "https://images.pexels.com/photos/271625/pexels-photo-271625.jpeg"
    ],
    description: "Maison spacieuse avec jardin et piscine.",
    localisation: {
      lat: 34.020882,  // latitude ديال Rabat
      lng: -6.841650   // longitude ديال Rabat
    }
  },

  {
    id: 5,
    title: "Studio à louer à Marrakech",
    price: 4500,
    type: "rent",
    status: "Rent",
    label: "",
    city: "Marrakech",
    state: "Marrakech Province",
    country: "Maroc",
    neighborhood: "Gueliz",
    featured: false,
    offer: false,
    bedrooms: 1,
    bathrooms: 1,
    rooms: 1,
    garages: 0,
    garden: false,
    size: 50,
    image: "102.png",
    images: [
      "https://images.pexels.com/photos/271805/pexels-photo-271805.jpeg",
      "https://images.pexels.com/photos/279719/pexels-photo-279719.jpeg",
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
      "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg",
      "https://images.pexels.com/photos/271627/pexels-photo-271627.jpeg",
      "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg",
      "https://images.pexels.com/photos/271621/pexels-photo-271621.jpeg",
      "https://images.pexels.com/photos/271625/pexels-photo-271625.jpeg",
      "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg",
      "https://images.pexels.com/photos/37347/house-living-room-interior-design.jpg"
    ],
    description: "Petit studio idéal pour étudiant.",
    localisation: {
      lat: 31.6295,   // latitude ديال Marrakech
      lng: -7.9811    // longitude ديال Marrakech
    }
  },
   {
    id: 6,
    title: "Villa de luxe à vendre à Tanger",
    price: 3500000,
    type: "sale",
    status: "Sale",
    label: "Featured",
    city: "Tanger",
    state: "Tanger Province",
    country: "Maroc",
    neighborhood: "Malabata",
    featured: true,
    offer: true,
    bedrooms: 6,
    bathrooms: 5,
    rooms: 8,
    garages: 3,
    garden: true,
    size: 700,
    image: "103.png",
    images: [
      "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg",
      "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
      "https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg",
      "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg",
      "https://images.pexels.com/photos/271805/pexels-photo-271805.jpeg",
      "https://images.pexels.com/photos/271627/pexels-photo-271627.jpeg",
      "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg",
      "https://images.pexels.com/photos/271621/pexels-photo-271621.jpeg",
      "https://images.pexels.com/photos/271625/pexels-photo-271625.jpeg",
      "https://images.pexels.com/photos/37347/house-living-room-interior-design.jpg"
    ],
    description: "Villa avec piscine et vue panoramique.",
    localisation: {
      lat: 35.7595,   // Tanger
      lng: -5.83395
    }
  },

  {
    id: 7,
    title: "Appartement à louer à Fès",
    price: 6000,
    type: "rent",
    status: "Rent",
    label: "",
    city: "Fès",
    state: "Fès Province",
    country: "Maroc",
    neighborhood: "Médina",
    featured: false,
    offer: false,
    bedrooms: 3,
    bathrooms: 2,
    rooms: 5,
    garages: 1,
    garden: false,
    size: 150,
    image: "104.png",
    images: [
      "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
      "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg",
      "https://images.pexels.com/photos/37347/house-living-room-interior-design.jpg",
      "https://images.pexels.com/photos/271805/pexels-photo-271805.jpeg",
      "https://images.pexels.com/photos/271627/pexels-photo-271627.jpeg",
      "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg",
      "https://images.pexels.com/photos/271621/pexels-photo-271621.jpeg",
      "https://images.pexels.com/photos/271625/pexels-photo-271625.jpeg",
      "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg",
      "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg"
    ],
    description: "Appartement moderne au centre-ville.",
    localisation: {
      lat: 34.0333,  // Fès
      lng: -5.0000
    }
  },

  {
    id: 8,
    title: "Maison à vendre à Meknès",
    price: 1800000,
    type: "sale",
    status: "Sale",
    label: "",
    city: "Meknès",
    state: "Meknès Province",
    country: "Maroc",
    neighborhood: "Ancienne Ville",
    featured: false,
    offer: false,
    bedrooms: 4,
    bathrooms: 3,
    rooms: 6,
    garages: 2,
    garden: true,
    size: 350,
    image: "105.png",
    images: [
      "https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg",
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
      "https://images.pexels.com/photos/271805/pexels-photo-271805.jpeg",
      "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg",
      "https://images.pexels.com/photos/271627/pexels-photo-271627.jpeg",
      "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg",
      "https://images.pexels.com/photos/271621/pexels-photo-271621.jpeg",
      "https://images.pexels.com/photos/271625/pexels-photo-271625.jpeg",
      "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg",
      "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg"
    ],
    description: "Maison traditionnelle avec patio.",
    localisation: {
      lat: 33.8968,  // Meknès
      lng: -5.5473
    }
  },

  {
    id: 9,
    title: "Penthouse à louer à Casablanca",
    price: 15000,
    type: "rent",
    status: "Rent",
    label: "Featured",
    city: "Casablanca",
    state: "Casablanca Province",
    country: "Maroc",
    neighborhood: "Maarif",
    featured: true,
    offer: true,
    bedrooms: 3,
    bathrooms: 3,
    rooms: 7,
    garages: 2,
    garden: false,
    size: 200,
    image: "106.png",
    images: [
      "https://images.pexels.com/photos/271805/pexels-photo-271805.jpeg",
      "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg",
      "https://images.pexels.com/photos/37347/house-living-room-interior-design.jpg",
      "https://images.pexels.com/photos/271627/pexels-photo-271627.jpeg",
      "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg",
      "https://images.pexels.com/photos/271621/pexels-photo-271621.jpeg",
      "https://images.pexels.com/photos/271625/pexels-photo-271625.jpeg",
      "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
      "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg",
      "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg"
    ],
    description: "Penthouse avec terrasse et vue mer.",
    localisation: {
      lat: 33.5928,  // Casablanca Maarif
      lng: -7.6196
    }
  },

  {
    id: 10,
    title: "Villa à vendre à Agadir",
    price: 2800000,
    type: "sale",
    status: "Sale",
    label: "",
    city: "Agadir",
    state: "Agadir Province",
    country: "Maroc",
    neighborhood: "Plage Sud",
    featured: true,
    offer: false,
    bedrooms: 5,
    bathrooms: 4,
    rooms: 8,
    garages: 2,
    garden: true,
    size: 550,
    image: "107.png",
    images: [
      "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg",
      "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
      "https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg",
      "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg",
      "https://images.pexels.com/photos/271805/pexels-photo-271805.jpeg",
      "https://images.pexels.com/photos/271627/pexels-photo-271627.jpeg",
      "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg",
      "https://images.pexels.com/photos/271621/pexels-photo-271621.jpeg",
      "https://images.pexels.com/photos/271625/pexels-photo-271625.jpeg",
      "https://images.pexels.com/photos/37347/house-living-room-interior-design.jpg"
    ],
    description: "Villa moderne proche plage.",
    localisation: {
      lat: 30.4168,  // Agadir
      lng: -9.5981
    }
  }
];

export default propertiesData;
