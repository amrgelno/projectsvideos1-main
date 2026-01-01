import heroImg from "../../assets/images/heroImg.png"
import "./Hero.css"

export default function Hero() {
  return (
    <div className="CP heroContainer">
      <div className="heroLeft">
        <p className="heroTitle">Web Flow Introduction</p>
        <p className="heroDesc">Explore high-quality web project demos designed to inspire businesses.</p>
      </div>
      <div className="heroRight">
        <img src={heroImg} alt="" />
      </div>
    </div>
  )
}
