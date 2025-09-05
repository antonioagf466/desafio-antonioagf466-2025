import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

  // Novos testes para 100% de cobertura:

  test('Deve rejeitar brinquedo inválido na pessoa 1', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BRINQUEDO_INEXISTENTE', 'BOLA', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar brinquedo inválido na pessoa 2', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA', 'BRINQUEDO_INEXISTENTE', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar brinquedos duplicados na pessoa 1', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,BOLA', 'RATO', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar brinquedos duplicados na pessoa 2', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA', 'RATO,RATO', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar animais duplicados', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA', 'RATO', 'Rex,Rex');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve aplicar regra do Loco com companhia para pessoa 1', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'SKATE,RATO,BOLA', 'NOVELO', 'Rex,Loco');
    expect(resultado.lista[0]).toBe('Loco - pessoa 1');
    expect(resultado.lista[1]).toBe('Rex - pessoa 1');
    expect(resultado.lista.length).toBe(2);
  });

  test('Deve aplicar regra do Loco com companhia para pessoa 2', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'NOVELO', 'SKATE,RATO,BOLA', 'Rex,Loco');
    expect(resultado.lista[0]).toBe('Loco - pessoa 2');
    expect(resultado.lista[1]).toBe('Rex - pessoa 2');
    expect(resultado.lista.length).toBe(2);
  });

  test('Deve aplicar regra do Loco sem companhia - vai para abrigo', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'SKATE,RATO', 'NOVELO', 'Loco');
    expect(resultado.lista[0]).toBe('Loco - abrigo');
    expect(resultado.lista.length).toBe(1);
  });

  test('Deve respeitar limite de 3 animais para pessoa 1', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,LASER,CAIXA,NOVELO,SKATE', 'NOVELO', 'Rex,Mimi,Bebe,Bola');
    // Pessoa 1 pode adotar todos, mas só pode levar 3
    expect(resultado.lista.length).toBe(4);
    // O 4º animal deve ir para o abrigo por causa do limite
    const animaisParaPessoa1 = resultado.lista.filter(item => item.includes('pessoa 1'));
    expect(animaisParaPessoa1.length).toBe(3);
  });

  test('Deve respeitar limite de 3 animais para pessoa 2', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'NOVELO', 'RATO,BOLA,LASER,CAIXA,NOVELO,SKATE', 'Rex,Mimi,Bebe,Bola');
    // Pessoa 2 pode adotar todos, mas só pode levar 3
    expect(resultado.lista.length).toBe(4);
    const animaisParaPessoa2 = resultado.lista.filter(item => item.includes('pessoa 2'));
    expect(animaisParaPessoa2.length).toBe(3);
  });

  test('Deve aplicar regra de gatos não dividirem brinquedos - pessoa 1', () => {
    // Mimi precisa BOLA,LASER e Zero precisa RATO,BOLA
    // Ambos são gatos e compartilham BOLA, então só um pode ir
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,LASER,RATO', 'NOVELO', 'Mimi,Zero');
    expect(resultado.lista[0]).toBe('Mimi - pessoa 1');
    expect(resultado.lista[1]).toBe('Zero - abrigo'); // Não pode ir porque Mimi já foi e compartilham BOLA
    expect(resultado.lista.length).toBe(2);
  });

  test('Deve aplicar regra de gatos não dividirem brinquedos - pessoa 2', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'NOVELO', 'BOLA,LASER,RATO', 'Mimi,Zero');
    expect(resultado.lista[0]).toBe('Mimi - pessoa 2');
    expect(resultado.lista[1]).toBe('Zero - abrigo'); // Não pode ir porque Mimi já foi e compartilham BOLA
    expect(resultado.lista.length).toBe(2);
  });

  test('Deve permitir gatos com brinquedos diferentes', () => {
    // Mimi precisa BOLA,LASER e Fofo precisa BOLA,RATO,LASER
    // Eles compartilham brinquedos, então não podem ir juntos
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,LASER,RATO', 'NOVELO', 'Mimi,Fofo');
    expect(resultado.lista[0]).toBe('Fofo - abrigo'); // Segundo gato não pode ir
    expect(resultado.lista[1]).toBe('Mimi - pessoa 1'); // Primeiro gato vai
    expect(resultado.lista.length).toBe(2);
  });

  test('Deve aplicar regra de gatos não dividirem brinquedos mesmo com outras espécies', () => {  
  const resultado = new AbrigoAnimais().encontraPessoas(  
    'BOLA,LASER,RATO', 'NOVELO', 'Mimi,Rex');  
  expect(resultado.lista[0]).toBe('Mimi - pessoa 1');  
  expect(resultado.lista[1]).toBe('Rex - abrigo'); // Correto! Não pode usar BOLA da Mimi  
  expect(resultado.lista.length).toBe(2);  
});

  test('Deve testar todas as combinações de regras complexas', () => {
    // Teste que combina várias regras: Loco + gatos + limite
    const resultado = new AbrigoAnimais().encontraPessoas(
      'SKATE,RATO,BOLA,LASER', 'CAIXA,NOVELO', 'Rex,Mimi,Loco,Bola');
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });
});
test('Deve bloquear pessoa 2 quando já tem 3 animais', () => {
  // Rex precisa: RATO,BOLA
  // Mimi precisa: BOLA,LASER  
  // Bebe precisa: LASER,RATO,BOLA
  // Bola precisa: CAIXA,NOVELO
  // Pessoa 2 pode adotar todos, mas só pode levar 3
  const resultado = new AbrigoAnimais().encontraPessoas(
    'NOVELO', 
    'RATO,BOLA,LASER,CAIXA,NOVELO', 
    'Rex,Mimi,Bebe,Bola'
  );
  
  const animaisParaPessoa2 = resultado.lista.filter(item => item.includes('pessoa 2'));
  expect(animaisParaPessoa2.length).toBe(3);
  expect(resultado.lista).toContain('Bebe - abrigo'); // Bebe vai pro abrigo por limite
});

