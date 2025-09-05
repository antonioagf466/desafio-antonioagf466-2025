class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {

    const brinquedos1 = brinquedosPessoa1.split(',');
    const brinquedos2 = brinquedosPessoa2.split(',');
    const animais = ordemAnimais.split(',');
    
    const brinquedosValidos = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];
    
    // brinquedos validos
    const verificaBrinquedos = (listaBrinquedos) => {
      const brinquedosUnicos = new Set(listaBrinquedos);
      if (brinquedosUnicos.size !== listaBrinquedos.length) {
        return false; 
      }
      return listaBrinquedos.every(brinquedo => brinquedosValidos.includes(brinquedo));
    };

    if (!verificaBrinquedos(brinquedos1) || !verificaBrinquedos(brinquedos2)) {
      return { erro: 'Brinquedo inválido' };
    }

    // animais validos
    const animaisUnicos = new Set(animais);
    if (animaisUnicos.size !== animais.length) {
      return { erro: 'Animal inválido' };
    }
    
    for (const nomeAnimal of animais) {
      if (!animaisValidos.includes(nomeAnimal)) {
        return { erro: 'Animal inválido' };
      }
    }
    
    const animaisMap = {
      'Rex': Rex,
      'Mimi': Mimi,
      'Fofo': Fofo,
      'Zero': Zero,
      'Bola': Bola,
      'Bebe': Bebe,
      'Loco': Loco
    };

    const resultados = [];

    //ordem correta dos brinquedos
    const verificaOrdemCorreta = (brinquedosPessoa, brinquedosAnimal) => {
      let indiceAnimal = 0;
      
      for (const brinquedo of brinquedosPessoa) {
        if (indiceAnimal < brinquedosAnimal.length && brinquedo === brinquedosAnimal[indiceAnimal]) {
          indiceAnimal++;
        }
      }
      
      return indiceAnimal === brinquedosAnimal.length;
    };

    let contadorPessoa1 = 0;
    let contadorPessoa2 = 0;
    const animaisParaPessoa1 = [];
    const animaisParaPessoa2 = [];

    // verificar cada animal
    for (const nomeAnimal of animais) {
      const animal = animaisMap[nomeAnimal];
      const brinquedosAnimal = animal.brinquedos;

      let pessoa1Pode = false;
      let pessoa2Pode = false;

      //Loco
      if (nomeAnimal === 'Loco') {
        const temTodosBrinquedos1 = brinquedosAnimal.every(brinquedo => brinquedos1.includes(brinquedo));
        const temTodosBrinquedos2 = brinquedosAnimal.every(brinquedo => brinquedos2.includes(brinquedo));
        
        const temCompanhia1 = animaisParaPessoa1.length > 0;
        const temCompanhia2 = animaisParaPessoa2.length > 0;
        
        pessoa1Pode = temTodosBrinquedos1 && temCompanhia1;
        pessoa2Pode = temTodosBrinquedos2 && temCompanhia2;
      } else {

        pessoa1Pode = verificaOrdemCorreta(brinquedos1, brinquedosAnimal);
        pessoa2Pode = verificaOrdemCorreta(brinquedos2, brinquedosAnimal);
      }

      if (pessoa1Pode && contadorPessoa1 >= 3) {
        pessoa1Pode = false;
      }
      if (pessoa2Pode && contadorPessoa2 >= 3) {
        pessoa2Pode = false;
      }

      // regra dos gatos

      if (pessoa1Pode && animal.tipo === 'gato') {
        for (const outroAnimal of animaisParaPessoa1) {
          const outroAnimalObj = animaisMap[outroAnimal];
          if (outroAnimalObj.tipo === 'gato') {
            const temBrinquedosComuns = brinquedosAnimal.some(brinquedo => 
              outroAnimalObj.brinquedos.includes(brinquedo)
            );
            if (temBrinquedosComuns) {
              pessoa1Pode = false;
              break;
            }
          }
        }
      }
      
      if (pessoa2Pode && animal.tipo === 'gato') {
        for (const outroAnimal of animaisParaPessoa2) {
          const outroAnimalObj = animaisMap[outroAnimal];
          if (outroAnimalObj.tipo === 'gato') {
            const temBrinquedosComuns = brinquedosAnimal.some(brinquedo => 
              outroAnimalObj.brinquedos.includes(brinquedo)
            );
            if (temBrinquedosComuns) {
              pessoa2Pode = false;
              break;
            }
          }
        }
      }

      // regra de quem fica com o animal

      if (pessoa1Pode && pessoa2Pode) {
        resultados.push({ nome: nomeAnimal, destino: 'abrigo' });
      } else if (pessoa1Pode) {
        resultados.push({ nome: nomeAnimal, destino: 'pessoa 1' });
        contadorPessoa1++;
        animaisParaPessoa1.push(nomeAnimal);
      } else if (pessoa2Pode) {
        resultados.push({ nome: nomeAnimal, destino: 'pessoa 2' });
        contadorPessoa2++;
        animaisParaPessoa2.push(nomeAnimal);
      } else {
        resultados.push({ nome: nomeAnimal, destino: 'abrigo' });
      }
    }

    // ordem alfabetica

    resultados.sort((a, b) => a.nome.localeCompare(b.nome));
    
    // formatando saida

    const lista = resultados.map(item => `${item.nome} - ${item.destino}`);

    return { lista };
  }
}

export { AbrigoAnimais as AbrigoAnimais };

class Animais {
  constructor(nome, brinquedos, tipo) {
    this.nome = nome;
    this.brinquedos = brinquedos;
    this.tipo = tipo;
  }
}

const Rex = new Animais('Rex', ['RATO', 'BOLA'], 'cao');
const Mimi = new Animais('Mimi', ['BOLA', 'LASER'], 'gato');
const Fofo = new Animais('Fofo', ['BOLA', 'RATO', 'LASER'], 'gato');
const Zero = new Animais('Zero', ['RATO', 'BOLA'], 'gato');
const Bola = new Animais('Bola', ['CAIXA', 'NOVELO'], 'cao');
const Bebe = new Animais('Bebe', ['LASER', 'RATO', 'BOLA'], 'cao');
const Loco = new Animais('Loco', ['SKATE', 'RATO'], 'jabuti');

const animaisValidos = ['Rex', 'Mimi', 'Fofo', 'Zero', 'Bola', 'Bebe', 'Loco'];