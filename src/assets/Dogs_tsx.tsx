import dogsData from "./dogs.json";
import type { Dog } from "./DogType";
import DogCard from "./DogCard";

const dogs: Dog[] = dogsData;

function DogsPage() {
  return (
    <div className="dogs-page">
      <h1>Dog Breeds</h1>

      <div className="dogs-list">
        {dogs.map((dog) => (
          <DogCard key={dog.id} dog={dog} />
        ))}
      </div>
    </div>
  );
}

export default DogsPage;