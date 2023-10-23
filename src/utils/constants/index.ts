interface INaviGation {
  id: number;
  title: string;
  link: string;
}

export const navigation: Array<INaviGation> = [
  {
    id: 1,
    title: "Home",
    link: "home",
  },
  {
    id: 2,
    title: "About us",
    link: "about",
  },
  {
    id: 3,
    title: "Product",
    link: "product",
  },
  {
    id: 4,
    title: "Advantages",
    link: "advantages",
  },
];
