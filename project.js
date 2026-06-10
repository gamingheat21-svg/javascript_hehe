document.addEventListener("DOMContentLoaded" , function(){

    const serachbutton = document.querySelector("button");
    const username = document.getElementById("name");

    const statsc = document.querySelector(".stats-c");
    const easyprogress = document.querySelector(".easy");
    const mediumprogress = document.querySelector(".medium");
    const hardprogress = document.querySelector(".hard");
    
    
// RETURN TRUE OR FALSE 
    function validate(user){

        if(user.trim() === "") {
            alert("this username is empty please type");
            return false;
        }
        const regex = /^[a-zA-Z0-9_-]{1,15}$/;
        // .test() to check whether the it follow it or not 
        const isMatching = regex.test(user);
        if(!isMatching) {
            alert("invalid username");
        }
        return isMatching;
        
    }

    async function fetchuser(user){
        

        try{

        const proxy = "https://corsproxy.io/?";
        const url = "https://leetcode.com/graphql/";
        const myHeader = new Headers();
        myHeader.append('Content-Type',"applications/json");
                
        const graphQl = JSON.stringify({
            query: `
                query userSessionProgress($username: String!) {
                allQuestionsCount {
                    difficulty
                    count
                }
                matchedUser(username: $username) {
                    submitStats {
                    acSubmissionNum {
                        difficulty
                        count
                        submissions
                    }
                    totalSubmissionNum {
                        difficulty
                        count
                        submissions
                    }
                    }
                }
                }
            `,
            variables: { username: `${user}` }
        });


        const request = {
            method : "POST",
            headers : myHeader,
            body : graphQl,
            redirect : "follow"
        };



            const response = await fetch( proxy + url , request );
            if(!response.ok){
                throw new Error("unable to fetch the user ");
            }
            const data = await response.json();
            console.log("her is the data ", data );
        }
        catch(error){

        }
        finally{

        }

    }

// still it is not so we establish the demo proxy server 


    serachbutton.addEventListener('click' , function(){
        const user = username.value ;
        serachbutton.innerText = "searching...";
        serachbutton.disabled = true;
        if(validate(user)){
            fetchuser(user);
        }
        console.log(user);
    })





})
