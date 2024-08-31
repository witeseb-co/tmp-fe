"use client";

import { useState } from "react";

const MouseHoverHandler = ({
  render,
}: {
  render: (props: { isHover: boolean }) => React.ReactNode;
}) => {
  const [isHover, setIsHover] = useState(false);

  return (
    <div
      role="button"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      {render({
        isHover,
      })}
    </div>
  );
};

export default MouseHoverHandler;
