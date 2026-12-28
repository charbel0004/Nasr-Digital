import { Link } from "react-router-dom";

export default function Brand() {
  return (
    <Link className="brand" to="/">
      <img className="brand-mark" src={`${import.meta.env.BASE_URL}favicon.png`} alt="" width="44" height="44" />
      <span>Nasr <strong>Digital</strong></span>
    </Link>
  );
}
