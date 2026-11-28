const steps = [
  { number: "01", title: "Rechercher", text: "Choisissez votre ville, votre budget et votre date d’entrée." },
  { number: "02", title: "Échanger", text: "Prenez contact et faites connaissance avant de vous décider." },
  { number: "03", title: "Organiser", text: "Préparez ensemble votre installation et la vie quotidienne." },
];

export function HowItWorksSection() {
  return <section aria-labelledby="how-title" className="space-y-6 rounded-panel bg-muted p-5 sm:p-8">
    <div><p className="text-sm font-semibold text-primary">En trois étapes</p>
      <h2 id="how-title" className="mt-1 text-3xl font-bold tracking-tight">Comment ça marche</h2></div>
    <ol className="grid gap-4 sm:grid-cols-3">{steps.map(step =>
      <li key={step.number} className="rounded-control border border-border bg-white p-5">
        <span className="text-sm font-bold text-primary">{step.number}</span>
        <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-stone-700">{step.text}</p>
      </li>)}</ol>
  </section>;
}
