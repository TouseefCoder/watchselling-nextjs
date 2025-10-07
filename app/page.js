"use client";
import CollectionImages from "@/components/collectionImage/CollectionImages";
import Collections from "@/components/Collections";
import HeroSlider from "@/components/HeroSlider";
import NewReleases from "@/components/NewReleases";
function Home() {
  return (
    <>
      <HeroSlider />
      <Collections />
      <div className="seprator h-[1px] w-full bg-[#b7b7b8]"></div>
      <CollectionImages />
      <NewReleases />
    </>
  );
}

export default Home;
