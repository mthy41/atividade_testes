# Pet Shop - orientacao para testes

### CT01 
Registra pedidos 

*Entrada*: 
```
{
  tutor: "Ludwig Wittgenstein",
  pet: "Metaphysics",
  especie: "Cachorro",
  peso: 3,
  servico: "banho",
  data: new Date(),
  observacao: "Whereof one cannot speak, thereof one must be silent.",
}
```

*Esperado*: Aumentar a lista de atendimentos.

*Obtido*: Passou(x) Não passou( ) Aumentou a lista em 1.

### CT02 
Pedido dever ser excluído

*Entrada*: 
índice do atendimento recém inserido.

*Esperado*: Aumentar a lista de atendimentos.

*Obtido*: Passou( ) Não passou(x) Metodo não esta removendo o atendimento correto.


### CT03:
Pedido deve ser concluído

*Entrada*: 
índice do atendimento recém inserido.

*Esperado*: Aumentar a lista de atendimentos.

*Obtido*: Passou(x) Não passou( ) Mas valor não está sendo passado ccorretamente no evento de clicar no botão.


### CT04:
Não pode conter campos nulos.

*Entrada*: 
``` 
{
  tutor: null,
  pet: null,
  especie: null,
  peso: null,
  servico: null,
  data: null,
  observacao: null
} 
```

*Esperado*: Lista de atendimentos permanecer do mesmo tamanho.

*Obtido*: Passou( ) Não passou(x) expected 3 but got 4

