import { ReactNode, useRef, Children } from "react";

type ScrollStackProps = {
  children: ReactNode;
};

type OverlayCardProps = {
  children: ReactNode;
  index: number;
};

function ScrollStack({ children }: ScrollStackProps): JSX.Element {
  const containerRef = useRef<HTMLElement | null>(null);

  // Convert children into a safe array
  const childArray = Children.toArray(children);

  return (
    <section className="overlay-stack-section" ref={containerRef}>
      {childArray.map((child, index) => (
        <OverlayCard key={index} index={index}>
          {child}
        </OverlayCard>
      ))}
    </section>
  );
}

function OverlayCard({ children, index }: OverlayCardProps): JSX.Element {
  return (
    <div
      className="overlay-stack-card"
      style={{
        zIndex: 100 + index,
      }}
    >
      {children}
    </div>
  );
}

export { ScrollStack };