import * as React from "react";
const ListPrice = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width={24}
    height={25}
    viewBox="0 0 24 25"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={` ${props.className || ""}`}
    {...props}
  >
    <path
      d="M22 6.25001V8.77084C22 10.4167 21 11.4583 19.42 11.4583H16V4.17709C16 3.02084 16.91 2.08334 18.02 2.08334C19.11 2.09376 20.11 2.55209 20.83 3.30209C21.55 4.06251 22 5.10418 22 6.25001Z"
      stroke="CurrentColor"
      strokeWidth={1.5}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M2 7.29168V21.875C2 22.7396 2.93998 23.2292 3.59998 22.7083L5.31 21.375C5.71 21.0625 6.27 21.1042 6.63 21.4792L8.28998 23.2188C8.67998 23.625 9.32002 23.625 9.71002 23.2188L11.39 21.4688C11.74 21.1042 12.3 21.0625 12.69 21.375L14.4 22.7083C15.06 23.2188 16 22.7292 16 21.875V4.16668C16 3.02084 16.9 2.08334 18 2.08334H7H6C3 2.08334 2 3.94793 2 6.25001V7.29168Z"
      stroke="CurrentColor"
      strokeWidth={1.5}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6 9.375H12"
      stroke="CurrentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6.75 13.5417H11.25"
      stroke="CurrentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export default ListPrice;