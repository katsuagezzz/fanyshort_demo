import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";

export const Countdown: React.FC = () => {
  const frame = useCurrentFrame();
  const secondsPerNumber = 30;
  const number = 3 - Math.floor(frame / secondsPerNumber);
  const frameInNumber = frame % secondsPerNumber;
  const scale = interpolate(
    frameInNumber,
    [0, 8, secondsPerNumber],
    [0.5, 1.2, 1],
    {
      extrapolateRight: "clamp",
    },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#2a0845",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          color: "white",
          fontFamily: "sans-serif",
          fontSize: 480,
          fontWeight: "bold",
          transform: `scale(${scale})`,
        }}
      >
        {number}
      </h1>
    </AbsoluteFill>
  );
};
