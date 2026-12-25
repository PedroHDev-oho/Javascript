
let precoEtanol = 3.39;
let precoGasolina = 5.59;
let tipoGasolina = 'Etanol';
let gastoMedio = 2;
let distanciaViagem = 200;
let precoViagem = 0;

if(tipoGasolina == 'Gasolina')
    {
        precoViagem = (distanciaViagem / gastoMedio) * precoGasolina

        console.log("O preço para realizar a viagem é de:" + precoViagem)
    }else if(tipoGasolina == 'Etanol')
    {
        precoViagem = (distanciaViagem / gastoMedio) * precoEtanol

        console.log("O preço para realizar a viagem é de:" + precoViagem)
    }




