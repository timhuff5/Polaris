import { Link } from 'react-router-dom';

export function Placeholder({ title }: { title: string }) {
  return (
    <div className="page-head">
      <h1 className="page-title">{title}</h1>
      <p className="lede">
        This screen isn't in the design yet. Start from <Link to="/">Command</Link> or open the <Link to="/companion">Amy companion</Link> states.
      </p>
    </div>
  );
}
