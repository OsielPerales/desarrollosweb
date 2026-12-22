import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Boxes, GraduationCap, Network, PanelsTopLeft, Ruler, Factory } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { classroom, products } from '../lib/products';
import './portal.css';

const icons = { iaprende: GraduationCap, 'cnc-master': PanelsTopLeft, 'agent-factory': Network,
  'acp-studio': Boxes, 'sierra-01': Ruler, cyd: Factory };
const categories = ['Todas', ...new Set(products.map(item => item.category))];

function Catalog() {
  const [category, select] = useState('Todas');
  const visible = products.filter(item => category === 'Todas' || item.category === category);
  return <section id="aplicaciones" className="catalog">
    <div className="container-inner">
      <div className="catalog-head">
        <h2>Aplicaciones y servicios</h2>
        <div role="group" aria-label="Filtrar por área" className="filters">
          {categories.map(c => <button key={c} aria-pressed={c === category} onClick={() => select(c)}>{c}</button>)}
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" aria-live="polite">
        {visible.map(item => {
          const Icon = icons[item.id as keyof typeof icons];
          return <article key={item.id}>
            <div className="flex items-center justify-between">
              <span className="symbol" data-category={item.category}><Icon size={25}/></span>
              <span className="state">{item.status || 'Con cuenta'}</span>
            </div>
            <h3>{item.name}</h3>
            <p>{item.text}</p>
            {item.url && <a href={item.url}>{item.action} <ArrowUpRight size={17}/></a>}
            <Link to={item.more || '/contacto?producto=' + item.id}>{item.detail} <ArrowRight size={16}/></Link>
          </article>;
        })}
      </div>
    </div>
  </section>;
}

export function Home() {
  useSEO({
    title: 'Desarrollos Elaborados | IA, capacitación y manufactura',
    description: 'Capacitación con iAprende, automatización con agentes de IA y fabricación CNC en Monclova, Coahuila.',
  });
  return <main className="portal">
    <section className="container-inner intro">
      <div>
        <div className="eyebrow">Monclova, Coahuila</div>
        <h1>Inteligencia artificial <em>en el taller.</em></h1>
        <p>Capacita a tu equipo, automatiza tareas y lleva tus diseños a producción con herramientas que desarrollamos en nuestro propio taller.</p>
        <div className="flex flex-wrap gap-3">
          <a className="btn-primary gap-2" href="#aplicaciones">Ver aplicaciones <ArrowRight size={18}/></a>
          <a className="btn-secondary gap-2" href={classroom}>Entrar a iAprende <ArrowUpRight size={18}/></a>
        </div>
      </div>
      <img src="/taller.webp" alt="Ilustración de un diseño digital que pasa a una mesa de corte CNC" fetchPriority="high"/>
    </section>
    <Catalog/>
    <section className="container-inner py-16">
      <h2>¿Qué tarea te quita más tiempo?</h2>
      <p className="my-5">Revisemos un proceso de tu empresa y elijamos juntos qué automatizar primero.</p>
      <Link className="btn-primary gap-2" to="/contacto">Solicitar diagnóstico <ArrowRight size={17}/></Link>
    </section>
  </main>;
}
