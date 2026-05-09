import { motion } from "framer-motion";
import Card from "../common/Card";
import { cn } from "../../utils/cn";

const GalleryItem = ({ src, alt, label, className, large }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={cn(
      "relative group cursor-pointer",
      className
    )}
  >
    <Card className="h-full">
      <img
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        src={src}
        loading="lazy"
      />
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-surface-container via-surface-container/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <span className={cn("text-on-surface font-semibold", large ? "text-label-lg" : "text-label-sm")}>
          {label}
        </span>
      </div>
    </Card>
  </motion.div>
);

const ProductGallery = () => {
  const items = [
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuACBVdUIrutLmZSwg9D_Xom9BuIt5U_UBBov68y3ND5GWQe0rE7EAoBXgXXneti8WjjMG5ndQY2eFVL5eSdaK-KQmWCojUThdZNKhQ8ISgirmIlJjF3sRnsDPTcOveG0oeFxMOVpWMGn4_MJoy0L7tMJpQGRApd9yoXJNkOKEafCR6gv0FY-9jGUX6gAoSpcqfSjx5clpPeCJ5SSm3_dx0wzIIRewR6kX3zhzuOCuUB5CizIIK5DLy2D-EDbPE2Ch_Qtga-Wi6q0_J_",
      alt: "Top down view of Emerald Precision smartwatch",
      label: "Interface de Alta Resolução",
      className: "md:col-span-2 aspect-[16/9] md:aspect-auto",
      large: true
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuARyqn-CPJCLYorsKHa8hpu1QycC1iKnjNNmCgMZkXzt0fXT8-lJfR_rFhblMBaBTo6Yg1rRaIevtBNG22z0ObFHPrBYZr6mBeY3flVXA4LHZTcT15XTS0lut7XUIxj0qiR393S0jTLSfVS1vAL1yi6zs0A4YveH-HCHLq6pzsdJqqhQHKC4LY08dDlyo6bTpJrac-_J7zzfTIzvdSLEfk31G9JSV3EPljmTCI-R12czz3eRrPqwjSeDvZyaMfVncfOj8TdoBzAdAEh",
      alt: "Profile view of smartwatch",
      label: "Chassi Ultrafino",
      className: "aspect-square"
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPTf5dZHC2OjoA18N-8yaz9xN6tqaBofwuNOVE9PAZNWxUh9UZCV29p3MU3HFVNWHMq-HyRRKZskus6Kd-rXRT267NmGAR3pxGAe1z7qOCQKM3HXEkyPktRiT_ER6ZEoVVJtrxnhtr5YggokNGyvRVUVvRTf7s_cOhiEzuc63mVAV_HtqHhaQ4QuJbSKpEGeCHoW2KE50La_bubuSCiTclcD7dF28twyZlgwbNSM0i9MAnafiO92gjGVWH36gXUP0KA8koD9hF_rnP",
      alt: "Macro detail shot",
      label: "Coroa Digital de Precisão",
      className: "aspect-square"
    }
  ];

  return (
    <section className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="font-headline-md text-headline-md md:text-3xl text-on-background">Engenharia e Design Premium</h2>
        <p className="font-body-md text-body-md text-on-surface-variant">Cada detalhe projetado para máxima performance e elegância.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-full">
        {items.map((item, index) => (
          <GalleryItem key={index} {...item} />
        ))}
      </div>
    </section>
  );
};

export default ProductGallery;
