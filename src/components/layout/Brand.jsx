import { Link } from "react-router-dom";

export default function Brand() {
  return (
    <Link className="brand" to="/">
      <span className="brand-mark" aria-hidden="true"><i>N</i><i>D</i></span>
      <span>Nasr <strong>Digital</strong></span>
    </Link>
  );
}
