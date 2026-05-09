import { motion } from "framer-motion";

const SpecItem = ({ icon, title, description, delay }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="flex items-start gap-6 border-b border-outline-variant/20 pb-6 group"
  >
    <div className="bg-surface-container p-3 rounded-full mt-1 group-hover:bg-primary/10 transition-colors">
      <span className="material-symbols-outlined text-primary text-2xl">{icon}</span>
    </div>
    <div>
      <h3 className="font-label-lg text-label-lg text-on-surface group-hover:text-primary transition-colors">{title}</h3>
      <p className="font-body-md text-body-md text-on-surface-variant mt-2 leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

const TechSpecs = () => {
  const specs = [
    {
      icon: "translate",
      title: "Suporte Multilíngue",
      description: "Interface completa em Português, Inglês, Francês, Alemão e mais. Globalmente acessível."
    },
    {
      icon: "directions_run",
      title: "Métricas de Exercício",
      description: "Monitoramento de quilometragem, calorias queimadas e registros históricos de treino para mais de 50 esportes."
    },
    {
      icon: "sync",
      title: "Sincronização Completa",
      description: "Compatível com iOS e Android. Integração nativa com os principais APPs sociais e de saúde."
    }
  ];

  return (
    <section className="bg-surface-dim rounded-xl p-8 md:p-12 border border-outline-variant/20">
      <h2 className="font-headline-md text-headline-md md:text-3xl text-on-background mb-10">Tecnologia de Ponta e Versatilidade.</h2>
      <div className="flex flex-col gap-6">
        {specs.map((spec, index) => (
          <SpecItem key={index} {...spec} delay={index * 0.1} />
        ))}
      </div>
    </section>
  );
};

export default TechSpecs;
