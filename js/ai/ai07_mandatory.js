/* =====================================================
   AI-07
   Mecburcu Motoru
===================================================== */

BatakAI.prototype.getMandatoryBid = function(info){

    const power =
        Math.floor(info.ownEstimate);

    if(power >= 10){

        return power - 1;

    }

    return 7;

};