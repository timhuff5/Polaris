import type { CSSProperties, ElementType, ReactNode, ButtonHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';

/** Registration-mark corners drawn by the Industry `.blueprint` frame. */
export function Corners() {
  return (
    <>
      <i className="corner tl" />
      <i className="corner tr" />
      <i className="corner bl" />
      <i className="corner br" />
    </>
  );
}

type BlueprintProps = {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

/** Hairline wireframe box with corner registration marks. */
export function Blueprint({ as: Tag = 'div', className = '', style, children }: BlueprintProps) {
  return (
    <Tag className={`blueprint ${className}`.trim()} style={style}>
      <Corners />
      {children}
    </Tag>
  );
}

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type ButtonProps = {
  variant?: ButtonVariant;
  /** Adds the blueprint corner marks (used on the main call to action). */
  marked?: boolean;
  /** Renders a router link instead of a button. */
  to?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'style' | 'children'>;

export function Button({ variant = 'secondary', marked, to, className = '', style, children, type, ...rest }: ButtonProps) {
  const cls = `btn btn-${variant}${marked ? ' blueprint' : ''} ${className}`.trim();
  const content = (
    <>
      {marked && <Corners />}
      {children}
    </>
  );
  if (to) {
    return (
      <Link to={to} className={cls} style={style}>
        {content}
      </Link>
    );
  }
  return (
    <button type={type ?? 'button'} className={cls} style={style} {...rest}>
      {content}
    </button>
  );
}

type TagTone = 'accent' | 'neutral' | 'outline' | 'dark';

export function Tag({ tone = 'neutral', children }: { tone?: TagTone; children: ReactNode }) {
  if (tone === 'dark') {
    return (
      <span className="tag" style={{ background: 'var(--color-accent-900)', color: 'var(--color-bg)' }}>
        {children}
      </span>
    );
  }
  return <span className={`tag tag-${tone}`}>{children}</span>;
}

type AmyMarkVariant = 'inverse' | 'ring' | 'outline' | 'solid';

/** Amy's square "A" mark. `ring` is the light-bordered version used on dark grounds. */
export function AmyMark({
  size = 28,
  fontSize,
  variant = 'ring',
  glyph = 'A',
}: {
  size?: number;
  fontSize?: number;
  variant?: AmyMarkVariant;
  glyph?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`amy-mark amy-mark--${variant}`}
      style={{ width: size, height: size, fontSize: fontSize ?? Math.round(size * 0.57) }}
    >
      {glyph}
    </span>
  );
}

/** Two-letter agent badge, e.g. TR, PL, PI. */
export function AgentCode({ code, size = 28, variant = 'outline' }: { code: string; size?: number; variant?: 'outline' | 'solid' }) {
  return (
    <span aria-hidden="true" className={`agent-code agent-code--${variant}`} style={{ width: size, height: size }}>
      {code}
    </span>
  );
}

/** Small metric: label above a condensed figure. */
export function Metric({ label, value, size = 22, labelClass = 'small muted' }: { label: ReactNode; value: ReactNode; size?: number; labelClass?: string }) {
  return (
    <div>
      <div className={labelClass}>{label}</div>
      <div className="num" style={{ fontSize: size }}>
        {value}
      </div>
    </div>
  );
}
