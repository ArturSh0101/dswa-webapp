import React from "react";

type ContainerT = {
  className?: string,
  children: React.ReactNode
}

const Container = (props: ContainerT) => {
  return (
    <div
      className={`container p-8 mx-auto xl:px-0 ${props.className ? props.className : ""
        }`}>
      {props.children}
    </div>
  );
}

export default Container;