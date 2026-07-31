function changerdepage(page){
 const sectionajoutcolis=document.getElementById("ajoucolis")
 const listcolis=document.getElementById("listecolis")
 const sectiontableau=document.getElementById("btntab")
 if(page=='tableau'){
   sectiontableau.style.display="block"
   sectionajoutcolis.style.display="none"
   listcolis.style.display="none"

 }else if (page=='colis'){
 sectiontableau.style.display="none"
 sectionajoutcolis.style.display="block"
  listcolis.style.display="block"
 }
}

let listedescolis=[   ];

function enrigistrercolis(){
    const numero=document.getElementById("numero"  ).value.trim()
    const client =document.getElementById("client")
    const telephone=document.getElementById("telephone" ).value.trim()
    const description=document.getElementById("Description").value.trim()
    // =====verification si le champs est vide======================
    if(client.value.trim()=="" || telephone=="" || description==""){
        alert("merci de remplir  tous les champs de saisie")
          return
    }
    
    const nouveauColis = {
        numero: numero,
        client: client,
        telephone: telephone,
        description: description,
        statut:"enrigistrer",
    };
    listedescolis.push(nouveauColis)
    afficherlist()
}

function afficherlist(){
    const conteneur = document.getElementById("conteneur-liste")
    

    listedescolis.forEach(function(colis){
           conteneur.innerHTML+=`
           <div class="p-2 d-flex gap-5 border-bottom">
            <span  style="width: 15%;">${colis.numero}</span>
            <span style="width: 20%;">${colis.client}</span>
            <span   type="tel" type="number" style="width: 20%;">${c.telephone}</span>
            <span style="width: 30%;">${colis.description}</span>
            <span style="width: 15%;">${colis.statut}</span>
            </div>
           `
    })
}   