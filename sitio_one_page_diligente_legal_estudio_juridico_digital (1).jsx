import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Check, ShieldCheck, Clock, Laptop, FileText, Scale, Users, ArrowRight, MessageSquare, MapPin } from "lucide-react";

export default function Site() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#f9f9f9] text-[#252440]">
      {/* SEO META TAGS */}
      <head>
        <title>Diligente Legal - Estudio Jurídico Digital</title>
        <meta
          name="description"
          content="Asesoría legal en línea en derecho civil, laboral, familiar y recuperación de cartera. Confianza, rapidez y soluciones jurídicas digitales."
        />
        <meta
          name="keywords"
          content="abogado en línea, asesoría legal, estudio jurídico digital, derecho civil, derecho laboral, derecho familiar, cobro de deudas Ecuador"
        />
        <meta name="author" content="Diligente Legal" />
      </head>

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 backdrop-blur bg-[#252440] text-white border-b border-[#545454]">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-white text-[#252440] grid place-items-center font-semibold">DL</div>
            <div className="leading-tight">
              <p className="font-bold">Diligente Legal</p>
              <p className="text-xs text-gray-300">Estudio jurídico digital</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#servicios" className="hover:text-gray-300">Servicios</a>
            <a href="#como-funciona" className="hover:text-gray-300">Cómo funciona</a>
            <a href="#por-que" className="hover:text-gray-300">Por qué elegirnos</a>
            <a href="#contacto" className="hover:text-gray-300">Contacto</a>
          </nav>
          <a href="#contacto" className="ml-4">
            <Button className="bg-[#545454] hover:bg-[#252440] text-white rounded-2xl">Agenda una consulta</Button>
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(1000px_500px_at_10%_-10%,#e5e7eb,transparent)]" />
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 items-center gap-10">
          <div>
            <Badge className="rounded-full bg-[#252440] text-white">Atención 100% en línea</Badge>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight">Asesoría legal rápida, clara y accesible</h1>
            <p className="mt-4 text-[#545454] text-lg">Somos un equipo joven que combina <span className="font-medium">excelencia jurídica</span> con herramientas digitales para brindarte soluciones confiables, estés donde estés.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contacto"><Button size="lg" className="bg-[#252440] hover:bg-[#545454] text-white rounded-2xl">Agendar consulta</Button></a>
              <a href="#servicios" className="inline-flex items-center gap-2 text-[#545454] hover:underline">Ver servicios <ArrowRight size={18} /></a>
            </div>
            <div className="mt-6 flex items-center gap-6 text-sm text-[#545454]">
              <div className="flex items-center gap-2"><ShieldCheck size={18} />Confidencialidad</div>
              <div className="flex items-center gap-2"><Clock size={18} />Respuesta ágil</div>
              <div className="flex items-center gap-2"><Laptop size={18} />Proceso digital</div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center">Nuestros Servicios</h2>
        <p className="mt-2 text-center text-[#545454]">Cobertura en derecho civil, laboral, familiar y recuperación de cartera.</p>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="border-[#545454]">
            <CardHeader><CardTitle className="flex items-center gap-2"><FileText />Derecho Civil</CardTitle></CardHeader>
            <CardContent>Contratos, arrendamientos, cobros y protección de tus derechos.</CardContent>
          </Card>
          <Card className="border-[#545454]">
            <CardHeader><CardTitle className="flex items-center gap-2"><Users />Derecho Laboral</CardTitle></CardHeader>
            <CardContent>Despidos, liquidaciones, contratos y defensa laboral.</CardContent>
          </Card>
          <Card className="border-[#545454]">
            <CardHeader><CardTitle className="flex items-center gap-2"><Scale />Derecho Familiar</CardTitle></CardHeader>
            <CardContent>Divorcios, patria potestad, pensiones alimenticias y visitas.</CardContent>
          </Card>
          <Card className="border-[#545454]">
            <CardHeader><CardTitle className="flex items-center gap-2"><FileText />Recuperación de Cartera</CardTitle></CardHeader>
            <CardContent>Gestión y cobro de deudas con procesos ágiles y efectivos.</CardContent>
          </Card>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section id="como-funciona" className="bg-[#252440] text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center">Cómo Funciona</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            <Card className="bg-[#545454] text-white">
              <CardHeader><CardTitle>1. Agenda</CardTitle></CardHeader>
              <CardContent>Reserva tu cita en línea en minutos.</CardContent>
            </Card>
            <Card className="bg-[#545454] text-white">
              <CardHeader><CardTitle>2. Consulta</CardTitle></CardHeader>
              <CardContent>Habla con un abogado por videollamada o chat.</CardContent>
            </Card>
            <Card className="bg-[#545454] text-white">
              <CardHeader><CardTitle>3. Solución</CardTitle></CardHeader>
              <CardContent>Recibe documentos y estrategias claras.</CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* POR QUÉ ELEGIRNOS */}
      <section id="por-que" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center">Por qué elegirnos</h2>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex gap-3"><Check className="text-[#252440]" /> Atención ágil y digital</div>
          <div className="flex gap-3"><Check className="text-[#252440]" /> Abogados jóvenes y actualizados</div>
          <div className="flex gap-3"><Check className="text-[#252440]" /> Procesos claros y transparentes</div>
          <div className="flex gap-3"><Check className="text-[#252440]" /> Honorarios justos</div>
          <div className="flex gap-3"><Check className="text-[#252440]" /> Experiencia en casos reales</div>
          <div className="flex gap-3"><Check className="text-[#252440]" /> Cercanía con el cliente</div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="bg-[#f4f4f4] py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center">Contáctanos</h2>
          <p className="mt-2 text-center text-[#545454]">Envíanos un mensaje y te responderemos pronto.</p>
          <form onSubmit={onSubmit} className="mt-10 max-w-2xl mx-auto space-y-4">
            <Input placeholder="Nombre" required className="border-[#545454]" />
            <Input type="email" placeholder="Correo" required className="border-[#545454]" />
            <Textarea placeholder="Mensaje" required className="border-[#545454]" />
            <Button type="submit" disabled={sending} className="w-full bg-[#252440] hover:bg-[#545454] text-white rounded-2xl">
              {sending ? "Enviando..." : sent ? "¡Enviado!" : "Enviar"}
            </Button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#545454] bg-[#252440] text-white">
        <div className="max-w-6xl mx-auto px-4 py-8 text-sm flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-xl bg-white text-[#252440] grid place-items-center text-xs font-semibold">DL</div>
            <span>Diligente Legal · Estudio jurídico digital</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="#servicios" className="hover:underline">Servicios</a>
            <Separator orientation="vertical" className="h-5 bg-[#545454]" />
            <a href="#contacto" className="hover:underline">Contacto</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
