import "./Home.css";
import { Hero } from "../../Sections";
import { VideoCard } from "../../Components";
import Data from "../../Data/Data";

export default function Home() {
  const adminFeaturs = ["More Secure", "Multi Admin", "Admin System", "Webflow", "Content Modification", "Visitor analytics and performance tracking", "Drag & Drop", "Automation", "Customize", "Easy-to-use"]
  const arabicVideos = Data.filter((item) => {
    return item.category == "long" && item.languages === "ar";
  });
  const englishVideos = Data.filter((item) => {
    return item.category == "long" && item.languages === "en";
  });
  const shortsVideos = Data.filter((item) => {
    return item.category == "shorts";
  });
  const advFeatures = Data.filter((item) => {
    return item.category == "advFeatures";
  });

  return (
    <>
      <Hero />
      <div className="mainContainer_c">
        <div className="mainContainer mainFeaturesContainer_c">
          <p className="sectionTitle w-full mt-11 mb-8">Admin Dashboard Features</p>
          <div className="features_c">
            <div className="featureCard_c grid grid-cols-2 md:grid-cols-3 items-center gap-5">
              {adminFeaturs.map((item, i) => {
                return (
                  <h3 key={i} className="featureItem">{item}</h3>
                );
              })}
            </div>
          </div>
        </div>
        <div className="mainContainer mainLongContainer_c">
        <p className="sectionTitle w-full mt-11 mb-8">Long Videos</p>
          <div className="mainLongContainer">
            <p className="sectionSubTitle mb-3">English Videos</p>
            <div className="videoCard_c">
              {englishVideos.map((item, i) => {
                return (
                  <VideoCard
                    key={i}
                    id={item.id}
                    cardTitle={item.cardTitle}
                    title={item.title}
                    link={item.link}
                    videoCover={item.videoCover}
                    videoDesc={item.videoDesc}
                  />
                );
              })}
            </div>
          </div>
          <div className="mainLongContainer">
            <p className="sectionSubTitle mb-3">Arabic Videos</p>
            <div className="videoCard_c">
              {arabicVideos.map((item, i) => {
                return (
                  <VideoCard
                    key={i}
                    id={item.id}
                    cardTitle={item.cardTitle}
                    title={item.title}
                    link={item.link}
                    videoCover={item.videoCover}
                    videoDesc={item.videoDesc}
                  />
                );
              })}
            </div>
          </div>
        </div>
        <div className="mainContainer mainShortsContainer_c">
        <p className="sectionTitle w-full mt-11 mb-8">Shorts Videos</p>
            <div className="mt-9 videoCard_c">
              {shortsVideos.map((item, i) => {
                return (
                  <VideoCard
                    key={i}
                    id={item.id}
                    cardTitle={item.cardTitle}
                    title={item.title}
                    link={item.link}
                    videoCover={item.videoCover}
                    videoDesc={item.videoDesc}
                  />
                );
              })}
            </div>
        </div>
        <div id="advFeatures" className="mainContainer mainShortsContainer_c">
        <p className="sectionTitle w-full mt-11 mb-8">Adv Features</p>
            <div className="mt-9 advFeatures_c videoCard_c justify-evenly">
              {advFeatures.map((item, i) => {
                return (
                  <VideoCard
                    key={i}
                    id={item.id}
                    cardTitle={item.cardTitle}
                    link={item.link}
                    videoCover={item.videoCover}
                    videoContent={item.videoContent}
                  />
                );
              })}
            </div>
        </div>
        
      </div>
    </>
  );
}
