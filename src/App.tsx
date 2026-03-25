import { useState, useEffect } from 'react';
import { MapPin, CheckCircle2, Star, Dumbbell, Users, Zap, ArrowRight, Instagram, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-black tracking-tighter">
          SILVER FITNESS <span className="text-neon">GYM</span>
        </a>
        
        <div className="hidden md:flex items-center gap-8 font-medium">
          <a href="#planes" className="text-white hover:text-neon transition-colors">Planes</a>
          <a href="#contacto" className="bg-neon text-black px-6 py-2.5 rounded-full font-bold hover:bg-neon-hover transition-colors">
            Contactanos
          </a>
        </div>
        
        <a href="#contacto" className="md:hidden bg-neon text-black px-5 py-2 rounded-full font-bold text-sm">
          Sumate
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
          alt="Gimnasio Silver Fitness Gym" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-[#050505]"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight mb-6 uppercase"
          >
            Transformá tu cuerpo y <span className="text-neon">liberá el estrés</span> a cuadras de tu oficina.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl"
          >
            Entrená en el mejor ambiente de Microcentro. Equipamiento premium, profes que te bancan y una comunidad que te motiva a no aflojar.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="#contacto" className="bg-neon text-black font-bold text-lg px-8 py-4 rounded-full text-center hover:bg-neon-hover transition-colors flex items-center justify-center gap-2">
              Empezá a entrenar hoy <ArrowRight size={20} />
            </a>
            <a href="#planes" className="bg-white/10 text-white font-bold text-lg px-8 py-4 rounded-full text-center hover:bg-white/20 transition-colors backdrop-blur-sm">
              Ver planes
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section className="py-12 bg-[#0a0a0a] border-y border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4 shrink-0">
            <div className="flex -space-x-4">
              {[1,2,3,4].map(i => (
                <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" className="w-12 h-12 rounded-full border-2 border-[#0a0a0a]" />
              ))}
            </div>
            <div>
              <div className="flex text-neon">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-white font-bold">4.9/5 <span className="text-gray-400 font-normal">(+500 alumnos activos)</span></p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            <div className="bg-white/5 p-4 rounded-2xl">
              <p className="text-gray-300 text-sm italic mb-3">"Laburo a dos cuadras y me salva la vida venir al mediodía. Los profes unos capos."</p>
              <p className="text-white font-bold text-sm">- Martín, 28 años</p>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl hidden md:block">
              <p className="text-gray-300 text-sm italic mb-3">"Cero prejuicios, te sentís cómodo desde el día uno. El mejor ambiente."</p>
              <p className="text-white font-bold text-sm">- Sofía, 24 años</p>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl hidden lg:block">
              <p className="text-gray-300 text-sm italic mb-3">"Bajé la panza y tengo mucha más energía para encarar el día. Un viaje de ida."</p>
              <p className="text-white font-bold text-sm">- Lucas, 31 años</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ValueProp() {
  const benefits = [
    {
      icon: <MapPin className="text-neon" size={32} />,
      title: "Ubicación clave",
      desc: "En pleno Av. Córdoba 1342. Entrená antes, durante o después del laburo sin perder tiempo en el tráfico."
    },
    {
      icon: <Dumbbell className="text-neon" size={32} />,
      title: "Máquinas que no fallan",
      desc: "Equipamiento importado de última generación. Cero esperas, siempre hay lugar para tu rutina."
    },
    {
      icon: <Zap className="text-neon" size={32} />,
      title: "Clases de Boxeo",
      desc: "Horarios pensados para oficinistas. Sudás, te divertís y aprendés a golpear en 60 minutos."
    },
    {
      icon: <Users className="text-neon" size={32} />,
      title: "Comunidad real",
      desc: "Acá no sos un número. Nos sabemos tu nombre, te corregimos y celebramos tus logros con vos."
    }
  ];

  return (
    <section className="py-24 bg-[#050505]">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase">¿Por qué elegir Silver Fitness Gym y no otro de cadena?</h2>
          <p className="text-xl text-gray-400">No somos una cinta de correr más. Somos el lugar donde venís a desconectar y lograr tu mejor versión.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((b, i) => (
            <div key={i} className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-neon/50 transition-colors">
              <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                {b.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{b.title}</h3>
              <p className="text-gray-400 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      title: "Musculación",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop",
      benefit: "Ganá fuerza y marcá tu cuerpo a tu ritmo.",
      target: "Ideal si querés resultados estéticos y superar tus propios límites.",
      result: "Un físico más fuerte, definido y una postura impecable."
    },
    {
      title: "Clases de Boxeo",
      image: "https://images.unsplash.com/photo-1591117207239-788bf8de6c3b?q=80&w=2070&auto=format&fit=crop",
      benefit: "Duración: 60 min. Descargá tensiones y aprendé técnica.",
      target: "Para los que quieren transpirar la camiseta y aprender a golpear.",
      result: "Chau estrés, más resistencia cardiovascular y agilidad."
    },
    {
      title: "Entrenamiento Personalizado",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop",
      benefit: "Un plan 100% a tu medida con un profe pegado a vos.",
      target: "Principiantes que no saben por dónde arrancar o avanzados estancados.",
      result: "Llegás a tu objetivo en la mitad de tiempo y sin lesionarte."
    }
  ];

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase">Entrenamiento que da resultados</h2>
          <p className="text-xl text-gray-400">Elegí cómo querés entrenar. Nosotros ponemos las herramientas.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="group relative overflow-hidden rounded-3xl bg-white/5 border border-white/10">
              <div className="h-64 overflow-hidden">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-black mb-6 uppercase tracking-tight">{s.title}</h3>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-neon font-bold text-sm uppercase tracking-wider mb-1">Beneficio</p>
                    <p className="text-gray-300">{s.benefit}</p>
                  </div>
                  <div>
                    <p className="text-neon font-bold text-sm uppercase tracking-wider mb-1">Para quién es</p>
                    <p className="text-gray-300">{s.target}</p>
                  </div>
                  <div>
                    <p className="text-neon font-bold text-sm uppercase tracking-wider mb-1">Resultado esperado</p>
                    <p className="text-white font-medium">{s.result}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    {
      name: "EFECTIVO",
      price: "52.000",
      desc: "El mejor precio pagando en el local.",
      features: [
        "Pase libre musculación",
        "Horario completo (7 a 22hs)",
        "Rutina personalizada",
        "Vestuarios y duchas"
      ],
      popular: true
    },
    {
      name: "TRANSFERENCIA",
      price: "54.000",
      desc: "Comodidad desde tu celular.",
      features: [
        "Pase libre musculación",
        "Horario completo (7 a 22hs)",
        "Rutina personalizada",
        "Vestuarios y duchas"
      ],
      popular: false
    },
    {
      name: "TARJETA",
      price: "59.000",
      desc: "Pagá con débito o crédito.",
      features: [
        "Pase libre musculación",
        "Horario completo (7 a 22hs)",
        "Rutina personalizada",
        "Vestuarios y duchas"
      ],
      popular: false
    }
  ];

  return (
    <section id="planes" className="py-24 bg-[#050505]">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-neon/20 text-neon font-bold px-4 py-1 rounded-full text-sm mb-4">
            ABONO MUSCULACIÓN PASE LIBRE
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase">Elegí tu medio de pago</h2>
          <p className="text-xl text-gray-400">Todos los planes incluyen acceso libre de Lunes a Sábados.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((p, i) => (
            <div key={i} className={`relative rounded-3xl p-8 border ${p.popular ? 'bg-white/10 border-neon' : 'bg-white/5 border-white/10'} flex flex-col`}>
              {p.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon text-black font-bold px-4 py-1 rounded-full text-sm whitespace-nowrap">
                  MÁS ELEGIDO
                </div>
              )}
              
              <h3 className="text-2xl font-black mb-2">{p.name}</h3>
              <p className="text-gray-400 text-sm mb-6 h-10">{p.desc}</p>
              
              <div className="mb-8">
                <span className="text-4xl font-black">$</span>
                <span className="text-5xl font-black">{p.price}</span>
                <span className="text-gray-400">/mes</span>
              </div>
              
              <ul className="space-y-4 mb-8 flex-grow">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <CheckCircle2 className="text-neon shrink-0 mt-0.5" size={20} />
                    <span className="text-gray-300">{f}</span>
                  </li>
                ))}
              </ul>
              
              <a href="#contacto" className={`w-full py-4 rounded-full font-bold text-center transition-colors ${p.popular ? 'bg-neon text-black hover:bg-neon-hover' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                Elegir plan
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeadCapture() {
  return (
    <section id="contacto" className="py-24 bg-neon text-black">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto bg-white rounded-[2rem] p-8 md:p-12 shadow-2xl flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase leading-tight">¿Listo para arrancar?</h2>
            <p className="text-xl text-gray-600 mb-6 font-medium">Dejanos tus datos y nos contactamos por WhatsApp para coordinar tu inscripción.</p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 font-bold"><CheckCircle2 className="text-neon" /> Congelá tu precio</li>
              <li className="flex items-center gap-2 font-bold"><CheckCircle2 className="text-neon" /> Asegurá tu cupo</li>
              <li className="flex items-center gap-2 font-bold"><CheckCircle2 className="text-neon" /> Empezá cuando quieras</li>
            </ul>
          </div>
          
          <div className="flex-1 w-full">
            <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); alert('¡Gracias! Te contactaremos por WhatsApp a la brevedad.'); }}>
              <div>
                <label className="block text-sm font-bold mb-2 uppercase tracking-wide">Tu Nombre</label>
                <input type="text" placeholder="Ej: Juan Pérez" className="w-full bg-gray-100 border-2 border-transparent focus:border-neon rounded-xl px-4 py-3 outline-none transition-colors font-medium" required />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 uppercase tracking-wide">Tu WhatsApp</label>
                <input type="tel" placeholder="Ej: 11 1234 5678" className="w-full bg-gray-100 border-2 border-transparent focus:border-neon rounded-xl px-4 py-3 outline-none transition-colors font-medium" required />
              </div>
              <button type="submit" className="bg-black text-white font-bold text-lg px-8 py-4 rounded-xl mt-2 hover:bg-gray-800 transition-colors w-full">
                Quiero inscribirme
              </button>
              <p className="text-xs text-center text-gray-500 mt-2">Tus datos están seguros. Te contactaremos por WhatsApp para coordinar tu pago.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section className="py-24 bg-[#0a0a0a] overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 relative w-full">
            <div className="absolute -inset-4 bg-neon/20 blur-3xl rounded-full"></div>
            <img src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2069&auto=format&fit=crop" alt="Comunidad Silver Fitness Gym" className="relative rounded-3xl border border-white/10 z-10 w-full" />
            
            <div className="absolute -bottom-8 -right-8 bg-white text-black p-6 rounded-2xl shadow-xl z-20 max-w-xs hidden md:block">
              <p className="font-bold text-lg mb-2">"La mejor hora de mi día"</p>
              <p className="text-sm text-gray-600">Entrenar acá me cambió el humor. La playlist es un 10.</p>
            </div>
          </div>
          
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase">Más que un gimnasio, tu vía de escape.</h2>
            <p className="text-xl text-gray-300 mb-6 leading-relaxed">
              Sabemos que el día a día en la ciudad te quema la cabeza. Por eso creamos un espacio donde podés desconectar de las pantallas, ponerte los auriculares (o escuchar nuestra playlist que la rompe) y dedicarte una hora 100% a vos.
            </p>
            <p className="text-xl text-gray-300 leading-relaxed">
              Acá se entrena en serio, pero con buena onda. No importa si levantás 100kg o si es tu primer día, en Silver Fitness Gym todos tiramos para el mismo lado.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section className="py-24 bg-[#050505]">
      <div className="container mx-auto px-4">
        <div className="bg-white/5 rounded-[2rem] border border-white/10 overflow-hidden flex flex-col md:flex-row">
          <div className="flex-1 p-8 md:p-16 flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase">Estamos donde nos necesitás.</h2>
            
            <div className="flex items-start gap-4 mb-8">
              <MapPin className="text-neon shrink-0 mt-1" size={28} />
              <div>
                <p className="text-2xl font-bold text-white mb-2">Av. Córdoba 1342</p>
                <p className="text-gray-400">Microcentro, CABA.</p>
              </div>
            </div>
            
            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-3 text-gray-300">
                <div className="w-2 h-2 bg-neon rounded-full"></div>
                A 3 cuadras del Obelisco
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <div className="w-2 h-2 bg-neon rounded-full"></div>
                Cerca de Subte Línea B, C y D
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <div className="w-2 h-2 bg-neon rounded-full"></div>
                Múltiples líneas de colectivos
              </li>
            </ul>
            
            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="inline-block bg-white/10 text-white font-bold px-8 py-4 rounded-full text-center hover:bg-white/20 transition-colors w-fit">
              Vení a conocernos
            </a>
          </div>
          
          <div className="flex-1 min-h-[400px] bg-gray-800 relative">
            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" alt="Mapa" className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-black/80 backdrop-blur-md p-4 rounded-2xl border border-neon/50 flex flex-col items-center">
                <MapPin className="text-neon mb-2" size={32} />
                <p className="font-bold text-center">Silver Fitness<br/>Gym</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "¿Nunca pisé un gym, me van a ayudar?",
      a: "¡Obvio! Nuestros profes están para armarte la rutina y enseñarte cada ejercicio desde cero. No te dejamos solo."
    },
    {
      q: "¿Cuáles son los horarios?",
      a: "Abrimos de Lunes a Viernes de 7:00 a 22:00 hs, y Sábados y Feriados de 10:00 a 15:00 hs. Ideal para venir antes o después del laburo."
    },
    {
      q: "¿Tengo que pagar matrícula?",
      a: "No, en Silver Fitness Gym pagás solo tu mes. Sin letras chicas ni costos ocultos."
    },
    {
      q: "¿Puedo cancelar cuando quiera?",
      a: "Sí, no hay contratos de permanencia. Avisás antes de que termine tu mes y listo."
    },
    {
      q: "¿Hay vestuarios con duchas?",
      a: "Sí, vestuarios impecables con duchas de agua caliente, lockers y secador de pelo para que te vayas directo a la ofi."
    }
  ];

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase">Preguntas Frecuentes</h2>
          <p className="text-xl text-gray-400">Todo lo que necesitás saber antes de arrancar.</p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details key={i} className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              <summary className="flex justify-between items-center font-bold cursor-pointer list-none p-6 text-lg hover:text-neon transition-colors">
                {faq.q}
                <span className="transition group-open:rotate-180">
                  <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                </span>
              </summary>
              <div className="text-gray-400 p-6 pt-0 leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-24 bg-neon text-black text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-5xl md:text-7xl font-black mb-8 uppercase tracking-tight max-w-4xl mx-auto leading-tight">
          Tu mejor versión no va a llegar sola. Da el primer paso hoy.
        </h2>
        <a href="#contacto" className="inline-block bg-black text-white font-black text-xl px-12 py-6 rounded-full hover:bg-gray-800 hover:scale-105 transition-all shadow-2xl">
          EMPEZÁ HOY
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#050505] py-12 border-t border-white/10 text-center md:text-left">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h3 className="text-2xl font-black tracking-tighter mb-2">SILVER FITNESS <span className="text-neon">GYM</span></h3>
            <p className="text-gray-500 text-sm">Av. Córdoba 1342, Buenos Aires, Argentina.</p>
          </div>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-neon hover:text-black transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-neon hover:text-black transition-colors">
              <MessageCircle size={20} />
            </a>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-gray-600 text-sm">
          &copy; {new Date().getFullYear()} Silver Fitness Gym. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}

function StickyWhatsApp() {
  return (
    <a 
      href="https://wa.me/5491100000000" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={32} />
    </a>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-neon selection:text-black">
      <Navbar />
      <Hero />
      <SocialProof />
      <ValueProp />
      <Services />
      <Pricing />
      <LeadCapture />
      <Community />
      <Location />
      <FAQ />
      <FinalCTA />
      <Footer />
      <StickyWhatsApp />
    </div>
  );
}
