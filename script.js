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
progresso.innerHTML = `<span>PROGRESSO DE HOJE</span><strong>00 <i>/ 00</i></strong>`;



formulario.addEventListener("submit", (adicionar_tarefa) => {
    adicionar_tarefa.preventDefault();

    const titulo = campo_tarefa.value.trim();

    if (!titulo){
        mensagem.style.color = "#dc143c";
        mensagem.style.fontWeight = "bold";
        mensagem.innerHTML = "Escreva algo válido!";
        campo_tarefa.focus()
        return;
    }
    

    const label = document.createElement("label");
    label.classList.add("task-row");

    label.innerHTML = `
        <input class="task-toggle" id="" type="checkbox">
        <span class="task-check" aria-hidden="true"></span>
        <span class="task-info"><span class="task-title"></span>
        <span class="task-subtitle"></span></span>
        <span class="task-category category-plan"></span>
        <span class="task-arrow" aria-hidden="true">↗</span>
    `;

    label.querySelector(".task-title").textContent = titulo;
    

    lista_tarefas.append(label);
    

}
)
