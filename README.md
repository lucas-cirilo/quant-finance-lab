# Quant Finance Lab — v2.0

Laboratório de análise quantitativa de ativos e carteiras. Interface bilíngue, execução local, sem dependências externas.

**Aplicação:** https://lucas-cirilo.github.io/projetos/quant-finance-lab/

## Módulos
- Comparação de duas séries de preços alinhadas, com 20 a 3000 retornos.
- Carteira hipotética de dois ativos, pesos constantes e rebalanceamento a cada período, sem custos.
- Retorno acumulado, retorno geométrico anualizado, volatilidade anualizada (desvio padrão amostral × raiz da frequência), Sharpe anualizado (média aritmética do excesso de retorno sobre taxa livre de risco equivalente por período / desvio padrão × raiz da frequência), drawdown máximo.
- Correlação de Pearson, beta da carteira em relação ao ativo B e curva risco-retorno de combinações long-only (média aritmética anualizada, não retorno geométrico).
- Peso de mínima variância amostral de A, restrito a 0–100%.
- VaR histórico: negativo do quantil inferior dos retornos (interpolação linear). ES histórico: negativo da média ponderada da cauda empírica, com peso fracionário na fronteira. Ambos por período, em convenção de perda; podem ser negativos quando a cauda é positiva.
- Simulação bootstrap Monte Carlo: 1500 trajetórias, semente fixa 42, amostragem independente com reposição dos retornos históricos da carteira, horizontes de 1 a 252 períodos. Percentis 5, 50 e 95 e frequência de perda terminal no cenário simulado.

## Entrada
Cole duas colunas de preços positivos, uma linha por período, separadas por ponto e vírgula, sem cabeçalho. Aceita decimal com ponto ou vírgula. As séries devem estar cronologicamente alinhadas, igualmente espaçadas e em moeda comparável. Exemplo inicial com 253 preços simulados determinísticos, não cotações reais. A taxa livre de risco anual é um parâmetro hipotético, não uma cotação do CDI.

## Limitações
Não inclui custos, impostos, inflação, proventos ou ajustes automáticos. Retorno e volatilidade anualizados assumem frequência escolhida e não são previsões. O beta usa B como referência, não necessariamente índice de mercado. A mínima variância é estimada na amostra e não é uma recomendação. VaR e ES podem ser instáveis em amostras curtas, especialmente a 99%. O bootstrap IID ignora dependência serial, regimes e agrupamento de volatilidade. Os percentis não são intervalos de confiança de uma previsão real. Dados e cálculos permanecem no navegador. Não é artigo científico nem aconselhamento de investimento.

## Executar e testar
Abra index.html ou en.html em navegador moderno. O motor é incluído nas páginas autocontidas e também em metrics-v2.mjs.
```sh
node test-v2.mjs
```

## Desenvolvimento
Projeto educacional para estudo, revisão e validação pelo responsável pelo portfólio. Não representa credencial acadêmica nem autoria científica independente.
