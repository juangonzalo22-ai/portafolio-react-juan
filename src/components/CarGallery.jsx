import { useState } from "react";
import { cars } from "../data/cars";
import "./CarGallery.css";

export function CarGallery() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedCar, setSelectedCar] = useState(null);

  const brands = ["All", ...new Set(cars.map((c) => c.brand))];

  const filteredCars = cars.filter((car) => {
    return (
      (filter === "All" || car.brand === filter) &&
      car.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <section className="gallery">
      <h2>Galería de Carros</h2>

      <input
        type="text"
        placeholder="Buscar carro..."
        className="search"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filters">
        {brands.map((brand) => (
          <button
            key={brand}
            onClick={() => setFilter(brand)}
            className={filter === brand ? "active" : ""}
          >
            {brand}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {filteredCars.map((car) => (
          <div
            key={car.id}
            className="gallery-card"
            onClick={() => setSelectedCar(car)}
          >
            <img src={car.image} alt={car.name} />
            <div className="overlay">
              <span>{car.name}</span>
            </div>
          </div>
        ))}
      </div>

      {selectedCar && (
        <div className="modal" onClick={() => setSelectedCar(null)}>
          <div className="modal-content">
            <img src={selectedCar.image} alt={selectedCar.name} />
            <h3>{selectedCar.name}</h3>
          </div>
        </div>
      )}
    </section>
  );
}