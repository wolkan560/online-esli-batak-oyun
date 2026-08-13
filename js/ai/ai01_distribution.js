/* =====================================================
   AI-01
   El Dağılımı Analizi
===================================================== */

BatakAI.prototype.analyzeDistribution = function(hand){

    const suits = {
        H:0,
        S:0,
        D:0,
        C:0
    };

    hand.forEach(card=>{
        suits[card.suit]++;
    });

    const distribution =
        Object.values(suits)
            .sort((a,b)=>b-a);

    const longest =
        Object.keys(suits)
            .filter(x=>suits[x]===Math.max(...Object.values(suits)));

    const shortest =
        Object.keys(suits)
            .filter(x=>suits[x]===Math.min(...Object.values(suits)));

    const singletons =
        Object.keys(suits)
            .filter(x=>suits[x]===1);

    const voids =
        Object.keys(suits)
            .filter(x=>suits[x]===0);

    return{

        suits,

        distribution,

        longest,

        shortest,

        singletons,

        voids

    };

};