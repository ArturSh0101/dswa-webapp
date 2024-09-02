import React, {Fragment} from "react";
import About from "../../app/about/page";
import Product from "@/components/features/sections/Product";
import Advantages from "@/components/features/sections/Advantages";

const Main: React.FC = () => {
    return (
        <main>
            <About id={'about'} pos={"right"}/>
            <Product id={'product'}/>
            <Advantages id={'advantages'}/>
        </main>
    );
};

export default Main;
