let frutas = ["maça", "banana", "uva"]
console.log(frutas)
frutas.push('morango')
console.log(frutas)

console.log (frutas[0])

frutas.shift ()
console.log(frutas)

let frutas2 = frutas.slice(1,2)
console.log(frutas2)

frutas.splice(1,0,'manga')
console.log(frutas)

let verduras = ['cenoura', 'batata']
let comida = frutas.concat (verduras)
console.log (comida)

let matriz = [[1,2,3],[4,5,6],[7,8,9]]
console.log  (matriz)