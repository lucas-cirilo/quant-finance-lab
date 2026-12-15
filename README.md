# Quant Finance Lab | Laboratório de Finanças Quantitativas

Projeto educacional de Lucas Cirilo: uma introdução à análise de séries de preços e retornos, com foco em análise de risco. Não é artigo científico, pesquisa inédita, recomendação de investimento ou evidência empírica sobre um ativo real.

**Demonstração:** https://lucas-cirilo.github.io/projetos/quant-finance-lab/

## O que faz

Recebe uma sequência cronológica de preços positivos, um por período, e calcula:
- retorno simples: r(t) = P(t)/P(t-1) - 1;
- retorno logarítmico: ln(P(t)) - ln(P(t-1));
- retorno acumulado: P(t)/P(0) - 1;
- média aritmética dos retornos simples;
- volatilidade amostral por período (desvio padrão com denominador n-1);
- drawdown em cada período: P(t)/máximo histórico até t - 1, e drawdown máximo (o valor mais negativo).

Os dados iniciais são **simulados**, não cotações. São necessários pelo menos três preços, produzindo dois retornos. Os intervalos devem ser igualmente espaçados. Não há ajuste automático de dividendos, desdobramentos, custos ou inflação. Se usar dados reais, escolha preços ajustados adequados ao objetivo. Não anualizamos métricas nem inferimos previsibilidade ou estacionariedade.

## Executar

Abra index.html diretamente em um navegador moderno. Sem dependências externas, cadastro, envio de dados ou instalação. A versão em inglês está em en.html.

Para executar os testes do motor de cálculo (Node.js 18+):
```sh
node test.mjs
```

O módulo metrics.mjs contém o mesmo motor utilizado nas duas páginas HTML. As páginas são autocontidas para permitir execução local.

## Exemplo verificável

Para preços 100, 110 e 100: retornos de +10% e -9,0909%, retorno acumulado de 0% e drawdown máximo de -9,0909%. A soma dos retornos logarítmicos é zero. A média aritmética dos retornos simples não representa o retorno acumulado.

## Exercícios de estudo

1. Explique por que uma queda de 10% exige uma alta de 11,11% para recuperar o preço inicial.
2. Compare duas sequências com o mesmo retorno acumulado e drawdowns diferentes.
3. Demonstre por que o desvio padrão amostral usa n-1, e por que não prova estacionariedade.

Revisão e estudo pelo responsável pelo portfólio são etapas de aprendizagem, não credenciais já adquiridas.
