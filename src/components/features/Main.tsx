import React, {Fragment} from "react";
import AboutUs from "@/components/features/sections/AboutUs";
import Product from "@/components/features/sections/Product";
import Advantages from "@/components/features/sections/Advantages";

const Main: React.FC = () => {
    return (
        <main>
            <AboutUs id={'about'} pos={"right"}/>
            <Product id={'product'}/>
            <Advantages id={'advantages'}/>
        </main>
    );
};

export default Main;
