"use client";
import { useRouter } from "next/navigation";

import { AluraQuizLogo } from "./components/aluraQuizLogo";
import { Footer } from "./components/Footer";
import { Card } from "./components/Card";


import pageStyles from "./page.module.css";

export default function Page() {
  const router = useRouter();

  return (
    <main className={pageStyles.screen} style={{flex:1}}>
      <section className={pageStyles.container}>
      <div style={{ 
        display: "flex", 
        justifyContent: "center",
        marginBottom: "24px"
        }}>
    <AluraQuizLogo />
      </div>
 
        <Card
        headerTitle="Teste suas habilidades"
        backgroundImage="/images/bg.png"
         >
          <p style={{marginBottom: "32px"}}>
        Teste os seus conhecimentos sobre o universo Marvel e divirta-se criando o seu AluraQuiz!
      </p>
      <form
      onSubmit={(event) => {
        event.preventDefault();

        const name = "Rafael";
        router.push("/game?player=");
      }}
      >
        <div style={{marginBottom: "24px"}}>
        <input 
        type="text"
        name="playerName" 
        placeholder="Diz aí seu nome pra jogar :)" 
        />
        </div>
        <button>
         Jogar
        </button>
      </form>
        </Card>
        <Footer />
        </section>
    </main>
  );
}