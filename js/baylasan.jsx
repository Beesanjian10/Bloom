// care guide search
const searchInput=document.getElementById("care_search");
if(searchInput){
    const cards=document.querySelectorAll(".care_card");
    searchInput.addEventListener("input",function() {
        const searchValue=searchInput.Value.toLowerCase();
        cards.forEach(function(card) {
            const text=card.textContent.toLowerCase();
            if(text.includes(searchValue)){
                card.style.display="";
            }
            else{
                card.style.display="none";
            }
        });
    });
}
