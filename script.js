/* 
var -> variável global, 
    pode definir a mesma variável várias vezes durante o programa

let -> escopo local,
    definida em escopo local, não é como global

const -> constante,
    como o próprio nome diz, variável constante, ela não muda.

    
    
-> QuerySelector: puxa um elemento completo do html
    Ex: um formulário, uma sessão, um container, etc

-> getElementById: puxa um elemento simples do html
    Ex: um botão, um campo, um parágrafo, etc

-> .addEventListener: uma função que executa uma função, ao ser executar uma ação no html
    Ex: uma ação submit nesse programa, executou a função "adicionar_tarefa"
        Obs: o comando permite criar uma função dentro dele mesmo, nesse por exemplo:
        formulario.addEventListener("submit", (adicionar_tarefa) => 

-> .preventDefault: uma função que, ao chamar a função a página não é recarregada automaticamente.
        Ex: no caso do formulário exercer uma ação "submit", ao envia-lo recarregaria a página automaticamente.
        O comando não permite isso.

-> .innerHTML: lê ou altera um conteúdo html




*/

const campo_tarefa = document.getElementById("nova-tarefa-input");
const lista_tarefas = document.querySelector(".task-list");
const formulario = document.querySelector(".task-form");
const mensagem = document.querySelector(".form-hint");
const progresso = document.querySelector(".progress-copy");
const lista_hoje = document.getElementById("task-list-title");

const chave_storage = "tarefasMaster";
const dadosSalvos = localStorage.getItem(chave_storage);
let tarefas;
let tarefasConcluidas = 0;

if (dadosSalvos === null) {
    tarefas = [];
}
else {
    tarefas = JSON.parse(dadosSalvos);
}

//verifica se há alguma tarefa cadastrada ja
function salvarTarefas() {
    localStorage.setItem(chave_storage, JSON.stringify(tarefas))
}

function desenharTarefas() {
    lista_tarefas.innerHTML = "";

    tarefas.forEach(tarefa => {
        const linha = document.createElement("label");
        linha.classList.add("task-row");

        linha.innerHTML = `
        <input class="task-toggle" id="" type="checkbox">
        <span class="task-check" aria-hidden="true"></span>
        <span class="task-info"><span class="task-title"></span>
        <span class="task-subtitle"></span></span>
        <span class="task-category category-plan"></span>
        <span class="task-arrow" aria-hidden="true">↗</span>
    `;

        const checkbox = linha.querySelector(".task-toggle");
        const concluido = linha.querySelector(".task-category");

        if (tarefa.concluida === true){
            concluido.innerHTML = "Concluido";
        }else{
            concluido.innerHTML = "A ser feito"
        }

        checkbox.checked = tarefa.concluida;

        checkbox.addEventListener("change", () => {
            tarefa.concluida = checkbox.checked;
            salvarTarefas();
            window.location.reload();
        });

        linha.querySelector(".task-title").textContent = tarefa.titulo;


        lista_tarefas.append(linha);
    });
}

function mostrarProgresso() {
    tarefas.forEach(tarefa => {
        if (tarefa.concluida === true){
            tarefasConcluidas += 1;
        }
    })
    progresso.innerHTML = `<span>PROGRESSO DE HOJE</span><strong>${tarefasConcluidas} <i>/ ${tarefas.length}</i></strong>`
    lista_hoje.innerHTML = `Sua lista de hoje <span class="task-total">${tarefas.length}</span>`;
}

mostrarProgresso();
desenharTarefas();

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const titulo = campo_tarefa.value.trim();

    if (!titulo) {
        mensagem.style.color = "#dc143c";
        mensagem.style.fontWeight = "bold";
        mensagem.innerHTML = "Escreva algo válido!";
        campo_tarefa.focus()
        return;
    } else {
        mensagem.style.color = "#228b22";
        mensagem.style.fontWeight = "";
        mensagem.textContent = "Tarefa adicionada com sucesso.";
    }


    tarefas.push({
        titulo: titulo,
        concluida: false
    })

    salvarTarefas();
    desenharTarefas();
    formulario.reset();
    mostrarProgresso();







}
)
