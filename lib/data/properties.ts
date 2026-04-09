export const allProperties = [
  {
    id: "vasant_vihar_estate",
    title: "Vasant Vihar Estate",
    location: "South Delhi",
    address: "Block B, Vasant Vihar, New Delhi",
    price: 12.5,
    priceDisplay: "₹12.5 Cr",
    pricePostfix: "",
    beds: 5,
    baths: 5,
    sqft: 4500,
    type: "Buy",
    category: "Villas",
    agent: {
      name: "Sanjay Sharma",
      image: "https://framerusercontent.com/images/5x1fT5ziyBiBDdp5DW7yYQ2FaBQ.jpg?width=608&height=766",
      officePhone: "+91 11 4444 5557",
      mobilePhone: "+91 98100 22225",
      whatsapp: "9810022225",
      email: "sanjay@vilasta.com"
    },
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "dlf_magnolias_suite",
    title: "DLF Magnolias Suite",
    location: "Gurgaon",
    address: "Golf Course Road, Gurgaon",
    price: 0.045,
    priceDisplay: "₹4.5 Lakh",
    pricePostfix: "/mo",
    beds: 4,
    baths: 4,
    sqft: 5800,
    type: "Rent",
    category: "Apartments",
    agent: {
      name: "Priya Kapoor",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
      officePhone: "+91 124 4444 5558",
      mobilePhone: "+91 99100 22226",
      whatsapp: "9910022226",
      email: "priya@vilasta.com"
    },
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "lotus_boulevard_view",
    title: "Lotus Boulevard View",
    location: "Noida",
    address: "Sector 100, Noida",
    price: 1.85,
    priceDisplay: "₹1.85 Cr",
    pricePostfix: "",
    beds: 3,
    baths: 3,
    sqft: 1850,
    type: "Buy",
    category: "Apartments",
    agent: {
      name: "Rajesh Gupta",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80",
      officePhone: "+91 120 4444 5559",
      mobilePhone: "+91 97100 22227",
      whatsapp: "9710022227",
      email: "rajesh@vilasta.com"
    },
    image: "https://framerusercontent.com/images/QWTInfwWXgc7MsmnbO9EznFP4A0.jpg?scale-down-to=4096&width=6697&height=4465"
  },
  {
    id: "punjabi_bagh_penthouse",
    title: "Punjabi Bagh Penthouse",
    location: "West Delhi",
    address: "Ring Road, Punjabi Bagh, New Delhi",
    price: 4.2,
    priceDisplay: "₹4.2 Cr",
    pricePostfix: "",
    beds: 4,
    baths: 4,
    sqft: 3200,
    type: "Buy",
    category: "Condos",
    agent: {
      name: "Sanjay Sharma",
      image: "https://framerusercontent.com/images/5x1fT5ziyBiBDdp5DW7yYQ2FaBQ.jpg?width=608&height=766",
      officePhone: "+91 11 4444 5557",
      mobilePhone: "+91 98100 22225",
      whatsapp: "9810022225",
      email: "sanjay@vilasta.com"
    },
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "shanti_kunj_residency",
    title: "Shanti Kunj Residency",
    location: "South Delhi",
    address: "Shanti Kunj, Vasant Kunj, New Delhi",
    price: 0.025,
    priceDisplay: "₹2.5 Lakh",
    pricePostfix: "/mo",
    beds: 3,
    baths: 3,
    sqft: 2200,
    type: "Rent",
    category: "Villas",
    agent: {
      name: "Emma Johnson",
      image: "https://framerusercontent.com/images/xm1NND3cu7D3f8HHKpnN3vpNBV4.jpg?width=608&height=766",
      officePhone: "+91 11 4444 5550",
      mobilePhone: "+91 96100 22220",
      whatsapp: "9610022220",
      email: "emma@vilasta.com"
    },
    image: "https://framerusercontent.com/images/zbnP66tSHsG2ITsRRkXMS0DtIw.jpg?scale-down-to=1024&width=1300&height=817"
  },
  {
    id: "civil_lines_heritage",
    title: "Civil Lines Heritage",
    location: "North Delhi",
    address: "Sham Nath Marg, Civil Lines, New Delhi",
    price: 9.5,
    priceDisplay: "₹9.5 Cr",
    pricePostfix: "",
    beds: 6,
    baths: 6,
    sqft: 6500,
    type: "Buy",
    category: "Houses",
    agent: {
      name: "Rajesh Gupta",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80",
      officePhone: "+91 11 4444 5559",
      mobilePhone: "+91 97100 22227",
      whatsapp: "9710022227",
      email: "rajesh@vilasta.com"
    },
    image: "https://framerusercontent.com/images/BCsBn4mJ5TslXew2e8cpiTNDhLo.jpg?width=841&height=533"
  }
];

export function getPropertyById(id: string) {
  return allProperties.find(prop => prop.id === id);
}
