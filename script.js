//js code for dealing with form!

//First of all we will targert the form since we are dealing with it
const form = document.querySelector('form');

//Since we need to extract the data that will be going inside this form and we are not storing it somewhere we will be dealing with it in the front end.

form.addEventListener('submit' , function(event){

    //After the button is clicked we will do the following tasks.
    event.preventDefault();

    //Now accessing the values one by one.
    const height = parseInt(document.querySelector('#height').value);

    const weight = parseInt(document.querySelector('#weight').value);

    const selectedGender = document.querySelector('input[name="gender"]:checked');

    const resultPara  = document.querySelector('#resultParagraph');

    //Now adding some basic conditions 

    if(height === '' || isNaN(height) || height < 0){
        resultPara.innerHTML = '<h3>Please enter a valid height!</h3>';

    }else if (weight === '' || isNaN(weight) || weight < 0){
        resultPara.innerHTML = '<h3>Please enter a valid weight!</h3>';
    }
    else if (!selectedGender){
         resultPara.innerHTML = '<h3>Please provide a gender!</h3>';
    }
    else{
        //Calculating the bmi first of all.
        const bmi = (weight / ((height * height) / 10000)).toFixed(2);

        const specie = selectedGender.value;
        
        //Adding conditions 
        if(bmi < 18.6){
            if(specie === "male"){
                resultPara.innerHTML = `<h3>Hey Boy 👦🏼 , your BMI is ${bmi} ,  you are underweight!</h3> 😔`;
            }

            else{
                resultPara.innerHTML = `<h3>Hey Girl 👧🏼  ,  your BMI is ${bmi} , you are underweight! 😔 </h3>`;
            }
        }

        else if (bmi <=24.9){
             if(specie === "male"){
                resultPara.innerHTML = `<h3>Hey Boy 👦🏼 , your BMI  is ${bmi} ,   you are at a noraml range 😃/h3>`;
            }

            else{
                resultPara.innerHTML = `<h3>Hey Girl 👧🏼 , your BMI  is ${bmi} ,  you are lie in normal range! 😃  </h3>`;
            }

        }
        else{
            if(specie === "male"){
                resultPara.innerHTML = `<h3>Hey Boy 👦🏼, your BMI is ${bmi}  , (Overweight)! 😔</h3>`;
            }

            else{
                resultPara.innerHTML = `<h3>Hey Girl 👧🏼 , your BMI  is ${bmi} , you are overweight! 😔 Your BMI is  </h3>`;
            }
        }


    }




});