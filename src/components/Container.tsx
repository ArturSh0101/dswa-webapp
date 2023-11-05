import React from "react";

interface ContainerProps {
  className?: string;
  children: React.ReactNode;
  id?: string;
}

const Container: React.FC<ContainerProps> = ({ className, children, id }) => {
  return (
    <div
      className={`container p-4 md:p-8 mx-auto xl:px-0 ${
        className ? className : ""
      }`}
      id={id ? id : undefined}
    >
      {children}
    </div>
  );
};

export default Container;
