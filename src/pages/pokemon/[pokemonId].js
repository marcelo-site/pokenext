import styles from "@/styles/Pokemon.module.css";
import Image from "next/image";

import { useRouter } from "next/router";

export const getStaticPaths = async () => {
  const maxPokemons = 251;
  const api = "https://pokeapi.co/api/v2/pokemon";

  const res = await fetch(`${api}/?limit=${maxPokemons}`);
  const data = await res.json();

  // params
  const paths = data.results.map((pokemon, index) => {
    return {
      params: { pokemonId: `${index + 1}` },
    };
  });

  return {
    paths: paths,
    fallback: true,
  };
};

export const getStaticProps = async (context) => {
  const id = context.params.pokemonId;

  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  console.log(res.ok);
  let data = null;
  if (res.ok) {
    data = await res.json();
  }

  return {
    props: {
      pokemon: data,
    },
  };
};

export default function pokemon({ pokemon }) {
  const router = useRouter();
  if (pokemon === null || router.query.pokemonId > 706)
    return <div>Não há pokemon</div>;
  if (router.isFallback) {
    return (
      <div style={{ margin: "auto", height: "100vh", width: "100vw" }}>
        Carregando....
      </div>
    );
  }

  return (
    <div className={styles.pokemon_container}>
      <h1 className={styles.title}>{pokemon.name}</h1>
      <Image
        src={`/images/pokemons/poke_${pokemon.id}.gif`}
        width={300}
        height={300}
        alt={pokemon.name}
      />
      <div>
        <h3>Numero: </h3>
        <p>#{pokemon.id}</p>
      </div>
      <div>
        <h3>Tipo:</h3>
        <div className={styles.types_container}>
          {pokemon.types.map((item, index) => (
            <span
              key={index}
              className={`${styles.type} ${styles["type_" + item.type.name]}`}
            >
              {item.type.name}
            </span>
          ))}
        </div>
      </div>
      <div className={styles.data_container}>
        <div className={styles.data_height}>
          <h4>Alutra: </h4>
          <p>{pokemon.height * 10} cm</p>
        </div>
        <div className={styles.data_weight}>
          <h4>Peso: </h4>
          <p>{pokemon.weight / 10} Kg</p>
        </div>
      </div>
    </div>
  );
}
