let bowling ={
    player:[
        { name:'Giovanni', scores: []},
        { name:'Francesco', scores: []},
        { name:'Antonio', scores: []},
        { name:'Filippo', scores: []}
    ],
    creapunteggio: function(){
        this.player.forEach(giocatore => {
            for (let i = 1; i <= 10; i++) {  
                giocatore.scores.push(Math.floor(Math.random()*(10 - 1 +  1) + 1));
            }
            console.log(giocatore.scores);
        });
    },
    nuovogiocatore:function(name){
        let NewPlayer = {name:name,scores: []};
        for (let i = 1; i <= 10; i++) {  
                NewPlayer.scores.push(Math.floor(Math.random()*(10 - 1 +  1) + 1));
            }
            this.player.push(NewPlayer)
    },
    punteggiofinale: function() {
        this.player.forEach(giocatore => {
            let tot = giocatore.scores.reduce((acc, num) => acc + num, 0);
            giocatore.totale = tot; 
        });
        this.player.sort((a, b) => b.totale - a.totale);
        console.log("Classifica Finale");
        this.player.forEach(giocatore => {
            console.log(`${giocatore.name}: ${giocatore.totale} punti`);
        });
        let vincitore = this.player[0];
        console.log(`\n IL VINCITORE È ${vincitore.name.toUpperCase()} CON ${vincitore.totale} PUNTI! `);
    }
};
    


bowling.creapunteggio()
bowling.nuovogiocatore(`Andrea`)
console.log(bowling.player);
bowling.punteggiofinale()
