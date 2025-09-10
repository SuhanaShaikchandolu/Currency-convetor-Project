
const baseUrl = `https://v6.exchangerate-api.com/v6/ba74020d140d33050d7a97ac/latest`;


const dropdowns=document.querySelectorAll(".dropdown select");
const but=document.querySelector("form button");
const fromcurr=document.querySelector(".from select");
const tocurr=document.querySelector(".to select");

// for(code in countryList){
//     console.log(code, countryList[code]);
// }
for(let select of dropdowns){
    for(currCode in countryList){
        let newOption =document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
        if (select.name === "from" && currCode==="USD"){
            newOption.selected="selected";
        }else if (select.name === "to" && currCode==="INR"){
            newOption.selected="selected";
        }
        select.append(newOption);
    }

       select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
});
};

const updateFlag=(element)=>{
    let currCode=element.value;
    let countryCode=countryList[currCode];
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img =element.parentElement.querySelector("img");
    img.src=newSrc;
};

but.addEventListener("click", async (evt)=>{
    evt.preventDefault();// used to stop the reload of the page
    let amount=document.querySelector(".amount input");
    let amuval= amount.value;
    if(amuval===""|| amuval < 1){
        amuval=1;
        amount.value="1";
    }
    //console.log(fromcurr.value, tocurr.value);
    const URL=`${baseUrl}/${fromcurr.value}`;
    let response = await fetch(URL);
    let data= await response.json();
    // console.log(data);

    let rate=data.conversion_rates[tocurr.value];
    let finalAmount=(amuval*rate).toFixed(2);

    document.querySelector(".msg").innerText=`${amuval} ${fromcurr.value} = ${finalAmount} ${tocurr.value}`;
});