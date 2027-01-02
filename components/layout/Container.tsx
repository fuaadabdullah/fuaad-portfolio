import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export default function Container({ children, className = "" }: ContainerProps): React.JSX.Element {
  const classes = ["site-container", className]
    .filter(Boolean)
    .join(" ");

  return <div className={classes}>{children}</div>;
}
