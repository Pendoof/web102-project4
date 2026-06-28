import { useEffect, useState } from "react";
import Background from "./components/Background";

import "./App.css";

function App() {
	const [seen, setSeen] = useState([]);
	const [img, setImg] = useState(null);
	const [breed, setBreed] = useState(null);
	const [origin, setOrigin] = useState(null);
	const [temperament, setTemperament] = useState(null);
	const [lifeSpan, setLifeSpan] = useState(null);
	const [allBreeds, setAllBreeds] = useState([]);
	const [bannedBreeds, setBannedBreeds] = useState([]);

	useEffect(() => {
		const loadData = async () => {
			const breedRes = await fetch("https://api.thecatapi.com/v1/breeds");
			const breedData = await breedRes.json();

			setAllBreeds(breedData);
		};

		loadData();
	}, []);

	const handleDiscover = async () => {
		const allowedBreeds = allBreeds.filter(b => !bannedBreeds.includes(b.name));
		
		if (!allowedBreeds.length) {
			alert("You have banned all breeds please deselect a couple")
		} else {
			const selectedBreed =
				allowedBreeds[Math.floor(Math.random() * allowedBreeds.length)]
		
			const query = `https://api.thecatapi.com/v1/images/search?breed_ids=${selectedBreed.id}`;

			const res = await fetch(query);
			const data = await res.json();

			setImg(data[0].url);
			setSeen((prev) => [...prev, data[0].url]);
			setBreed(selectedBreed.name);
			// information not sent with json response so it is taken from the breedData
			setOrigin(selectedBreed.origin);
			setTemperament(selectedBreed.temperament);
			setLifeSpan(selectedBreed.life_span);
		}
	};

	const handleBan = () => {
		setBannedBreeds((prev) => (prev.includes(breed) ? prev : [...prev, breed]));
	}

	const handleUnban = (name) => {
		setBannedBreeds((prev) => prev.filter((b) => b !== name));
	};

	return (
		<>
			<Background></Background>
			<div className="cat-container">
				<div className="seen">
					<h3>Seen cats</h3>
					{seen.map((s) => (
						<img className="seen-img" src={s}></img>
					))}
				</div>
				<div className="cats">
					<h2>Welcome to the Cat Gallery!</h2>
					{breed && (
						<button className="btn" onClick={handleBan}>
							{breed}
						</button>
					)}
					{origin && <h3 className="tag">Origin: {origin}</h3>}
					{temperament && <h3 className="tag">Temperament: {temperament}</h3>}
					{lifeSpan && <h3 className="tag">Life span: {lifeSpan}</h3>}
					{img && <img className="cat-img" src={img}></img>}
					<button className="btn" onClick={handleDiscover}>
						Discover
					</button>
				</div>
				<div className="banned">
					<h3>Banned tags</h3>
					{bannedBreeds.map((b) => (
						<button className="btn" key={b} onClick={() => handleUnban(b)}>
							{b}
						</button>
					))}
				</div>
			</div>
		</>
	);
}

export default App;
