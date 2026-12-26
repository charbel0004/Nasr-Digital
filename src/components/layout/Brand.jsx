import { Link } from "react-router-dom";

export default function Brand() {
  return (
    <Link className="brand" to="/">
      <img width="36" height="36" alt="" src={import.meta.env.BASE_URL + "favicon.svg"} />
      <span>Nasr <strong>Digital</strong></span>
    </Link>
  );
}
