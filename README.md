# Calculadora Financeira

Projeto desenvolvido para a disciplina de **Qualidade de Software**.

## Objetivo

Criar uma calculadora financeira básica que realize:

- soma;
- subtração;
- multiplicação;
- divisão.

A aplicação trabalha com valores monetários e apresenta os resultados no formato de euro de Portugal.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Git e GitHub

## Funcionalidades

- Entrada de valores com vírgula decimal;
- Formatação monetária em EUR;
- Validação dos campos;
- Tratamento de divisão por zero;
- Arredondamento para duas casas decimais;
- Histórico das operações;
- Interface responsiva;
- Elementos básicos de acessibilidade.

## Como executar

1. Faça o download ou clone o repositório.
2. Abra a pasta do projeto.
3. Abra o ficheiro `index.html` no navegador.

Também é possível usar a extensão **Live Server** no Visual Studio Code.

## Sugestão de divisão de tarefas

### Integrante 1
Criar a estrutura HTML e os campos da calculadora.

### Integrante 2
Desenvolver o estilo CSS e a responsividade.

### Integrante 3
Implementar as operações e validações em JavaScript.

### Integrante 4
Realizar testes, revisão do código, documentação e organização do GitHub.

## Fluxo de trabalho com GitHub

Cada integrante deve criar uma branch própria:

```bash
git checkout -b feature/nome-da-tarefa
```

Depois de concluir a tarefa:

```bash
git add .
git commit -m "feat: descrição da funcionalidade"
git push origin feature/nome-da-tarefa
```

Em seguida, abrir um Pull Request para a branch `main`.

## Casos de teste sugeridos

| Caso | Entrada 1 | Operação | Entrada 2 | Resultado esperado |
|---|---:|:---:|---:|---:|
| Soma | 10,50 | + | 5,25 | 15,75 € |
| Subtração | 20,00 | − | 7,50 | 12,50 € |
| Multiplicação | 10,00 | × | 3,00 | 30,00 € |
| Divisão | 10,00 | ÷ | 4,00 | 2,50 € |
| Divisão por zero | 10,00 | ÷ | 0,00 | Mensagem de erro |
| Campo vazio | vazio | + | 5,00 | Mensagem de validação |

## Autores

Adicione aqui os nomes dos integrantes do grupo.
