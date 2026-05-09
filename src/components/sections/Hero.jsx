import { motion } from "framer-motion";
import Button from "../common/Button";

const Hero = () => {
  return (
    <section className="flex flex-col items-center text-center gap-8 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        <h1 className="font-headline-lg text-headline-lg md:text-5xl lg:text-7xl text-on-background max-w-4xl mx-auto leading-tight">
          Sua Vida em Sincronia: Conexão Total e Saúde de Alta Precisão no Seu Pulso.
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          O Smartwatch Premium que une produtividade absoluta com monitoramento avançado de bem-estar. Design original para quem não aceita menos que o melhor.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative w-full max-w-lg aspect-square rounded-xl overflow-hidden bg-surface-container border border-outline-variant/30 flex items-center justify-center p-8"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent"></div>
        <img
          alt="Emerald Precision Smartwatch Front View"
          className="w-full h-full object-contain relative z-10 drop-shadow-[0_0_50px_rgba(78,222,163,0.2)]"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDibBKH1oK-Wlx3JaINP7sqSkEvZCdLFlK8LkBowitaBmLlsxPNl-XB9kZq3n2dUS5hEPdDvsTxGk0fyprwalZVX1bdYciQqLrm5R5TOFCrqYkgXckHNlI1eqawTQK06bq5CvesphUin_G2GT5U__J4V7mkRPW__Qv2PPx9ZJ7zeRGUuX0FhSARpjIeVdmPX1nfJXq0CeW9Wygk6EJBqYG16RqooFXD8R6S0kaDNeAJzcchcKVnLzWjFMmnBwyAcN9nuLdT8d2BOIzw"
          loading="eager"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.6 }}
      >
        <Button size="lg" className="group">
          <span>COMPRE AGORA</span>
          <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
        </Button>
      </motion.div>
    </section>
  );
};

export default Hero;
