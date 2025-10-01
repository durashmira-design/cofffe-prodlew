interface RawImgProps {
  image: string;
  alt?: string;
  width?: string | number;
  height?: string | number;
  css?: React.CSSProperties;
  className?: string;
  decoding?: "sync" | "async" | "auto";
  fetchpriority?: "high" | "low" | "auto";
  loading?: "eager" | "lazy";
  srcSet?: string;
  sizes?: string;
}

export function RawImg({ image, alt = "", css, className, loading = "lazy", decoding = "async", ...props }: RawImgProps) {
  return (
    <img
      src={image}
      alt={alt}
      style={css}
      className={className}
      loading={loading}
      decoding={decoding}
      {...props}
    />
  );
}
