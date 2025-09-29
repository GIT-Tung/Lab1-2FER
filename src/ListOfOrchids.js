const ListOfOrchids = [
    {
        id: 1,
        name: "Taichung Beauty",
        rating: 5,
        isSpecial: true,
        image: "https://barritaorchids.com/cdn/shop/products/Cf592_1024x1024.jpg",
        color: "Pink",
        origin: "Taiwan",
        category: "Cattleya"
    },
    {
        id: "2",
        name: "Phalaenopsis Amabilis",
        rating: 4,
        isSpecial: false,
        image: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQXi40R_j-m_o9m00S_CcXFzm0avGv4IK6AXMCrDYWEOl4BUkCWN0H5J93X7NR9Llu2hNJVb9rzG04Qj1reHhohVs2Qn-2dMgALq9-s0qWL",
        color: "White",
        origin: "Indonesia",
        category: "Phalaenopsis"
    },
    {
        id: "3",
        name: "Dendrobium Nobile",
        rating: 5,
        isSpecial: true,
        image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQ2CXWgRJlBND20io7Pl5JwBLxvgzvtwIL-QiAxypitGy6SKeMj5v-tKJoguCKuYSN4x2rIWffwfOnijZTL3Ek2ktbRvMpllOcoV5X1ZE3p",
        color: "Purple",
        origin: "India",
        category: "Dendrobium"
    },
    {
        id: "4",
      name: "Cattleya Mossiae",
      rating: 4,
      isSpecial: false,
      image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQ4Gj16myGPCVJyx7zYbfkXCjXnSQqYOmARb9_w8GD3UseEFb5Uy2oIx9g9S7jBAytbU2eYx2k6lGiCpYAy-3gdfvFE5ifKK8QfkOZjo6qcNQ",
      color: "Lavender",
      origin: "Venezuela",
      category: "Cattleya"
    },
    {
    id: "5",
    name: "Vanda Coerulea",
    rating: 5,
    isSpecial: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP_IMZ6rTivM38x7CecIilBhZX7XqWPG5ctv-rJkMIrlYRgjKgPEVcwkLBj-Ef1mA7r8MUN_CDcAm0i7TESS4noyjfJoLvVcRthICteTrqgQ",
    color: "Blue",
    origin: "Thailand",
    category: "Vanda"
  },
  {
    id: "6",
    name: "Oncidium Sharry Baby",
    rating: 4,
    isSpecial: false,
    image: "https://images.squarespace-cdn.com/content/v1/55b8e840e4b0b3ab4e21b1dc/1589722908015-MX6Q3296M0OCZU9ZIXMO/Onc.+Sharry+Baby.jpg",
    color: "Red-Brown",
    origin: "South America",
    category: "Oncidium"
  },
  {
    id: "7",
    name: "Paphiopedilum Rothschildianum",
    rating: 5,
    isSpecial: true,
    image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSr4NnI8Ynifc7F1gxgB2DehlHZbk5j3XI10HzlJGDWvopLe8QWkCNtfSmYNt7WR2C1dkq-MQrSbQMtR68FguH2zbrFHe6Xl_GRoUma3JoH",
    color: "Striped",
    origin: "Borneo",
    category: "Paphiopedilum"
  },
  {
    id: "8",
    name: "Cymbidium Ensifolium",
    rating: 3,
    isSpecial: false,
    image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRqVnhWaUfU1QKCRREqzUsNH_54NFbyHscS4P-WNhIKUc2Yi3MVLHuGy0gN38HTxnJmpP-ot36Sc8y7LGjc08hJfPCfmrLALrpe9Q4KxzFLPw",
    color: "Yellow-Green",
    origin: "China",
    category: "Cymbidium"
  },
  {
    id: "9",
    name: "Miltoniopsis Phalaenopsis",
    rating: 4,
    isSpecial: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/5/52/Miltoniopsis_phalaenopsis_%27Golden_Gate%27.jpg",
    color: "White-Pink",
    origin: "Colombia",
    category: "Miltoniopsis"
  },
  {
    id: "10",
    name: "Coelogyne Cristata",
    rating: 5,
    isSpecial: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0RR7iud1R9tXKq3C_6SMuhoglXSDDmGri2A&s",
    color: "White",
    origin: "Himalayas",
    category: "Coelogyne"
  },
  {
    id: "11",
    name: "Brassavola Nodosa",
    rating: 3,
    isSpecial: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/9/98/Brassavola_nodosa_Orchi_03.jpg",
    color: "Greenish White",
    origin: "Mexico",
    category: "Brassavola"
  },
  {
    id: "12",
    name: "Epidendrum Radicans",
    rating: 4,
    isSpecial: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/b/b9/Epidendrum_radicans%2C_the_Bandera_Espa%C3%B1ol_Orchid._%2810909482544%29.jpg",
    color: "Orange",
    origin: "Central America",
    category: "Epidendrum"
  },
  {
    id: "13",
    name: "Zygopetalum Mackayi",
    rating: 4,
    isSpecial: true,
    image: "https://cdn11.bigcommerce.com/s-rbwjt1wcra/images/stencil/1280x1280/products/1332/12507/Zygo._mackayi_2__95996.1738124307.jpg?c=1",
    color: "Purple-Green",
    origin: "Brazil",
    category: "Zygopetalum"
  },
  {
    id: "14",
    name: "Bulbophyllum Medusae",
    rating: 5,
    isSpecial: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Bulbophyllum_medusae.jpg",
    color: "White",
    origin: "Southeast Asia",
    category: "Bulbophyllum"
  },
  {
    id: "15",
    name: "Lycaste Aromatica",
    rating: 4,
    isSpecial: false,
    image: "https://images.squarespace-cdn.com/content/v1/540c8306e4b0788382aff282/1611774839923-CSTHSH0BH720J3K1GQK2/lyc+aro.JPG?format=1000w",
    color: "Yellow",
    origin: "Mexico",
    category: "Lycaste"
  },
  {
    id: "16",
    name: "Maxillaria Tenuifolia",
    rating: 3,
    isSpecial: false,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFo7YSOtpJGbxrwCqkpzibfEuE58XcD6IzpA&s",
    color: "Red",
    origin: "Central America",
    category: "Maxillaria"
  }
];
export default ListOfOrchids;
