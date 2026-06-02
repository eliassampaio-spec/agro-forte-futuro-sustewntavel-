document.getElementById("btnSaibaMais")
.addEventListener("click", () => {
    document
    .getElementById("sobre")
    .scrollIntoView({
        behavior: "smooth"
    });
});

const contadores =
document.querySelectorAll(".contador");

contadores.forEach(contador => {

    const atualizar = () => {

        const alvo =
        +contador.getAttribute("data-numero");

        const atual =
        +contador.innerText;

        const incremento =
        alvo / 80;

        if(atual < alvo){

            contador.innerText =
            Math.ceil(atual + incremento);

            setTimeout(atualizar, 20);

        }else{

            contador.innerText = alvo;
        }
    };

    atualizar();
});