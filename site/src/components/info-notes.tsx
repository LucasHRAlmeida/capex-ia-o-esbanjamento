import { useId, useRef, useState } from "react";
import { useI18n, type Lang } from "../i18n";

/**
 * Notas "i" — complemento datado de 27/12/2026, proposto por Rafa
 * (voz autorizada de Lucas), para confronto por revisores.
 * A tese autoral de 24/09/2026 não é reformulada: erro não se apaga,
 * erro é rastreável e recebe complemento ao lado do original.
 * Linguagem simples primeiro, precisão depois, sem infantilizar.
 */
type Note = Record<Lang, { title: string; body: string }>;

const DATE: Record<Lang, string> = {
  pt: "Complemento de 27/12/2026 · proposta de Rafa, para revisão",
  en: "Complement dated 2026-12-27 · proposed by Rafa, for review",
  es: "Complemento del 27/12/2026 · propuesta de Rafa, para revisión",
};
const CLOSE: Record<Lang, string> = { pt: "Fechar explicação", en: "Close explanation", es: "Cerrar explicación" };
const OPEN: Record<Lang, string> = { pt: "Explicação:", en: "Explanation:", es: "Explicación:" };

export const INFO_NOTES: Record<string, Note> = {
  capex: {
    pt: { title: "O que é CAPEX?", body: "É o dinheiro gasto para construir a estrutura que dura: prédios de data center, servidores, chips, rede e energia. Não é a conta mensal de operação. Nesta página, o capex acumulado de 2023 a 2030 é de 3.805 bilhões de dólares na série publicada. Limite: a série é autoral e não tem fonte linha a linha; ela mostra a ordem de grandeza do descompasso, não uma medição oficial de mercado." },
    en: { title: "What is CAPEX?", body: "Money spent building lasting structure: data-center buildings, servers, chips, network and power. Not the monthly operating bill. Here, cumulative capex from 2023 to 2030 is 3,805 billion dollars in the published series. Limit: the series is authorial, with no line-by-line source; it shows the order of magnitude of the mismatch, not an official market measurement." },
    es: { title: "¿Qué es el CAPEX?", body: "El dinero gastado en construir la estructura que dura: edificios de centros de datos, servidores, chips, red y energía. No es la factura mensual de operación. Aquí, el capex acumulado de 2023 a 2030 es de 3.805 mil millones de dólares en la serie publicada. Límite: la serie es autoral y no tiene fuente línea por línea; muestra el orden de magnitud del desajuste, no una medición oficial de mercado." },
  },
  titularidade: {
    pt: { title: "Titularidade", body: "Titular é o dono do direito. A tese ética do autor é que o povo não transferiu a quem tem os computadores o título sobre a língua, o arquivo e o conhecimento comum. Precisão: isto é uma tese normativa, de dever-ser, não uma sentença judicial nem um crime demonstrado. O que mudaria a conclusão: uma construção jurídica que mostre, ou negue, essa ponte entre corpus comum e direito sobre os modelos." },
    en: { title: "Ownership / title", body: "The title-holder is who holds the right. The author's ethical thesis is that the people did not transfer to computer owners the title over language, archive and common knowledge. Precision: this is a normative thesis, about what ought to be, not a court ruling or a proven crime. What would change the conclusion: legal reasoning that builds, or refutes, that bridge between common corpus and rights over models." },
    es: { title: "Titularidad", body: "Titular es el dueño del derecho. La tesis ética del autor es que el pueblo no transfirió a quien tiene las computadoras el título sobre la lengua, el archivo y el conocimiento común. Precisión: es una tesis normativa, de deber ser, no una sentencia judicial ni un delito demostrado. Qué cambiaría la conclusión: una construcción jurídica que muestre, o niegue, ese puente entre corpus común y derecho sobre los modelos." },
  },
  corpus: {
    pt: { title: "Corpus", body: "Corpus é o conjunto de textos, imagens, sons e registros com que um modelo aprende. Sem corpus não há pesos, e sem pesos não há modelo. A pergunta da página é simples: se o aprendizado veio do acervo comum, por que o título ficaria só com quem comprou a máquina?" },
    en: { title: "Corpus", body: "A corpus is the body of texts, images, sounds and records a model learns from. Without a corpus there are no weights, and without weights no model. The page's question is simple: if learning came from the common archive, why would title rest only with whoever bought the machine?" },
    es: { title: "Corpus", body: "Corpus es el conjunto de textos, imágenes, sonidos y registros con que aprende un modelo. Sin corpus no hay pesos, y sin pesos no hay modelo. La pregunta de la página es simple: si el aprendizaje vino del acervo común, ¿por qué el título quedaría solo con quien compró la máquina?" },
  },
  cenarios: {
    pt: { title: "Cenários: base, otimista, pessimista", body: "Cenário é uma história com números: o que acontece se a receita crescer deste ou daquele jeito. Base é o caminho do meio; otimista, o favorável; pessimista, o desfavorável. Em 2030, a receita seria 260 no base, 1.200 no otimista e 75 no pessimista, contra capex de 700 naquele ano. Cenário não é previsão nem probabilidade: mostra sensibilidade, não chance de acontecer." },
    en: { title: "Scenarios: base, optimistic, pessimistic", body: "A scenario is a story with numbers: what happens if revenue grows this way or that. Base is the middle path; optimistic, the favorable one; pessimistic, the unfavorable one. In 2030 revenue would be 260 in base, 1,200 optimistic and 75 pessimistic, against capex of 700 that year. A scenario is neither forecast nor probability: it shows sensitivity, not likelihood." },
    es: { title: "Escenarios: base, optimista, pesimista", body: "Un escenario es una historia con números: qué pasa si el ingreso crece de una u otra manera. Base es el camino del medio; optimista, el favorable; pesimista, el desfavorable. En 2030 el ingreso sería 260 en el base, 1.200 en el optimista y 75 en el pesimista, contra un capex de 700 ese año. Un escenario no es pronóstico ni probabilidad: muestra sensibilidad, no probabilidad de ocurrir." },
  },
  cobertura: {
    pt: { title: "Cobertura bruta: os 19,8%", body: "De cada 100 dólares de capex acumulado, a receita acumulada do cenário base cobre 19,8. É 755 dividido por 3.805. Não é lucro, não é caixa e não é ROI: é só a razão entre receita bruta e gasto acumulado. Mesmo no otimista, 2.510 cobrem 66% do capex; no pessimista, 325. Para empatar o acumulado, a receita base teria de ser cerca de 5 vezes maior." },
    en: { title: "Gross coverage: the 19.8%", body: "For every 100 dollars of cumulative capex, base-scenario cumulative revenue covers 19.8. That is 755 divided by 3,805. It is not profit, not cash and not ROI: only the ratio of gross revenue to cumulative spending. Even optimistic revenue, 2,510, covers 66% of capex; pessimistic is 325. To break even cumulatively, base revenue would need to be about 5 times larger." },
    es: { title: "Cobertura bruta: el 19,8%", body: "De cada 100 dólares de capex acumulado, el ingreso acumulado del escenario base cubre 19,8. Es 755 dividido por 3.805. No es ganancia, no es caja y no es ROI: solo la razón entre ingreso bruto y gasto acumulado. Incluso en el optimista, 2.510 cubren el 66% del capex; en el pesimista, 325. Para empatar lo acumulado, el ingreso base tendría que ser unas 5 veces mayor." },
  },
  perimetro: {
    pt: { title: "Perímetro e a régua", body: "Perímetro é o que entra e o que fica fora da conta. Aqui o capex é amplo, de infraestrutura, e a receita contada é estreita, a de IA; parte da estrutura também rende em nuvem, busca e publicidade, fora desta conta. Esta conta não usa a régua de quem é dono do jogo, porque essa régua não é pública. Ela reconstrói, com os dados disponíveis e os limites declarados, a ordem de grandeza do descompasso entre a capacidade instalada e a receita que a sustenta. Não é ilustração: é leitura sustentada, condicional ao perímetro declarado. Quem quiser refutá-la, que abra a régua: capex e receita no mesmo perímetro, por linha, com fonte. Até lá, o ônus da opacidade é de quem detém os números, não de quem os reconstrói." },
    en: { title: "Perimeter and the ruler", body: "Perimeter is what enters the account and what stays out. Here capex is broad infrastructure, while counted revenue is narrow AI revenue; part of the structure also earns in cloud, search and advertising, outside this account. This account does not use the ruler of whoever owns the game, because that ruler is not public. It reconstructs, from available data and declared limits, the order of magnitude of the gap between installed capacity and the revenue sustaining it. It is not an illustration: it is a supported reading, conditional on the declared perimeter. Whoever wants to refute it should open the ruler: capex and revenue in the same perimeter, line by line, with sources. Until then, the burden of opacity lies with whoever holds the numbers, not with whoever reconstructs them." },
    es: { title: "Perímetro y la regla", body: "Perímetro es lo que entra y lo que queda fuera de la cuenta. Aquí el capex es amplio, de infraestructura, y el ingreso contado es estrecho, el de IA; parte de la estructura también rinde en nube, búsqueda y publicidad, fuera de esta cuenta. Esta cuenta no usa la regla de quien es dueño del juego, porque esa regla no es pública. Reconstruye, con los datos disponibles y los límites declarados, el orden de magnitud del desajuste entre la capacidad instalada y el ingreso que la sostiene. No es ilustración: es lectura sustentada, condicional al perímetro declarado. Quien quiera refutarla, que abra la regla: capex e ingreso en el mismo perímetro, línea por línea, con fuente. Hasta entonces, la carga de la opacidad es de quien detiene los números, no de quien los reconstruye." },
  },
  hyperscaler: {
    pt: { title: "Hyperscaler", body: "É a empresa gigante de computação em nuvem, dona de data centers em escala planetária. Nesta página, importa porque é ela quem concentra o capex, a dívida e a decisão sobre a infraestrutura onde os modelos rodam." },
    en: { title: "Hyperscaler", body: "A giant cloud-computing company, owner of planetary-scale data centers. On this page it matters because it concentrates the capex, the debt and the decisions over the infrastructure where models run." },
    es: { title: "Hyperscaler", body: "Es la empresa gigante de computación en la nube, dueña de centros de datos a escala planetaria. En esta página importa porque concentra el capex, la deuda y la decisión sobre la infraestructura donde corren los modelos." },
  },
  roi: {
    pt: { title: "ROI, e por que não é ROI", body: "ROI é retorno sobre investimento: quanto voltou, em lucro, para cada real investido. A tese autoral fala em ROI porque é a palavra que o mercado entende, mas a própria página confronta a tese e corrige: os 19,8% são cobertura bruta de receita sobre capex, sem custos, sem margem e sem caixa. Chamar isso de ROI seria aceitar a régua do adversário. O complemento mantém a palavra visível e o erro rastreável, sem apagar nenhum dos dois." },
    en: { title: "ROI, and why it is not ROI", body: "ROI is return on investment: how much came back, in profit, per dollar invested. The authorial thesis says ROI because that is the word the market understands, but the page itself confronts the thesis and corrects it: 19.8% is gross revenue coverage over capex, with no costs, margin or cash. Calling it ROI would accept the adversary's ruler. This complement keeps the word visible and the error traceable, erasing neither." },
    es: { title: "ROI, y por qué no es ROI", body: "ROI es retorno sobre la inversión: cuánto volvió, en ganancia, por cada dólar invertido. La tesis autoral habla de ROI porque es la palabra que el mercado entiende, pero la propia página confronta la tesis y corrige: el 19,8% es cobertura bruta de ingreso sobre capex, sin costos, sin margen y sin caja. Llamarlo ROI sería aceptar la regla del adversario. Este complemento mantiene la palabra visible y el error rastreable, sin borrar ninguno de los dos." },
  },
  probabilidades: {
    pt: { title: "As probabilidades 50 / 15 / 35", body: "No manifesto, os cenários de correção, contágio e sucesso recebem cerca de 50%, 15% e 35%. São juízos do autor em 24/09/2026, não saídas de um modelo estatístico. Leia como peso de convicção datado, não como chance medida. O que mudaria isto: um modelo explícito, com premissas e dados, que produza probabilidades conferíveis." },
    en: { title: "The 50 / 15 / 35 probabilities", body: "In the manifesto, correction, contagion and success scenarios receive about 50%, 15% and 35%. These are the author's judgments on 2026-09-24, not outputs of a statistical model. Read them as dated weights of conviction, not measured chances. What would change this: an explicit model, with premises and data, producing checkable probabilities." },
    es: { title: "Las probabilidades 50 / 15 / 35", body: "En el manifiesto, los escenarios de corrección, contagio y éxito reciben cerca de 50%, 15% y 35%. Son juicios del autor del 24/09/2026, no salidas de un modelo estadístico. Léanse como peso de convicción fechado, no como probabilidad medida. Qué cambiaría esto: un modelo explícito, con premisas y datos, que produzca probabilidades comprobables." },
  },
  benchmark: {
    pt: { title: "Benchmark", body: "Benchmark é um número de referência publicado por terceiros, usado para comparar ordens de grandeza. Goldman Sachs e McKinsey entram aqui assim: ajudam a saber se a escala é plausível, mas não validam a série desta página, porque medem perímetros diferentes." },
    en: { title: "Benchmark", body: "A benchmark is a reference number published by third parties, used to compare orders of magnitude. Goldman Sachs and McKinsey enter here that way: they help judge whether the scale is plausible, but do not validate this page's series, because they measure different perimeters." },
    es: { title: "Benchmark", body: "Benchmark es un número de referencia publicado por terceros, usado para comparar órdenes de magnitud. Goldman Sachs y McKinsey entran aquí así: ayudan a saber si la escala es plausible, pero no validan la serie de esta página, porque miden perímetros distintos." },
  },
  fontes: {
    pt: { title: "Como ler as fontes", body: "Cada cartão diz o nome, o tipo e o que a fonte não sustenta: série interna, benchmark projetado, fonte primária como o formulário 10-K da Meta, estimativa identificada de dívida do Goldman Sachs e contraponto de demanda da Bloomberg Intelligence. Limite declarado: os cartões ainda não mostram data de publicação, data de acesso nem domínio antes do clique. Fonte boa é a que o leitor consegue reabrir e conferir." },
    en: { title: "How to read the sources", body: "Each card gives the name, the type and what the source does not support: internal series, projected benchmark, primary source such as Meta's Form 10-K, identified Goldman Sachs debt estimate and Bloomberg Intelligence demand counterpoint. Declared limit: cards do not yet show publication date, access date or domain before the click. A good source is one the reader can reopen and check." },
    es: { title: "Cómo leer las fuentes", body: "Cada tarjeta dice el nombre, el tipo y lo que la fuente no sostiene: serie interna, benchmark proyectado, fuente primaria como el formulario 10-K de Meta, estimación identificada de deuda de Goldman Sachs y contrapunto de demanda de Bloomberg Intelligence. Límite declarado: las tarjetas aún no muestran fecha de publicación, fecha de acceso ni dominio antes del clic. Una buena fuente es la que el lector puede reabrir y comprobar." },
  },
  "spv-divida": {
    pt: { title: "SPV e dívida", body: "SPV é uma empresa criada só para um projeto, que pode tomar dívida fora do balanço principal da mãe. Importa aqui porque parte da expansão pode estar financiada por dívida que não aparece onde o leitor comum procura. A estimativa citada do Goldman Sachs fala em emissão de dívida em torno de 27% do capex dos hyperscalers em 2025, com projeção de 33% em 2026: é recorte identificado, não prova de que um terço de todo o capex global seja dívida." },
    en: { title: "SPV and debt", body: "An SPV is a company created for a single project, able to borrow outside the parent's main balance sheet. It matters here because part of the expansion may be debt-financed where the common reader would not look. The cited Goldman Sachs estimate puts debt issuance around 27% of hyperscaler capex in 2025, projected 33% in 2026: an identified slice, not proof that a third of all global capex is debt." },
    es: { title: "SPV y deuda", body: "SPV es una empresa creada solo para un proyecto, que puede tomar deuda fuera del balance principal de la matriz. Importa aquí porque parte de la expansión puede estar financiada con deuda que no aparece donde el lector común busca. La estimación citada de Goldman Sachs habla de emisión de deuda en torno al 27% del capex de los hyperscalers en 2025, con proyección de 33% en 2026: es un recorte identificado, no prueba de que un tercio de todo el capex global sea deuda." },
  },
  depreciacao: {
    pt: { title: "Depreciação", body: "Depreciação é espalhar o custo de um bem pelos anos em que ele serve. Um servidor comprado hoje não vira despesa só hoje: a contabilidade distribui. Não é dinheiro saindo do caixa naquele ano. Em 2030, a depreciação publicada é 400,5 bilhões, contra receita base de 260. Limite: a regra publicada, 35% do ano anterior mais 25% de dois anos antes, é heurística do manifesto, não regra contábil demonstrada." },
    en: { title: "Depreciation", body: "Depreciation spreads an asset's cost over the years it serves. A server bought today is not expense only today: accounting distributes it. It is not cash leaving that year. In 2030, published depreciation is 400.5 billion, against base revenue of 260. Limit: the published rule, 35% of the prior year plus 25% of two years prior, is a manifesto heuristic, not a demonstrated accounting rule." },
    es: { title: "Depreciación", body: "Depreciación es repartir el costo de un bien entre los años en que sirve. Un servidor comprado hoy no se vuelve gasto solo hoy: la contabilidad lo distribuye. No es dinero saliendo de caja ese año. En 2030, la depreciación publicada es 400,5 mil millones, contra un ingreso base de 260. Límite: la regla publicada, 35% del año anterior más 25% de dos años antes, es heurística del manifiesto, no regla contable demostrada." },
  },
  "vida-util": {
    pt: { title: "Vida útil", body: "Vida útil é por quantos anos um bem é considerado aproveitável. Quanto menor, maior a depreciação anual e mais pesada a conta. A página testa três leituras para 2030: a publicada, 400,5; uma mistura de 60% silício de 3 anos e 40% estrutura de 20 anos, 482,1; e tudo em 3 anos, 676,7. A Meta declara cerca de 5,5 anos para a maioria dos servidores e da rede: uma empresa, não o setor inteiro. Nenhum modelo aqui prova qual vida útil é a certa; eles mostram quanto a conclusão depende dela." },
    en: { title: "Useful life", body: "Useful life is how many years an asset counts as serviceable. The shorter it is, the larger annual depreciation and the heavier the account. The page tests three readings for 2030: published, 400.5; a mix of 60% three-year silicon and 40% twenty-year shell, 482.1; and everything over three years, 676.7. Meta reports about 5.5 years for most servers and network: one company, not the whole sector. No model here proves which useful life is right; they show how much the conclusion depends on it." },
    es: { title: "Vida útil", body: "Vida útil es por cuántos años un bien se considera aprovechable. Cuanto menor, mayor la depreciación anual y más pesada la cuenta. La página prueba tres lecturas para 2030: la publicada, 400,5; una mezcla de 60% silicio de 3 años y 40% estructura de 20 años, 482,1; y todo en 3 años, 676,7. Meta declara cerca de 5,5 años para la mayoría de los servidores y la red: una empresa, no todo el sector. Ningún modelo aquí prueba cuál vida útil es la correcta; muestran cuánto depende la conclusión de ella." },
  },
  simulador: {
    pt: { title: "Simulador, sem precisão falsa", body: "O simulador deixa o leitor mexer nas hipóteses: receita, salário substituído e capex duplicado. Ele calcula com exatidão aritmética sobre premissas que são hipóteses. Número com casa decimal na saída não significa certeza na entrada. Use para perguntar o que teria de ser verdade para a conta fechar, não para prever o futuro." },
    en: { title: "Simulator, without false precision", body: "The simulator lets the reader move the hypotheses: revenue, substituted wages and duplicated capex. It computes with arithmetic exactness over premises that are hypotheses. A decimal in the output does not mean certainty in the input. Use it to ask what would have to be true for the account to close, not to predict the future." },
    es: { title: "Simulador, sin precisión falsa", body: "El simulador deja al lector mover las hipótesis: ingreso, salario sustituido y capex duplicado. Calcula con exactitud aritmética sobre premisas que son hipótesis. Un decimal en la salida no significa certeza en la entrada. Úselo para preguntar qué tendría que ser verdad para que la cuenta cierre, no para predecir el futuro." },
  },
  escolas: {
    pt: { title: "Cinco leituras, não cinco provas", body: "Austríaca, keynesiana, monetarista, institucionalista e financeira são cinco óculos para ler o mesmo fenômeno. O manifesto dizia que convergem no diagnóstico; a revisão corrige: são lentes interpretativas montadas pelo autor, não validações independentes das escolas. A sexta leitura, a ética da titularidade, é a posição normativa do autor e não finge ser economia." },
    en: { title: "Five readings, not five proofs", body: "Austrian, Keynesian, monetarist, institutionalist and financial are five lenses on the same phenomenon. The manifesto said they converge in diagnosis; the review corrects this: they are interpretive lenses assembled by the author, not independent validations by the schools. The sixth reading, the ethics of title, is the author's normative position and does not pretend to be economics." },
    es: { title: "Cinco lecturas, no cinco pruebas", body: "Austríaca, keynesiana, monetarista, institucionalista y financiera son cinco lentes para leer el mismo fenómeno. El manifiesto decía que convergen en el diagnóstico; la revisión corrige: son lentes interpretativas montadas por el autor, no validaciones independientes de las escuelas. La sexta lectura, la ética de la titularidad, es la posición normativa del autor y no finge ser economía." },
  },
  estatutos: {
    pt: { title: "Estatutos: verificado, inferido, proposto, lacuna", body: "Verificado é o que foi conferido em fonte ou conta reproduzível. Inferido é conclusão tirada de fatos, com o salto declarado. Proposto é hipótese ou desenho ainda sem prova. Lacuna é o que falta e a página admite faltar. O selo não enfeita a frase: ele diz quanto peso o leitor pode pôr nela." },
    en: { title: "Statuses: verified, inferred, proposed, gap", body: "Verified is what was checked against a source or reproducible account. Inferred is a conclusion drawn from facts, with the leap declared. Proposed is a hypothesis or design still without proof. Gap is what is missing and the page admits missing. The seal does not decorate the sentence: it says how much weight the reader may put on it." },
    es: { title: "Estatutos: verificado, inferido, propuesto, laguna", body: "Verificado es lo comprobado en fuente o cuenta reproducible. Inferido es conclusión sacada de hechos, con el salto declarado. Propuesto es hipótesis o diseño aún sin prueba. Laguna es lo que falta y la página admite que falta. El sello no adorna la frase: dice cuánto peso puede poner el lector en ella." },
  },
  leitor: {
    pt: { title: "O leitor da página", body: "Perguntar à página não chama um modelo neural: é um FAQ local, determinístico, que responde o que está escrito e marca o que é lacuna. Limite conhecido em 27/12/2026: sinônimos como dono, titularidad e ownership ainda podem cair em lacuna, e o seletor de idioma fica no cabeçalho, não dentro do leitor. Recusar o que não sabe é parte do desenho, não defeito escondido." },
    en: { title: "The page reader", body: "Asking the page does not call a neural model: it is a local, deterministic FAQ that answers what is written and marks what is a gap. Known limit on 2026-12-27: synonyms such as owner, titularidad and ownership may still fall into gap, and the language selector sits in the header, not inside the reader. Refusing what it does not know is part of the design, not a hidden defect." },
    es: { title: "El lector de la página", body: "Preguntar a la página no llama a un modelo neural: es un FAQ local, determinístico, que responde lo que está escrito y marca lo que es laguna. Límite conocido el 27/12/2026: sinónimos como dueño, titularidad y ownership aún pueden caer en laguna, y el selector de idioma está en el encabezado, no dentro del lector. Negarse a lo que no sabe es parte del diseño, no un defecto escondido." },
  },
};

