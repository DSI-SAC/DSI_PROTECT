import React from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  FileCheck,
  ArrowRight
} from "lucide-react";
import { ImageWithFallback } from "../components/ImageWithFallback";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { CTASection } from "../components/CTASection";
import { projectsData } from "../data/projectsData";

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80"
];

export const SazonDeLaLenaPage: React.FC = () => {
  const project =
    projectsData.find((p) => p.slug === "sazon-de-la-lena") || projectsData[0];

  const executionScope =
    project.executionScopePlaceholder?.trim() || project.summary;

  return (
    <div className="pt-24 lg:pt-28">
      <section className="px-6 lg:px-8 max-w-7xl mx-auto pt-6 pb-12">
        <Breadcrumbs
          items={[
            { label: "Proyectos", path: "/proyectos" },
            { label: project.name }
          ]}
          className="mb-4"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#245CFF] font-semibold">
                Ficha de Proyecto · {project.category}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#10254A] text-white flex items-center justify-center font-serif text-xl font-bold shadow-sm">
                SL
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141A23] tracking-tight">
                  {project.name}
                </h1>
                <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
                  {project.sector} · Todo el Perú
                </span>
              </div>
            </div>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {project.tagline}
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold text-white bg-[#245CFF] hover:bg-[#10254A] rounded-full transition-all shadow-sm"
              >
                <span>Cotizar proyecto similar</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-[#E0E5EC] shadow-xl h-80 sm:h-96">
            <ImageWithFallback
              src={project.primaryImage}
              alt={`Proyecto de seguridad e iluminación en ${project.name}`}
              className="w-full h-full object-cover"
              fallbackTitle={project.name}
              fallbackCategory="Sector Gastronómico"
            />
          </div>
        </div>
      </section>

      <section className="py-8 bg-white border-y border-[#E0E5EC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {project.specifications.map((spec, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#F8F9FB] border border-[#E0E5EC]"
              >
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                  {spec.label}
                </span>
                <span className="text-xs font-bold text-[#141A23] block leading-tight">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-mono uppercase text-[#245CFF] font-semibold block">
              Memoria Descriptiva
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141A23]">
              Seguridad, conectividad e iluminación para restaurantes
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Los restaurantes y locales gastronómicos en todo el Perú exigen
              continuidad operativa en salón, cocina, almacén y caja. Implementamos
              cámaras de seguridad y videovigilancia en puntos clave, cableado
              estructurado confiable para sistemas de punto de venta (POS) e
              iluminación que resalta el ambiente del local sin afectar la
              visibilidad técnica.
            </p>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">
                <FileCheck className="w-4 h-4 text-[#245CFF]" />
                <span>Alcance de Implementación</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {executionScope}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E0E5EC] shadow-sm">
              <h3 className="text-base font-bold text-[#141A23] mb-4">
                Soluciones aplicadas en el proyecto
              </h3>
              <div className="space-y-3">
                {project.servicesRenderedPlaceholder.map((srv, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-xl bg-[#F8F9FB] border border-[#E0E5EC]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#245CFF] shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-[#141A23]">
                      {srv}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#EEF1F5] border-t border-[#E0E5EC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-mono uppercase text-[#245CFF] font-semibold block mb-1">
              Entorno y Aplicación
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141A23]">
              Áreas de cobertura en el local
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Referencias visuales del tipo de entorno gastronómico donde se
              integran nuestras soluciones de seguridad, red e iluminación.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.galleryPlaceholders.map((item, idx) => (
              <article
                key={idx}
                className="rounded-2xl bg-white border border-[#E0E5EC] shadow-sm overflow-hidden flex flex-col"
              >
                <div className="h-44 w-full overflow-hidden bg-slate-100">
                  <ImageWithFallback
                    src={GALLERY_IMAGES[idx % GALLERY_IMAGES.length]}
                    alt={`${item.caption} — ${project.name}`}
                    className="w-full h-full object-cover"
                    fallbackTitle={item.caption}
                    fallbackCategory={project.name}
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-[#245CFF] block mb-1">
                      {item.aspectRatio}
                    </span>
                    <h3 className="text-sm font-bold text-[#141A23] mb-2">
                      {item.caption}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="¿Tienes un restaurante o local gastronómico en todo el Perú?"
        description="Implementamos videovigilancia en cajas y accesos, red estable para punto de venta e iluminación acorde a tu local."
      />
    </div>
  );
};