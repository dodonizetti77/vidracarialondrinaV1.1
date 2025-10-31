export default function NeighborhoodSEO() {
  const neighborhoods = [
    {
      name: "Gleba Palhano",
      keywords: "vidraçaria gleba palhano londrina, box para banheiro gleba palhano, espelhos gleba palhano, vidro temperado gleba palhano, fachada de vidro gleba palhano, porta de vidro gleba palhano, guarda corpo vidro gleba palhano"
    },
    {
      name: "Lago Parque",
      keywords: "vidraçaria lago parque londrina, box para banheiro lago parque, espelhos lago parque, vidro temperado lago parque, fachada de vidro lago parque, porta de vidro lago parque, guarda corpo vidro lago parque"
    },
    {
      name: "Centro",
      keywords: "vidraçaria centro londrina, box para banheiro centro londrina, espelhos centro londrina, vidro temperado centro londrina, fachada de vidro centro londrina, porta de vidro centro londrina, guarda corpo vidro centro londrina"
    },
    {
      name: "Jardim Higienópolis",
      keywords: "vidraçaria higienópolis londrina, box para banheiro higienópolis, espelhos higienópolis, vidro temperado higienópolis, fachada de vidro higienópolis, porta de vidro higienópolis, guarda corpo vidro higienópolis"
    },
    {
      name: "Jardim Piza",
      keywords: "vidraçaria jardim piza londrina, box para banheiro jardim piza, espelhos jardim piza, vidro temperado jardim piza, fachada de vidro jardim piza, porta de vidro jardim piza, guarda corpo vidro jardim piza"
    },
    {
      name: "Alphaville",
      keywords: "vidraçaria alphaville londrina, box para banheiro alphaville, espelhos alphaville, vidro temperado alphaville, fachada de vidro alphaville, porta de vidro alphaville, guarda corpo vidro alphaville"
    },
    {
      name: "Catuaí",
      keywords: "vidraçaria catuaí londrina, box para banheiro catuaí, espelhos catuaí, vidro temperado catuaí, fachada de vidro catuaí, porta de vidro catuaí, guarda corpo vidro catuaí"
    },
    {
      name: "Jardim Shangri-lá",
      keywords: "vidraçaria shangri-lá londrina, box para banheiro shangri-lá, espelhos shangri-lá, vidro temperado shangri-lá, fachada de vidro shangri-lá, porta de vidro shangri-lá, guarda corpo vidro shangri-lá"
    },
    {
      name: "Bandeirantes",
      keywords: "vidraçaria bandeirantes londrina, box para banheiro bandeirantes, espelhos bandeirantes, vidro temperado bandeirantes, fachada de vidro bandeirantes, porta de vidro bandeirantes, guarda corpo vidro bandeirantes"
    },
    {
      name: "Heimtal",
      keywords: "vidraçaria heimtal londrina, box para banheiro heimtal, espelhos heimtal, vidro temperado heimtal, fachada de vidro heimtal, porta de vidro heimtal, guarda corpo vidro heimtal"
    },
    {
      name: "Jardim Petrópolis",
      keywords: "vidraçaria petrópolis londrina, box para banheiro petrópolis, espelhos petrópolis, vidro temperado petrópolis, fachada de vidro petrópolis, porta de vidro petrópolis, guarda corpo vidro petrópolis"
    },
    {
      name: "Jardim Igapó",
      keywords: "vidraçaria igapó londrina, box para banheiro igapó, espelhos igapó, vidro temperado igapó, fachada de vidro igapó, porta de vidro igapó, guarda corpo vidro igapó"
    },
    {
      name: "Jardim Aureny",
      keywords: "vidraçaria aureny londrina, box para banheiro aureny, espelhos aureny, vidro temperado aureny, fachada de vidro aureny, porta de vidro aureny, guarda corpo vidro aureny"
    },
    {
      name: "Jardim Santa Rosa",
      keywords: "vidraçaria santa rosa londrina, box para banheiro santa rosa, espelhos santa rosa, vidro temperado santa rosa, fachada de vidro santa rosa, porta de vidro santa rosa, guarda corpo vidro santa rosa"
    },
    {
      name: "Jardim das Flores",
      keywords: "vidraçaria jardim das flores londrina, box para banheiro jardim das flores, espelhos jardim das flores, vidro temperado jardim das flores, fachada de vidro jardim das flores, porta de vidro jardim das flores"
    },
    {
      name: "Jardim Botanico",
      keywords: "vidraçaria jardim botanico londrina, box para banheiro jardim botanico, espelhos jardim botanico, vidro temperado jardim botanico, fachada de vidro jardim botanico, porta de vidro jardim botanico"
    },
    {
      name: "Jardim Toronto",
      keywords: "vidraçaria toronto londrina, box para banheiro toronto, espelhos toronto, vidro temperado toronto, fachada de vidro toronto, porta de vidro toronto, guarda corpo vidro toronto"
    },
    {
      name: "Parque das Américas",
      keywords: "vidraçaria parque das américas londrina, box para banheiro parque das américas, espelhos parque das américas, vidro temperado parque das américas, fachada de vidro parque das américas"
    },
    {
      name: "Cinco Conjuntos",
      keywords: "vidraçaria cinco conjuntos londrina, box para banheiro cinco conjuntos, espelhos cinco conjuntos, vidro temperado cinco conjuntos, fachada de vidro cinco conjuntos, porta de vidro cinco conjuntos"
    },
    {
      name: "Vila Ricardo",
      keywords: "vidraçaria vila ricardo londrina, box para banheiro vila ricardo, espelhos vila ricardo, vidro temperado vila ricardo, fachada de vidro vila ricardo, porta de vidro vila ricardo"
    },
    {
      name: "Jardim San Germano",
      keywords: "vidraçaria san germano londrina, box para banheiro san germano, espelhos san germano, vidro temperado san germano, fachada de vidro san germano, porta de vidro san germano"
    },
    {
      name: "Jardim San Fernando",
      keywords: "vidraçaria san fernando londrina, box para banheiro san fernando, espelhos san fernando, vidro temperado san fernando, fachada de vidro san fernando, porta de vidro san fernando"
    },
    {
      name: "Jardim Santa Tereza",
      keywords: "vidraçaria santa tereza londrina, box para banheiro santa tereza, espelhos santa tereza, vidro temperado santa tereza, fachada de vidro santa tereza, porta de vidro santa tereza"
    },
    {
      name: "Jardim Interlagos",
      keywords: "vidraçaria interlagos londrina, box para banheiro interlagos, espelhos interlagos, vidro temperado interlagos, fachada de vidro interlagos, porta de vidro interlagos"
    },
    {
      name: "Jardim Aclimação",
      keywords: "vidraçaria aclimação londrina, box para banheiro aclimação, espelhos aclimação, vidro temperado aclimação, fachada de vidro aclimação, porta de vidro aclimação"
    },
    {
      name: "Jardim Columbia",
      keywords: "vidraçaria columbia londrina, box para banheiro columbia, espelhos columbia, vidro temperado columbia, fachada de vidro columbia, porta de vidro columbia"
    },
    {
      name: "Jardim Guanabara",
      keywords: "vidraçaria guanabara londrina, box para banheiro guanabara, espelhos guanabara, vidro temperado guanabara, fachada de vidro guanabara, porta de vidro guanabara"
    },
    {
      name: "Jardim Gabriela",
      keywords: "vidraçaria gabriela londrina, box para banheiro gabriela, espelhos gabriela, vidro temperado gabriela, fachada de vidro gabriela, porta de vidro gabriela"
    },
    {
      name: "Jardim Novo Horizonte",
      keywords: "vidraçaria novo horizonte londrina, box para banheiro novo horizonte, espelhos novo horizonte, vidro temperado novo horizonte, fachada de vidro novo horizonte"
    },
    {
      name: "Jardim Cláudia",
      keywords: "vidraçaria jardim cláudia londrina, box para banheiro jardim cláudia, espelhos jardim cláudia, vidro temperado jardim cláudia, fachada de vidro jardim cláudia"
    }
  ];

  const services = [
    "box para banheiro",
    "espelhos sob medida",
    "portas de vidro",
    "guarda-corpo de vidro",
    "fachadas de vidro",
    "coberturas de vidro",
    "vidro temperado",
    "vidro laminado",
    "janelas de vidro",
    "divisórias de vidro",
    "tampo de vidro",
    "prateleiras de vidro"
  ];

  return (
    <div className="hidden" aria-hidden="true">
      <div itemScope itemType="https://schema.org/LocalBusiness">
        <meta itemProp="name" content="Vitral Vidros - Vidraçaria Londrina" />
        <meta itemProp="description" content="Vidraçaria especializada em box para banheiro, espelhos, portas de vidro, guarda-corpo, fachadas e coberturas de vidro em Londrina. Parcelamento em até 18x sem juros. 20 anos de experiência." />
        <meta itemProp="telephone" content="+5543999227490" />
        <meta itemProp="priceRange" content="$$" />

        <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
          <meta itemProp="addressLocality" content="Londrina" />
          <meta itemProp="addressRegion" content="PR" />
          <meta itemProp="addressCountry" content="BR" />
        </div>

        <div itemProp="geo" itemScope itemType="https://schema.org/GeoCoordinates">
          <meta itemProp="latitude" content="-23.3045" />
          <meta itemProp="longitude" content="-51.1696" />
        </div>
      </div>

      <section>
        <h2>Vidraçaria em Londrina - Atendemos todos os bairros</h2>
        {neighborhoods.map((neighborhood, index) => (
          <div key={index}>
            <h3>Vidraçaria {neighborhood.name} - Londrina</h3>
            <p>
              Vidraçaria especializada em {neighborhood.name}, Londrina. Oferecemos serviços de
              box para banheiro, espelhos sob medida, portas de vidro, guarda-corpo de vidro,
              fachadas de vidro e coberturas de vidro. Atendimento rápido e qualificado no bairro
              {neighborhood.name}. Orçamento grátis. Parcelamento em até 18x sem juros.
              Vidraçaria de confiança em {neighborhood.name}, Londrina há mais de 20 anos.
            </p>
            <p>
              {neighborhood.keywords}
            </p>
            <ul>
              {services.map((service, idx) => (
                <li key={idx}>
                  {service} {neighborhood.name} Londrina - Vidraçaria profissional especializada
                  em instalação de {service} no bairro {neighborhood.name}. Equipe experiente,
                  materiais de qualidade premium, garantia total.
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h2>Serviços de Vidraçaria em Londrina</h2>
        <p>
          Vidraçaria Londrina, vidros temperados Londrina, box para banheiro Londrina,
          espelhos Londrina, portas de vidro Londrina, guarda-corpo de vidro Londrina,
          fachada de vidro Londrina, cobertura de vidro Londrina, janelas de vidro Londrina,
          divisórias de vidro Londrina, tampo de vidro Londrina, prateleiras de vidro Londrina,
          vidraçaria 24 horas Londrina, vidraçaria zona norte Londrina, vidraçaria zona sul Londrina,
          vidraçaria zona leste Londrina, vidraçaria zona oeste Londrina, vidraçaria com parcelamento Londrina,
          vidraçaria barata Londrina, vidraçaria de qualidade Londrina, melhor vidraçaria Londrina,
          vidraçaria perto de mim Londrina, vidraceiro Londrina, blindex Londrina, box blindex Londrina,
          vidro temperado preço Londrina, instalação de vidros Londrina, manutenção de vidros Londrina,
          troca de vidros Londrina, conserto de vidros Londrina, vidros comerciais Londrina,
          vidros residenciais Londrina, vidraçaria delivery Londrina, orçamento vidraçaria Londrina.
        </p>
      </section>

      <section>
        <h2>Vidraçaria Gleba Palhano Londrina</h2>
        <p>
          Atendimento especializado em vidraçaria na Gleba Palhano, um dos bairros mais nobres de Londrina.
          Oferecemos box para banheiro, espelhos decorativos, portas de vidro, guarda-corpo e fachadas de vidro
          para residências e empresas na Gleba Palhano. Vidraçaria de confiança com 20 anos de tradição.
          Instalação profissional de vidros temperados na Gleba Palhano. Parcelamento facilitado.
        </p>
      </section>

      <section>
        <h2>Vidraçaria Lago Parque Londrina</h2>
        <p>
          Vidraçaria especializada no Lago Parque. Atendemos toda a região com serviços de box para banheiro,
          espelhos sob medida, portas e janelas de vidro, guarda-corpo e fachadas comerciais.
          Vidraçaria Lago Parque com equipe qualificada e materiais de primeira linha.
          Orçamento sem compromisso para o bairro Lago Parque e adjacências.
        </p>
      </section>

      <section>
        <h2>Vidraçaria Centro Londrina</h2>
        <p>
          Vidraçaria no Centro de Londrina. Atendimento ágil para comércios e residências no centro da cidade.
          Especialistas em fachadas comerciais, portas automáticas, divisórias de vidro e box para banheiro.
          Vidraçaria Centro Londrina com os melhores preços e condições de pagamento.
          Entrega e instalação rápida no Centro de Londrina.
        </p>
      </section>
    </div>
  );
}
