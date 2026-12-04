import { Link } from 'react-router-dom';
import { Abeja } from './Abeja';

export function Logo({ a = '/' }: { a?: string }) {
  return (
    <Link to={a} className="logo">
      <Abeja tamano={38} />
      <span>SPELLING<b>BEE</b></span>
    </Link>
  );
}
