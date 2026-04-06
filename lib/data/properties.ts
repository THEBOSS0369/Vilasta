export const allProperties = [
  {
    id: "south_sunlight_apartment",
    title: "South Sunlight Apartment",
    location: "Staten Island",
    address: "6 Nome Ave, Staten Island, NY 10314, USA",
    price: 1200,
    priceDisplay: "$1,200",
    pricePostfix: "/Month",
    beds: 4,
    baths: 2,
    sqft: 1600,
    type: "Rent",
    category: "Apartments",
    agent: {
      name: "Rachel Gray",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
      officePhone: "+1114445557",
      mobilePhone: "+7774442225",
      whatsapp: "7774442225",
      email: "rachelgray@example.com"
    },
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "marble_house",
    title: "Marble House",
    location: "Queens",
    address: "42 Marble St, Queens, NY 11101, USA",
    price: 550000,
    priceDisplay: "$550,000",
    pricePostfix: "",
    beds: 4,
    baths: 3,
    sqft: 2500,
    type: "Sell",
    category: "Houses",
    agent: {
      name: "Steve Parker",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80",
      officePhone: "+1114445558",
      mobilePhone: "+7774442226",
      whatsapp: "7774442226",
      email: "steveparker@example.com"
    },
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "panoramic_penthouse",
    title: "Panoramic Penthouse",
    location: "Manhattan",
    address: "150 W 56th St, New York, NY 10019, USA",
    price: 8500,
    priceDisplay: "$8,500",
    pricePostfix: "/Month",
    beds: 3,
    baths: 3,
    sqft: 2100,
    type: "Rent",
    category: "Apartments",
    agent: {
      name: "Rachel Gray",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
      officePhone: "+1114445557",
      mobilePhone: "+7774442225",
      whatsapp: "7774442225",
      email: "rachelgray@example.com"
    },
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "eco-friendly_villa",
    title: "Eco-Friendly Villa",
    location: "Staten Island",
    address: "123 Green Ave, Staten Island, NY 10312, USA",
    price: 1250000,
    priceDisplay: "$1,250,000",
    pricePostfix: "",
    beds: 5,
    baths: 4,
    sqft: 3200,
    type: "Sell",
    category: "Villas",
    agent: {
      name: "Daniel Wong",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80",
      officePhone: "+1114445559",
      mobilePhone: "+7774442227",
      whatsapp: "7774442227",
      email: "danielwong@example.com"
    },
    image: "https://framerusercontent.com/images/zbnP66tSHsG2ITsRRkXMS0DtIw.jpg?scale-down-to=1024&width=1300&height=817"
  },
  {
    id: "williamsburg_condo",
    title: "Williamsburg Condo",
    location: "Brooklyn",
    address: "88 Bedford Ave, Brooklyn, NY 11211, USA",
    price: 850000,
    priceDisplay: "$850,000",
    pricePostfix: "",
    beds: 2,
    baths: 2,
    sqft: 1100,
    type: "Sell",
    category: "Condos",
    agent: {
      name: "Steve Parker",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80",
      officePhone: "+1114445558",
      mobilePhone: "+7774442226",
      whatsapp: "7774442226",
      email: "steveparker@example.com"
    },
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "hudson_river_estate",
    title: "Hudson River Estate",
    location: "The Bronx",
    address: "45 Riverdale Ave, The Bronx, NY 10471, USA",
    price: 4500000,
    priceDisplay: "$4,500,000",
    pricePostfix: "",
    beds: 6,
    baths: 6,
    sqft: 8500,
    type: "Sell",
    category: "Villas",
    agent: {
      name: "Emma Johnson",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80",
      officePhone: "+1114445550",
      mobilePhone: "+7774442220",
      whatsapp: "7774442220",
      email: "emmajohnson@example.com"
    },
    image: "https://framerusercontent.com/images/BCsBn4mJ5TslXew2e8cpiTNDhLo.jpg?width=841&height=533"
  }
];

export function getPropertyById(id: string) {
  return allProperties.find(prop => prop.id === id);
}
