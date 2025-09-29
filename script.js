//Adquirir

const abrirModalBtn = document.getElementById('abrir-modal-adquirir');
const modal = document.getElementById('modal-adquirir');
const fecharModalBtn = document.getElementById('fechar-modal');

abrirModalBtn.addEventListener('click', () => {
    modal.showModal();
});

fecharModalBtn.addEventListener('click', () => {
    modal.close();
})

//Pagamento

const abrirModalPagamentoBtn = document.getElementById('abrirmodal-pagamento');
const modalPagamento = document.getElementById('modal-pagamento');
const fecharModalPagamentoBtn = document.getElementById('fechar-modalpagamento');

abrirModalPagamentoBtn.addEventListener('click', () => {
    modalPagamento.showModal();
});

fecharModalPagamentoBtn.addEventListener('click', () => {
    modalPagamento.close();
});