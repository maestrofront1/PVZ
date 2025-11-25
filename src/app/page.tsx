import {Header} from "@/components/Header/Index";
import {OpenPvzBlock} from "@/components/OpenPvzBlock/OpenPvz";
import {WhyPvz} from "@/components/OpenPvzBlock/WhyPvz";
import {WhyWe} from "@/components/OpenPvzBlock/WhyWe";
import {Cities} from "@/components/Cities";

export default function Home() {
  return (

      <>
          <Header/>
          <OpenPvzBlock/>
          <WhyPvz/>
          <WhyWe/>
          <Cities/>
      </>

  );
}
