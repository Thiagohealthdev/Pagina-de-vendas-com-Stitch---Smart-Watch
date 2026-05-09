import { motion } from "framer-motion";
import Button from "../common/Button";
import Badge from "../common/Badge";

const FinalCTA = () => {
  return (
    <section className="flex flex-col items-center text-center gap-10 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Badge icon="verified" className="bg-primary/10 text-primary border-primary/20">
          Produto Original & Autêntico
        </Badge>
      </motion.div>

      <div className="space-y-4">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-body-lg text-body-lg text-on-surface-variant line-through"
        >
          De R$ 289,00
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200 }}
          className="font-headline-lg text-headline-lg md:text-6xl text-primary font-bold"
        >
          Por apenas R$ 187,00
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        <Button size="lg" className="min-w-[300px] text-lg">
          <span className="material-symbols-outlined">shopping_cart_checkout</span>
          <span>COMPRE AGORA - Garantir Meu Desconto</span>
        </Button>
        <p className="mt-4 font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
          Oferta por tempo limitado. Estoque reduzido.
        </p>
      </motion.div>
    </section>
  );
};

export default FinalCTA;
