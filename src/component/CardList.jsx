import React from "react";
import Card from "./Card";
// import Image from "../image/Muhammad-Noman.png";
import Img1 from "../image/web developement.jpg";
import Img2 from "../image/Mobile developement.jpg";
import Img3 from "../image/Design.jpg";

const CardList = () => {
  const cardData = [
    {
      id: 1,
      title: "Web Development",
      description: "Learn HTML, CSS, JavaScript and React.",
      image: Img1,
    },

    {
      id: 2,
      title: "Mobile Development",
      description: "Build Android & iOS apps using modern tools.",
      image: Img2,
    },
    {
      id: 3,
      title: "UI/UX Design",
      description: "Design beautiful and user-friendly interfaces.",
      image: Img3,
    },
  ];

  return (
    <div className="card-container">
      {cardData.map((card) => (
        <Card
          key={card.id}
          image={card.image}
          title={card.title}
          description={card.description}
        />
      ))}
    </div>
  );
};

export default CardList;
