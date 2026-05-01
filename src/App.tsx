import { useState, useEffect } from 'react';
import './App.css';

type CardProps = {
  title: string;
  age?: string;
};

const Card = ({ title, rating }: CardProps) => {
  const [count, setCount] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);
 

  useEffect(() => {
    console.log('${title} has been liked: ${hasLiked}');
  }, [hasLiked]);

  return (

    <div className="card" onClick={() => setCount(count + 1)}>
       <div>
    <img src="download.jpeg" />
    </div>
      <h2>
        {title} <br /> {count}
      </h2>
      <span>{rating} </span>
      <button
        onClick={() => {
          setHasLiked(!hasLiked);
        }}
      >
        {hasLiked ? '❤️' : '🤍'}
      </button>
    </div>
  );
};
const App = () => {
  return (
    <div className="card-container">
      <h1>Ice Cream Flavours</h1>
      <Card title="Timmy" rating={20}/>
      <Card title="Rasberry Sorbetto" rating={9.5} />
      <Card title="Bubble Gum" rating={7} />
    </div>
  );
};

export default App;
