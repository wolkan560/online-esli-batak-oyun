/* =====================================================
   AI-02
   El Özellikleri
===================================================== */

BatakAI.prototype.analyzeFeatures = function(analysis){

    const suits = analysis.suits;

    const entries = Object.entries(suits)
        .sort((a,b)=>b[1]-a[1]);

    const longestSuit = entries[0][0];
    const longestLength = entries[0][1];

    const secondSuit = entries[1][0];
    const secondLength = entries[1][1];

    const singletons =
        Object.keys(suits)
        .filter(x=>suits[x]===1);

    const voids =
        Object.keys(suits)
        .filter(x=>suits[x]===0);

    return{

        longestSuit,
        longestLength,

        secondSuit,
        secondLength,

        hasSingleton: singletons.length>0,
        singletonSuits: singletons,

        hasVoid: voids.length>0,
        voidSuits: voids,

        hasFiveSuit: longestLength>=5,
        hasSixSuit: longestLength>=6,
        hasSevenSuit: longestLength>=7

    };

};