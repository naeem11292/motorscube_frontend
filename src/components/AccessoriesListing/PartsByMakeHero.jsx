
import "./PartsByMakeHero.css";
//import partsByMakeImage from "../../assets/Buy-Accessories/parts-by-make.jpg";

const PartsByMakeHero = () => {
  return (
    <section className="parts-by-make-hero">
      <div
        className="parts-by-make-background"
        style={{
          backgroundImage: `url(${partsByMakeImage})`,
        }}
      />

      <div className="parts-by-make-overlay" />

      <div className="parts-by-make-content">
        <button className="parts-by-make-button">
          Parts By Make
        </button>
      </div>
    </section>
  );
};

export default PartsByMakeHero;
