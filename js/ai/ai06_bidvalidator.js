/* =====================================================
   AI-06
   İhale Doğrulayıcı
===================================================== */

BatakAI.prototype.isLegalBid = function(bid){

    return (
        bid === "PASS" ||
        (Number.isInteger(bid) && bid >= 7 && bid <= 13)
    );

};