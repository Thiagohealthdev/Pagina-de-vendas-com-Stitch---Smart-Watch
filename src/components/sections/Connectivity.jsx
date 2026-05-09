import { motion } from "framer-motion";
import Badge from "../common/Badge";
import Card from "../common/Card";

const Connectivity = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-surface-container-low rounded-xl p-8 border border-outline-variant/20 overflow-hidden relative">
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="space-y-6 order-2 md:order-1"
      >
        <Badge icon="notifications_active">CONEXÃO INSTANTÂNEA</Badge>
        <h2 className="font-headline-md text-headline-md md:text-4xl text-on-background leading-tight">
          Nunca Perca o que é Importante.
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
          Receba notificações em tempo real do WhatsApp, Instagram e chamadas diretamente no seu pulso. Gerencie sua vida digital sem precisar tirar o celular do bolso. Produtividade máxima, sem interrupções.
        </p>
        <div className="flex gap-6 pt-4">
          {["chat", "call", "mail"].map((icon) => (
            <span key={icon} className="material-symbols-outlined text-on-surface-variant text-4xl hover:text-primary transition-colors cursor-pointer">
              {icon}
            </span>
          ))}
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="order-1 md:order-2 w-full aspect-square md:aspect-[4/3] rounded-lg overflow-hidden relative border border-outline-variant/30 group"
      >
        <img
          alt="Person wearing Emerald Precision smartwatch"
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKp_MetGXFu1iIe624NqSmirAfOn-l2bA-OEwgJh4rB6Jts48f2XHbAhv3nG2RU52W5gNYlHn_K1fjYgpX5GUaEpBRjiYemM-Fm7bLULz3tq5CMKB7uZIKaUgtjIEcNLzm29Makw-my_XTKSwk4z6lEZ5jJT47mswaPCUYKERVVvufK0yjuptM1EA2Q4mr4_VgXca9nQBn3Gu25OoesYjmhyJJuMegd3gqBLixFJecl8nXs9Zf6vNY_vKdKu7YoR3zSg0WaJD9GNB8"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Connectivity;
