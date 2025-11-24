// services/products.js
// Servicio para obtener el catálogo de productos
// Colocar las imágenes en: public/assets/img/tienda/

export async function fetchProducts() {
  return [
    {
      id: 1,
      nombre: "Casa moderna 120 m²",
      m2: "120 m²",
      precio: 129000,
      categoria: "residencial",
      img: "assets/img/tienda/casa1.jpg"
    },
    {
      id: 2,
      nombre: "Casa compacta 80 m²",
      m2: "80 m²",
      precio: 89000,
      categoria: "residencial",
      img: "assets/img/tienda/casa2.jpg"
    },
    {
      id: 3,
      nombre: "Casa2",
      m2: "60 m²",
      precio: 500000,
      categoria: "choza",
      img: "assets/img/tienda/casa3.jpg" 
    }
  ];
}