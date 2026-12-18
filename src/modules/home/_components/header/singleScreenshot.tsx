import { motion, transform, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";

interface Props {
  index: number;
  totalCount: number;
  scrollYProgress: MotionValue<number>;
  src: string;
  alt: string;
}

function SingleScreenshot({
  scrollYProgress,
  index,
  totalCount,
  src,
  alt,
}: Props) {
  const x = useTransform(scrollYProgress, (y) => {
    if (index > 0 && index % 2 === 0) {
      const i = totalCount - index;
      const transformer = transform(
        [(i - 1) / totalCount, i / totalCount],
        [0, 1],
      );
      return -transformer(y) * 100 + "%";
    }
    return 0;
  });
  const y = useTransform(scrollYProgress, (y) => {
    if (index % 2 === 1) {
      const i = totalCount - index;
      const transformer = transform(
        [(i - 1) / totalCount, i / totalCount],
        [0, 1],
      );
      return -transformer(y) * 100 + "%";
    }
    return 0;
  });
  return (
    <motion.img
      src={src}
      alt={`${alt} ${index + 1}/${totalCount}`}
      className="absolute overflow-hidden w-full h-full object-cover object-top"
      style={{ translateX: x, translateY: y, scale: 1 }}
    />
  );
}

export default SingleScreenshot;
