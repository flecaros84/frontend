// src/components/Footer.js
// Componente Footer que muestra el texto de copyright

export default function Footer() {
  return (
    <footer className="bg-light border-top mt-5">
      <div className="container py-4 text-center small">
        © {new Date().getFullYear()} König Arquitectura
      </div>
    </footer>
  );
}
