// Shared product data for the Shop / product pages.
// Full stock refresh (2026-12-15): previous 9-stone catalogue was cleared on
// 2026-12-14 and replaced with this new 20-stone batch. Each entry's first
// image is the cover/"star" shot (studio block shot), the second is the
// in-hand gallery shot. No hover video for this batch. Coordinates,
// serial, weight, size, hardness, price and Pantone reads are
// studio-assigned placeholder values (coordinates default to the
// Vilassar de Mar find-spot used elsewhere on the site) pending the real
// per-stone details — update freely once known. "sold" flags follow the
// "Sold" labels from the Aphe_pedres_ma.pdf reference sheet.

var STONES = [
  {
    id: "01",
    img: "fotos/01/01.jpg",
    imgs: ["fotos/01/01.jpg", "fotos/01/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01233",
    pantones: [
      { name: "Jet Black", code: "19-0303 TPX", hex: "#2B2622" },
      { name: "Chamois Leather", code: "16-1235 TPX", hex: "#C9A15D" }
    ],
    weight: "320 g",
    size: "7.0 × 5.0 × 3.8 cm",
    hardness: "6 (Mohs)",
    type: "Basalt",
    price: "€250"
  },
  {
    id: "02",
    img: "fotos/02/01.jpg",
    imgs: ["fotos/02/01.jpg", "fotos/02/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01248",
    pantones: [
      { name: "Gray Morn", code: "14-4501 TPX", hex: "#B8B4AC" },
      { name: "Winter Wheat", code: "13-0916 TPX", hex: "#E3D2A8" }
    ],
    weight: "480 g",
    size: "9.5 × 7.5 × 5.0 cm",
    hardness: "7 (Mohs)",
    type: "Quartzite",
    price: "€250"
  },
  {
    id: "03",
    img: "fotos/03/01.jpg",
    imgs: ["fotos/03/01.jpg", "fotos/03/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01263",
    pantones: [
      { name: "Chamois Leather", code: "16-1235 TPX", hex: "#C9A15D" },
      { name: "Jet Black", code: "19-0303 TPX", hex: "#2B2622" }
    ],
    weight: "410 g",
    size: "8.0 × 7.0 × 6.5 cm",
    hardness: "6.5 (Mohs)",
    type: "Granite",
    price: "€250",
    sold: true
  },
  {
    id: "04",
    img: "fotos/04/01.jpg",
    imgs: ["fotos/04/01.jpg", "fotos/04/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01278",
    pantones: [
      { name: "Nutria", code: "17-1230 TPX", hex: "#B8945F" },
      { name: "Chamois Leather", code: "16-1235 TPX", hex: "#C9A15D" }
    ],
    weight: "190 g",
    size: "6.0 × 4.5 × 3.0 cm",
    hardness: "4 (Mohs)",
    type: "Sandstone",
    price: "€250"
  },
  {
    id: "05",
    img: "fotos/05/01.jpg",
    imgs: ["fotos/05/01.jpg", "fotos/05/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01293",
    pantones: [
      { name: "Jet Black", code: "19-0303 TPX", hex: "#2B2622" },
      { name: "Bone White", code: "11-0105 TPX", hex: "#E8E3D9" }
    ],
    weight: "350 g",
    size: "8.5 × 6.0 × 4.5 cm",
    hardness: "6 (Mohs)",
    type: "Diorite",
    price: "€250"
  },
  {
    id: "06",
    img: "fotos/06/01.jpg",
    imgs: ["fotos/06/01.jpg", "fotos/06/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01308",
    pantones: [
      { name: "Olive Branch", code: "18-0625 TPX", hex: "#7D7A5C" },
      { name: "Kalamata", code: "19-0511 TPX", hex: "#514F3C" }
    ],
    weight: "160 g",
    size: "5.0 × 4.2 × 3.5 cm",
    hardness: "4 (Mohs)",
    type: "Serpentinite",
    price: "€250"
  },
  {
    id: "07",
    img: "fotos/07/01.jpg",
    imgs: ["fotos/07/01.jpg", "fotos/07/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01323",
    pantones: [
      { name: "Dusk Lilac", code: "16-1610 TPX", hex: "#C9A9AA" },
      { name: "Jet Black", code: "19-0303 TPX", hex: "#2B2622" }
    ],
    weight: "150 g",
    size: "5.5 × 4.5 × 2.5 cm",
    hardness: "3 (Mohs)",
    type: "Tuff",
    price: "€250"
  },
  {
    id: "08",
    img: "fotos/08/01.jpg",
    imgs: ["fotos/08/01.jpg", "fotos/08/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01338",
    pantones: [
      { name: "Winter Wheat", code: "13-0916 TPX", hex: "#E3D2A8" },
      { name: "Nutria", code: "17-1230 TPX", hex: "#B8945F" }
    ],
    weight: "230 g",
    size: "6.5 × 5.0 × 3.0 cm",
    hardness: "3 (Mohs)",
    type: "Limestone",
    price: "€250",
    sold: true
  },
  {
    id: "09",
    img: "fotos/09/01.jpg",
    imgs: ["fotos/09/01.jpg", "fotos/09/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01353",
    pantones: [
      { name: "Gray Morn", code: "14-4501 TPX", hex: "#B8B4AC" },
      { name: "Silver Fox", code: "16-4204 TPX", hex: "#9FA3A5" }
    ],
    weight: "300 g",
    size: "7.0 × 5.5 × 4.0 cm",
    hardness: "6.5 (Mohs)",
    type: "Gneiss",
    price: "€250"
  },
  {
    id: "10",
    img: "fotos/10/01.jpg",
    imgs: ["fotos/10/01.jpg", "fotos/10/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01368",
    pantones: [
      { name: "Silver Fox", code: "16-4204 TPX", hex: "#9FA3A5" },
      { name: "Gunmetal", code: "18-0306 TPX", hex: "#5B6063" }
    ],
    weight: "260 g",
    size: "6.5 × 5.5 × 4.0 cm",
    hardness: "3.5 (Mohs)",
    type: "Slate",
    price: "€250"
  },
  {
    id: "11",
    img: "fotos/11/01.jpg",
    imgs: ["fotos/11/01.jpg", "fotos/11/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01383",
    pantones: [
      { name: "Gray Morn", code: "14-4501 TPX", hex: "#B8B4AC" },
      { name: "Golden Glow", code: "14-0836 TPX", hex: "#C9A227" }
    ],
    weight: "270 g",
    size: "6.8 × 5.0 × 3.5 cm",
    hardness: "5 (Mohs)",
    type: "Schist",
    price: "€250"
  },
  {
    id: "12",
    img: "fotos/12/01.jpg",
    imgs: ["fotos/12/01.jpg", "fotos/12/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01398",
    pantones: [
      { name: "Jet Black", code: "19-0303 TPX", hex: "#2B2622" },
      { name: "Dusk Lilac", code: "16-1610 TPX", hex: "#C9A9AA" }
    ],
    weight: "140 g",
    size: "5.0 × 4.5 × 2.5 cm",
    hardness: "6 (Mohs)",
    type: "Pegmatite",
    price: "€250"
  },
  {
    id: "13",
    img: "fotos/13/01.jpg",
    imgs: ["fotos/13/01.jpg", "fotos/13/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01413",
    pantones: [
      { name: "Gunmetal", code: "18-0306 TPX", hex: "#5B6063" },
      { name: "Silver Fox", code: "16-4204 TPX", hex: "#9FA3A5" }
    ],
    weight: "520 g",
    size: "10.0 × 8.0 × 6.0 cm",
    hardness: "5 (Mohs)",
    type: "Schist",
    price: "€250",
    sold: true
  },
  {
    id: "14",
    img: "fotos/14/01.jpg",
    imgs: ["fotos/14/01.jpg", "fotos/14/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01428",
    pantones: [
      { name: "Winter Wheat", code: "13-0916 TPX", hex: "#E3D2A8" },
      { name: "Chamois Leather", code: "16-1235 TPX", hex: "#C9A15D" }
    ],
    weight: "280 g",
    size: "7.5 × 5.5 × 4.0 cm",
    hardness: "4 (Mohs)",
    type: "Sandstone",
    price: "€250"
  },
  {
    id: "15",
    img: "fotos/15/01.jpg",
    imgs: ["fotos/15/01.jpg", "fotos/15/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01443",
    pantones: [
      { name: "Bone White", code: "11-0105 TPX", hex: "#E8E3D9" },
      { name: "Winter Wheat", code: "13-0916 TPX", hex: "#E3D2A8" }
    ],
    weight: "240 g",
    size: "7.0 × 5.5 × 4.0 cm",
    hardness: "3 (Mohs)",
    type: "Limestone",
    price: "€250"
  },
  {
    id: "16",
    img: "fotos/16/01.jpg",
    imgs: ["fotos/16/01.jpg", "fotos/16/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01458",
    pantones: [
      { name: "Winter Wheat", code: "13-0916 TPX", hex: "#E3D2A8" },
      { name: "Nutria", code: "17-1230 TPX", hex: "#B8945F" }
    ],
    weight: "260 g",
    size: "7.2 × 5.8 × 4.2 cm",
    hardness: "4 (Mohs)",
    type: "Sandstone",
    price: "€250",
    sold: true
  },
  {
    id: "17",
    img: "fotos/17/01.jpg",
    imgs: ["fotos/17/01.jpg", "fotos/17/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01473",
    pantones: [
      { name: "Olive Branch", code: "18-0625 TPX", hex: "#7D7A5C" },
      { name: "Winter Wheat", code: "13-0916 TPX", hex: "#E3D2A8" }
    ],
    weight: "250 g",
    size: "6.8 × 5.2 × 3.8 cm",
    hardness: "6 (Mohs)",
    type: "Andesite",
    price: "€250"
  },
  {
    id: "18",
    img: "fotos/18/01.jpg",
    imgs: ["fotos/18/01.jpg", "fotos/18/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01488",
    pantones: [
      { name: "Gray Morn", code: "14-4501 TPX", hex: "#B8B4AC" },
      { name: "Silver Fox", code: "16-4204 TPX", hex: "#9FA3A5" }
    ],
    weight: "330 g",
    size: "7.5 × 6.5 × 5.0 cm",
    hardness: "6 (Mohs)",
    type: "Basalt",
    price: "€250",
    sold: true
  },
  {
    id: "19",
    img: "fotos/19/01.jpg",
    imgs: ["fotos/19/01.jpg", "fotos/19/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01503",
    pantones: [
      { name: "Simply Taupe", code: "16-1105 TPX", hex: "#A89A88" },
      { name: "Gray Morn", code: "14-4501 TPX", hex: "#B8B4AC" }
    ],
    weight: "310 g",
    size: "7.2 × 6.5 × 5.0 cm",
    hardness: "6 (Mohs)",
    type: "Gabbro",
    price: "€250",
    sold: true
  },
  {
    id: "20",
    img: "fotos/20/01.jpg",
    imgs: ["fotos/20/01.jpg", "fotos/20/02.jpg"],
    coords: "41.5051°N 2.3921°E",
    serial: "APH-01518",
    pantones: [
      { name: "Jet Black", code: "19-0303 TPX", hex: "#2B2622" },
      { name: "Gunmetal", code: "18-0306 TPX", hex: "#5B6063" }
    ],
    weight: "450 g",
    size: "10.5 × 6.0 × 5.5 cm",
    hardness: "6 (Mohs)",
    type: "Basalt",
    price: "€250",
    sold: true
  }
];
