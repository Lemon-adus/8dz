const friends=['mango','poly','kiwi','ajax']

for(const friend of friends){

}
friends.join(",")
console.log(friends)

console.log('--------')

const cards=[
    'Карточка-1',
    'Карточка-2',
    'Карточка-3',
    'Карточка-4',
    'Карточка-5',
]

cards.splice(2,1)
cards.splice(4,0,'Карточка-6')
cards.splice(2,1,'Карточка-4')
console.log(cards)