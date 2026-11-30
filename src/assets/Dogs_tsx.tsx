import dogs from "./dogs.json";

function Dogs() {
  return (
    <div>
      <h1>Dog Breeds</h1>

      {dogs.map((dog) => (
        <div key={dog.id}>
          <h2>{dog.name}</h2>
          <p>Weight: {dog.weightKg} kg</p>
          <p>Price: {dog.pricePLN} PLN</p>
          <p>{dog.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Dogs;