import "./VideoCard.css";
import { FaPlayCircle } from "react-icons/fa";


export default function VideoCard(props) {
  return (
    <div className="videoCardContainer glassBg">
      <div className="videoCardImg_c relative">
          <a href={`./${props.link}-${props.id}`}> <FaPlayCircle className="absolute"/></a>
          <img className="absolute" src={props.videoCover} alt="" />
      </div>
      <div className="videoCardDetails">
        <a href={`./${props.link}-${props.id}`} className="cardVideoTitle">{props.cardTitle}</a>
      </div>
    </div>
  );
}
