
/* =====================================================
   AI-03
   Büyük Kart Analizi
===================================================== */

BatakAI.prototype.analyzeHighCards = function(hand){

    const honors = ["A","K","Q","J","10"];

    const result = {

        H:{
            cards:[],
            honors:[],
            honorCount:0
        },

        S:{
            cards:[],
            honors:[],
            honorCount:0
        },

        D:{
            cards:[],
            honors:[],
            honorCount:0
        },

        C:{
            cards:[],
            honors:[],
            honorCount:0
        },

        aces:0,
        kings:0,
        queens:0,
        jacks:0,
        tens:0,

        totalHonors:0

    };

    hand.forEach(card=>{

        result[card.suit].cards.push(card.rank);

        if(honors.includes(card.rank)){

            result[card.suit].honors.push(card.rank);
            result[card.suit].honorCount++;
            result.totalHonors++;

            switch(card.rank){

                case "A":
                    result.aces++;
                    break;

                case "K":
                    result.kings++;
                    break;

                case "Q":
                    result.queens++;
                    break;

                case "J":
                    result.jacks++;
                    break;

                case "10":
                    result.tens++;
                    break;

            }

        }

    });

    return result;

};