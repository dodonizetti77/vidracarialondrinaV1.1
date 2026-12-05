// Bairros atendidos — seção VISÍVEL (antes era texto escondido, que o Google trata como spam).
const BAIRROS = [
    "Gleba Palhano",
    "Lago Parque",
    "Centro",
    "Jardim Higienópolis",
    "Jardim Piza",
    "Alphaville",
    "Catuaí",
    "Jardim Shangri-lá",
    "Bandeirantes",
    "Heimtal",
    "Jardim Petrópolis",
    "Jardim Igapó",
    "Jardim Aureny",
    "Jardim Santa Rosa",
    "Jardim das Flores",
    "Jardim Botanico",
    "Jardim Toronto",
    "Parque das Américas",
    "Cinco Conjuntos",
    "Vila Ricardo",
    "Jardim San Germano",
    "Jardim San Fernando",
    "Jardim Santa Tereza",
    "Jardim Interlagos",
    "Jardim Aclimação",
    "Jardim Columbia",
    "Jardim Guanabara",
    "Jardim Gabriela",
    "Jardim Novo Horizonte",
    "Jardim Cláudia"
];

export default function NeighborhoodSEO() {
  return (
    <section className="bg-gray-50 border-t border-gray-200 py-10 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-xl font-semibold text-gray-800 mb-3">
          Atendemos todos os bairros de Londrina
        </h2>
        <p className="text-gray-600 mb-4">
          Box para banheiro, espelhos, portas, guarda-corpo, fachadas e vidro temperado,
          com orçamento grátis e parcelamento em até 18x.
        </p>
        <p className="text-sm text-gray-500 leading-relaxed">{BAIRROS.join(' · ')}</p>
      </div>
    </section>
  );
}
