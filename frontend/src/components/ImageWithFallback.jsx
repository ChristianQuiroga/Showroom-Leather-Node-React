import { useState } from "react";

function ImageWithFallback({
  src,
  alt,
  imageClassName,
  placeholderClassName,
}) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) {
    return (
      <span className={placeholderClassName} role="img" aria-label={alt || "Sin imagen"}>
        Sin imagen
      </span>
    );
  }

  return (
    <img
      className={imageClassName}
      src={src}
      alt={alt}
      onError={() => setFailedSrc(src)}
    />
  );
}

export default ImageWithFallback;
