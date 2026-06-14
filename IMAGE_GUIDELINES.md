# Guia de Boas Práticas — Imagem do Produto para Try-On

A qualidade da imagem informada em `image_url` impacta diretamente o
resultado do try-on: a IA copia textura, cor, logos e formato dessa imagem
"pixel a pixel" para vestir no usuário. Imagens ruins geram resultados com
cores erradas, detalhes inventados ou roupas mal encaixadas.

## Requisitos gerais

- **Um produto por imagem.** Evite fotos com múltiplas peças, combos/looks
  completos ou outros produtos no quadro — a IA pode confundir qual item
  deve ser usado.
- **Produto inteiro visível, sem cortes.** Mangas, barra, gola, alças, etc.
  precisam estar completamente visíveis. Se a peça for cortada na imagem, o
  resultado pode sair com comprimento errado (ex: manga curta virando manga
  longa).
- **Resolução adequada.** Prefira imagens nítidas e em boa resolução —
  texturas, estampas, costuras e logos são reproduzidos fielmente, então
  imagens borradas ou pixeladas geram resultados igualmente borrados/pixelados.
- **Cor fiel ao produto real.** A cor da imagem é copiada exatamente como
  está. Fotos com filtro, luz muito quente/fria ou baixo contraste resultam
  em produtos com a cor errada no resultado final.
- **Sem colagens/múltiplos ângulos na mesma imagem.** Evite montagens com
  vários recortes do mesmo produto (frente + verso + detalhe na mesma foto).
  Use uma imagem por ângulo, se necessário.
- **Sem marcas de água, textos ou selos promocionais** sobre o produto
  ("Frete Grátis", "-20%", logos da loja sobrepostos, etc.) — esses elementos
  podem ser copiados para o resultado.

## Fundo da imagem

Fundo neutro e limpo (branco, cinza claro, etc.) é o ideal — facilita a
identificação correta do produto e evita que elementos do cenário sejam
confundidos com parte da peça. Não é obrigatório, mas fotos com fundos muito
poluídos ou com outras pessoas/objetos grandes no quadro reduzem a precisão.

**Atenção ao contraste produto x fundo.** Se o produto for branco (ou de cor
muito clara) sobre fundo branco, ou preto sobre fundo preto, as bordas da
peça podem ficar difíceis de identificar — o que pode afetar o recorte do
formato e, em casos extremos, a cor reproduzida. Nesses casos, prefira um
fundo com leve contraste (ex: cinza claro para produtos brancos) ou garanta
que haja sombra/contorno suficiente para destacar as bordas da peça.

## Tipos de apresentação aceitos

| Tipo                                      | Descrição                                                           | Observação                                                                                   |
| ----------------------------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| **Modelo vestindo** (`model_worn`)        | Produto sendo usado por uma pessoa                                  | Melhor referência de caimento e proporção                                                    |
| **Manequim fantasma** (`ghost_mannequin`) | Peça com formato 3D, sem modelo visível                             | Evite mostrar muito a etiqueta interna/forro — pode ser confundido com parte externa da peça |
| **Plano/"flat lay"** (`flat_lay`)         | Peça fotografada deitada                                            | Garanta que a peça esteja bem esticada, sem dobras que escondam parte do desenho             |
| **Cabide** (`hanger`)                     | Peça pendurada                                                      | Evite ângulos que escondam mangas ou barra                                                   |
| **Apenas o produto** (`packshot_only`)    | Foto comercial do produto isolado (ex: bolsas, sapatos, acessórios) | Ideal para bolsas, calçados, bonés e óculos                                                  |

## Ângulo da foto

- **Frente é o ângulo recomendado** para a maioria dos produtos.
- Fotos de **costas** também são aceitas — o sistema gira a pessoa para
  "de costas" automaticamente, mas isso só funciona bem se a estampa/recorte
  das costas estiver nítido e centralizado na imagem.
- Evite ângulos muito diagonais ou de baixo/cima — eles distorcem a
  proporção copiada para o resultado.

## Conjuntos (ex: top + legging fitness)

Conjuntos de duas peças (top + calça/legging, por exemplo) **são suportados**.

Se o top e a legging já estão cadastrados separadamente, com fotos
individuais de cada peça, o ideal é usar essas entradas (`UPPER_BODY` e
`LOWER_BODY`) — o resultado tende a ser mais fiel, já que cada imagem foca em
uma peça só.

Se o conjunto também é vendido como produto próprio (uma foto com as duas
peças juntas), esse produto também pode ser cadastrado normalmente, usando a
categoria `FULL_BODY`. O sistema trata a foto como uma peça de corpo inteiro
e veste ambas as partes no usuário a partir dessa imagem — funciona bem na
maioria dos casos, só pode haver alguma variação onde uma peça termina e a
outra começa em comparação ao try-on feito com as fotos separadas.

## Cuidados por tipo de produto

- **Bolsas / mochilas:** mostre a alça/correia esticada em seu comprimento
  real. O sistema usa exatamente o comprimento da alça da foto — se a foto
  mostrar a alça dobrada ou enrolada, o resultado pode sair com a bolsa
  posicionada de forma estranha.
- **Calçados:** prefira fotos de perfil (lateral), mostrando claramente a
  altura do solado/cano e o formato do bico. Fotos de cima ou muito frontais
  dificultam a reprodução correta do formato.
- **Bonés / chapéus / óculos:** garanta que toda a peça esteja visível e sem
  cortes — esses itens são tratados como objetos rígidos, e qualquer logo ou
  detalhe fora do enquadramento não será reproduzido.
- **Peças de cores muito vibrantes/neon:** garanta boa iluminação e que
  costuras, botões e recortes estejam visíveis — em cores muito saturadas, a
  falta de detalhes estruturais na foto faz a IA gerar uma peça "lisa",
  sem textura.
- **Vestidos / macacões / peças de corpo inteiro:** a foto deve mostrar a
  peça por completo, de cima a baixo, sem cortes na barra.

## Resumo rápido (checklist)

- [ ] Um produto só, sem outros itens no quadro
- [ ] Peça inteira visível, sem cortar mangas/barra/alças
- [ ] Boa resolução, sem borrão/pixelização
- [ ] Cor fiel ao produto real (sem filtros)
- [ ] Sem selos, textos ou marcas de água sobre o produto
- [ ] Fundo neutro, se possível
- [ ] Para bolsas: alça esticada e visível
- [ ] Para calçados: foto de perfil mostrando solado e bico
