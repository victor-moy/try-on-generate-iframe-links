# Gerador de Links de Iframe do Try-On

Este script gera, em lote, o link do iframe de try-on para cada produto do seu
catálogo. Você roda o script sobre uma lista de produtos e ele devolve, para
cada um, o link pronto para usar no `src` do iframe.

> ⚠️ **O script não valida os dados e nunca retorna erro**: ele sempre gera
> uma `iframeUrl` para todo produto da entrada, mesmo que `category`,
> `product_id` ou `image_url` estejam ausentes, incorretos ou fora da lista de
> categorias suportadas. A responsabilidade de garantir que os campos
> enviados estão corretos e que a `category` é uma das suportadas (ver lista
> abaixo) é de quem gera o arquivo de entrada — caso contrário o try-on pode
> não funcionar corretamente mesmo com a `iframeUrl` sendo gerada com sucesso.

## Configuração

Antes de rodar, abra `generate-iframe-links.js` e ajuste as constantes no
topo do arquivo com os valores fornecidos pela Sizebay:

```js
const BASE_URL = "https://tryon-dev.internalsizebay.com"; // domínio fornecido pela Sizebay
const TENANT_ID = "7943"; // identificador da sua loja
const LANGUAGE = "br"; // idioma do widget (ex: "br", "en", "es", "it")
```

## Como rodar

```bash
node generate-iframe-links.js <catalog.json> <output.json>
```

- `catalog.json`: arquivo com a lista de produtos (ver formato abaixo)
- `output.json`: arquivo gerado com os links

## Formato de entrada

Um array JSON com um objeto por produto:

| Campo        | Obrigatório | Descrição                                          |
| ------------ | ----------- | --------------------------------------------------- |
| `product_id` | sim         | Identificador único do produto                      |
| `title`      | sim         | Nome do produto                                      |
| `image_url`  | sim         | URL da imagem principal do produto (ver [boas práticas de imagem](./IMAGE_GUIDELINES.md)) |
| `permalink`  | sim         | URL da página do produto na sua loja                 |
| `category`   | sim         | Categoria do produto (ver lista abaixo)              |
| `gender`     | sim         | `female` ou `male`                                   |
| `age_group`  | sim         | `adult` ou `kids`                                    |
| `price`      | não         | Preço do produto                                     |

### Categorias suportadas (`category`)

`UPPER_BODY`, `LOWER_BODY`, `FULL_BODY`, `FOOTWEAR`, `BAGS`, `HATS`, `GLASSES`, `HELMETS`

O script **não verifica** o valor de `category` — uma `iframeUrl` será gerada
mesmo que o valor esteja ausente ou fora dessa lista. Garanta que cada produto
da entrada use uma dessas categorias para que o try-on funcione corretamente.

> Além da `category` correta, a qualidade de `image_url` também é essencial
> para o resultado do try-on. Veja o guia
> [IMAGE_GUIDELINES.md](./IMAGE_GUIDELINES.md) para as boas práticas de
> imagem do produto.

### Exemplo de entrada

```json
[
  {
    "product_id": "14149",
    "title": "Shorts com Cós Alto Duplo e Alta Compressão",
    "image_url": "https://www.dicorpo.com.br/loja/_uploads/.../orig.jpg",
    "permalink": "https://www.dicorpo.com.br/loja/shorts-com-cos-alto-duplo-e-alta-compressao/p",
    "category": "LOWER_BODY",
    "gender": "female",
    "age_group": "adult",
    "price": "117.00"
  }
]
```

## Formato de saída

Um array JSON com um resultado por produto de entrada:

```json
[
  {
    "productId": "14149",
    "iframeUrl": "https://tryon-dev.internalsizebay.com/tryon/index.html?productData=...&id=14149&tenantId=7943&lang=br"
  }
]
```

| Campo       | Descrição                                          |
| ----------- | ----------------------------------------------------- |
| `productId` | `product_id` do produto de entrada                 |
| `iframeUrl` | Link para usar como `src` do `<iframe>`            |

## Usando o link gerado

Use o `iframeUrl` direto no `src` do iframe:

```html
<iframe src="<iframeUrl>" allow="camera" style="..."></iframe>
```

## Atualizando o catálogo

O script não se conecta a nenhum sistema automaticamente — ele só processa o
arquivo de entrada que você fornecer. Sempre que o seu catálogo mudar
(produtos novos, mudança de categoria, etc.), gere um novo arquivo de entrada
e rode o script de novo para atualizar os links armazenados.
