const botaoFiltrar = document.querySelector('.btn-filtrar');

botaoFiltrar.addEventListener('click', function(){
    
    const categoriaSelecionada = document.querySelector
    ('#categoria').value;

    const precoMaximoSelecionado = document.querySelector
    ('#preco').value;

    const cartas = document.querySelectorAll(".cartas");

    cartas.forEach(function (cartas) {
        const categoriaCarta = carta.dataset.categoria;
        console.log(categoriaCarta)
    })

});