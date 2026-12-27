const categoria = document.querySelector('#categoria');
const preco = document.querySelector('#preco');
const cartas = document.querySelectorAll('.carta');
const botao = document.querySelector('.btn-filtrar');
const resultado = document.createElement('p');
resultado.setAttribute('role', 'status');
document.querySelector('.cartas').before(resultado);

function filtrar() {
    const valor = preco.value.trim();
    const formato = /^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/;
    const brasileiro = formato.test(valor);
    const limite = valor === '' ? Infinity :
        Number(brasileiro ? valor.replaceAll('.', '').replace(',', '.') : valor);
    if (valor && ((!brasileiro && !/^\d+\.\d{1,2}$/.test(valor)) || !Number.isFinite(limite))) {
        preco.setCustomValidity('Informe um preço válido, como 1.500,00.');
        preco.reportValidity();
        return;
    }
    preco.setCustomValidity('');
    let total = 0;
    for (const carta of cartas) {
        const tipo = carta.dataset.categoria.toLocaleLowerCase('pt-BR');
        const exibir = (!categoria.value || tipo === categoria.value) &&
            Number(carta.dataset.preco) <= limite;
        carta.hidden = !exibir;
        if (exibir) total++;
    }
    resultado.textContent = total === 0 ? 'Nenhuma carta encontrada.' :
        total === 1 ? '1 carta encontrada.' : total + ' cartas encontradas.';
}

preco.addEventListener('input', () => preco.setCustomValidity(''));
preco.addEventListener('keydown', evento => {
    if (evento.key === 'Enter') {
        evento.preventDefault();
        filtrar();
    }
});
botao.addEventListener('click', filtrar);
