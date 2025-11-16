interface HeadingProps {
  text: string;
  className?: string;
}

const HeadingComponent = ({ text, className = "" }: HeadingProps) => {
  return (
    <div className={`w-fit ${className}`}>
      <h2
        className="
          text-3xl font-semibold 
          bg-linear-to-r from-zinc-400 via-zinc-200 to-zinc-400 
          bg-clip-text text-transparent
        "
      >
        {text}
      </h2>

      <div className="mt-1 h-[3px] w-16 bg-linear-to-r from-zinc-500 to-zinc-700 rounded-full"></div>
    </div>
  );
};

export default HeadingComponent;
