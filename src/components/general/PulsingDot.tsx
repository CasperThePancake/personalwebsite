interface Props {
  color?: string;
  size?: number;
}

export const PulsingDot = ({ color = "#ef4444", size = 12 }: Props) => {
  return (
    <span
      className="relative inline-flex"
      style={{ width: size, height: size }}
    >
      <span
        className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
        style={{ backgroundColor: color }}
      />
      <span
        className="relative inline-flex h-full w-full rounded-full"
        style={{ backgroundColor: color }}
      />
    </span>
  );
};
