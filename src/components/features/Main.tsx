import React from "react";
import Product from "@/components/features/sections/Product";
import Advantages from "@/components/features/sections/Advantages";

const Main: React.FC = () => {
    return (
        <main>
            <Product id={'product'}/>
            <Advantages id={'advantages'}/>
        </main>
    );
};

export default Main;
