import React from "react";
import Jumbotron from "./Jumbotron";
import Card from "./Card";

const Contenedor = () => {
  return (
    <div className="mi-contenedor container-fluid py-4">
      <Jumbotron />
      <Card />
    </div>
  );
};

export default Contenedor;
