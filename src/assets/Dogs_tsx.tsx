
import { useState } from "react";
import dogsData from "./dogs.json";
import type { Dog } from "./DogType";
import DogCard from "./DogCard";

const dogs: Dog[] = dogsData;

function DogsPage() {
  const [searchText, setSearchText] = useState("");

  const filteredDogs = dogs.filter((dog) =>
    dog.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="dogs-page">
      <h1>Dog Breeds</h1>

      <input
        type="text"
        placeholder="Search for a dog breed..."
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        className="search-input"
      />

      <div className="dogs-list">
        {filteredDogs.length > 0 ? (
          filteredDogs.map((dog) => (
            <DogCard key={dog.id} dog={dog} />
          ))
        ) : (
          <p>No dog breeds found.</p>
        )}
      </div>
    </div>
  );
}

export default DogsPage;
