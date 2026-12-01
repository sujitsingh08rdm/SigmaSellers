import Image from "next/image";

const Logo = () => {
  return (
    <Image
      src="/header.png"
      alt="image-tag"
      width={120}
      height={80}
      loading="eager"
      className="w-auto h-auto"
    />
  );
};

export default Logo;
