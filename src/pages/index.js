// import { InferGetStaticPropsType, GetStaticProps } from 'next'
import styles from "@/styles/Home.module.css";

import Image from "next/image";
import Card from "../../components/Card";

export async function getStaticProps() {
  const maxPokemons = 51;
  const api = "https://pokeapi.co/api/v2/pokemon";

  const res = await fetch(`${api}/?limit=${maxPokemons}`);
  const data = await res.json();

  //ad pokemon index
  data?.results.map((item, index) => {
    item.id = index + 1;
  });

  return {
    props: {
      pokemons: data?.results,
    },
  };
}

export default function Home({ pokemons }) {
  return (
    <>
      <div className={styles.title_container}>
        <h1>PokeNext</h1>
        <Image
          src="/images/pokeball.png"
          width={50}
          height={50}
          alt="pokenext"
        />
      </div>
      <ul className={styles.pokemon_container}>
        {pokemons.map((pokemon) => (
          <li key={pokemon.id}>
            <Card pokemon={pokemon} />
          </li>
        ))}
      </ul>
    </>
  );
}
