//variabile voto

let min = 1;
let max = 30;
//ho cercato su internet un modo per creare un numero random da 0 a 30 con math.
let v = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(v);



//stampa a schermo con if/else if
    
// if (v<18) {
//     console.log("insufficente");    
// }else if (18<=v && v<21) {
//     console.log("sufficiente");
// }else if (21<=v && v<24) {
//     console.log("buono");
// }else if (24<=v && v<27) {
//     console.log("distinto");
// }else if (27<=v && v<=29) {
//     console.log("ottimo");
// }else if (v===30) {
//     console.log("eccellente");
//  }


 //con switch 
 //dichiaro la variabile che mi aiuta nella risoluzione
 let voto;

 switch (true) {
    case v<18:
        voto = 'insufficente';
        break;
    case 18<=v && v<21:
        voto = 'sufficiente';
        break;
    case 21<=v && v<24:
        voto = 'buono';
        break;
    case 24<=v && v<27:
        voto = 'distinto';
        break;
    case 27<=v && v<=29:
        voto = 'ottimo';
        break;
    case v===30:
        voto = 'eccellente';
        break;            
    default: ciaoooo
        break;
 }

 console.log(voto);
 
     


        
    
 