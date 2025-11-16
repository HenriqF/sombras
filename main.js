const box = document.getElementById('box');
const resultado = document.getElementById('resultado');
const state = {x:0,y:0,blur:12,spread:0,color:'rgba(0, 0, 0, 0.5)'};

document.querySelectorAll('input[type="range"]').forEach(slider => {
    const value_label = document.getElementById(slider.dataset.target);
    const var_name = slider.dataset.var;
    let animationId;
    slider.addEventListener('input', () => {
        value_label.textContent = slider.value;
        state[var_name] = parseInt(slider.value);

        if (animationId) cancelAnimationFrame(animationId);
        animationId = requestAnimationFrame(() => {newstyle();});
    });
});

document.getElementById('random').addEventListener('click', () =>{
    state.x = randint(-50,50);
    state.y = randint(-50,50);
    state.blur = randint(0,200);
    state.spread = randint(0,200);
    document.querySelectorAll('input[type="range"]').forEach(slider => {
        const value_label = document.getElementById(slider.dataset.target);
        const var_name = slider.dataset.var;
        slider.value = state[var_name];
        value_label.textContent = state[var_name];
    });
    
    newstyle();
})

function randint(x, y){
    return Math.floor(Math.random() * (y - x + 1)) + x;
}

function newstyle(){
    const shadow = `${state.x}px ${state.y}px ${state.blur}px ${state.spread}px ${state.color}`;
    box.style.boxShadow = shadow;
    resultado.textContent = 'box-shadow: '+shadow;
}


newstyle();