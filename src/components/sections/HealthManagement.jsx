import { motion } from "framer-motion";
import Card from "../common/Card";
import ProgressRing from "../common/ProgressRing";

const HealthCard = ({ icon, value, unit, label, percentage, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
  >
    <Card className="flex flex-col items-center justify-center p-8 text-center gap-6 group hover:border-primary/40 transition-colors">
      <ProgressRing percentage={percentage} color="var(--primary)" className="text-primary">
        <span className="material-symbols-outlined text-primary text-4xl group-hover:scale-110 transition-transform">
          {icon}
        </span>
      </ProgressRing>
      <div>
        <div className="font-numeric-data text-numeric-data text-on-surface">
          {value} <span className="font-body-md text-body-md text-on-surface-variant lowercase">{unit}</span>
        </div>
        <div className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-1 tracking-widest">
          {label}
        </div>
      </div>
    </Card>
  </motion.div>
);

const HealthManagement = () => {
  const metrics = [
    { icon: "favorite", value: "72", unit: "bpm", label: "Frequência Cardíaca", percentage: 75, delay: 0 },
    { icon: "water_drop", value: "1.2", unit: "L", label: "Hidratação", percentage: 45, delay: 0.1 },
    { icon: "bedtime", value: "7.5", unit: "hrs", label: "Qualidade do Sono", percentage: 85, delay: 0.2 }
  ];

  return (
    <section className="flex flex-col gap-10 bg-surface-container-low rounded-xl p-8 md:p-12 border border-outline-variant/20">
      <div className="text-center space-y-4">
        <h2 className="font-headline-md text-headline-md md:text-4xl text-on-background">Seu Assistente Pessoal de Bem-Estar 24/7.</h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
          Mais que um relógio, um guardião da sua saúde. Monitore sua frequência cardíaca, pressão arterial e qualidade do sono com precisão cirúrgica.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {metrics.map((metric, index) => (
          <HealthCard key={index} {...metric} />
        ))}
      </div>
    </section>
  );
};

export default HealthManagement;
