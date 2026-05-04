import cardStyles from "./card.module.css";

interface CardProps {
  children: React.ReactNode;
  headerTitle: string;
  backgroundImage?: string;
}

export function Card(props: CardProps) {
    return (
        <div>
             <div className={cardStyles.card}
      style={{
        backgroundImage: props.backgroundImage 
          ? `url(${props.backgroundImage})` 
          : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <header className={cardStyles.cardHeader}>
        <h1 className={cardStyles.cardHeaderTitle}>{props.headerTitle}
        </h1>
      </header>
       <section className={cardStyles.cardBody}>
        {props.children}
      </section>  
      </div>
        </div>
    )
}