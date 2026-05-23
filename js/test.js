let tf = TestFramework;
const inputValido = {
  tutor: "Ludwig Wittgenstein",
  pet: "Metaphysics",
  especie: "Cachorro",
  peso: 3,
  servico: "banho",
  data: new Date(),
  observacao: "Whereof one cannot speak, thereof one must be silent.",
}

function before_each(){
    let al = atendimentos.length;
    atendimentos.splice(0, al);

    cadastrarAtendimento({ ...inputValido, pet: 1 });
    cadastrarAtendimento({ ...inputValido, pet: 2 });
    cadastrarAtendimento({ ...inputValido, pet: 3 });
}

tf.test("Registra pedidos", function() {
    before_each();

    let al = atendimentos.length;
    cadastrarAtendimento({...inputValido});
    tf.assertEquals(al + 1, atendimentos.length)
});

tf.test("Pedido deve ser excluído.", function() {
    before_each();

    const pet_name = 9181032;
    cadastrarAtendimento({ ...inputValido, pet: pet_name });
    const index = atendimentos.findIndex(a => a.pet == pet_name);

    removerAtendimento(index);
    tf.assertFalse(atendimentos.findIndex(a => a.pet == pet_name) == -1,
    "Metodo não esta removendo o atendimento correto."
    );
})

tf.test("Pedido deve ser concluído", function() {
    before_each();

    const pet_name = 9181032;
    cadastrarAtendimento({ ...inputValido, pet: pet_name });
    const index = atendimentos.findIndex(a => a.pet == pet_name);

    concluirAtendimento(index);

    tf.assertEquals(atendimentos[index].status, 'concluido',
    "Método não está concluindo o atendimento");
})

tf.test("Não pode conter campos nulos.", function() {
  before_each();

  let al = atendimentos.length;
  const dados = {
    tutor: null,
    pet: null,
    especie: null,
    peso: null,
    servico: null,
    data: null,
    observacao: null
  }
  cadastrarAtendimento(dados);
  tf.assertEquals(al, atendimentos.length);
})

window.addEventListener('load', function() {
    tf.runTests();
});