export function InfoNotes({ ids }: { ids: string[] }) {
  const { lang } = useI18n();
  const [open, setOpen] = useState<string | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const notes = ids.filter((id) => INFO_NOTES[id]);
  if (!notes.length) return null;
  const close = (id: string) => {
    triggerRefs.current[id]?.focus();
    setOpen(null);
  };
  return (
    <div className="mt-5">
      <div className="flex flex-wrap gap-2">
        {notes.map((id) => {
          const note = INFO_NOTES[id]![lang];
          const expanded = open === id;
          return (
            <button
              key={id}
              ref={(el) => { triggerRefs.current[id] = el; }}
              type="button"
              aria-expanded={expanded}
              aria-controls={`${uid}-${id}`}
              aria-label={`${OPEN[lang]} ${note.title}`}
              onClick={() => setOpen(expanded ? null : id)}
              onKeyDown={(e) => { if (e.key === "Escape") setOpen(null); }}
              className={`inline-flex min-h-11 items-center gap-2 border px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxide ${expanded ? "border-oxide bg-oxide/10 text-bone" : "border-line text-muted hover:border-oxide hover:text-bone"}`}
            >
              <span aria-hidden="true" className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current font-serif text-xs italic">i</span>
              {note.title}
            </button>
          );
        })}
      </div>
      {notes.map((id) => {
        const note = INFO_NOTES[id]![lang];
        const expanded = open === id;
        return (
          <div
            key={id}
            id={`${uid}-${id}`}
            role="region"
            aria-label={`${OPEN[lang]} ${note.title}`}
            hidden={!expanded}
            className="mt-3 max-w-3xl border border-line bg-ink p-5"
          >
            <p className="text-xs tracking-wide text-brass uppercase">{DATE[lang]}</p>
            <h3 className="mt-2 font-serif text-2xl text-bone">{note.title}</h3>
            <p className="mt-3 leading-relaxed text-bone-dim">{note.body}</p>
            <button
              type="button"
              onClick={() => close(id)}
              onKeyDown={(e) => { if (e.key === "Escape") close(id); }}
              className="mt-4 inline-flex min-h-11 items-center border border-line px-3 py-2 text-sm text-muted hover:border-oxide hover:text-bone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxide"
            >
              {CLOSE[lang]}
            </button>
          </div>
        );
      })}
    </div>
  );
}
