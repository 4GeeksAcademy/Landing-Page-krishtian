import React from "react";

function Card() {
  const cards = [
    {
      img: "https://mdbcdn.b-cdn.net/img/Photos/Horizontal/Nature/4-col/img%20(75).webp",
      title: "Card title",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque."
    },
    {
      img: "https://mdbcdn.b-cdn.net/img/Photos/Horizontal/Nature/4-col/img%20(74).webp",
      title: "Card title",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque."
    },
    {
      img: "https://mdbcdn.b-cdn.net/img/Photos/Horizontal/Nature/4-col/img%20(73).webp",
      title: "Card title",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque."
    },
    {
      img: "https://mdbcdn.b-cdn.net/img/Photos/Horizontal/Nature/4-col/img%20(76).webp",
      title: "Card title",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque."
    },
  ];

  return (
    <div className="container text-center mt-4">
      <div className="row justify-content-center g-4">
        {cards.map((card, index) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={index}>
            <div className="card h-100 shadow-sm">
              <img src={card.img} className="card-img-top" alt={card.title} />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{card.title}</h5>
                <p className="card-text flex-grow-1">{card.text}</p>
                <a href="#" className="btn btn-primary mt-auto">Find Out More!</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Card;
