import "./Video.css";
import { useParams } from "react-router-dom";
import Iframe from 'react-iframe'
import Data from "../../Data/Data";
import { FaExternalLinkAlt } from "react-icons/fa";

export default function Video() {
  const paramsId = useParams();
  const [dataFilter] = Data.filter(
    (item) => `${item.link}-${item.id}` == paramsId.id
  );

  return (
    <div className="videoContainer flex flex-col gap-3">
      <p className="videoPageTitle text-center">{dataFilter.cardTitle}</p>
        {
          dataFilter.videoIsLocal
                  ?  
                  dataFilter.videoContent.map((item,i)=>{ 
                    return  <div key={i} className="videoContainerItem flex flex-col gap-3">
                              <video key={i} controls poster="">
                                  <source src={item.videoSrc}></source>
                              </video>
                              <p className="videoItemTitle text-center">{item.videoTitle}</p>
                              <p className="videoDesc text-center">{item.videoDesc}</p>        
                            </div> 
                    }) 
                  :
                  dataFilter.videoContent.map((item,i)=>{ 
                    return <div key={i} className="videoContainerItem w-full flex flex-col gap-3">
                              <div style={{ position: "relative",borderRadius:"1rem",overflow:"hidden" ,width: "100%", paddingTop: "56.25%" }}>
                                <Iframe
                                  url={item.videoSrc}
                                  className="absolute top-0 left-0 w-full h-full"
                                />
                              </div>
                              <p className="videoItemTitle text-center">{item.videoTitle}</p>
                              <p className="videoDesc text-center">{item.videoDesc}</p> 
                    </div>
                  }) 
        }
      </div>
  );
}
