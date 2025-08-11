const form = document.getElementById('formulario-agenda');
let linhas = '';
nomes = [];
telefones = [];

form.addEventListener('submit', function(e){
    e.preventDefault();

    adicionarLinha();
    atualizarTabela();
})

function adicionarLinha(){
    const inputNome = document.getElementById('nome');
    const inputTelefone = document.getElementById('telefone');

    if (telefones.includes(inputNome.value)) {
        alert(`O contato: ${inputNome.value} ja foi inserido`);
    } else{
    nomes.push(inputNome.value);
    telefones.push(parseFloat(inputTelefone.value));
    
    let linha = '<tr>';
    linha += `<td>${inputNome.value}</td>`;
    linha += `<td>${inputTelefone.value}</td>`;
    linha += `</tr>`;

    linhas += linha
}


    inputNome.value = '';
    inputTelefone.value = '';
}

function atualizarTabela() {
    
    const corpoTabela = document.querySelector('tbody');
    corpoTabela.innerHTML = linhas;

}
