"use client";
import React from "react";

/**
 * GradientBlinds renders a subtle moving gradient stripes background
 * reminiscent of the ReactBits “Gradient Blinds” effect. The colours
 * can be customised via props. It uses CSS variables to pass colours
 * to the global styles defined in globals.css. The component is
 * positioned absolutely and should be placed before other content
 * within a relatively positioned container.
 */
export default function GradientBlinds({
  colorStart = "#3a0ca3",
  colorEnd = "#7209b7",
}: {
  colorStart?: string;
  colorEnd?: string;
}) {
  return (
    <div
      className="absolute inset-0 -z-10 gradient-blinds"
      style={{
        // Pass the gradient colours as CSS variables.  The colours will be
        // picked up by the .gradient-blinds styles defined in globals.css.
        // We spread the variables onto the element because React strips
        // unknown attributes.
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        '--grad-start': colorStart,
        '--grad-end': colorEnd,
      }}
    />
  );
}