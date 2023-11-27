import styles from "@/styles/About.module.css"
import Image from "next/image"

export default function about () {
    return (
        <div className={styles.about}>
            <h1>Sobre o projeto</h1>
            <p>`
             Lorem ipsum dolor sit amet consectetur, adipisicing elit.
             Porro consequatur aliquid minima sit rem molestias alias
             fuga sunt quisquam vel cupiditate repellendus aliquam,
             saepe molestiae atque eos neque, incidunt id.
            `</p>

            <Image src="/images/charizard.png" width={300} height={300} alt="Charizard"/> 
        </div>
    )
};