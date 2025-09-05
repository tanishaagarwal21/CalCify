 
let buttons = document.querySelectorAll('button');
let input = document.querySelector('input');

for(let button of buttons) {

    button.addEventListener('click', function() {
       let btntext=event.target.innerText;
       if(btntext === 'C') {
           input.value = '';
       } 
       else if(btntext === '=') {
        try{
             input.value = eval(input.value);

        }
        catch{
            input.value = 'This is not Valid';
        }
         
    }

    else{
        input.value += btntext;
       }
    })
}

