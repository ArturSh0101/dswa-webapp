"use client";

const onNavigate = (link: string) => {
  const elem = document.getElementById(link);
  if (elem) {
    window.scrollTo({
      top: elem.offsetTop - 85,
      behavior: "smooth",
    });
  }
};

export default onNavigate;
