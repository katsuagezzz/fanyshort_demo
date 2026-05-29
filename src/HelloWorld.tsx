import {AbsoluteFill} from "remotion";

export const HelloWorld: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0b1021",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          color: "white",
          fontFamily: "sans-serif",
          fontSize: 120,
          fontWeight: "bold",
        }}
      >
        Hello World
      </h1>
    </AbsoluteFill>
  );
};
