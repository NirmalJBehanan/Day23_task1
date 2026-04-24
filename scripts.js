const container = document.getElementById("userContainer");
const load= document.getElementById("loading");
async function fetchUser() {
    try {
        load.style.display="block";
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await response.json();
        funtionFetch(users);

    }
    catch (error) {
        container.innerHTML="<p>error in loading data</p>"
        console.log(error);
    }
    finally{
     load.style.display="none";
    }
}

fetchUser();

function funtionFetch(user) {
    user.forEach(getting => {
        
    const cardVariable = document.createElement("div");
    cardVariable.classList.add("card");
    cardVariable.innerHTML = `<h3>${getting.name}</h3>
              <p><strong>Email : </strong>${getting.email}</p>
              <p><strong>Phone no : </strong>${getting.phone}</p>
              <p><strong>city : </strong>${getting.address.city}</p>
              <p><strong>company : </strong>${getting.company.name}</p>`;
    container.append(cardVariable)

    });
}