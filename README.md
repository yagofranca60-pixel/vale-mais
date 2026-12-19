# Vale Mais

Qual embalagem sai mais barata por quilo, litro ou unidade? O Vale Mais converte as medidas, compara os preços e mostra a economia em porcentagem enquanto você digita.

![Comparação de duas embalagens com economia de 15,1% por quilo](preview.png)

## Como usar

Abra o arquivo `index.html` no navegador. O projeto usa HTML, CSS e JavaScript puro e funciona offline.

1. Escolha peso, volume ou unidades.
2. Informe o preço total e a quantidade de cada embalagem. Use vírgula ou ponto para os decimais, sem separador de milhar.
3. Confira o preço por medida e a economia. Ao trocar de categoria, os campos recebem novos exemplos.

## Exemplo de cálculo

Uma embalagem de 500 g por R$ 12,90 custa R$ 25,80 por kg. A de 1 kg por R$ 21,90 custa R$ 3,90 a menos por kg. Dividindo a diferença pelo maior preço por kg, a economia é de **15,1%**.

## Testes

Com Node.js 20 ou superior, execute na pasta do projeto

```sh
node --test
```

Os testes cobrem números decimais, entradas inválidas, economia e empate.