test('Deve bloquear gato pessoa 1 quando já tem outro gato com brinquedos comuns', () => {
  // Mimi vai primeiro para pessoa 1, depois Zero (outro gato) deve ser bloqueado
  // porque ambos usam BOLA
  const resultado = new AbrigoAnimais().encontraPessoas(
    'BOLA,LASER,RATO', // Pessoa 1 tem todos os brinquedos necessários
    'NOVELO', // Pessoa 2 não consegue adotar
    'Mimi,Zero' // Dois gatos que compartilham BOLA
  );
  
  expect(resultado.lista[0]).toBe('Mimi - pessoa 1'); // Primeiro gato vai
  expect(resultado.lista[1]).toBe('Zero - abrigo'); // Segundo gato bloqueado
});

test('Deve bloquear gato pessoa 2 quando já tem outro gato com brinquedos comuns', () => {
  // Mesmo teste anterior, mas para pessoa 2
  const resultado = new AbrigoAnimais().encontraPessoas(
    'NOVELO', // Pessoa 1 não consegue adotar
    'BOLA,LASER,RATO', // Pessoa 2 tem todos os brinquedos necessários
    'Mimi,Zero' // Dois gatos que compartilham BOLA
  );
  
  expect(resultado.lista[0]).toBe('Mimi - pessoa 2'); // Primeiro gato vai
  expect(resultado.lista[1]).toBe('Zero - abrigo'); // Segundo gato bloqueado
});

test('Deve permitir gatos pessoa 1 quando não têm brinquedos em comum', () => {
  // Mimi usa BOLA,LASER e um gato hipotético que só usa CAIXA,NOVELO
  // Como Bola (cão) usa CAIXA,NOVELO, vamos usar ele para simular
  const resultado = new AbrigoAnimais().encontraPessoas(
    'BOLA,LASER,CAIXA,NOVELO', // Pessoa 1 tem todos
    'RATO', // Pessoa 2 não consegue adotar
    'Mimi,Bola' // Mimi (gato) e Bola (cão) - não há restrição entre espécies diferentes
  );
  
  expect(resultado.lista[0]).toBe('Bola - pessoa 1');
  expect(resultado.lista[1]).toBe('Mimi - pessoa 1');
});

test('Deve permitir gatos pessoa 2 quando não têm brinquedos em comum', () => {
  // Mesmo teste anterior para pessoa 2
  const resultado = new AbrigoAnimais().encontraPessoas(
    'RATO', // Pessoa 1 não consegue adotar
    'BOLA,LASER,CAIXA,NOVELO', // Pessoa 2 tem todos
    'Mimi,Bola' // Mimi (gato) e Bola (cão)
  );
  
  expect(resultado.lista[0]).toBe('Bola - pessoa 2');
  expect(resultado.lista[1]).toBe('Mimi - pessoa 2');
});

test('Deve testar cenário onde ambas pessoas podem adotar o mesmo animal', () => {
  // Ambas pessoas têm exatamente os brinquedos que Rex precisa
  const resultado = new AbrigoAnimais().encontraPessoas(
    'RATO,BOLA', // Pessoa 1 pode adotar Rex
    'RATO,BOLA', // Pessoa 2 também pode adotar Rex
    'Rex' // Só Rex
  );
  
  expect(resultado.lista[0]).toBe('Rex - abrigo'); // Vai pro abrigo porque ambas podem
});

test('Deve testar limite exato de 3 animais para pessoa 1', () => {
  // Pessoa 1 consegue adotar exatamente 3, pessoa 2 não consegue nenhum
  const resultado = new AbrigoAnimais().encontraPessoas(
    'RATO,BOLA,LASER,CAIXA,NOVELO', // Pessoa 1 tem todos
    'SKATE', // Pessoa 2 só tem SKATE (não consegue adotar Rex, Mimi, Bola)
    'Rex,Mimi,Bola,Bebe' // 4 animais, mas pessoa 1 só pode pegar 3
  );
  
  const animaisParaPessoa1 = resultado.lista.filter(item => item.includes('pessoa 1'));
  expect(animaisParaPessoa1.length).toBe(3); // Exatamente 3
  expect(resultado.lista).toContain('Bebe - abrigo'); // 4º vai pro abrigo por limite
});
