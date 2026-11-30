import type { Dog } from "./DogType";

type DogCardProps = {
  dog: Dog;
};

function DogCard({ dog }: DogCardProps) {
  return (
    <div className="dog-card">
      <h2>{dog.name}</h2>
      <p>Weight: {dog.weightKg} kg</p>
      <p>Price: {dog.pricePLN} PLN</p>
      <p>{dog.description}</p>
    </div>
  );
}

export default DogCard;