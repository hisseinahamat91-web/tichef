fetch("data.json")
    .then(rep => rep.json())
    .then(data => {

        // ici j'ai accces a data, ma donnée
        console.log(data)
        afficherproduit(data)
    })



// 

function afficherproduit(tableauRecette) {





    tableauRecette.forEach(recette => {
        let nom = recette.nom
        let img = recette.img
        let desc = recette.desc
        let difficulte = recette.difficulte
        let tempPreparation = recette.tempPreparation
        let tempCuisson = recette.tempCuisson
        let portions = recette.portions
        let ingredients = recette.ingredients
        let listeigredients = ""
        let listeetapes = ""





        recette.etapes.forEach(etape => {

            listeetapes += `<li> ${etape.numeroEtape} ${etape.descEtape}</li> `

            console.log(listeetapes)
        });




        ingredients.forEach(ingredient => {
            listeigredients += `<li> ${ingredient.quantite} ${ingredient.unite} ${ingredient.aliment}</li> `

            console.log(listeigredients)
        });

        document.getElementById("section1").innerHTML += ` 

           

      <div> <!-- carte recette -->
            <div><!-- div h2 et 2a -->
                <h2 class="bg-orange mt-20"> ${nom}</h2>
                <div><!-- div pour les deux i -->
                    <i></i>
                    <i></i>
                </div>
            </div>

            <div class="flex space-between carte"><!-- regroupe les tois carte -->

                <div class="w-30 "><!-- div1 -->
                    <div><!-- image+p -->
                         
                        <img class="w-50 "
                            src=" ${img[0]}"
                            alt="">
                        <p class="bg-orange"></p>
                    </div>

                    <div class="flex space-between  "> <!-- div tois-img -->

                        <img class="w-30"
                            src=" ${img[1]}"
                            alt=""><!-- image1 -->
                        <img class="w-30"
                            src=" ${img[2]}"
                            alt=""><!-- image1 -->
                        <img class="w-30"
                            src=" ${img[3]}"
                            alt=""><!-- image1 -->
                    </div>

                </div>

                <div class="w-30 "><!-- div2 -->

                    <div class="flex space-between mb bg-orange ">
                        <!-- IP1 -->
                        ${portions}
                        
                            <p><i class="ph ph-fire bg-orange">${tempCuisson} </i></p>
                            
                        
                      
                        <!-- IP2 -->
                        <i>
                            <p> <i class="ph ph-alarm bg-orange">${tempPreparation} </i></p>
                            
                        </i>
                        <!-- IP3 -->
                        <i>
                            <p class="bg-orange"></p>
                        </i>
                    </div>
                    <h2 class="bg-orange mb">Details </h2>
                    <h3 class="bg-orange ">${desc}</h3>

                    <p class="mt-20 bg-orange">Cette recette peut être adaptée en fonction de vos préférences en matière
                        d'épices. N'hésitez pas
                        à ajouter plus de légumes ou à ajuster le niveau de piquant en ajoutant des flocons de piment ou
                        des piments frais.</p>

                    <h3 class="bg-orange">Ingredients</h3>

                    <div class="mt-20 "><!-- i ngredient -->

                          <ul >  ${listeigredients} </ul>

                        
                    </div>


                </div>


                <div class="w-30 mb "><!-- div3 -->

                    <h2 class="mb-16 bg-orange mb">Étapes</h2>
                  <ul>  ${listeetapes} </ul>
                  <div class="Pb-16 ">  ${difficulte} </div>
                  

                    </div>


                </div>

            </div>


        </div>
        
        
        
        
        
        
     
        
        `




    });

}




